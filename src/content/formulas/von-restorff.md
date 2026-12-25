---
name: "폰 레스토프 효과"
order: 50
topic: "심리와 편향"
equation: "비슷한 것들 속 하나만 다름 → 그 하나를 기억"
meaning: "서로 비슷한 항목 사이에 하나만 다르게 두면 그 하나가 더 잘 기억된다(고립 효과). 다만 폰 레스토프가 보인 것은 '눈에 띄게 만들기'만이 아니라, 나머지가 서로 비슷해야 차이가 힘을 가진다는 점이다. 모두가 저마다 다르면 아무것도 고립되지 않는다."
source: "Hedwig von Restorff, 「Über die Wirkung von Bereichsbildungen im Spurenfeld」 (Psychologische Forschung 18, 1933) · R. Reed Hunt, 「The subtlety of distinctiveness: What von Restorff really did」 (Psychonomic Bulletin & Review, 1995)"
refs: ["laws-of-ux"]
note: "정직하게: 강조는 화면에서 가장 중요한 것 하나에만. 광고를 본문 버튼처럼 꾸미거나, 사용자에게 불리한 선택지만 흐리게 만드는 데 쓰지 않는다. 색만으로 다르게 하지 말고 모양 · 글자로도 구별한다(색에만 기대지 않기)."
web: "요금제 카드 셋 중 추천 하나만 테두리 · 배지로 다르게 두고, 나머지는 같은 모양을 지킨다. 조형의 율동에서 본 \"하나만 다르게\"와 같은 원리다."
demo: false
examples:
  - kind: good
    cap: "셋 가운데 하나만 다르다. 고르지 않아도 어디를 권하는지 안다."
    html: |
      <div class="g3" style="text-align:center;align-items:center"><div class="cd cr" style="padding:14px 6px"><small>한 달</small><b>10,000</b></div><div class="cd cr" style="padding:22px 6px;border:2.5px solid var(--ink)"><span class="lb on">가장 쌈</span><small>한 해</small><b>8,000</b></div><div class="cd cr" style="padding:14px 6px"><small>석 달</small><b>9,000</b></div></div>
  - kind: bad
    cap: "셋이 저마다 튄다. 모두 다르면 아무것도 다르지 않다."
    html: |
      <div class="g3" style="text-align:center;align-items:center"><div class="cd cr" style="padding:14px 6px;background:var(--mark);color:var(--mark-ink)"><b>HOT</b><b>10,000</b></div><div class="cd cr" style="padding:18px 6px;border:3px dashed var(--error)"><b class="e">BEST</b><b>8,000</b></div><div class="cd cr" style="padding:14px 6px;background:var(--ink);color:var(--paper);rotate:-3deg"><b>NEW</b><b>9,000</b></div></div>
---

## 왜 그런가

까만 돌 사이의 흰 돌은 찾지 않아도 보인다. 힘은 흰 돌이 아니라 **나머지가 모두 까맣다**는 데서 나온다. 그래서 하나를 강조하는 일의 대부분은 나머지를 똑같이 맞추는 일이다.

## 이렇게 쓴다

- 화면에서 하나만 기억하게 한다면 무엇인지 먼저 정한다.
- 나머지의 크기, 색, 모양을 통일한다.
- 강조한 것은 색, 크기, 테두리 가운데 **한두 가지만** 다르게.
- 색만으로 다르게 하지 않는다. 글자("추천")나 크기도 함께.

## 흔한 실수

- 강조할 것을 하나씩 더한다. 부서마다 하나씩이면 다섯이 된다.
- 너무 튀어서 광고로 보인다. 사람들은 광고처럼 생긴 것을 건너뛴다.
- 사용자에게 불리한 쪽을 흐리게 해서 유리한 쪽을 튀게 한다. 거절 버튼을 회색 글씨로 만드는 식이다.
