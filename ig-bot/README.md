# ig-bot: Instagram publisher for @fledgy.guide

GitHub Actions runs `publish.py` daily at 15:10 UTC (19:10 Dubai), so posts go out even when the Mac is off.

- `queue.json` is the posting queue and `state.json` records the last post. Both are the source of truth; the Mac agent mirrors them.
- `captions/` holds one caption per post. The media lives in `public/ig/` and is served at fledgy.guide/ig/.
- Posting only happens while `ENABLED` exists. Without it the workflow just checks the token and the queue.
- The token is stored in the `IG_ACCESS_TOKEN` Actions secret and is never committed.

New posts are added by the Mac agent (`ship.py`), which commits media, caption and queue entry together.
