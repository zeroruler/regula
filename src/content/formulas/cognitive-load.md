---
name: "인지 부하"
order: 10.6
topic: "사용성과 접근성"
equation: "부하 = 과제 자체의 부하 + 쓸데없는 부하 → 뒤의 것을 0에 가깝게"
meaning: "화면을 쓰는 데 드는 머리의 처리량이다. 무엇을 하려는지 기억하고 내용을 이해하는 부하는 일 자체에 필요하지만, 의미 없는 장식, 뜻 없이 바뀌는 글꼴, 겹치는 링크처럼 이해를 돕지 않는 부하는 줄일 수 있고 줄여야 한다."
source: "Kathryn Whitenton, 「Minimize Cognitive Load to Maximize Usability」 (NN/g, 2013-12-22)"
refs: ["laws-of-ux","nngroup"]
note: "NN/g가 꼽는 세 가지: 시각적 잡동사니 줄이기, 이미 아는 방식(멘탈 모델) 따르기, 기억 · 읽기 · 결정 같은 일을 시스템이 떠맡기(앞에서 넣은 값 다시 보여 주기, 알맞은 기본값)."
web: "결제 단계에서는 앞 단계에서 고른 상품 · 주소를 요약해 다시 보여 주고, 같은 뜻의 링크를 한 화면에 두 번 두지 않는다."
demo: false
examples:
  - kind: good
    cap: "할 일 하나, 필요한 말만. 어려운 셈은 화면이 해 준다."
    html: |
      <div class="cd"><h6>1월 관리비</h6><div style="font-size:26px;font-weight:700">182,400원</div><small>1월 25일까지 · 지난달보다 9,200원 적어요</small><span class="b w">내기</span></div>
  - kind: bad
    cap: "같은 일인데 안내문, 표, 배너, 버튼 넷. 무엇부터 봐야 하는지에 힘을 다 쓴다."
    html: |
      <div class="cd" style="font-size:11px;gap:6px"><b>관리비 고지 (2026-01) [공지]</b><span>※ 미납 시 연체료 부과 ※ 자동이체 신청 시 할인 ※ 문의 내선 3</span><div class="g3" style="gap:4px"><span class="lb">일반 98,200</span><span class="lb">전기 41,200</span><span class="lb">수도 18,700</span><span class="lb">난방 20,100</span><span class="lb">기타 4,200</span><span class="lb">할인 0</span></div><div class="rw" style="gap:4px;flex-wrap:wrap"><span class="b" style="padding:4px 8px;font-size:11px">조회</span><span class="b" style="padding:4px 8px;font-size:11px">출력</span><span class="b" style="padding:4px 8px;font-size:11px">납부</span><span class="b" style="padding:4px 8px;font-size:11px">이의</span></div></div>
---

## 왜 필요한가

머리의 힘은 정해져 있다. 세금을 이해하는 일은 원래 어렵지만, 그 위에 화면을 이해하는 일까지 얹을 필요는 없다. 디자인이 줄일 수 있는 것은 **화면 때문에 생긴 부하**다.

## 줄이는 세 가지 방법

- **덜 보인다.** 지금 하는 일에 필요 없는 것을 치운다. 뜻 없는 장식, 되풀이되는 안내.
- **이미 아는 것을 쓴다.** 익숙한 배치와 말. 새로 배울 것이 준다.
- **대신 해 준다.** 셈하기, 기억하기, 옮겨 적기는 컴퓨터가 잘한다. 합계, 처음 값, 지난번 고른 것.

## 흔한 실수

- 무조건 적게 보인다. 견줘야 할 것을 여러 화면에 나누면 외워야 해서 부하가 더 커진다.
- 전문가의 도구를 초보자 기준으로 줄인다. 날마다 쓰는 사람에게는 한눈에 다 보이는 것이 편하다.
- "직관적으로"라고만 적는다. 처음 쓰는 사람 다섯에게 시켜 보면 어디서 멈추는지 보인다.
