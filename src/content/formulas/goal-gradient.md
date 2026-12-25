---
name: "목표 경사 효과"
order: 52
topic: "심리와 편향"
equation: "노력 ∝ 1 / 목표까지 남은 비율"
meaning: "목표에 가까워질수록 더 빨리, 더 열심히 움직인다. 카페 쿠폰 실험에서 손님들은 무료 한 잔에 가까워질수록 다음 방문까지의 간격이 평균 20% 짧아졌다. 남은 거리가 같아도 이미 몇 칸 채워져 있으면 더 가깝게 느낀다 — 10칸 빈 쿠폰보다, 보너스 도장 2개가 찍힌 12칸 쿠폰을 받은 손님이 같은 10잔을 약 20% 빨리(15.6일 → 12.7일) 채웠다."
source: "Clark L. Hull, 「The goal-gradient hypothesis and maze learning」 (Psychological Review 39, 1932) · Ran Kivetz · Oleg Urminsky · Yuhuang Zheng, 「The Goal-Gradient Hypothesis Resurrected」 (Journal of Marketing Research 43(1), 2006)"
refs: ["laws-of-ux"]
note: "정직하게: 앞선 진척은 실제로 준 것이어야 한다. 하지 않은 일을 \"이미 40% 완료\"로 보여 주는 가짜 진행률은 속임이다. 보상을 받은 뒤에는 속도가 다시 느려진다(같은 논문의 postreward resetting)."
web: "온보딩 체크리스트는 이미 끝낸 단계(가입, 이메일 확인)를 체크된 채 보여 주고, 진행 막대는 실제 남은 단계 수로 채운다."
demo: true
examples:
  - kind: good
    cap: "가입하면서 이미 한 일이 채워져 있다. 남은 것은 둘."
    html: |
      <div class="st"><b>거의 다 됐어요, 두 개 남았어요</b><div class="rw"><span>✓</span><s>이메일 확인</s></div><div class="rw"><span>✓</span><s>이름 쓰기</s></div><div class="rw"><span>○</span><b>첫 모임 고르기</b></div><div class="rw"><span>○</span><span>알림 시간 정하기</span></div></div>
  - kind: bad
    cap: "아무것도 안 했는데 60%. 다음 날에도 60%다."
    html: |
      <div class="st"><b>벌써 60% 완료! 조금만 더!</b><div class="bar" style="background:linear-gradient(90deg,var(--ink) 60%,var(--rule) 0)"></div><small>(실제로 한 일: 없음)</small></div>
---

## 왜 그런가

결승선이 보이면 빨라진다. 남은 거리가 같아도 이미 얼마쯤 온 것처럼 느끼면 더 힘을 낸다. 열 칸짜리 빈 쿠폰보다 두 칸이 찍힌 열두 칸 쿠폰을 더 빨리 채운 실험이 그것이다.

## 이렇게 쓴다

- **정말로 한 일**을 채워서 시작한다. 가입, 이메일 확인도 한 일이다.
- 앞쪽에서는 한 것을("벌써 셋"), 뒤쪽에서는 남은 것을("이제 하나") 말한다.
- 긴 일은 중간 목표로 자른다. 100쪽보다 열 쪽씩 열 번.
- 끝에 가까울수록 방해를 줄인다. 결제 마지막에 새로운 제안을 끼워 넣지 않는다.

## 이룬 다음

- 목표를 이루면 힘이 뚝 떨어진다. 바로 다음 목표를 들이밀기보다 잠깐 쉬게 하고 원할 때 고르게 한다.

## 멈출 곳

- 거짓 진행률, 가까워지면 멀어지는 결승선.
