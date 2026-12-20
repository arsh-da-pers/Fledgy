#!/usr/bin/env python3
"""
Fledgy Instagram auto-publisher (Instagram Graph API).

Publishes the next unpublished item from queue.json to @fledgy.guide.
Enforces a minimum gap (default 2 days) between publishes, so this can be
run daily by cron and will only act when a cycle is actually due.

Usage:
  python3 publish.py --status      # show queue + when the next post is due
  python3 publish.py --dry-run     # resolve next item, validate, don't publish
  python3 publish.py               # publish if a cycle is due
  python3 publish.py --force       # publish now, ignoring the gap

Credentials are read from .env next to this file (or the environment).
This script never prints the access token.
"""
import argparse, json, os, sys, time, urllib.error, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
QUEUE = os.path.join(HERE, "queue.json")
REPO_IG = os.path.expanduser("~/Documents/GitHub/Fledgy/public/ig")
STATE = os.path.join(HERE, "state.json")
GRAPH = "https://graph.facebook.com"
MIN_GAP_DAYS = 2  # ~3.5 posts/week (Arsh's 3-4/week target)
STORY_GAP_HOURS = 40  # stories run on their own lane: at most ~4/week
GRACE_HOURS = 12  # GitHub cron fires hours late/early; don't lose a whole day over it


def load_env():
    env = {}
    path = os.path.join(HERE, ".env")
    if os.path.exists(path):
        for line in open(path):
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            env[k.strip()] = v.strip().strip('"').strip("'")
    for k in ("IG_USER_ID", "IG_ACCESS_TOKEN", "IG_API_VERSION",
              "IG_APP_ID", "IG_APP_SECRET"):
        if os.environ.get(k):
            env[k] = os.environ[k]
    missing = [k for k in ("IG_USER_ID", "IG_ACCESS_TOKEN") if not env.get(k)]
    if missing:
        sys.exit("Missing %s. Add them to %s/.env — see SETUP.md."
                 % (", ".join(missing), HERE))
    env.setdefault("IG_API_VERSION", "v26.0")
    return env


def api(method, path, params, env):
    ver = env["IG_API_VERSION"]
    params = dict(params)
    params["access_token"] = env["IG_ACCESS_TOKEN"]
    qs = urllib.parse.urlencode(params)
    if method == "GET":
        req = urllib.request.Request("%s/%s/%s?%s" % (GRAPH, ver, path, qs))
    else:
        req = urllib.request.Request("%s/%s/%s" % (GRAPH, ver, path),
                                     data=qs.encode(), method="POST")
    try:
        with urllib.request.urlopen(req, timeout=90) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        body = e.read().decode()
        # never echo the token back out
        body = body.replace(env["IG_ACCESS_TOKEN"], "<redacted>")
        sys.exit("Graph API %s error on %s:\n%s" % (e.code, path, body))
    except urllib.error.URLError as e:
        sys.exit("Network error reaching Graph API: %s" % e.reason)


def set_env_value(key, value):
    """Rewrite one key in .env, preserving comments and layout."""
    path = os.path.join(HERE, ".env")
    lines = open(path).read().splitlines()
    out, seen = [], False
    for ln in lines:
        if ln.strip().startswith(key + "="):
            out.append("%s=%s" % (key, value)); seen = True
        else:
            out.append(ln)
    if not seen:
        out.append("%s=%s" % (key, value))
    tmp = path + ".tmp"
    with open(tmp, "w") as f:
        f.write("\n".join(out) + "\n")
    os.chmod(tmp, 0o600)
    os.replace(tmp, path)


def load_env_file():
    path = os.path.join(HERE, ".env")
    out = {}
    if os.path.exists(path):
        for line in open(path):
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                out[k.strip()] = v.strip()
    return out


def sync_from_github():
    """Copy the live queue/state from the Fledgy repo (ig-bot/) over the local mirror."""
    import shutil
    import ship
    ship.ensure_worktree()
    for name in ("queue.json", "state.json"):
        src = os.path.join(ship.SITE, "ig-bot", name)
        if os.path.exists(src):
            shutil.copy2(src, os.path.join(HERE, name))


def token_days_left(env):
    r = api("GET", "debug_token", {"input_token": env["IG_ACCESS_TOKEN"]}, env)
    exp = r.get("data", {}).get("expires_at") or 0
    if not exp:
        return None
    return (exp - time.time()) / 86400


