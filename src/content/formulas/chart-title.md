---
name: "결론을 말하는 제목"
order: 4
topic: "그래프"
equation: "\"월별 방문자\" → \"방문자가 지난달보다 12% 늘었어요\""
meaning: "그래프는 무엇에 관한 것인지보다 무엇을 말하는지를 제목에 담을 때 빨리 읽힌다. 단위와 기간은 작은 글씨로 아래에 적는다."
source: "Apple HIG Charting data · Claus Wilke, 『Fundamentals of Data Visualization』 22장"
refs: ["apple-hig", "dataviz-wilke"]
web: "값이 자동으로 바뀌는 대시보드라면 결론 문장도 데이터로 만든다. 결론을 낼 수 없으면 이름만 적는다. 지어내지 않는다."
demo: false
examples:
  - kind: good
    cap: "제목이 결론을, 작은 글씨가 무엇을 잰 것인지를 말한다."
    html: |
      <div class="st"><div><b style="font-size:16px">비 오는 날엔 배달이 두 배로 는다</b><br><small>하루 주문 수, 2026년 7월, 우리 동네 가게 12곳</small></div><div class="rw" style="align-items:flex-end;height:84px;gap:16px"><i style="flex:1;height:48%;background:var(--ink-3)"></i><i style="flex:1;height:98%;background:var(--ink)"></i></div><div class="sb" style="padding:0 40px"><small>맑은 날 210</small><small>비 오는 날 428</small></div></div>
  - kind: bad
    cap: "\"날씨별 주문 현황\". 무엇을 봐야 하는지 스스로 찾아야 한다."
    html: |
      <div class="st"><b style="font-size:16px;text-align:center">날씨별 주문 현황</b><div class="rw" style="align-items:flex-end;height:84px;gap:16px"><i style="flex:1;height:48%;background:var(--ink-3)"></i><i style="flex:1;height:98%;background:var(--ink-3)"></i></div><div class="sb" style="padding:0 60px"><small>맑음</small><small>비</small></div></div>
---

## 왜 필요한가

사람들은 그래프를 보기 전에 제목을 읽는다. 제목이 결론을 말하면 그림은 증거가 되고, 읽는 사람은 "정말 그런가" 확인만 하면 된다. 그래프를 그린 까닭을 한 문장으로 못 쓰겠다면 아직 할 말이 정해지지 않은 것이다.

## 이렇게 쓴다

- 제목은 **문장으로.** 무엇이 어떻게 됐다. "두 배로 는다", "여름에 앞질렀다".
- 둘째 줄에 무엇을, 언제, 어디서 잰 것인지와 단위.
- 맨 아래에 자료의 출처.
- 제목이 말하는 부분을 그림에서도 진하게 한다.

## 결론을 쓰지 않는 때

- 실시간 대시보드처럼 값이 계속 바뀌면 이름만 쓰고, 달라진 것은 옆에 글로 알린다.
- 읽는 사람이 스스로 판단해야 하는 자료라면 이름을 쓰고 해석은 본문에 둔다.

## 흔한 실수

- 결론을 부풀린다. 5% 늘었는데 "폭발"이라고 쓴다.
- 하나의 그래프에서 세 가지를 말하려 한다. 그래프를 셋으로 나눈다.
