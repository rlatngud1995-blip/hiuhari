/* 매장 기본 정보 — 주소·전화가 바뀌면 여기부터 고치세요 */
export const SITE = "https://www.hiuhair.com";
export const BRAND = "하이유헤어 청당점";
export const DESIGNER = "이해린 디자이너";
export const ADDRESS = "충남 천안시 동남구 청수4로 16, 2층 201호";
export const PHONE = "01023277653";
export const PHONE_VIEW = "010-2327-7653";
export const BOOKING =
  "https://m.booking.naver.com/booking/13/bizes/728358/items/7484787?area=pll&lang=ko&theme=place";
export const INSTAGRAM = "https://www.instagram.com/hiu_haerin/";
export const MAP = "https://map.naver.com/p/search/" + encodeURIComponent("하이유헤어 청당점");
/** 글을 크게 고쳤을 때만 바꾸세요 (사이트맵 수정일) */
export const UPDATED = "2026-12-27";

export const SALON_ID = `${SITE}/#salon`;
export const DESIGNER_ID = `${SITE}/designer#haerin`;

export type ServiceSlug =
  | "womens-hair" | "womens-cut" | "layered-cut" | "build-perm" | "wave-perm" | "color" | "wedding-color";

export const SERVICE_INFO: Record<ServiceSlug, { name: string; img: string; alt: string; hair: string }> = {
  "womens-hair": { name: "여자머리", img: "/IMG_1444.jpeg", alt: "이해린 디자이너 레이어드 빌드펌 스타일 사진", hair: "/hair" },
  "womens-cut": { name: "여성 커트", img: "/IMG_1427.jpeg", alt: "이해린 디자이너 하이레이어드컷 C컬 스타일 사진", hair: "/hair/layered-cut" },
  "layered-cut": { name: "레이어드컷", img: "/IMG_1427.jpeg", alt: "하이레이어드컷 C컬 스타일 사진", hair: "/hair/layered-cut" },
  "build-perm": { name: "빌드펌", img: "/IMG_1424.jpeg", alt: "매트브라운 빌드펌 스타일 사진", hair: "/hair/build-perm" },
  "wave-perm": { name: "물결펌", img: "/IMG_1423.jpeg", alt: "밀크브라운 물결펌 스타일 사진", hair: "/hair/wave-perm" },
  color: { name: "여자 염색", img: "/IMG_1425.jpeg", alt: "베이지브라운 염색 스타일 사진", hair: "/hair/color" },
  "wedding-color": { name: "웨딩염색", img: "/IMG_1475.jpeg", alt: "웨딩 헤어 컬러 분위기 참고 이미지", hair: "/hair/wedding-color" },
};

export const jsonLd = (data: unknown) => ({
  __html: JSON.stringify(data).replace(/</g, "\\u003c"),
});

export const salonSchema = {
  "@type": "HairSalon",
  "@id": SALON_ID,
  name: BRAND,
  alternateName: ["HI U HAIR", "하이유헤어"],
  url: SITE,
  image: [`${SITE}/IMG_1424.jpeg`, `${SITE}/IMG_1427.jpeg`, `${SITE}/IMG_1443.jpeg`],
  logo: `${SITE}/46CDE87F-AF98-43B2-8707-1E1C400F19AC.png`,
  telephone: "+82-10-2327-7653",
  address: {
    "@type": "PostalAddress",
    addressCountry: "KR",
    addressRegion: "충청남도",
    addressLocality: "천안시 동남구",
    streetAddress: "청수4로 16, 2층 201호",
  },
  hasMap: MAP,
  sameAs: [INSTAGRAM],
  areaServed: ["충청남도 천안시", "충청남도 아산시"],
  employee: { "@id": DESIGNER_ID },
  potentialAction: { "@type": "ReserveAction", target: BOOKING },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "여성 헤어 시술",
    itemListElement: (["layered-cut", "build-perm", "wave-perm", "color", "wedding-color"] as const).map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: SERVICE_INFO[s].name, url: `${SITE}/hair/${s}` },
    })),
  },
};

export const designerSchema = {
  "@type": "Person",
  "@id": DESIGNER_ID,
  name: "이해린",
  jobTitle: "헤어 디자이너",
  image: `${SITE}/IMG_1443.jpeg`,
  url: `${SITE}/designer`,
  worksFor: { "@id": SALON_ID },
  alumniOf: { "@type": "CollegeOrUniversity", name: "유원대학교 뷰티케어학과" },
  hasCredential: [
    "미용 종합면허증", "헤어 국가자격증", "메이크업 국가자격증", "Trichologist 자격증", "Personal Color Consultant 자격증",
  ].map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
  award: [
    "전국미용경연대회 Permanent 은상", "전국미용경연대회 Haircolor 동상",
    "전국미용경진대회 Hair design perm 우수상", "맛과멋창의력경진대회 Permanent 은상",
  ],
  sameAs: [INSTAGRAM],
};

export const faqSchema = (q: [string, string][]) => ({
  "@type": "FAQPage",
  mainEntity: q.map(([name, text]) => ({
    "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text },
  })),
});

export const crumbSchema = (items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem", position: i + 1, name, item: SITE + path,
  })),
});
