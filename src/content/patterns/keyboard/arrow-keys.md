---
name: "묶음 안 화살표 이동"
en: "Arrow keys within a group"
category: "키보드와 구조"
shown: 5
use_when: "탭 · 툴바 · 라디오 묶음 · 메뉴처럼 여러 항목이 한 덩어리인 부품. Tab은 묶음에 한 번만 들르고, 묶음 안에서는 화살표로 움직인다. 다시 Tab을 누르면 묶음 밖 다음 부품으로. 항목이 많아도 Tab 횟수가 늘지 않는다."
avoid_when: "링크 목록처럼 항목마다 다른 곳으로 가는 경우 — 그때는 하나하나 Tab으로 들른다. 화살표로 도는 묶음이라면 라디오 묶음 · 탭처럼 사람들이 이미 아는 부품과 같은 키로 움직이게."
fits: "Tab으로 묶음에 들어가 화살표로 돌고, Tab 한 번에 묶음 밖으로 나가는지 본다"
confused_with: "포커스 순서: 순서는 Tab이 부품 사이를 도는 차례이고, 화살표 이동은 한 부품 안에서 도는 방법이다"
source: "W3C WAI-ARIA APG 「Developing a Keyboard Interface」 · WCAG 2.2 2.1.1 Keyboard (A)"
refs: ["wcag-22"]
mock: "<div class=\"kbbar\"><i class=\"on\"></i><i></i><i></i><i></i><i></i></div><div class=\"kbkeys\"><span>Tab</span> 묶음 사이</div><div class=\"kbkeys\"><span>← →</span> 묶음 안</div><div class=\"ln\" style=\"margin-top:10px\"></div><div class=\"ln\" style=\"width:70%\"></div>"
examples:
  - kind: good
    cap: "Tab은 묶음에 한 번만 들른다. 안에서는 화살표로 움직인다."
    html: |
      <div class="st"><div class="rw" style="gap:6px"><span class="cp" style="outline:3px solid var(--mark);outline-offset:2px"><b>설명</b></span><span class="cp">크기</span><span class="cp">후기</span><small>← → 로 옮김</small></div><div class="rw"><small>Tab</small><span>→</span><span class="cp">다음 부품</span></div></div>
  - kind: bad
    cap: "색 스물네 개를 Tab으로 하나씩. 그다음 버튼까지 스물네 번 누른다."
    html: |
      <div class="st"><div style="display:grid;grid-template-columns:repeat(8,1fr);gap:5px;font-size:10px;text-align:center"><span class="lb">1</span><span class="lb">2</span><span class="lb">3</span><span class="lb">4</span><span class="lb">5</span><span class="lb">6</span><span class="lb">7</span><span class="lb">8</span><span class="lb">9</span><span class="lb">10</span><span class="lb">11</span><span class="lb">12</span><span class="lb">13</span><span class="lb">14</span><span class="lb">15</span><span class="lb">16</span><span class="lb">17</span><span class="lb">18</span><span class="lb">19</span><span class="lb">20</span><span class="lb">21</span><span class="lb">22</span><span class="lb">23</span><span class="lb">24</span></div><span class="b" style="align-self:flex-start">다음 (25번째)</span></div>
---

## 왜 필요한가

Tab은 부품에서 부품으로, 화살표는 부품 안에서. 운영체제의 프로그램이 오래전부터 이렇게 움직였고 키보드를 쓰는 사람은 이미 안다. 라디오 묶음을 눌러 보면 바로 알 수 있다.

## 어디에 쓰나

- 탭, 라디오, 메뉴, 도구 막대, 색 고르기, 달력, 나무 모양 목록.
- **링크 목록에는 쓰지 않는다.** 저마다 다른 곳으로 가는 것은 하나씩 Tab으로 들른다.

## 이렇게 만든다

- 묶음에서 지금 것만 `tabindex="0"`, 나머지는 `-1`. 화살표를 누르면 이 자리를 옮긴다.
- 끝에서 더 가면 처음으로 돈다. Home과 End는 처음과 끝으로.
- 다시 돌아왔을 때 마지막에 있던 것에 들른다.
- 라디오는 브라우저가 다 해 준다. 되도록 `<input type="radio">`를 쓴다.

## 코드

```js
tabs.addEventListener('keydown', (e) => {
  const list = [...tabs.querySelectorAll('[role=tab]')], i = list.indexOf(document.activeElement);
  const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (!step) return;
  const next = list[(i + step + list.length) % list.length];
  list.forEach((t) => (t.tabIndex = t === next ? 0 : -1));
  next.focus();
});
```
