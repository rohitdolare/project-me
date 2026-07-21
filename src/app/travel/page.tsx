import type { Metadata } from "next";
import { TravelRoom } from "@/components/travel/TravelRoom";

export const metadata: Metadata = {
  title: "Atlas",
};

export default function TravelPage() {
  return <TravelRoom />;
}
