---
name: "가짜 희소성"
en: "Fake scarcity · Fake social proof"
order: 6
trick: "\"남은 자리 2석\", \"지금 23명이 보고 있어요\"를 실제와 상관없이 띄운다. 숫자는 지어냈거나 무작위다."
honest: "실제 재고와 실제 정원만, 늘 같은 기준으로. 확인할 수 없는 숫자는 보여 주지 않는다."
bias: ["scarcity", "social-proof"]
source: "Harry Brignull, deceptive.design 「Fake scarcity」 · 「Fake social proof」 · Mathur 외 (2019)"
refs: ["deceptive-design"]
mock: "<div class=\"dk\"><b>모의면접 특강</b><span class=\"dk-big\" style=\"font-size:15px\">남은 자리 2석!</span><span class=\"dk-faint\">지금 23명이 보고 있어요</span></div>"
fix: "<div class=\"dk\"><b>모의면접 특강</b><span class=\"dk-row\"><i>정원</i><i>30명</i></span><span class=\"dk-row\"><i>남은 자리</i><i>12석</i></span><span class=\"dk-note\">11월 20일 마감</span></div>"
examples:
  - kind: bad
    cap: "수가 새로 고칠 때마다 바뀐다. 지어낸 것이다."
    html: |
      <div class="cd"><h6>바닷가 민박</h6><b class="e">지금 23명이 보고 있어요!</b><b class="e">마지막 1개!</b><small>방금 서울의 김** 님이 예약했습니다</small><span class="b w">서둘러 예약</span></div>
  - kind: good
    cap: "실제로 남은 방만, 어떤 조건의 방인지와 함께."
    html: |
      <div class="cd"><h6>바닷가 민박</h6><p>12월 6일, 두 명</p><div class="li"><span>바다 보이는 방</span><b>1개 남음</b></div><div class="li"><span>마당 쪽 방</span><b>4개 남음</b></div><span class="b w">방 고르기</span></div>
---

## 왜 통하나

남이 원하는 것은 좋아 보이고, 곧 없어질 것은 더 좋아 보인다. 두 가지를 한꺼번에 지어내면 생각할 틈이 사라진다.

## 우리 화면 점검

- 화면의 수 하나하나가 **어디서 온 값인지** 말할 수 있나? 무작위나 고정된 값이면 지운다.
- "보고 있어요"는 언제부터 언제까지, 무엇을 본 사람인가?
- "마지막 1개"가 전체인가, 이 조건에서만인가?

## 이렇게 바꾼다

- 실제 재고를 조건과 함께 보인다.
- 많은 사람이 찾는다는 말을 하고 싶으면 **확인할 수 있는 사실**로. "지난달 예약 142건".
- 다 찼을 때 다음 길을 준다. 다른 날짜, 대기, 알림.
- 도구를 살 때 조심한다. "사회적 증거" 띄우기 도구 가운데에는 가짜 알림을 만들어 주는 것이 있다.
