# Regula

웹디자인 아카이브 — 원리 · 패턴 · 양식을 확인한 출처와 함께 모아, 누구나 공부하고 참고할 수 있게 한다. 화면 문구는 "나"가 아니라 방문자를 기준으로 쓴다("내 정리" × → "정리"). 기획은 PLAN.md, v0.1 원본은 regula.html(디자인 기준으로 보존).

**구조의 원칙: 자료의 종류(공식 · 패턴 · 도구)가 아니라 주제로 묶는다.** 한 주제는 한 곳(`/topics/<id>/`), 한 항목은 한 주소(`/items/<slug>/`). 자료가 늘어도 왼쪽 목차(전체 색인 · 화면 · 도구 · 자료실 + 주제 22곳)는 늘리지 않고 주제 안에 쌓는다.

## 명령

- `npm run dev` — 개발 서버 (http://localhost:4321)
- `npm run build` — 정적 빌드 → dist/
- `npm run sync-design-md` — VoltAgent/awesome-design-md(MIT)의 사이트별 DESIGN.md를 src/imported/design-md/에 다시 가져온다
- `npm run sync-refs` — `github:` 필드가 있는 레퍼런스의 README를 src/imported/에 다시 가져온다 (자유 라이선스만)
- `npm run sync-wcag` — WCAG 2.2 성공 기준 원문을 src/imported/w3c/에 다시 가져온다 (W3C Document License: 고치거나 번역하지 않는다)
- `npm run sync-govuk` — Regula가 출처로 쓴 GOV.UK Design System 안내 페이지를 src/imported/govuk/에 다시 가져온다 (OGL v3.0, 출처 표시 문구를 지우지 않는다)
- `npm run sync-docs` — Carbon(Apache-2.0) · Primer(MIT) 문서 저장소에서 Regula가 쓰는 페이지를 src/imported/docs/에 다시 가져온다 (둘 다 보관된 저장소 판본, 가져올 페이지는 scripts/sync-docs.mjs의 SOURCES에 적는다. Primer Typography의 토큰 표는 @primer/primitives(MIT)에서 만들고, 로그인 없이 안 열리는 그림은 그림 설명으로 바꾼다 — 출처 34차)
- `npm run measure-embeds` — `embed: true` 사이트의 폭별 페이지 높이를 재서 src/imported/measured/에 남긴다 (Playwright 필요, 레퍼런스 iframe을 사이트 길이만큼 펼치는 데 씀)
- `npm run shoot-screens` — 화면(페이지 양식) 미리보기를 찍어 public/img/screens/에 남긴다 (Playwright 필요, `npm run build` 뒤에. 화면을 더하거나 고치면 다시 돌린다)

## 콘텐츠 추가

- 공식: `src/content/formulas/<slug>.md`, 패턴: `src/content/patterns/<category>/<slug>.md`, 레퍼런스: `src/content/references/<slug>.md`
- 필드는 `src/content.config.ts` 스키마를 따른다. `source`는 필수. 예시 화면(`examples`)과 본문도 필수(아래 "항목 쓰기") — 빠지면 빌드가 멈춘다.
- 어느 주제에 놓일지는 `src/lib/topics.ts`가 정한다. 공식은 `topic`(묶음)째로 또는 `formulas`에 하나씩, 패턴은 `category`째로 들어간다. 갈 곳이 없거나 두 곳에 들어가면 빌드가 멈춘다. "사용성과 접근성" 공식은 여러 주제로 나뉘므로 반드시 `formulas`에 적는다.
- 파일 이름(slug)은 공식 · 패턴 · 다크 패턴을 통틀어 겹치면 안 된다(주소가 `/items/<slug>/`라서).
- 패턴의 `confused_with`를 "다른 패턴 이름: 차이" 꼴로 쓰면 항목 페이지에 두 목업이 나란히 놓인다. 글에 다른 항목의 이름(세 글자 이상)을 쓰면 "이어서 볼 것"에 양쪽으로 이어진다.
- 실습: 컴포넌트는 `src/demos/`, 이름과 설명은 `topics.ts`의 `demos`, 묶기는 `src/topics/<주제>.astro`에서 `<Demo id="…">`.
- 공식의 `web`은 그 원리를 웹 화면에 옮기는 한 줄. 출처의 문장이 아니라 적용 예이고, 웹과 거리가 먼 출처(그래픽·사진 이론)를 옮길 때는 꼭 붙인다.
- 공식·패턴의 `refs`에 레퍼런스 slug를 넣으면 레퍼런스 상세 페이지의 "이 자료에서 나온 것"에 자동으로 연결된다.
- 디자인 시스템 원본은 `DESIGN/<이름>/`(DESIGN.md · DESIGN.html · preview.html). 항목은 `src/content/templates/<이름>.md`에 `design: <이름>`으로 연결한다(`/systems/<이름>/`). 토큰 표는 DESIGN.md의 ```css 블록에서 빌드 때 읽고, 파일들은 `public/design/`으로 자동 복사된다(직접 고치지 말 것).
- 화면(페이지 양식, `/screens/<이름>/`): 같은 `templates`에 `kind: "페이지 양식"`. `uses`에 그 화면에 쓰인 항목의 slug를 적으면 항목 · 주제 페이지의 "쓰인 화면"에 이어진다. 미리보기는 `src/pages/previews/<이름>.astro`.
- 서체: `src/content/fonts/<이름>.md`. status는 실제로 양식에 쓴 것만 `쓰는 중`, 사용자가 눈여겨봤다고 한 것만 `눈여겨봄`.
- 출처 기록(구 기록장, 메뉴에는 없고 바닥글에 있음): `src/content/notes/<날짜>-<이름>.md` (kind: 본 것 · 메모 · 써 본 예시). `about`에 `formulas/<id>`, `patterns/<카테고리>/<id>`, `darkpatterns/<id>`, `references/<id>`, `fonts/<id>`를 넣으면 그 항목 아래 "본 곳"에 붙는다. 자료를 어디서 봤는지 남기는 용도로만 쓰고, 개인 경험 기록을 권하지 않는다. 사용자가 직접 보여 준 자료는 `본 것`으로 남길 수 있고, 사용자가 하지 않은 일을 지어내지 않는다.
- 디자인 파일 만들기(`/builder/`): 로직은 `src/lib/builder/`(spec 설정·프리셋, derive 토큰·대비 계산, files 내려받는 파일, zip, ui 화면). 서체 후보는 `src/content/fonts`에서 읽는다. 대비 기준 숫자는 원문을 확인한 WCAG 값만 쓰고, 도구가 정한 값(색 섞기·그림자 단계 등)은 파일에도 "출처 없음"이라 적는다. 기록은 `docs/source-check.md` 15차.
- 색: 견본(`/palettes/<slug>/`) `src/content/palettes/<slug>.md`(값 전체는 라이선스 원문을 확인한 자유 라이선스만, 팬톤 같은 독점 체계는 references에 색값 없이), 조합(`/topics/color/#combos`) `src/content/combos/<slug>.md`(`group`에 결 — 스키마의 `comboGroups`, `principles`에 공식 slug, 색은 `hex`+`from` 또는 양식 `token`). 조합 로직은 `src/lib/combos.ts`, 디자인 파일 만들기는 같은 데이터로 "조합에서 고르기"를 만들고 보조 색은 DESIGN.md에 `--accent-*`로만 넣는다. 기록은 `docs/source-check.md` 17 · 18차.
- 사이트 DESIGN.md(자료실, `/design-md/<이름>/`): 원문은 `src/imported/design-md/`(직접 고치지 말 것), 읽기 · 색 뽑기는 `src/lib/designmd.ts`. 각 회사의 공식 문서가 아니라 VoltAgent의 해석이라는 표시를 지우지 않는다. 기록은 `docs/source-check.md` 19차.
- 레퍼런스 `embed: true`는 iframe 안에서 실제로 열리는지 확인한 사이트에만 켠다. 이용 약관이 콘텐츠의 복제 · 전시나 자동 접근을 막는 곳은 열려도 켜지 않고 `noembed: "terms"`를 적는다(Apple HIG · 디자인 나침반 · Wanted Montage, 출처 33차). 켜거나 url을 바꾸면 `npm run measure-embeds`를 다시 돌린다(잰 값이 없거나 url이 다르면 예전처럼 상자 안에서 스크롤).
- 레퍼런스 원문 가져오기: 저장소 README는 `github:`, 그 밖의 원문은 `imported:`(지금은 `wcag22` · `govuk` · `carbon` · `primer`). 원문의 라이선스를 직접 읽고 허용될 때만 가져오며, 기록은 `docs/source-check.md` 20 · 21 · 22차. GOV.UK는 refs에 `gov-uk`를 넣고 source에 "GOV.UK Design System <페이지 이름>"을 적은 페이지를 가져오니, 새로 쓰면 `npm run sync-govuk`를 다시 돌린다.

- 규칙 표(대상 · 규칙 · 출처)는 `src/lib/rules.ts`에 key별로 적고, 어느 주제에 보일지는 `topics.ts`의 `rules`에 key를 넣는다. 줄 id(`rule-<key>-<번호>`)는 원문 쪽에서 가리키므로 순서를 함부로 바꾸지 않는다. 출처 칸 · 화면 규칙의 source에 WCAG 번호나 "GOV.UK Design System <페이지>"를 적으면 출처 줄은 원문으로 링크되고(`src/lib/cite.ts`), 레퍼런스 원문 아래 "Regula에서"에도 자동으로 붙는다(`src/lib/citedby.ts`).
- 찾기 색인은 `src/pages/search.json.ts`가 콘텐츠에서 만든다. 새 컬렉션을 더하면 여기에도 넣는다. 흔히 다르게 부르는 말은 `src/lib/find.ts`의 `ALIAS`에.

### 항목 쓰기 (공식 · 패턴 · 다크 패턴 공통)

이름과 한 줄만 있는 항목은 만들지 않는다. 방문자가 그 페이지만 보고 따라 할 수 있어야 한다.

- `examples`: `kind`(good 이렇게 · bad 이러면 곤란해요 · show 보기), `cap`(무엇을 봐야 하는지 한두 문장), `html`. 좋은 예와 나쁜 예를 짝으로 두고, **같은 내용으로 하나만 다르게** 그린다. 첫 good(또는 show)이 주제 페이지의 공식 카드 그림이 된다.
- 예시 화면은 진짜 글자가 든 흑백 화면. 색은 그 항목이 색이나 스타일을 다룰 때만. 특정 브랜드 화면을 옮기지 않고, 이름 · 값은 지어낸 것으로.
- 부품(`src/styles/site.css`의 `.ex`): 배치 `rw`(가로) `sb`(양 끝) `st`(세로) `g2` `g3` `cr`(가운데) · 틀 `pn`(휴대폰) `wn`(창) `hd` `bd` `nv` `ov`(막) `dg`(대화상자) `sh`(시트) `ts`(토스트) `cd`(카드) · 버튼 `b` + `o`(테두리) `t`(글자) `d`(위험) `w`(꽉) `x`(못 누름) · 입력 `f`(안에 b 라벨, i 칸) + `er`, `e`(오류 글) · `li`(줄) `im`(그림) `av` `cp`(칩, `on`) `lb`(태그) `bar`(글줄, `n` 진하게). 움직임은 `trk`+`bal`(공), `mv`(나타남)에 `--d` 시간 `--e` 곡선 `--t` 처음 자리 `--o` 처음 투명도 `--w` 지연 — 재생 단추는 저절로 붙는다.
- 본문(마크다운): `##` 제목 두 개 이상. 보통 왜 필요한가 → 이렇게 쓴다 → 흔한 실수 → 코드. 날마다 쓰는 우리말로 짧게, 바로 해 볼 수 있게 쓴다. 본문은 Regula가 쓴 글이라 페이지에 그렇게 밝힌다. 숫자와 연구 결과는 `source`에서 확인한 것만 쓰고, 어림이면 "쯤 · 안팎"으로 적는다.
- 실습을 항목에도 보이려면 `topics.ts`의 그 demo에 `items: ["slug"]`를 더한다. `src/topics/<주제>.astro`에서는 `{show('id') && <Demo id="id">…</Demo>}` 꼴을 지킨다.

## 규칙

- 새 자료는 주제 안에 넣는다. 메뉴나 섹션을 새로 만들지 않고, 주제를 더하거나 나누는 것은 사용자와 정한 뒤 `src/lib/topics.ts`에서 한다. 작업 기록은 `src/lib/site.ts`의 `log`에 추가한다.
- 주소를 바꾸면 `src/lib/routes.ts`에 옛 주소를 넣어 넘긴다.
- 출처를 반드시 남기고, 원문을 길게 옮기지 말고 내 말로 요약한다. 원문 전체를 가져오는 건 퍼블릭 도메인·CC0·MIT 등 자유 라이선스일 때만.
- 토큰(src/styles/tokens.css, PLAN §5)과 서체, 전체 느낌(눈금 띠 · 함렛 제목 · 모노 라벨 · 가는 선)은 바꾸지 않는다. 강조는 노란 형광펜(--mark) 하나만.
- 새 뼈대 CSS 클래스는 `rg-`로 시작한다(src/styles/site.css). 실습 · 목업의 짧은 클래스(src/styles/demos.css)와 겹치지 않게.
- 모바일 400px에서 가로 스크롤이 생기지 않아야 한다. 표와 수식만 자체 가로 스크롤 허용.
- 미니 목업은 흑백 와이어프레임. 특정 브랜드 화면을 그대로 옮기지 않는다.