def maybe_refresh_token(env, threshold_days=14):
    """Swap a still-valid long-lived token for a fresh 60-day one.
    Needs IG_APP_ID + IG_APP_SECRET. Never prints the token itself.
    On GitHub Actions there is no .env to save into: warn loudly instead, and
    fail the run under 5 days so GitHub emails Arsh."""
    if not os.path.exists(os.path.join(HERE, ".env")):
        days = token_days_left(env)
        if days is not None and days < threshold_days:
            print("TOKEN_EXPIRING: %.0f days left. Update the IG_ACCESS_TOKEN secret "
                  "on GitHub (Claude can put a fresh one on the clipboard)." % days)
            if days < 5:
                sys.exit(1)
        return
    if not (env.get("IG_APP_ID") and env.get("IG_APP_SECRET")):
        days = token_days_left(env)
        if days is not None and days < threshold_days:
            print("TOKEN_EXPIRING: %.0f days left and no IG_APP_SECRET set, so it "
                  "cannot self-refresh. Renew it by hand — see SETUP.md." % days)
        return
    days = token_days_left(env)
    if days is None or days >= threshold_days:
        return
    ver = env["IG_API_VERSION"]
    qs = urllib.parse.urlencode({
        "grant_type": "fb_exchange_token",
        "client_id": env["IG_APP_ID"],
        "client_secret": env["IG_APP_SECRET"],
        "fb_exchange_token": env["IG_ACCESS_TOKEN"],
    })
    try:
        with urllib.request.urlopen(
                "%s/%s/oauth/access_token?%s" % (GRAPH, ver, qs), timeout=60) as r:
            new = json.loads(r.read().decode()).get("access_token")
    except urllib.error.HTTPError as e:
        body = e.read().decode().replace(env["IG_ACCESS_TOKEN"], "<redacted>")
        print("TOKEN_REFRESH_FAILED (%s): %s" % (e.code, body))
        print("Renew by hand — see SETUP.md.")
        return
    if not new:
        print("TOKEN_REFRESH_FAILED: no token returned."); return
    env["IG_ACCESS_TOKEN"] = new
    set_env_value("IG_ACCESS_TOKEN", new)
    left = token_days_left(env)
    print("TOKEN_REFRESHED: was %.0f days from expiry, now %.0f." % (days, left or 0))


def read_json(path, default):
    if not os.path.exists(path):
        return default
    with open(path) as f:
        return json.load(f)


def write_json(path, obj):
    tmp = path + ".tmp"
    with open(tmp, "w") as f:
        json.dump(obj, f, indent=2)
    os.replace(tmp, path)


def caption_for(item):
    """Caption may be inline or in a sidecar file."""
    if item.get("caption_file"):
        p = os.path.join(HERE, item["caption_file"])
        if not os.path.exists(p):
            return None
        return open(p).read().strip()
    return item.get("caption", "").strip()


def wait_ready(container_id, env, tries=30, delay=10):
    """Video/reel containers process asynchronously; images are ready at once."""
    for _ in range(tries):
        r = api("GET", container_id, {"fields": "status_code,status"}, env)
        code = r.get("status_code")
        if code == "FINISHED":
            return True
        if code == "ERROR":
            sys.exit("Container %s failed: %s" % (container_id, r.get("status")))
        time.sleep(delay)
    sys.exit("Container %s still processing after %ds." % (container_id, tries * delay))


def build_container(item, env):
    ig = env["IG_USER_ID"]
    caption = caption_for(item)
    if caption is None:
        sys.exit("Caption file missing for item '%s'." % item["id"])
    kind = item["type"]

    if kind == "image":
        r = api("POST", "%s/media" % ig,
                {"image_url": item["images"][0], "caption": caption}, env)
        return r["id"]

    if kind == "story":
        r = api("POST", "%s/media" % ig,
                {"image_url": item["images"][0], "media_type": "STORIES"}, env)
        wait_ready(r["id"], env)
        return r["id"]

    if kind == "carousel":
        urls = item["images"]
        if not 2 <= len(urls) <= 10:
            sys.exit("Carousel '%s' needs 2-10 images, got %d." % (item["id"], len(urls)))
        children = []
        for u in urls:
            c = api("POST", "%s/media" % ig,
                    {"image_url": u, "is_carousel_item": "true"}, env)
            children.append(c["id"])
        r = api("POST", "%s/media" % ig,
                {"media_type": "CAROUSEL", "children": ",".join(children),
                 "caption": caption}, env)
        return r["id"]

    if kind == "reel":
        if not item.get("video_url"):
            return None  # needs filming — caller handles
        r = api("POST", "%s/media" % ig,
                {"media_type": "REELS", "video_url": item["video_url"],
                 "caption": caption}, env)
        wait_ready(r["id"], env)
        return r["id"]

    sys.exit("Unknown item type '%s' for '%s'." % (kind, item["id"]))


