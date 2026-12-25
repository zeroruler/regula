---
name: "산점도"
en: "Scatter plot"
category: "그래프"
read: 3
use_when: "두 값이 함께 움직이는지 볼 때. 키와 몸무게, 가격과 별점. 하나가 점 하나다."
avoid_when: "읽는 사람이 점 하나하나를 알아야 할 때, 점이 너무 많아 뭉개질 때."
fits: "값 2개 · 점 수십–수백 개(어림)"
confused_with: "선 그래프: 산점도의 점에는 순서가 없고, 선 그래프의 점에는 앞뒤가 있다"
source: "Claus Wilke, 『Fundamentals of Data Visualization』 12장 「Visualizing associations」"
refs: ["dataviz-wilke"]
mock: "<svg viewBox=\"0 0 200 104\" style=\"width:100%;height:104px;display:block\" fill=\"none\" stroke-linecap=\"square\"><path d=\"M12 8V92H192\" stroke=\"var(--ink-3)\"/><g fill=\"var(--ink)\"><circle cx=\"30\" cy=\"80\" r=\"3.2\"/><circle cx=\"42\" cy=\"70\" r=\"3.2\"/><circle cx=\"54\" cy=\"76\" r=\"3.2\"/><circle cx=\"66\" cy=\"58\" r=\"3.2\"/><circle cx=\"78\" cy=\"66\" r=\"3.2\"/><circle cx=\"88\" cy=\"50\" r=\"3.2\"/><circle cx=\"98\" cy=\"58\" r=\"3.2\"/><circle cx=\"110\" cy=\"40\" r=\"3.2\"/><circle cx=\"122\" cy=\"48\" r=\"3.2\"/><circle cx=\"134\" cy=\"30\" r=\"3.2\"/><circle cx=\"150\" cy=\"36\" r=\"3.2\"/><circle cx=\"164\" cy=\"20\" r=\"3.2\"/><circle cx=\"172\" cy=\"28\" r=\"3.2\"/></g></svg>"
examples:
  - kind: good
    cap: "두 값이 함께 움직이는지 한눈에. 벗어난 점에는 이름을 붙였다."
    html: |
      <div class="st"><b style="font-size:13.5px">역에서 멀수록 월세가 싸다</b><svg viewBox="0 0 280 140"><path d="M30 8V118H270" fill="none" stroke="var(--ink-3)"/><path d="M40 26L250 104" stroke="var(--rule)" stroke-width="2"/><g fill="currentColor" fill-opacity=".6"><circle cx="48" cy="24" r="4.5"/><circle cx="62" cy="40" r="4.5"/><circle cx="80" cy="34" r="4.5"/><circle cx="98" cy="54" r="4.5"/><circle cx="118" cy="48" r="4.5"/><circle cx="136" cy="66" r="4.5"/><circle cx="156" cy="62" r="4.5"/><circle cx="176" cy="84" r="4.5"/><circle cx="204" cy="82" r="4.5"/><circle cx="232" cy="100" r="4.5"/></g><circle cx="214" cy="26" r="5.5" fill="var(--error)"/><g font-size="11" fill="currentColor"><text x="150" y="22">새로 지은 곳</text><text x="196" y="134">역까지 분 →</text><text x="34" y="16"/></g></svg></div>
  - kind: bad
    cap: "점 수천 개가 뭉쳐 검은 덩어리. 축에는 이름도 없다."
    html: |
      <svg viewBox="0 0 280 130"><path d="M30 8V118H270" fill="none" stroke="var(--ink-3)"/><g fill="currentColor"><ellipse cx="120" cy="66" rx="74" ry="38"/><ellipse cx="180" cy="56" rx="50" ry="34"/><circle cx="56" cy="92" r="9"/><circle cx="240" cy="40" r="9"/><circle cx="78" cy="38" r="8"/></g></svg>
---

## 이렇게 쓴다

- **두 숫자가 관계있는지** 볼 때. 거리와 월세, 공부 시간과 점수.
- 축마다 이름과 단위를 쓴다. 점 하나가 무엇인지도 알린다. "점 하나 = 방 하나".
- 겹치면 점을 반투명하게, 작게, 빈 원으로. 그래도 많으면 칸으로 묶어 진하기로 그린다.
- 벗어난 점 한둘에 이름을 붙이면 이야기가 생긴다.
- 흐름을 보이는 선을 옅게 더할 수 있다.

## 흔한 실수

- "함께 움직인다"를 "하나가 다른 하나를 일으킨다"로 쓴다. 제목에서 특히 조심한다.
- 점의 크기와 색에까지 값을 담는다. 네 가지를 한꺼번에 읽을 수 있는 사람은 드물다.
- 낯선 사람이 많은 자리에서 설명 없이 쓴다. 읽는 법을 한 줄 적는다.
