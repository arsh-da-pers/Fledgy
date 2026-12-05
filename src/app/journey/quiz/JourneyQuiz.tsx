"use client";

import { useRouter } from "next/navigation";
import CareersQuiz, { type CareersResult } from "@/components/CareersQuiz";
import { JOURNEY_RESULT_KEY, journeyTypeInfo, type JourneyType } from "@/lib/journeyShared";

export default function JourneyQuiz({ type }: { type: JourneyType }) {
  const router = useRouter();
  const info = journeyTypeInfo(type);

  function onResult(result: CareersResult, email: string) {
    // Handed to /journey/dna for this tab only. The server already holds the
    // scores (fledgy:quiz:<email>), so nothing here is trusted for saving.
    try {
      window.sessionStorage.setItem(
        JOURNEY_RESULT_KEY,
        JSON.stringify({ type, email, result, at: Date.now() })
      );
    } catch {
      // Storage blocked: the DNA page will ask them to sign in or retake.
    }
    router.push("/journey/dna");
  }

  return (
    <CareersQuiz
      journey={{ type, audience: info.audience, label: info.label, onResult }}
    />
  );
}
