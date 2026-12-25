---
name: "컨테이너 쿼리"
order: 20
topic: "그리드"
equation: "@container (width > 400px) → 화면이 아니라 담긴 칸의 폭으로"
meaning: "같은 카드도 넓은 본문에 놓일 때와 좁은 사이드바에 놓일 때 모양이 달라야 한다. 화면 폭을 보는 미디어 쿼리는 이 차이를 모른다. 컨테이너 쿼리는 부품이 담긴 칸의 폭을 본다."
source: "MDN, 「CSS container queries」"
refs: []
web: "담는 쪽에 container-type: inline-size를 주고, 부품에서 @container로 배치를 바꾼다. 페이지 뼈대는 미디어 쿼리, 부품은 컨테이너 쿼리로 나눈다."
demo: false
---
