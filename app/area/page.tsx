import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import { REGIONS } from "../../lib/area-regions";
import { TOPICS } from "../../lib/area-topics";
import { ADDRESS, BRAND, SERVICE_INFO, SITE, crumbSchema, jsonLd, salonSchema, type ServiceSlug } from "../../lib/site";
import "./area.css";

const TITLE = "천안·아산 지역별 헤어 안내 | 동네마다 다른 머리 고민 답변";
const DESC =
  "청당동, 신방동, 쌍용동, 불당동, 두정동부터 아산 배방·탕정까지. 지역 페이지마다 다른 주제로 커트, 펌, 염색 고민에 답합니다.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE}/area` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}/area`, siteName: BRAND, type: "website", locale: "ko_KR", images: ["/IMG_1444.jpeg"] },
};

const GROUPS = ["천안 전체", "동남구", "서북구", "아산"] as const;

export default function AreaIndex() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      salonSchema,
      crumbSchema([["홈", ""], ["지역 안내", "/area"]]),
      {
        "@type": "ItemList",
        itemListElement: Object.entries(REGIONS).map(([slug, r], i) => ({
          "@type": "ListItem", position: i + 1, name: r.h, url: `${SITE}/area/${slug}`,
        })),
      },
    ],
  };
  return (
    <div className="ar">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <SiteHeader />
      <main className="ar-w">
        <nav className="ar-crumb" aria-label="현재 위치">
          <Link href="/">홈</Link>
          <span aria-current="page">지역 안내</span>
        </nav>
        <h1>천안·아산 지역별 헤어 안내</h1>
        <p className="ar-answer">
          천안과 아산 {Object.keys(REGIONS).length}개 지역 페이지에 서로 다른 헤어 주제를 담았습니다.
          매장은 {ADDRESS} 한 곳이며, 다른 동네에 지점이 있는 것은 아닙니다.
        </p>
        <div className="ar-more">
          {GROUPS.map((g) => (
            <section key={g}>
              <h2>{g}</h2>
              <ul className="ar-links">
                {Object.entries(REGIONS).filter(([, r]) => r.group === g).map(([slug, r]) => (
                  <li key={slug}><Link href={`/area/${slug}`}><strong>{r.name}</strong><br />{r.h}</Link></li>
                ))}
              </ul>
            </section>
          ))}
          {(Object.keys(SERVICE_INFO) as ServiceSlug[]).map((s) => (
            <section key={s}>
              <h2>{SERVICE_INFO[s].name} 글 모음</h2>
              <ul className="ar-links">
                {Object.entries(TOPICS).map(([slug, t]) => (
                  <li key={slug}><Link href={`/area/${slug}/${s}`}>{t[s].h}</Link></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <footer className="ar-foot">
        {BRAND}
        <br />
        <Link href="/">홈</Link>
        <Link href="/hair">시술 메뉴</Link>
        <Link href="/reservation">예약 안내</Link>
      </footer>
    </div>
  );
}
