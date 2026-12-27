import type { MetadataRoute } from "next";
import { REGIONS } from "../lib/area-regions";
import { TOPICS } from "../lib/area-topics";
import { SITE, UPDATED } from "../lib/site";

const HAIR = ["layered-cut", "build-perm", "wave-perm", "color", "wedding-color"];

export default function sitemap(): MetadataRoute.Sitemap {
  const item = (path: string, priority: number) => ({
    url: SITE + path, lastModified: UPDATED, changeFrequency: "monthly" as const, priority,
  });
  return [
    item("", 1),
    item("/hair", 0.9),
    ...HAIR.map((s) => item(`/hair/${s}`, 0.9)),
    item("/designer", 0.8),
    item("/reviews", 0.7),
    item("/reservation", 0.7),
    item("/area", 0.7),
    ...Object.keys(REGIONS).map((r) => item(`/area/${r}`, 0.7)),
    ...Object.entries(TOPICS).flatMap(([r, t]) => Object.keys(t).map((s) => item(`/area/${r}/${s}`, 0.6))),
  ];
}
