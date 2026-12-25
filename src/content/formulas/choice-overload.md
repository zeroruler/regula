---
name: "선택 과부하"
order: 46
topic: "심리와 편향"
equation: "선택지 ↑ → 비교 수고 ↑ → 고르기를 미룸"
meaning: "고를 것이 너무 많으면 고르지 않고 떠나거나, 고르고도 덜 만족합니다. 잼 24종을 진열했을 때보다 6종일 때 실제 구매가 훨씬 많았던 실험이 유명해요. 다만 50개 실험을 모은 메타분석에서는 평균 효과가 0에 가까웠고, 조건에 따라 크게 달랐어요 — 선호가 뚜렷하면 오히려 많을수록 좋기도 했습니다."
note: "UI에서: 추천 하나와 비교 기준을 주고, 많으면 걸러 보기·단계로 나눈다. 힉의 법칙(결정 시간)과 같이 봅니다."
source: "Iyengar & Lepper, 「When Choice Is Demotivating」 (2000) · Scheibehenne, Greifeneder & Todd, 「Can There Ever Be Too Many Options?」 (Journal of Consumer Research, 2010)"
refs: ["laws-of-ux"]
demo: true
examples:
  - kind: good
    cap: "추천 하나와 까닭, 견줄 기준. 나머지는 원하면 본다."
    html: |
      <div class="st"><b>처음 사는 등산화라면</b><div class="cd" style="border:2px solid var(--ink)"><div class="sb"><b>가벼운 산길용</b><span class="lb on">추천</span></div><small>동네 산과 둘레길 · 420g · 89,000원</small></div><div class="cd"><b>무거운 짐용</b><small>며칠 걷기 · 610g · 159,000원</small></div><u>등산화 48켤레 모두 보기</u></div>
  - kind: bad
    cap: "마흔여덟 켤레가 똑같은 무게로. 차이를 모르니 고르지 못하고 나간다."
    html: |
      <div class="g3" style="gap:6px;font-size:10px;text-align:center"><div><i class="im" style="height:44px"></i>TR-201</div><div><i class="im" style="height:44px"></i>TR-202</div><div><i class="im" style="height:44px"></i>TR-203A</div><div><i class="im" style="height:44px"></i>TR-203B</div><div><i class="im" style="height:44px"></i>TR-204</div><div><i class="im" style="height:44px"></i>TR-205</div><div><i class="im" style="height:44px"></i>TR-206</div><div><i class="im" style="height:44px"></i>TR-207S</div><div><i class="im" style="height:44px"></i>TR-208</div></div>
---

## 왜 그런가

보기가 늘면 견줄 것이 훨씬 빨리 늘고, 고른 뒤에도 "저게 나았을까"가 남는다. 하지만 언제나 그런 것은 아니다. 연구를 모아 보면 효과가 없는 경우도 많다. **차이를 모르고, 무엇을 원하는지도 모를 때** 특히 어렵다.

## 그래서 수보다 이것을 본다

- 보기끼리 **무엇이 다른지** 한 줄로 말할 수 있나?
- 고르는 사람이 자기에게 중요한 것을 아나?

## 이렇게 쓴다

- 상황으로 시작한다. "처음이라면", "선물이라면".
- 추천에는 까닭을 붙인다.
- 견주기 표에는 다른 점만 남긴다.
- 많은 것이 장점이라면 줄이지 말고 **걸러 보는 도구**를 준다. 서점은 책이 많아야 좋다.
- 되돌릴 수 있다고 알린다. 고르는 부담이 준다.
