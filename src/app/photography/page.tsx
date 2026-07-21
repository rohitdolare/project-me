import type { Metadata } from "next";
import { PhotographyRoom } from "@/components/photography/PhotographyRoom";

export const metadata: Metadata = {
  title: "Darkroom",
};

export default function PhotographyPage() {
  return <PhotographyRoom />;
}
