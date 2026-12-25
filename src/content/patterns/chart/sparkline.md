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
---
