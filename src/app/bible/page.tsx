import { getManifest } from "@/lib/bsb";
import { BibleExplorer } from "@/components/BibleExplorer";

export default function BiblePage() {
  const manifest = getManifest();
  return <BibleExplorer books={manifest.books} />;
}
