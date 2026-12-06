import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isJourneyType } from "@/lib/journeyShared";
import JourneyQuiz from "./JourneyQuiz";

// Same quiz as /careers, so it is never indexed (see journey/layout.tsx) and
// points search engines at the original.
export const metadata: Metadata = {
  title: "Career Journey Quiz",
  alternates: { canonical: "/careers" },
};

export default function JourneyQuizPage({
  searchParams,
}: {
  searchParams: { type?: string };
}) {
  const type = searchParams.type;
  if (!isJourneyType(type)) redirect("/journey/start");
  return <JourneyQuiz type={type} />;
}
