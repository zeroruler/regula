---
name: "열 너비"
order: 24
topic: "그리드"
equation: "col = (W − 2·margin − (n − 1)·gutter) / n"
meaning: "화면 너비에서 양쪽 마진과 거터를 뺀 나머지를 열 수로 나눈다. 정하는 값은 열 수·거터·마진 셋이고, 열 너비는 결과로 따라온다. 블록 폭은 s열 = s·col + (s − 1)·gutter."
source: "Material Design 「Responsive layout grid」(열 · 거터 · 마진 구성)"
refs: ["material-design-3"]
demo: true
examples:
  - kind: show
    cap: "1200에서 양쪽 24를 빼고, 거터 24가 11개. 남은 888을 12로 나누면 한 칸은 74다."
    html: |
      <div class="st"><div style="display:grid;grid-template-columns:repeat(12,1fr);gap:7px;padding:0 9px;border:1.5px solid var(--ink)"><i style="height:90px;background:var(--rule)"></i><i style="height:90px;background:var(--rule)"></i><i style="height:90px;background:var(--rule)"></i><i style="height:90px;background:var(--rule)"></i><i style="height:90px;background:var(--rule)"></i><i style="height:90px;background:var(--rule)"></i><i style="height:90px;background:var(--rule)"></i><i style="height:90px;background:var(--rule)"></i><i style="height:90px;background:var(--rule)"></i><i style="height:90px;background:var(--rule)"></i><i style="height:90px;background:var(--rule)"></i><i style="height:90px;background:var(--rule)"></i></div><p style="font-family:var(--mono);font-size:12.5px">(1200 − 2·24 − 11·24) / 12 = 74px</p><p style="font-family:var(--mono);font-size:12.5px">4칸 = 4·74 + 3·24 = 368px</p></div>
---

## 왜 필요한가

시안에서 "카드 폭 368px"이 어디서 나왔는지 알면 화면이 바뀌어도 다시 계산할 수 있다. 정하는 것은 열 수, 거터, 마진 셋이다. 열 너비는 결과이지 고르는 값이 아니다.

## 이렇게 쓴다

- 최대 폭을 먼저 정한다. 1200이나 1280이 흔하고, 그보다 넓은 화면에서는 가운데에 둔다.
- 마진은 거터와 같거나 조금 넓게 둔다. 양 끝이 답답하지 않다.
- 코드에서는 직접 계산하지 않는다. `1fr`이 나머지를 똑같이 나눠 준다.

## 흔한 실수

- 카드에 `width: 368px`을 적는다. 화면이 조금만 좁아져도 넘친다.
- 퍼센트로 나누고 거터를 빼지 않는다. 33.3% 셋에 간격을 더하면 100%를 넘는다.
- `1fr` 칸 안의 긴 글자나 이미지가 칸을 밀어낸다. `minmax(0, 1fr)`로 막는다.

## 코드

```css
.page { max-width: 1200px; margin-inline: auto; padding-inline: 24px; }
.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
```
