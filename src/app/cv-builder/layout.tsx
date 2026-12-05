import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Make My CV — Build Your First CV for Any Country",
  description:
    "No CV yet? Answer a few guided questions — education, projects, part-time work, skills, languages — and Fledgy builds your first CV in the format your target country's recruiters expect. Free blueprint for students, graduates and career switchers.",
  alternates: { canonical: "/cv-builder" },
};

export default function CvBuilderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
