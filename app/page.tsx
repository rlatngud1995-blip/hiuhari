import type { Metadata } from "next";
import Link from "next/link";
import HomeClient from "./components/HomeClient";
import { REGIONS } from "../lib/area-regions";
import { ADDRESS, BRAND, PHONE_VIEW, SITE, designerSchema, faqSchema, jsonLd, salonSchema } from "../lib/site";
import "./home-info.css";

export const metadata: Metadata = { alternates: { canonical: SITE } };

const FAQ: [string, string][] = [
  ["하이유헤어 청당점은 어디에 있나요?", `${ADDRESS}입니다. 지도 앱에서 하이유헤어 청당점을 검색하면 바로 찾을 수 있습니다.`],
  ["어떤 시술을 받을 수 있나요?", "여성 커트와 레이어드컷, 빌드펌, 물결펌, 여자 염색, 웨딩염색을 상담합니다."],
  ["예약은 어떻게 하나요?", `네이버 예약에서 이해린 디자이너의 빈 시간을 고르시면 됩니다. 전화와 문자는 ${PHONE_VIEW}로 받습니다.`],
  ["첫 방문 혜택이 있나요?", "첫 방문 고객 40% 할인을 안내하고 있습니다. 적용 시술과 중복 할인 여부는 예약 전에 확인해 주세요."],
  ["누가 시술하나요?", "이해린 디자이너가 상담부터 시술까지 맡습니다. 헤어 국가자격과 퍼스널컬러 컨설턴트 자격이 있고 전국미용경연대회 펌 부문 은상을 받았습니다."],
];

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: BRAND, inLanguage: "ko-KR" },
      salonSchema,
      designerSchema,
      faqSchema(FAQ),
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <HomeClient>
        <section className="hi-info">
          <div className="hu-container">
            <h2>천안 청당동 미용실, 자주 묻는 질문</h2>
            <dl>
              {FAQ.map(([q, a]) => (
                <div key={q}><dt>{q}</dt><dd>{a}</dd></div>
              ))}
            </dl>
            <h2>지역별 헤어 안내</h2>
            <ul>
              {Object.entries(REGIONS).map(([slug, r]) => (
                <li key={slug}><Link href={`/area/${slug}`}>{r.name}</Link></li>
              ))}
            </ul>
          </div>
        </section>
      </HomeClient>
    </>
  );
}
