---
name: "기본값 효과"
order: 42
topic: "심리와 편향"
equation: "고르지 않음 = 기본값을 고름"
meaning: "대부분의 사람은 기본값을 바꾸지 않습니다. 장기 기증 동의율이 \"하겠다\"에 체크해야 하는 나라와 \"안 하겠다\"에 체크해야 하는 나라에서 크게 달랐어요. 기본값은 추천이 아니라 결정입니다."
note: "정직하게: 기본값은 사용자에게 가장 이로운 쪽으로. 돈이나 개인정보를 내주는 쪽을 미리 골라 두면 미리 체크된 동의, 끼워 팔기가 됩니다."
source: "Johnson & Goldstein, 「Do Defaults Save Lives?」 (Science, 2003)"
refs: []
demo: true
examples:
  - kind: good
    cap: "대부분에게 맞는 쪽을 미리 골랐고, 왜 그런지 적었다. 바꾸기도 쉽다."
    html: |
      <div class="st"><b>프로필은 누가 볼 수 있나요?</b><div class="rw"><i style="width:20px;height:20px;border-radius:50%;border:6px solid var(--ink)"></i><span>나만 <small>처음 값</small></span></div><div class="rw"><i style="width:20px;height:20px;border-radius:50%;border:2px solid var(--ink-3)"></i><span>친구</span></div><div class="rw"><i style="width:20px;height:20px;border-radius:50%;border:2px solid var(--ink-3)"></i><span>모두</span></div><small>언제든 설정에서 바꿀 수 있어요</small></div>
  - kind: bad
    cap: "회사에 이로운 쪽이 미리 골라져 있고, 그런 줄도 모르게 작게 적었다."
    html: |
      <div class="st"><span class="b w">시작하기</span><small style="font-size:9.5px">시작하면 프로필 전체 공개, 맞춤 광고, 제휴사 제공에 동의한 것으로 봅니다. 설정 › 개인정보 › 고급에서 바꿀 수 있습니다.</small></div>
---

## 왜 그런가

고르는 일은 힘이 들고, 이미 골라져 있으면 누군가 괜찮은 것을 골라 두었으리라 믿는다. 그래서 처음 값은 가장 많은 사람의 최종 값이 된다. 사실상 **우리가 대신 정하는 것**이다.

## 처음 값을 고르는 물음

- 이것을 모른 채 넘어간 사람이 나중에 알았을 때 **고마워할까, 화를 낼까?**
- 틀렸을 때 되돌리기 쉬운가?

## 이렇게 쓴다

- 날짜는 오늘, 나라는 지금 있는 곳, 수량은 1. 흔하고 해롭지 않은 답을 채운다.
- 개인 정보와 돈은 **가장 조심스러운 쪽**을 처음 값으로. 공개보다 비공개, 자동 결제보다 한 번 결제.
- 사람이 꼭 정해야 하는 것은 비워 둔다. 약관 동의, 성별, 장기 기증.
- 채운 값이라는 것을 보이게 한다. 틀린 채 넘어가는 것을 막는다.
