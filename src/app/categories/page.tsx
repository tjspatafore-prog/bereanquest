import { getManifest } from "@/lib/bsb";
import { CategoriesClient } from "@/components/CategoriesClient";

export default function CategoriesPage() {
  const manifest = getManifest();
  const bookNames: Record<string, string> = {};
  for (const b of manifest.books) {
    bookNames[b.code] = b.name;
  }
  return <CategoriesClient bookNames={bookNames} />;
}
