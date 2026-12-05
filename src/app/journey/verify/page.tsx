import type { Metadata } from "next";
import VerifyLink from "./VerifyLink";

export const metadata: Metadata = {
  title: "Confirm your sign-in",
  // A one-time token is in the URL: never let it leak through a Referer.
  referrer: "no-referrer",
};

export default function VerifyPage({ searchParams }: { searchParams: { t?: string } }) {
  return <VerifyLink token={typeof searchParams.t === "string" ? searchParams.t : ""} />;
}
