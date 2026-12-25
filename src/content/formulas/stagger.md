---
name: "순차 등장"
order: 54
topic: "움직임"
equation: "i번째 지연 = i × 20–50ms  (전체 ≤ 약 0.5초)"
meaning: "목록 항목이 한꺼번에가 아니라 조금씩 늦게 차례로 나타납니다. 눈이 위에서 아래로 읽는 순서를 따라가고, 많은 항목이 한 덩어리로 터지는 느낌을 줄여 줘요."
note: "UI에서: 처음 불러온 목록, 펼친 메뉴. 항목이 많으면 앞의 몇 개만 늦추고 나머지는 한 번에 — 마지막 항목을 1초씩 기다리게 하지 않는다."
source: "Material Design 3 Motion (easing · duration) · Nielsen Norman Group 「Executing UX Animations: Duration and Motion Characteristics」"
refs: ["material-design-3", "nngroup"]
demo: true
examples:
  - kind: good
    cap: "40ms씩 늦게 차례로. 위에서 아래로 읽는 순서를 눈이 따라간다."
    html: |
      <div class="st" style="gap:8px"><div class="cd mv" style="padding:9px 12px;--t:translateY(14px);--o:0;--d:320ms;--w:0ms">월요일 · 수영</div><div class="cd mv" style="padding:9px 12px;--t:translateY(14px);--o:0;--d:320ms;--w:40ms">화요일 · 쉼</div><div class="cd mv" style="padding:9px 12px;--t:translateY(14px);--o:0;--d:320ms;--w:80ms">수요일 · 근력</div><div class="cd mv" style="padding:9px 12px;--t:translateY(14px);--o:0;--d:320ms;--w:120ms">목요일 · 달리기</div></div>
  - kind: bad
    cap: "한 줄에 0.4초씩. 마지막 줄을 읽으려면 2초를 기다린다."
    html: |
      <div class="st" style="gap:8px"><div class="cd mv" style="padding:9px 12px;--t:translateX(-60px);--o:0;--d:600ms;--w:0ms">월요일 · 수영</div><div class="cd mv" style="padding:9px 12px;--t:translateX(-60px);--o:0;--d:600ms;--w:400ms">화요일 · 쉼</div><div class="cd mv" style="padding:9px 12px;--t:translateX(-60px);--o:0;--d:600ms;--w:800ms">수요일 · 근력</div><div class="cd mv" style="padding:9px 12px;--t:translateX(-60px);--o:0;--d:600ms;--w:1200ms">목요일 · 달리기</div></div>
---

## 왜 필요한가

여러 개가 한꺼번에 나타나면 어디부터 볼지 모른다. 아주 조금씩만 어긋나게 하면 첫 줄부터 눈이 따라가고, 여러 개가 아니라 하나의 흐름처럼 느껴진다.

## 이렇게 쓴다

- 간격은 20–50ms, 전체는 0.5초 안. 줄이 많으면 간격을 줄이거나 **앞의 대여섯 개에만** 준다.
- 움직이는 거리는 8–16px이면 충분하다.
- 처음 열 때 한 번만. 거르기나 정렬로 바뀔 때마다 되풀이하지 않는다.

## 흔한 실수

- 스크롤할 때마다 구역이 하나씩 날아 들어온다. 빨리 내리는 사람은 빈 화면만 본다.
- 번호가 커질수록 지연이 끝없이 늘어난다. 상한을 둔다.

## 코드

```css
.list > * { animation: rise 320ms ease-out both; animation-delay: calc(min(var(--i), 6) * 40ms); }
@keyframes rise { from { opacity: 0; transform: translateY(12px); } }
```
