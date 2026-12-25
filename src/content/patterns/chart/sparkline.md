---
name: "스파크라인"
en: "Sparkline"
category: "그래프"
read: 7
use_when: "표의 한 칸이나 숫자 옆에 흐름의 모양만 작게 곁들일 때. 오르는지 내리는지만 전한다."
avoid_when: "값을 읽어야 할 때. 축과 눈금이 없어 얼마인지는 알 수 없으니 숫자를 옆에 적는다."
fits: "한 줄 높이"
confused_with: "선 그래프: 스파크라인은 글자 크기의 모양, 선 그래프는 축과 값이 있는 그림"
source: "Edward Tufte, 『Beautiful Evidence』 (2006) · Apple HIG Charting data (작은 그래프는 훑어볼 때)"
refs: ["apple-hig"]
mock: "<div style=\"display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--rule)\"><span style=\"width:38%\">방문</span><svg viewBox=\"0 0 80 20\" style=\"flex:1;height:20px\" fill=\"none\"><path d=\"M1 16 14 12 27 14 40 7 53 9 66 4 79 3\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/></svg><b>1,284</b></div><div style=\"display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--rule)\"><span style=\"width:38%\">가입</span><svg viewBox=\"0 0 80 20\" style=\"flex:1;height:20px\" fill=\"none\"><path d=\"M1 5 14 8 27 6 40 11 53 10 66 15 79 14\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/></svg><b>42</b></div><div style=\"display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--rule)\"><span style=\"width:38%\">결제</span><svg viewBox=\"0 0 80 20\" style=\"flex:1;height:20px\" fill=\"none\"><path d=\"M1 11 14 9 27 12 40 10 53 11 66 9 79 10\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/></svg><b>18</b></div>"
examples:
  - kind: good
    cap: "숫자 옆에 흐름만. 마지막 점을 찍고 값은 글자로 적었다."
    html: |
      <div class="st" style="gap:0"><div class="li"><span style="width:48px">방문</span><svg viewBox="0 0 90 24" style="width:96px"><path d="M2 20L16 16 30 18 44 10 58 12 72 6 86 4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="86" cy="4" r="3" fill="currentColor"/></svg><b>1,284</b></div><div class="li"><span style="width:48px">가입</span><svg viewBox="0 0 90 24" style="width:96px"><path d="M2 6L16 8 30 6 44 12 58 14 72 18 86 20" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="86" cy="20" r="3" fill="currentColor"/></svg><b>42</b></div></div>
  - kind: bad
    cap: "축과 눈금, 범례까지 넣어 줄였다. 아무것도 읽히지 않는다."
    html: |
      <div class="li"><span style="width:48px">방문</span><svg viewBox="0 0 200 60" style="width:120px"><path d="M20 4V50H190M20 14H190M20 26H190M20 38H190" fill="none" stroke="var(--ink-3)" stroke-width=".7"/><path d="M22 44L50 36 78 40 106 24 134 28 162 14 188 10" fill="none" stroke="currentColor" stroke-width="1.6"/><g font-size="6" fill="currentColor"><text x="4" y="16">1500</text><text x="4" y="40">500</text><text x="30" y="58">월 화 수 목 금 토 일</text><text x="150" y="58">■ 방문</text></g></svg><b>1,284</b></div>
---

## 이렇게 쓴다

- 표의 칸이나 숫자 카드 안에서 **오르는지 내리는지**만 전할 때.
- 높이는 글자 한 줄쯤. 축, 눈금, 범례는 모두 뺀다.
- 지금 값은 꼭 글자로. 마지막 점을 찍어 둘을 잇는다.
- 같은 열의 그림은 **같은 기간**을 쓴다. 다르면 견줄 수 없다.
- 세로 폭을 줄마다 다르게 했다면 크기는 견줄 수 없다고 알린다.

## 흔한 실수

- 작은 흔들림도 폭에 꽉 차 큰일처럼 보인다. 거의 변하지 않았으면 평평해 보이게 최소 폭을 둔다.
- 화면 낭독기에는 아무것도 없다. "7일 동안 꾸준히 늘어 1,284"처럼 한 줄을 붙인다.
- 누르면 큰 그래프가 나올 것 같은데 안 나온다. 자세히 볼 길을 준다.
