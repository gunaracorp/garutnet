// Wrapper typed untuk localities-content (mudah diimport halaman)
import { LOCALITIES, type Locality, type LocBlock } from "./localities-content";

export type { Locality, LocBlock };

export function getLocality(slug: string): Locality | undefined {
  return LOCALITIES.find((l) => l.slug === slug);
}

export function getLocalitySlugs(): string[] {
  return LOCALITIES.map((l) => l.slug);
}
