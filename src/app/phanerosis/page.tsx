import { fetchPhanerosisDaily } from "@/lib/phanerosis";
import { PhanerosisEmbedClient } from "@/components/PhanerosisEmbedClient";

export const dynamic = "force-dynamic";

export default async function PhanerosisPage() {
  const daily = await fetchPhanerosisDaily();
  return <PhanerosisEmbedClient daily={daily} />;
}
