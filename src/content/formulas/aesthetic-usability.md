---
name: "심미적 사용성 효과"
order: 49
topic: "심리와 편향"
equation: "보기 좋음 → 쓰기 쉽다고 느낌 (실제로 쉬운지와는 별개)"
meaning: "보기 좋은 화면을 사람들은 더 쓰기 쉽다고 여기고, 작은 사용성 문제도 너그럽게 넘긴다. 1995년 히타치의 ATM 화면 실험에서 아름다움 평가는 실제 쓰기 쉬움보다 '쓰기 쉬워 보임'과 더 강하게 이어졌다."
source: "Masaaki Kurosu · Kaori Kashimura, 「Apparent Usability vs. Inherent Usability」 (CHI '95) · Kate Moran, 「The Aesthetic-Usability Effect」 (NN/g, 2024-02-03판)"
refs: ["laws-of-ux","nngroup"]
note: "정직하게: 예쁜 화면이 사용성 테스트의 문제를 가린다. 참가자의 \"예뻐요\"는 과제를 해냈다는 뜻이 아니니, 말보다 과제 성공 여부를 본다."
web: "시안을 비교할 때 한쪽만 다듬어 두면 다듬은 쪽이 이긴다. 같은 완성도로 맞춘 뒤 비교하고, 테스트에서는 과제를 끝냈는지와 걸린 시간을 기록한다."
demo: false
examples:
  - kind: good
    cap: "줄과 간격을 맞췄고, 쓰기도 쉽다. 좋은 인상이 진짜 편함과 이어진다."
    html: |
      <div class="cd" style="gap:12px"><h6>송금</h6><div class="f"><b>받는 사람</b><i>이수민 · 한강은행 1204</i></div><div class="f"><b>금액</b><i>30,000원</i></div><span class="b w">보내기</span></div>
  - kind: bad
    cap: "보기에는 멋진데 무엇을 누를지 모른다. 물어보면 모두 \"예뻐요\"라고 한다."
    html: |
      <div style="background:linear-gradient(135deg,#3b2667,#bc78ec);color:#fff;padding:28px;border-radius:18px" class="cr st"><span style="font-weight:200;font-size:30px;letter-spacing:.08em">30,000</span><small style="color:#ffffff88">slide to flow</small><span style="opacity:.35;letter-spacing:12px">◌◌◌</span></div>
---

## 왜 그런가

깔끔한 가게는 음식도 깨끗할 것 같다. 화면도 그렇다. 첫인상이 좋으면 작은 불편을 너그럽게 넘기고 조금 더 참으며 써 본다. 아름다움은 겉치레가 아니라 **믿음을 사는 일**이다.

## 이렇게 쓴다

- 줄 맞춤, 간격, 글자 크기처럼 기본을 지킨 정돈됨이 먼저다. 장식보다 훨씬 효과가 크다.
- 특히 처음 만나는 화면과 돈이 오가는 화면에 공을 들인다.

## 속지 않는 법

- 테스트에서 "예뻐요"는 답이 아니다. **해냈는지, 몇 번 틀렸는지, 얼마나 걸렸는지**를 적는다.
- 시안 둘을 견줄 때는 완성도를 맞춘다. 하나만 다듬으면 다듬은 쪽이 이긴다.
- 이른 단계에서는 일부러 거칠게 보여 준다. 색 말고 흐름에 대해 말하게 된다.
- 너그러움에는 한계가 있다. 예뻐도 송금을 못 하면 떠난다.
