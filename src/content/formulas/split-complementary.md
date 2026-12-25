---
name: "분할 보색"
order: 15
topic: "색"
equation: "h ∈ { h₁, h₁ + 150°, h₁ + 210° }"
meaning: "보색 하나 대신 그 양옆 두 색을 쓴다. 보색만큼 대비가 있으면서 덜 부딪힌다."
source: "Johannes Itten, 『The Art of Color』"
refs: []
demo: true
examples:
  - kind: good
    cap: "파랑의 정반대(주황) 대신 양옆의 산호색과 노랑을 썼다. 또렷하지만 떨리지 않는다."
    html: |
      <div style="background:#EEF3FA;color:#17335C;padding:18px;border-radius:6px" class="st"><div class="sb"><h5>이번 주 일정</h5><span style="background:#F3D26B;padding:2px 9px;border-radius:99px;font-size:12.5px;font-weight:600">3개 남음</span></div><div class="li" style="border-color:#c9d6e8"><span>화요일 회의</span><span>14:00</span></div><span class="b" style="background:#C8452F;border-color:#C8452F;color:#fff;align-self:flex-start">일정 더하기</span></div>
  - kind: show
    cap: "같은 파랑에서 고른 두 길. 위는 보색 하나, 아래는 그 양옆 두 색."
    html: |
      <div class="st" style="gap:18px"><div><small>보색 · 180°</small><div class="g2" style="gap:0"><i style="height:44px;background:oklch(.55 .15 255)"></i><i style="height:44px;background:oklch(.72 .15 75)"></i></div></div><div><small>분할 보색 · 150° / 210°</small><div class="g3" style="gap:0"><i style="height:44px;background:oklch(.55 .15 255)"></i><i style="height:44px;background:oklch(.68 .16 45)"></i><i style="height:44px;background:oklch(.82 .14 105)"></i></div></div></div>
---

## 왜 필요한가

보색은 힘이 세지만 다루기 어렵다. 반대편에서 살짝 비켜난 두 색을 쓰면 대비는 남고 부딪힘은 준다. 강조에 쓸 색이 하나 더 생기는 것도 이득이다. 하나는 버튼, 하나는 배지처럼 일을 나눌 수 있다.

## 이렇게 쓴다

- 주조색 하나를 넓게, 나머지 둘은 좁게 쓴다.
- 두 강조색에 서로 다른 일을 맡긴다. 따뜻한 쪽은 **눌러야 하는 것**, 밝은 쪽은 **알려 주는 것**.
- 배색이 처음이면 보색보다 이쪽에서 시작하는 편이 실수가 적다.

## 흔한 실수

- 두 강조색을 같은 버튼에 번갈아 쓴다. 페이지마다 버튼 색이 달라 보인다.
- 각도만 맞추고 밝기를 보지 않는다. 노랑 계열은 밝고 파랑 계열은 어두워서, 글자색을 따로 정해야 한다.
