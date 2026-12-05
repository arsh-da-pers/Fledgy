// The Journey's sign-in email. Same branded shell and same transport as every
// other Fledgy mail (autoReply.ts / notify.ts): plain fetch to Resend, no SDK.
//
// The link opens /journey/verify, a page with a button, instead of an API
// endpoint that signs in on GET. Mail scanners (Outlook Safe Links, corporate
// gateways) fetch every link in an email, and a GET that spent the one-time
// token would sign the scanner in and leave the person with a dead link.

import { sendEmail } from "@/lib/notify";
import { shell, p } from "@/lib/autoReply";

const TEAL = "#1C6B63";

export async function sendJourneyLink(
  email: string,
  link: string,
  purpose: "save" | "signin"
): Promise<boolean> {
  const subject =
    purpose === "save" ? "Confirm and save your Fledgy Journey" : "Your Fledgy sign-in link";
  const lead =
    purpose === "save"
      ? "Tap the button to save your Career DNA and the directions you picked. Next time, you'll pick up exactly where you left off."
      : "Tap the button to sign in and pick up your Journey where you left it.";

  const text = [
    "Hi,",
    "",
    lead,
    "",
    link,
    "",
    "The link works once and expires in 30 minutes. No password, ever.",
    "If you didn't ask for this, ignore it. Nothing happens without the link.",
    "",
    "— Fledgy",
    "fledgy.guide",
  ].join("\n");

  const html = shell(
    purpose === "save" ? "Save your Journey" : "Sign in to Fledgy",
    [
      p("Hi,"),
      p(lead),
      `<p style="margin:20px 0 22px;"><a href="${link}" style="display:inline-block;background:${TEAL};color:#ffffff;text-decoration:none;font-weight:700;font-size:15px;padding:12px 22px;border-radius:10px;">${
        purpose === "save" ? "Save my Journey" : "Sign in"
      }</a></p>`,
      p("The link works once and expires in 30 minutes. No password, ever."),
      p("If you didn't ask for this, ignore it. Nothing happens without the link."),
    ].join("\n")
  );

  return sendEmail({ to: email, subject, text, html, replyTo: "hello@fledgy.guide" });
}
