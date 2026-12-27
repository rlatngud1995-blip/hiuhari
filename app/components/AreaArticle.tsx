import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./SiteHeader";
import type { Article } from "../../lib/area-types";
import {
  ADDRESS, BOOKING, BRAND, DESIGNER, MAP, PHONE, PHONE_VIEW, SALON_ID, SITE,
  crumbSchema, faqSchema, jsonLd, salonSchema,
} from "../../lib/site";
import "../area/area.css";

export type LinkGroup = { title: string; links: [string, string][] };

export default function AreaArticle({
  article, path, crumbs, image, serviceName, place, groups,
}: {
  article: Article;
  path: string;
  /** 홈을 뺀 경로 [이름, 주소] — 마지막이 현재 페이지 */
  crumbs: [string, string][];
  image: { src: string; alt: string };
  serviceName: string;
  place: string;
  groups: LinkGroup[];
}) {
  const trail: [string, string][] = [["홈", ""], ...crumbs];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      salonSchema,
      crumbSchema(trail),
      {
        "@type": "WebPage",
        "@id": SITE + path,
        url: SITE + path,
        name: article.h,
        description: article.d,
        inLanguage: "ko-KR",
        primaryImageOfPage: SITE + image.src,
        about: { "@id": SALON_ID },
      },
      {
        "@type": "Service",
        name: serviceName,
        areaServed: place,
        provider: { "@id": SALON_ID },
      },
      faqSchema(article.q),
    ],
  };

  return (
    <div className="ar">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <SiteHeader />
      <main>
        <article className="ar-w">
          <nav className="ar-crumb" aria-label="현재 위치">
            {trail.map(([name, href], i) =>
              i === trail.length - 1 ? (
                <span key={name + i} aria-current="page">{name}</span>
              ) : (
                <Link key={name + i} href={href || "/"}>{name}</Link>
              )
            )}
          </nav>
          <h1>{article.h}</h1>
          <p className="ar-answer">{article.a}</p>
          <figure>
            <div className="ar-photo">
              <Image src={image.src} alt={image.alt} fill priority sizes="(max-width:860px) 100vw, 820px" />
            </div>
            <figcaption>{image.alt}</figcaption>
          </figure>
          <div className="ar-body">
            {article.s.map(([title, text]) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </section>
            ))}
          </div>
          <section className="ar-faq">
            <h2>자주 묻는 질문</h2>
            {article.q.map(([q, a]) => (
              <div key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </section>
        </article>

        <section className="ar-visit">
          <div className="ar-w">
            <h2>예약·위치</h2>
            <dl>
              <dt>매장</dt><dd>{BRAND} · {DESIGNER}</dd>
              <dt>주소</dt><dd>{ADDRESS}</dd>
              <dt>전화</dt><dd><a href={`tel:${PHONE}`}>{PHONE_VIEW}</a></dd>
            </dl>
            <div className="ar-btns">
              <a className="ar-btn on" href={BOOKING} target="_blank" rel="noopener noreferrer">네이버 예약</a>
              <a className="ar-btn" href={MAP} target="_blank" rel="noopener noreferrer">지도 보기</a>
            </div>
          </div>
        </section>

        <nav className="ar-w ar-more" aria-label="함께 볼 글">
          {groups.filter((g) => g.links.length).map((g) => (
            <section key={g.title}>
              <h2>{g.title}</h2>
              <ul className="ar-links">
                {g.links.map(([label, href]) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
      </main>
      <footer className="ar-foot">
        {BRAND}
        <br />
        <Link href="/">홈</Link>
        <Link href="/hair">시술 메뉴</Link>
        <Link href="/area">지역 안내</Link>
      </footer>
      <nav className="ar-bar" aria-label="빠른 상담 및 예약">
        <a href={`tel:${PHONE}`}>전화</a>
        <a href={`sms:${PHONE}`}>문자</a>
        <a href={BOOKING} target="_blank" rel="noopener noreferrer">네이버 예약</a>
      </nav>
    </div>
  );
}
