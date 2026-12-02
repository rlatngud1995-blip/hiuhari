/* =====================================
   지역 × 시술 페이지 고유 문구 (2026-12)
   같은 시술 페이지라도 동네마다 제목·설명·안내 문단이 다르게 나옵니다.
   실제 매장은 천안 동남구 청당동(청수4로 16) 한 곳입니다.
===================================== */

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
const one = <T,>(arr: readonly T[], seed: number) => arr[seed % arr.length];

/* 동네별 안내 (방문 동선·생활권, 매장 위치 기준) */
const AREA_NOTE: Record<string, string[]> = {
  cheonan: [
    "천안 어디서 오셔도 매장은 동남구 청당동 한 곳이라, 예약 시간에 맞춰 바로 시술을 시작할 수 있도록 상담 내용을 미리 받아 둡니다.",
    "천안 서북구·동남구 어느 쪽에서 오시든 예약제로 운영해 기다리는 시간을 줄이고 있습니다.",
  ],
  cheongdang: [
    "청당동은 매장이 있는 동네라 퇴근길이나 장 보러 나온 길에 들르시는 분이 많습니다.",
    "청당동 아파트 단지에서 걸어서 오시는 분들이 많아, 짧은 다듬기 커트도 편하게 예약하실 수 있습니다.",
  ],
  sinbang: [
    "신방동은 청당동과 생활권이 가까워 학교·학원 일정 사이에 시간을 맞춰 오시는 분이 많습니다.",
    "신방·통정지구에서 오시는 분들은 주말보다 평일 낮 시간을 많이 선택하십니다.",
  ],
  ssangyong: [
    "쌍용동에서 오시는 분들은 퇴근 후 저녁 시간대 예약을 많이 하셔서, 원하시는 시간을 미리 말씀해 주시면 좋습니다.",
    "쌍용동은 청당동과 같은 생활권이라 정기적으로 다듬으러 오시는 단골 손님이 많은 동네입니다.",
  ],
  buldang: [
    "불당동에서 오시는 분들은 직장 일정에 맞춰 주말 예약을 많이 하셔서, 주말은 조금 일찍 예약하시길 권합니다.",
    "불당동처럼 거리가 있는 곳에서 오실 때는 사진으로 원하는 스타일을 먼저 보내 주시면 당일 상담 시간을 줄일 수 있습니다.",
  ],
  dujeong: [
    "두정동에서 오시는 분들은 원하는 스타일 사진을 미리 보내 주시면, 방문 당일 상담을 짧게 하고 바로 시술할 수 있습니다.",
    "두정동은 대학가와 직장인이 많아 관리가 쉬운 스타일을 찾는 분들이 많습니다.",
  ],
};

const TITLE: ((r: string, s: string) => string)[] = [
  (r, s) => `${r} ${s} | 하이유헤어 청당점 이해린 디자이너`,
  (r, s) => `${r} ${s} 잘하는 곳, 하이유헤어 청당점`,
  (r, s) => `${s} — ${r}에서 가까운 하이유헤어 청당점`,
  (r, s) => `${r} ${s} 상담·예약 | 이해린 디자이너`,
  (r, s) => `하이유헤어 청당점 ${s} · ${r} 고객 안내`,
];
const DESC: ((r: string, s: string, d: string) => string)[] = [
  (r, s, d) => `${r} ${s} 상담 안내. ${d} 실제 매장은 천안 청당동 하이유헤어 청당점입니다.`,
  (r, s, d) => `${r}에서 ${s}을 알아보신다면 이해린 디자이너와 먼저 상담해 보세요. ${d}`,
  (r, s, d) => `${d} ${r} 고객님도 예약제로 편하게 방문하실 수 있습니다. 하이유헤어 청당점.`,
];

export function areaCopy(regionSlug: string, regionName: string, serviceSlug: string, serviceName: string, serviceDesc: string) {
  const s = hash(`${regionSlug}/${serviceSlug}`);
  const notes = AREA_NOTE[regionSlug] ?? AREA_NOTE.cheonan;
  const desc = one(DESC, s >>> 4)(regionName, serviceName, serviceDesc).replace(`${serviceName}을`, serviceName + (/[가-힣]$/.test(serviceName) && (serviceName.charCodeAt(serviceName.length - 1) - 0xac00) % 28 ? "을" : "를"));
  return {
    title: one(TITLE, s)(regionName, serviceName),
    description: desc.slice(0, 155),
    heading: one([`${regionName}에서 오시는 ${serviceName} 고객님께`, `${regionName} ${serviceName} 방문 안내`, `${regionName} 고객님을 위한 ${serviceName} 안내`], s >>> 8),
    paras: [one(notes, s >>> 2)],
  };
}
