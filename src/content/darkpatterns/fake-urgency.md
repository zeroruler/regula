---
name: "가짜 마감 시계"
en: "Fake urgency (Fake countdown)"
order: 3
trick: "\"오늘만 70% 할인\"에 초 단위 시계를 붙인다. 시계가 0이 되어도 할인은 그대로이거나, 새로고침하면 다시 시작된다."
honest: "실제 마감이 있을 때만, 날짜로 알린다. 시계는 실제로 끝나는 순간이 있을 때만 쓴다."
bias: ["loss-aversion", "scarcity"]
source: "Harry Brignull, deceptive.design 「Fake urgency」 · Mathur 외, 「Dark Patterns at Scale」 (CSCW, 2019)"
refs: ["deceptive-design"]
mock: "<div class=\"dk dk-c\"><span class=\"dk-note\">오늘만 70% 할인</span><span class=\"dk-big\">00:00:03</span><span class=\"dk-faint\">곧 마감돼요</span></div>"
fix: "<div class=\"dk dk-c\"><span class=\"dk-note\">할인</span><span class=\"dk-big\" style=\"font-size:15px\">11월 30일까지</span><span class=\"dk-faint\">날짜가 바뀌어도 그대로예요</span></div>"
examples:
  - kind: bad
    cap: "시계가 0이 되면 다시 15분부터 시작한다."
    html: |
      <div class="cd cr"><b class="e">오늘만 70% 할인!</b><div style="font-size:32px;font-weight:700;font-variant-numeric:tabular-nums">00:14:59</div><small>시간이 지나면 정가로 돌아갑니다</small><span class="b w">지금 결제</span></div>
  - kind: good
    cap: "진짜 마감을 날짜로. 그 뒤에 어떻게 되는지까지."
    html: |
      <div class="cd"><b>11월 30일까지 30% 할인</b><p>12월 1일부터는 32,000원이에요.</p><span class="b w">결제하기</span></div>
---

## 왜 통하나

줄어드는 숫자를 보면 견줘 볼 틈이 없다고 느낀다. 손실 회피와 희소성이 함께 눌린다. 서두르면 조건을 덜 읽는다. 그것이 시계를 단 까닭이다.

## 우리 화면 점검

- 시계가 0이 되면 **정말로 무엇이 바뀌나?** 바뀌지 않으면 지운다.
- 새로 고치거나 다른 기기로 열면 시간이 같은가?
- 다음 주에도 같은 "마지막 기회"인가?

## 진짜 시계가 도움이 될 때

- 자리를 잠깐 맡아 둔 예매, 인증번호, 경매. 정말 끝나는 순간이 있다.
- 이때도 끝나면 어떻게 되는지 말하고, 시간을 늘릴 수 있게 한다. 천천히 읽는 사람에게는 접근성의 문제다.

## 이렇게 바꾼다

- 며칠 이상 남은 일은 시계 대신 날짜로.
- 할인 뒤의 값을 함께 적는다. 스스로 정할 수 있다.