def needs_human(item):
    """Some items must not be auto-published:
      - reels with no filmed video yet
      - stories whose whole mechanic is an interactive sticker (poll/quiz/
        slider), which the Graph API cannot attach
    Such items are flagged for Arsh and skipped, so one un-actioned item
    doesn't stall the whole rotation."""
    if item.get("auto") is False:
        return item.get("reason", "manual only")
    if item["type"] == "reel" and not item.get("video_url"):
        return "needs filming"
    return None


def pick_next(queue, lane="feed"):
    """First auto-publishable unpublished item of this lane, in queue order.
    lane "feed" = posts/carousels/reels; lane "story" = stories (own schedule)."""
    pending_human = []
    for item in queue["items"]:
        if item.get("published"):
            continue
        if (item["type"] == "story") != (lane == "story"):
            continue
        why = needs_human(item)
        if why:
            pending_human.append((item, why))
            continue
        return item, pending_human
    return None, pending_human


def due_in(state):
    last = state.get("last_published_utc")
    if not last:
        return timedelta(0)
    prev = datetime.fromisoformat(last.replace("Z", "+00:00"))
    nxt = prev + timedelta(days=MIN_GAP_DAYS) - timedelta(hours=GRACE_HOURS)
    return nxt - datetime.now(timezone.utc)


def story_lane(args, github_mode):
    """Publish the next auto story when STORY_GAP_HOURS have passed. Separate
    from the feed gap, so stories never use up a feed slot."""
    queue = read_json(QUEUE, {"items": []})
    state = read_json(STATE, {})
    item, _ = pick_next(queue, "story")
    last = state.get("last_story_utc")
    left = 0.0
    if last:
        prev = datetime.fromisoformat(last.replace("Z", "+00:00"))
        left = (prev + timedelta(hours=STORY_GAP_HOURS - GRACE_HOURS) - datetime.now(timezone.utc)).total_seconds() / 3600
    if args.status:
        print("Stories: next %s, %s" % (item["id"] if item else "NONE queued",
              "due now" if left <= 0 else "due in %.0fh" % left))
        return
    if github_mode or args.notify or args.dry_run or item is None or left > 0:
        return
    # A story must never break the run: a failed story would otherwise stop the
    # workflow before it saves a feed post's state, and the post could go twice.
    import urllib.request as _u
    try:
        _u.urlopen(_u.Request(item["images"][0], method="HEAD"), timeout=20)
    except Exception:
        print("STORY_SKIPPED %s: image not live yet (%s)" % (item["id"], item["images"][0]))
        return
    try:
        env = load_env()
        container = build_container(item, env)
        res = api("POST", "%s/media_publish" % env["IG_USER_ID"], {"creation_id": container}, env)
    except (Exception, SystemExit) as ex:
        print("STORY_FAILED %s: %s" % (item["id"], str(ex)[:300]))
        print("::warning::Story %s failed: %s" % (item["id"], str(ex)[:300]))
        return
    now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
    item["published"] = True
    item["published_at"] = now
    item["media_id"] = res.get("id")
    write_json(QUEUE, queue)
    state["last_story_utc"] = now
    write_json(STATE, state)
    print("PUBLISHED_STORY %s -> media_id %s" % (item["id"], res.get("id")))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--status", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--notify", action="store_true",
                    help="print a ready-to-post brief instead of publishing")
    ap.add_argument("--posts-count", type=int, default=None,
                    help="current post count from the @fledgy.guide profile grid; "
                         "used to detect that a suggested item was posted by hand")
    args = ap.parse_args()

    github_mode = (load_env_file().get("PUBLISH_MODE") == "github"
                   and not os.environ.get("GITHUB_ACTIONS"))
    if github_mode:
        sync_from_github()
    feed(args, github_mode)
    story_lane(args, github_mode)


