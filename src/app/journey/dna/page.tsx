import type { Metadata } from "next";
import CareerDna from "./CareerDna";

export const metadata: Metadata = {
  title: "Your Career DNA",
};

export default function CareerDnaPage() {
  return <CareerDna />;
}
