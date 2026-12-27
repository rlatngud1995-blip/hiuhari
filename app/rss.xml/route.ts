import type { Article } from "../../lib/area-types";
import { REGIONS } from "../../lib/area-regions";
import { TOPICS } from "../../lib/area-topics";
import { BRAND, SITE, UPDATED } from "../../lib/site";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* 네이버 서치어드바이저 RSS 제출용 — 지역 글 전체 */
export function GET() {
  const date = new Date(`${UPDATED}T09:00:00+09:00`).toUTCString();
  const item = (a: Article, path: string) => {
    const body = [
      `<p>${esc(a.a)}</p>`,
      ...a.s.map(([h, t]) => `<h2>${esc(h)}</h2><p>${esc(t)}</p>`),
      ...a.q.map(([q, t]) => `<h3>${esc(q)}</h3><p>${esc(t)}</p>`),
    ].join("");
    return `<item><title>${esc(a.t)}</title><link>${SITE}${path}</link><guid isPermaLink="true">${SITE}${path}</guid><pubDate>${date}</pubDate><description>${esc(body)}</description></item>`;
  };
  const items = [
    ...Object.entries(REGIONS).map(([r, a]) => item(a, `/area/${r}`)),
    ...Object.entries(TOPICS).flatMap(([r, t]) =>
      Object.entries(t).map(([s, a]) => item(a, `/area/${r}/${s}`))
    ),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${BRAND}</title><link>${SITE}</link><description>천안 청당동 하이유헤어 이해린 디자이너의 커트·펌·염색 안내 글</description><language>ko</language><lastBuildDate>${date}</lastBuildDate><atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
