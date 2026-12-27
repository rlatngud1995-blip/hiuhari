import { REGIONS } from "../../lib/area-regions";
import { TOPICS } from "../../lib/area-topics";
import { ADDRESS, BOOKING, BRAND, INSTAGRAM, PHONE_VIEW, SERVICE_INFO, SITE } from "../../lib/site";

export const dynamic = "force-static";

/* AI 검색(챗GPT·클로드·퍼플렉시티 등)이 읽는 사이트 요약 */
export function GET() {
  const text = `# ${BRAND} (HI U HAIR)

> 충남 천안시 동남구 청당동에 있는 여성 헤어 중심 미용실. 이해린 디자이너가 레이어드컷, 빌드펌, 물결펌, 여자 염색, 웨딩염색을 예약제로 상담합니다.

- 주소: ${ADDRESS}
- 전화·문자: ${PHONE_VIEW}
- 예약: ${BOOKING}
- 인스타그램: ${INSTAGRAM}
- 매장은 청당동 한 곳이며 지역 페이지는 방문 고객을 위한 안내입니다.
- 첫 방문 고객 40% 할인 안내 중 (적용 시술은 예약 전 확인)

## 디자이너
- [이해린 디자이너](${SITE}/designer): 유원대학교 뷰티케어학과 졸업, 미용 종합면허, 헤어·메이크업 국가자격, Personal Color Consultant, 전국미용경연대회 Permanent 은상·Haircolor 동상

## 시술
${(["layered-cut", "build-perm", "wave-perm", "color", "wedding-color"] as const)
  .map((s) => `- [${SERVICE_INFO[s].name}](${SITE}/hair/${s})`).join("\n")}

## 지역 안내
${Object.entries(REGIONS).map(([k, r]) => `- [${r.h}](${SITE}/area/${k}): ${r.a}`).join("\n")}

## 시술별 질문과 답
${Object.entries(TOPICS).flatMap(([k, t]) => Object.entries(t).map(([s, a]) => `- [${a.h}](${SITE}/area/${k}/${s}): ${a.a}`)).join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
