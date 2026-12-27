/* 지역 안내 글 한 편의 형식 */
export type Article = {
  /** 검색 제목 */ t: string;
  /** 검색 설명 */ d: string;
  /** 본문 큰 제목 */ h: string;
  /** 한 줄 답변 (검색·AI 답변용 요약) */ a: string;
  /** 소제목과 본문 */ s: [string, string][];
  /** 질문과 답 */ q: [string, string][];
};
