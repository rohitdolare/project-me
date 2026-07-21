import { getChessPulse } from "@/lib/chess";
import { PortalHero } from "@/components/portal/PortalHero";

export default async function HomePage() {
  const chess = await getChessPulse();
  return <PortalHero chess={chess} />;
}
