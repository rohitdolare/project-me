import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Growth",
};

export default function BecomingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
