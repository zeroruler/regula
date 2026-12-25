---
name: "표"
en: "Data table"
category: "화면 구성"
hide: 2
use_when: "여러 항목을 가격 · 날짜 · 상태처럼 같은 속성으로 견주고, 정렬 · 거르기 · 고르기를 할 때. 관리 화면, 주문 내역, 요금 비교."
avoid_when: "열이 화면 폭을 크게 넘는데 줄일 방법이 없을 때, 항목마다 속성이 제각각일 때."
fits: "속성 3–7열 · 항목 수 많아도 됨(정렬 · 거르기와 함께)"
confused_with: "목록: 표는 열을 따라 위아래로 견주는 도구, 목록은 한 줄씩 읽어 내려가는 도구. 좁은 화면에서는 머리글을 고정하고 볼 열을 고르게 한다"
source: "Page Laubheimer, 「Data Tables: Four Major User Tasks」 (NN/g, 2022) · Amy Schade, 「Mobile Tables: Comparisons and Other Data Tables」 (NN/g, 2017)"
refs: ["nngroup"]
mock: "<div class=\"lyt\"><span class=\"h\"><b></b><b></b><b></b></span><span><b></b><b></b><b></b></span><span><b></b><b></b><b></b></span><span><b></b><b></b><b></b></span></div>"
examples:
  - kind: good
    cap: "이름은 왼쪽, 숫자는 오른쪽. 세로로 내려가며 견준다."
    html: |
      <div><table style="width:100%"><tbody><tr><th>지점</th><th style="text-align:right">방문</th><th style="text-align:right">매출 ▾</th></tr><tr><td>망원</td><td style="text-align:right">1,204</td><td style="text-align:right">8,310,000</td></tr><tr><td>성수</td><td style="text-align:right">982</td><td style="text-align:right">7,925,000</td></tr><tr><td>연희</td><td style="text-align:right">611</td><td style="text-align:right">3,140,000</td></tr></tbody></table></div>
  - kind: bad
    cap: "칸마다 선을 긋고 단위도 제각각. 어느 숫자가 큰지 눈에 안 들어온다."
    html: |
      <div><table style="width:100%;text-align:center"><tbody><tr><th style="border:1.5px solid var(--ink);text-align:center">지점</th><th style="border:1.5px solid var(--ink);text-align:center">방문</th><th style="border:1.5px solid var(--ink);text-align:center">매출</th></tr><tr><td style="border:1.5px solid var(--ink)">망원</td><td style="border:1.5px solid var(--ink)">1204명</td><td style="border:1.5px solid var(--ink)">831만</td></tr><tr><td style="border:1.5px solid var(--ink)">성수</td><td style="border:1.5px solid var(--ink)">982</td><td style="border:1.5px solid var(--ink)">7925000원</td></tr><tr><td style="border:1.5px solid var(--ink)">연희</td><td style="border:1.5px solid var(--ink)">611</td><td style="border:1.5px solid var(--ink)">314만</td></tr></tbody></table></div>
---

## 이렇게 쓴다

- 여러 항목을 **같은 기준으로 견줄 때.** 하나를 정확히 찾을 때도 표가 빠르다.
- 첫 열은 사람이 알아보는 이름. 번호나 코드가 아니다.
- 숫자는 오른쪽 맞춤, 같은 단위, 같은 소수 자리. 단위는 머리글에 한 번만.
- 선은 가로로만 옅게. 세로선은 대개 필요 없다.
- 어느 열로 줄을 세웠는지 보이고, 머리글을 눌러 바꾸게 한다.
- 길면 머리글을, 넓으면 첫 열을 고정한다.

## 좁은 화면에서는

- 중요한 두세 열만 남기고 나머지는 눌러서 보거나,
- 표만 옆으로 밀게 하고 잘린 열을 살짝 보인다. 페이지 전체가 밀리면 안 된다.
- 줄마다 카드로 바꾸는 방법은 견주기 어려워지니 하나씩 볼 때만.

## 흔한 실수

- 표를 배치용으로 쓴다.
- 빈칸으로 둔다. 0인지, 모르는 것인지, 아직인지 적는다.

## 코드

```html
<table>
  <caption>11월 지점별 매출</caption>
  <thead><tr><th scope="col">지점</th><th scope="col" aria-sort="descending">매출(원)</th></tr></thead>
  <tbody><tr><th scope="row">망원</th><td class="num">8,310,000</td></tr></tbody>
</table>
```
