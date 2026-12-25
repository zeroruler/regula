---
name: "보색"
order: 12
topic: "색"
equation: "h₂ = h₁ + 180°"
meaning: "색상환에서 정반대에 있는 색. 대비가 가장 강해서 강조 한 점에 쓰고, 면적을 같게 나누면 서로 싸운다."
source: "Johannes Itten, 『The Art of Color』 · 색상환의 보색 대비"
refs: []
demo: true
examples:
  - kind: good
    cap: "파랑이 넓게 깔리고 주황은 한 점. 반대색이라 작아도 먼저 보인다."
    html: |
      <div style="background:#1F4E79;color:#fff;padding:20px;border-radius:6px" class="st"><h5>여름밤 물놀이</h5><p style="color:#d5e2ee">7월 20일부터 밤 10시까지 문을 열어요.</p><span class="b" style="background:#F2994A;border-color:#F2994A;color:#1b1b1b;align-self:flex-start">표 사기</span></div>
  - kind: bad
    cap: "반대색을 반반으로, 게다가 글자와 바탕으로 붙였다. 경계가 떨려 보여 읽기 힘들다."
    html: |
      <div style="background:#E8590C;padding:20px;border-radius:6px" class="st"><h5 style="color:#1C7ED6">여름밤 물놀이</h5><p style="color:#1C7ED6">7월 20일부터 밤 10시까지 문을 열어요.</p><span class="b" style="background:#1C7ED6;border-color:#1C7ED6;color:#E8590C;align-self:flex-start">표 사기</span></div>
---

## 왜 필요한가

색상환에서 마주 보는 두 색은 서로를 가장 또렷하게 만든다. 그래서 넓은 면의 반대색은 아주 작게 써도 눈에 든다. 같은 까닭으로 두 색을 비슷한 넓이로 맞대면 서로 밀어내며 피곤해진다.

## 이렇게 쓴다

- 주조색을 먼저 정하고, 반대색은 **버튼 하나, 숫자 하나**에만 쓴다.
- 둘 가운데 하나는 채도나 명도를 낮춘다. 진한 남색에 밝은 주황처럼 밝기까지 다르면 훨씬 편하다.
- 글자색과 바탕색으로 바로 겹치지 않는다. 사이에 흰색이나 검정을 둔다.

## 흔한 실수

- 빨강과 초록을 "좋음 · 나쁨"으로만 나눈다. 적록 색각인 사람에게는 비슷한 갈색으로 보일 수 있으니 글자나 아이콘을 붙인다.
- 화면에서 각도 180°만 믿는다. 색상환의 종류(HSL · OKLCH)에 따라 반대편 색이 조금씩 다르니 눈으로 한 번 더 고른다.

## 코드

```css
:root { --main: oklch(0.42 0.09 250); --point: oklch(0.76 0.14 70); /* 250 − 180 */ }
```
