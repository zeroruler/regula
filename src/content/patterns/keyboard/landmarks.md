---
name: "랜드마크"
en: "Landmarks"
category: "키보드와 구조"
shown: 2
use_when: "머리말 · 메뉴 · 본문 · 꼬리말처럼 화면에서 덩어리로 보이는 영역을 header · nav · main · footer 같은 요소(랜드마크)로 표시하고, 페이지의 모든 내용을 어느 영역 안에 둔다. 보조 기술 사용자는 영역 사이를 바로 옮겨 다니며 되풀이되는 메뉴를 건너뛴다."
avoid_when: "같은 종류의 영역이 둘 이상인데 이름 없이 두는 것(메뉴가 둘이면 \"주 메뉴\" · \"바닥 메뉴\"처럼 aria-label로 구별). 랜드마크는 제목 · 목록 같은 구조 표시를 대신하지 않고 더하는 것이다."
fits: "화면 낭독기의 영역 목록이나 접근성 검사 도구로 영역 이름을 훑어본다"
confused_with: "건너뛰기 링크: 랜드마크는 보조 기술이 영역 사이를 뛰는 길이고, 건너뛰기 링크는 키보드만 쓰는 사람도 보이는 링크로 같은 일을 하게 한다. 둘 다 둔다"
source: "WCAG 2.2 1.3.1 Info and Relationships (A) · 2.4.1 Bypass Blocks (A) · Technique ARIA11"
refs: ["wcag-22"]
mock: "<div class=\"kblm\"><span>header</span></div><div class=\"kblm-row\"><div class=\"kblm\"><span>nav</span></div><div class=\"kblm main\"><span>main</span></div></div><div class=\"kblm\"><span>footer</span></div>"
examples:
  - kind: good
    cap: "큰 덩어리마다 이름표가 있다. 화면 낭독기로 본문에 한 번에 간다."
    html: |
      <div class="st" style="gap:6px;font-size:12.5px;font-family:var(--mono)"><div style="border:1.5px solid var(--ink);padding:8px 10px">header</div><div style="border:1.5px solid var(--ink);padding:8px 10px">nav <small>"주 메뉴"</small></div><div style="display:grid;grid-template-columns:2fr 1fr;gap:6px"><div style="border:2.5px solid var(--ink);padding:26px 10px">main</div><div style="border:1.5px solid var(--ink);padding:26px 10px">aside</div></div><div style="border:1.5px solid var(--ink);padding:8px 10px">footer</div></div>
  - kind: bad
    cap: "보기에는 똑같지만 모두 div. 낭독기에는 벽도 문도 없는 한 방이다."
    html: |
      <div class="st" style="gap:6px;font-size:12.5px;font-family:var(--mono);color:var(--ink-3)"><div style="border:1.5px dashed var(--ink-3);padding:8px 10px">div.header</div><div style="border:1.5px dashed var(--ink-3);padding:8px 10px">div.nav</div><div style="display:grid;grid-template-columns:2fr 1fr;gap:6px"><div style="border:1.5px dashed var(--ink-3);padding:26px 10px">div.main</div><div style="border:1.5px dashed var(--ink-3);padding:26px 10px">div.side</div></div><div style="border:1.5px dashed var(--ink-3);padding:8px 10px">div.footer</div></div>
---

## 왜 필요한가

눈으로 보는 사람은 메뉴를 건너뛰고 바로 본문을 본다. 화면 낭독기를 쓰는 사람에게는 이 이름표가 그 일을 해 준다. 단축키 하나로 "다음 영역", "본문"으로 뛴다. 태그 이름만 바꾸면 되는 일이라 가장 값싼 개선이다.

## 이렇게 쓴다

- `main`은 페이지에 하나. 그 페이지만의 내용이 들어간다.
- `nav`는 주요 메뉴에. 링크 몇 개마다 달지 않는다.
- 같은 종류가 둘이면 이름을 붙인다. `aria-label="주 메뉴"`, `"바닥 메뉴"`. "메뉴"라는 말은 낭독기가 읽어 주기도 하니 겹쳐도 짧게.
- 모든 내용이 어느 한 영역 안에 들게 한다.
- 찾기는 `<search>`나 `role="search"`로.

## 흔한 실수

- 영역이 열다섯 개다. 많으면 목록이 되어 다시 헤맨다.
- `<section>`에 이름이 없다. 이름 없는 구역은 영역으로 잡히지 않는다.

## 코드

```html
<header>…</header>
<nav aria-label="주 메뉴">…</nav>
<main id="main">…</main>
<footer>…</footer>
```
