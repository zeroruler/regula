---
name: "피츠의 법칙"
order: 9
topic: "사용성과 접근성"
equation: "T = a + b · log₂(1 + D / W)"
meaning: "목표까지 걸리는 시간은 거리(D)가 멀수록, 크기(W)가 작을수록 늘어납니다. 자주 누르는 버튼은 크고 가깝게."
source: "Paul Fitts (1954) · 이 식(Shannon 형식)은 I. Scott MacKenzie (1992) — Fitts의 원래 식은 log₂(2D / W) · Laws of UX"
refs: ["laws-of-ux"]
demo: false
examples:
  - kind: good
    cap: "자주 누르는 것은 크고 엄지 가까이. 위험한 것은 작고 멀리."
    html: |
      <div class="pn" style="height:260px"><div class="hd"><span>녹음</span><small>지우기</small></div><div class="bd cr" style="justify-content:center"><b style="font-size:30px">03:12</b><small>회의 녹음 중</small></div><div style="padding:0 14px 18px" class="cr st"><span class="b" style="width:84px;height:84px;border-radius:50%;padding:0">■ 멈춤</span></div></div>
  - kind: bad
    cap: "멈춤은 구석의 작은 글자, 지우기는 크고 한가운데. 급할수록 틀린다."
    html: |
      <div class="pn" style="height:260px"><div class="hd"><span>녹음</span><small style="font-size:9px">■ 멈춤</small></div><div class="bd cr" style="justify-content:center"><b style="font-size:30px">03:12</b><small>회의 녹음 중</small></div><div style="padding:0 14px 18px"><span class="b d w" style="min-height:60px">녹음 지우기</span></div></div>
---

## 왜 필요한가

목표에 닿는 시간은 거리와 크기로 거의 정해진다. 멀면 오래 걸리고, 작으면 마지막에 맞추느라 느려진다. 디자이너가 바꿀 수 있는 것도 이 둘이다.

## 이렇게 쓴다

- **이어서 누를 것을 가까이.** 고른 줄 옆에 그 줄의 메뉴를 띄운다. 화면 반대편으로 보내지 않는다.
- **크게 만들 수 없으면 가까이, 가깝게 못 두면 크게.**
- 컴퓨터에서는 화면의 네 귀퉁이와 가장자리가 가장 쉽다. 마우스가 거기서 멈추기 때문이다.
- 휴대폰에서는 아래쪽이 엄지에 가깝다. 자주 쓰는 것을 아래로.
- 거꾸로도 쓴다. **실수로 누르면 안 되는 것은 멀고 작게.**

## 흔한 실수

- 보이는 크기만 키운다. 실제로 눌리는 영역이 그대로면 소용없다.
- 모든 버튼을 크게 한다. 거리는 화면이 커지는 만큼 다시 멀어진다.
