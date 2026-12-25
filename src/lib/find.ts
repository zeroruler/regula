// 찾기(브라우저). 색인은 /search.json 한 파일이고, 처음 찾을 때 한 번만 받는다.
export type Entry = {
  g: string;      // 묶음: 주제 · 항목 · 화면 · 규칙 · 도구 · 자료 · 원문 · 색 조합
  n: string;      // 이름
  e?: string;     // 다른 이름(영어 · 수식 · 주제 · 만든 곳)
  d?: string;     // 한 줄 설명
  h: string;      // 주소
  tag?: string;
  id?: string;    // 항목이면 그 아이디(홈 색인에서 강조할 때 쓴다)
  t?: string;     // 그 밖에 찾을 글(출처 · 헷갈리는 짝 · 원문 문장)
};
export type Hit = Entry & { s: number };

// 흔히 다르게 부르는 말 → Regula가 쓰는 말
const ALIAS: Record<string, string> = {
  팝업: '모달', 다이얼로그: '모달', 폰트: '글자', 햄버거: '드로어', 콤보박스: '자동완성', 셀렉트: '드롭다운', 토글: '스위치',
  슬라이더: '캐러셀', 챗봇: 'AI 화면', 여백: '간격', 컬러: '색', 애니메이션: '움직임', 폼: '입력', a11y: '접근성', 로더: '스피너',
  차트: '그래프', 도넛: '원 그래프', 파이: '원 그래프', 쿠키: '동의 배너', 업로드: '파일 올리기', 달력: '날짜 입력', 캘린더: '날짜 입력', otp: '인증번호',
  태그: '상태 태그', 바닥글: '푸터', 커닝: '자간', 행갈이: '줄바꿈', 다크모드: '다크 모드', 마이크로카피: '문구',
};
const BOOST: Record<string, number> = { 주제: 4, 항목: 3, 화면: 3, 도구: 2, 자료: 1 };
const flat = (s = '') => s.toLowerCase().replace(/\s+/g, '');

type Row = { r: Entry; n: string; e: string; d: string; t: string };
let rows: Promise<Row[]> | null = null;
export function load(url: string) {
  rows ??= fetch(url).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<Entry[]>; })
    .then((all) => all.map((r) => ({ r, n: flat(r.n), e: flat(r.e), d: flat(r.d), t: flat(r.t) })))
    .catch((err) => { rows = null; throw err; });
  return rows;
}

// 점수: 이름이 같다 100 · 이름이 그 말로 시작 80 · 이름에 있음 65 · 다른 이름 45 · 설명 25 · 그 밖의 글 12.
// 규칙은 이름이 문장이라 설명과 같게 친다. 점수 단계는 Regula가 정한 값(출처 없음).
export const NEAR = 35;
export async function search(url: string, query: string): Promise<Hit[]> {
  const all = await load(url);
  const terms = query.trim().split(/\s+/).map(flat).filter(Boolean);
  if (!terms.length) return [];
  const one = (x: Row, q: string) =>
    x.r.g === '규칙' ? (x.n.includes(q) ? 25 : x.d.includes(q) ? 12 : 0)
      : x.n === q ? 100 : x.n.startsWith(q) ? 80 : x.n.includes(q) ? 65 : x.e.includes(q) ? 45 : x.d.includes(q) ? 25 : x.t.includes(q) ? 12 : 0;
  const best = (x: Row, q: string) => {
    let s = one(x, q);
    for (const [k, v] of Object.entries(ALIAS)) if (q.includes(k)) s = Math.max(s, one(x, flat(v)) - 5);
    return s;
  };
  const whole = flat(query);
  const out: Hit[] = [];
  for (const x of all) {
    // 띄어 쓴 말은 붙인 것으로 먼저, 아니면 말마다 모두 있어야 한다
    const s = Math.max(best(x, whole), terms.length > 1 ? Math.min(...terms.map((q) => best(x, q))) : 0);
    if (s > 0) out.push({ ...x.r, s: s + (BOOST[x.r.g] ?? 0) });
  }
  return out.sort((a, b) => b.s - a.s);
}
