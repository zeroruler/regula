---
name: "공통 영역"
order: 20
topic: "게슈탈트"
equation: "같은 테두리 안 → 한 묶음"
meaning: "같은 경계(배경, 테두리) 안에 있으면 한 묶음으로 읽히고, 간격이 다른 짝을 가리켜도 대개 테두리가 이긴다. 그만큼 세니 여백으로 충분할 때는 상자를 더하지 않는다."
source: "Stephen E. Palmer, 「Common region: A new principle of perceptual grouping」, Cognitive Psychology 24(3) (1992)"
refs: ["laws-of-ux"]
demo: true
examples:
  - kind: good
    cap: "옅은 바탕 하나로 묶었다. 할인 조건이 어느 요금제의 것인지 분명하다."
    html: |
      <div class="st"><div style="background:var(--paper);padding:14px" class="st"><div class="sb"><b>1년 이용권</b><b>96,000원</b></div><small>한 달 8,000원꼴 · 언제든 해지</small></div><div class="sb" style="padding:0 14px"><b>한 달 이용권</b><b>10,000원</b></div></div>
  - kind: bad
    cap: "묶음마다 상자, 상자 안에 또 상자. 테두리가 내용보다 먼저 보인다."
    html: |
      <div class="cd" style="border:1.5px solid var(--ink)"><div class="cd" style="border:1.5px solid var(--ink)"><div class="cd" style="border:1.5px solid var(--ink);padding:8px"><b>1년 이용권</b></div><div class="cd" style="border:1.5px solid var(--ink);padding:8px"><small>한 달 8,000원꼴</small></div></div><div class="cd" style="border:1.5px solid var(--ink)"><b>한 달 이용권</b></div></div>
---

## 왜 필요한가

울타리는 거리보다 세다. 멀리 떨어진 둘도 같은 상자 안에 있으면 한 식구가 되고, 붙어 있어도 상자가 다르면 남이 된다. 그만큼 확실한 방법이라 아껴 써야 한다.

## 이렇게 쓴다

- **간격으로 안 될 때** 쓴다. 자리가 좁거나, 서로 다른 종류가 섞여 있거나, 통째로 눌리는 덩어리일 때.
- 선보다 **옅은 바탕**이 조용하다. 둘 다 쓸 필요는 없다.
- 상자의 안쪽 여백은 안의 요소끼리보다 넓게 한다.
- 겹은 하나로 끝낸다. 상자 안에서는 간격과 가는 선으로 나눈다.

## 흔한 실수

- 페이지의 모든 것을 카드로 만든다. 특별한 묶음이 없어진다.
- 라디오 버튼 하나와 설명을 다른 상자에 나눠 담는다.
