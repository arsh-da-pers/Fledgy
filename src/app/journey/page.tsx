import type { Metadata } from "next";
import JourneyHome from "./JourneyHome";

export const metadata: Metadata = {
  title: "My Fledgy · Sign in",
};

export default function JourneyPage() {
  return <JourneyHome />;
}
