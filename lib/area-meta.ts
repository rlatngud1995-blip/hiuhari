import type { Metadata } from "next";
import type { Article } from "./area-types";
import { BRAND, SITE } from "./site";

export function articleMeta(a: Article, path: string, image: { src: string; alt: string }): Metadata {
  const url = SITE + path;
  return {
    title: { absolute: a.t },
    description: a.d,
    keywords: null,
    alternates: { canonical: url },
    openGraph: {
      title: a.t, description: a.d, url, siteName: BRAND, type: "article", locale: "ko_KR",
      images: [{ url: SITE + image.src, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title: a.t, description: a.d, images: [SITE + image.src] },
  };
}
