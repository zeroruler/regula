---
name: "안전 영역"
order: 21
topic: "그리드"
equation: "padding: max(기본 여백, env(safe-area-inset-*))"
meaning: "휴대폰의 둥근 모서리, 카메라 구멍, 홈 표시줄에 가리지 않는 구역. 화면 끝까지 바탕을 채우되, 글자와 버튼은 이 안에 둔다."
source: "MDN, 「env()」 · Apple HIG Layout (Guides and safe areas)"
refs: ["apple-hig"]
web: "viewport-fit=cover를 켰다면 하단 고정 버튼에 padding-bottom: max(16px, env(safe-area-inset-bottom))을 준다."
demo: false
---