def feed(args, github_mode):
    queue = read_json(QUEUE, {"items": []})
    state = read_json(STATE, {})

    # If a previous run suggested an item and the profile's post count has since
    # gone up, Arsh posted it by hand — retire it so the rotation moves on.
    sid = state.get("suggested_id")
    if sid and args.posts_count is not None:
        before = state.get("posts_count_at_suggest")
        if before is not None and args.posts_count > before:
            for it in queue["items"]:
                if it["id"] == sid and not it.get("published"):
                    now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
                    it["published"] = True
                    it["published_at"] = now
                    it["posted_by"] = "hand"
                    write_json(QUEUE, queue)
                    state["last_published_utc"] = now
                    print("RECONCILED: '%s' was posted by hand (grid went %d -> %d)."
                          % (sid, before, args.posts_count))
            state.pop("suggested_id", None)
            state.pop("posts_count_at_suggest", None)
            write_json(STATE, state)

    item, needs_film = pick_next(queue)
    remaining = sum(1 for i in queue["items"] if not i.get("published"))
    gap = due_in(state)

    if args.status:
        print("Queue: %d unpublished of %d" % (remaining, len(queue["items"])))
        print("Last published: %s" % (state.get("last_published_utc") or "never"))
        if gap.total_seconds() > 0:
            print("Next cycle due in: %.1f days" % (gap.total_seconds() / 86400))
        else:
            print("Next cycle: DUE NOW")
        print("Next item: %s" % (item["id"] if item else "NONE — queue is empty"))
        for f, why in needs_film:
            print("Needs you: %s (%s)" % (f["id"], why))
        return

    if item is None:
        print("QUEUE_EMPTY: nothing left to publish. Seed more assets into queue.json.")
        if needs_film:
            print("Needs you: %s" % ", ".join("%s (%s)" % (i["id"], w) for i, w in needs_film))
        return

    if github_mode:
        print("PUBLISHING_ON_GITHUB: GitHub Actions posts daily at 19:10 Dubai "
              "(next due in %.1f days, next item %s). Nothing to do here."
              % (max(0, gap.total_seconds()) / 86400, item["id"] if item else "none"))
        return

    if gap.total_seconds() > 0 and not args.force:
        print("NOT_DUE: next cycle in %.1f days (min gap %d days)."
              % (gap.total_seconds() / 86400, MIN_GAP_DAYS))
        return

    have_creds = bool(os.environ.get("IG_ACCESS_TOKEN")) or os.path.exists(
        os.path.join(HERE, ".env"))
    if args.notify or not have_creds:
        cap = caption_for(item) or ""
        local = [os.path.join(REPO_IG, u.rsplit("/", 1)[-1])
                 for u in (item.get("images") or ([item["video_url"]]
                           if item.get("video_url") else []))]
        print("POST_THIS: %s (%s)" % (item["id"], item["type"]))
        print("Files (in order):")
        for f in local:
            print("  %s" % f)
        print("Caption:\n%s" % (cap if cap else "(none — story, no caption)"))
        state["suggested_id"] = item["id"]
        if args.posts_count is not None:
            state["posts_count_at_suggest"] = args.posts_count
        write_json(STATE, state)
        if args.posts_count is None:
            print("NOTE: pass --posts-count N so the next run can tell it was posted.")
        for f, why in needs_film:
            print("Still needs you: %s (%s)" % (f["id"], why))
        return

    env = load_env()
    maybe_refresh_token(env)

    if args.dry_run:
        cap = caption_for(item)
        print("DRY RUN — would publish '%s' (%s)" % (item["id"], item["type"]))
        print("  media: %s" % (item.get("video_url") or ", ".join(item.get("images", []))))
        print("  caption (%d chars): %s" % (len(cap or ""), (cap or "")[:200]))
        return

    container = build_container(item, env)
    res = api("POST", "%s/media_publish" % env["IG_USER_ID"],
              {"creation_id": container}, env)
    media_id = res.get("id")

    now = datetime.now(timezone.utc).replace(microsecond=0).isoformat()
    item["published"] = True
    item["published_at"] = now
    item["media_id"] = media_id
    write_json(QUEUE, queue)
    state["last_published_utc"] = now
    state["last_media_id"] = media_id
    write_json(STATE, state)

    print("PUBLISHED %s (%s) -> media_id %s" % (item["id"], item["type"], media_id))
    print("Remaining in queue: %d" % (remaining - 1))
    for f, why in needs_film:
        print("Still needs you: %s (%s)" % (f["id"], why))


if __name__ == "__main__":
    main()
