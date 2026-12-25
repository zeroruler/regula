---
name: "피크엔드 법칙"
order: 47
topic: "심리와 편향"
equation: "경험의 기억 ≈ (가장 강한 순간 + 마지막 순간) ÷ 2"
meaning: "사람은 경험 전체의 평균이 아니라 가장 강렬했던 순간과 끝을 기억합니다. 찬물에 손을 넣는 실험에서 더 길지만 끝이 덜 차가운 쪽을 다시 고르기도 했어요."
note: "UI에서: 완료 화면, 오류가 난 순간, 해지·환불의 마지막 단계에 공을 들인다. 끝이 나쁘면 전체가 나쁘게 기억됩니다."
source: "Kahneman, Fredrickson, Schreiber & Redelmeier, 「When More Pain Is Preferred to Less: Adding a Better End」 (Psychological Science, 1993) · Redelmeier & Kahneman, 「Patients' Memories of Painful Medical Treatments」 (Pain, 1996)"
refs: ["laws-of-ux"]
demo: false
examples:
  - kind: good
    cap: "마지막 화면이 할 일을 다 알려 준다. 끝이 개운하다."
    html: |
      <div class="cr st"><b style="font-size:26px">✓</b><h6>예약했어요</h6><p>12월 6일 토요일 오후 2시, 두 명</p><div class="rw"><span class="b">달력에 넣기</span><span class="b o">길 찾기</span></div><small>하루 전까지 무료로 바꿀 수 있어요</small></div>
  - kind: bad
    cap: "20분 걸려 끝냈는데 \"처리되었습니다\" 한 줄과 광고."
    html: |
      <div class="st"><p>정상적으로 처리되었습니다.</p><i class="im" style="height:100px"></i><small>이런 상품은 어떠세요?</small></div>
---

## 왜 그런가

사흘 여행을 떠올리면 가장 좋았던 순간과 마지막 날이 남는다. 기다린 시간의 길이는 생각보다 덜 남는다. 그러니 모든 화면을 똑같이 다듬을 수 없다면 **가장 센 순간과 끝**부터 손본다.

## 찾는 법

- 처음부터 끝까지의 화면을 늘어놓고 기분이 오르내리는 선을 그어 본다. 가장 깊은 골과 맨 끝에 표시한다.

## 이렇게 쓴다

- **골을 메운다.** 결제 실패, 오래 기다림, 거절. 여기서 받은 도움은 오래 남는다.
- **끝을 정성껏.** 무엇이 됐는지, 다음에 무엇이 일어나는지, 바꾸려면 어떻게 하는지.
- 떠나는 사람에게도. 해지 화면이 깨끗하면 다시 온다.
- 기다림의 끝은 좋은 소식으로. 예상보다 빨리 끝나게.

## 조심할 것

- 끝만 좋게 하고 가운데를 버려도 된다는 뜻이 아니다. 끝까지 못 가고 나간 사람에게는 거기가 끝이다.
