---
name: "한글 줄바꿈"
order: 21
topic: "타이포그래피"
equation: "word-break: keep-all → 어절에서만 줄이 바뀜"
meaning: "한글은 글자 단위로도, 어절(띄어쓰기) 단위로도 줄을 나눌 수 있고 둘 다 쓰이는 방식이다. 브라우저의 기본은 글자 단위라 \"디자/인\"처럼 낱말이 갈라진다. 제목과 짧은 안내문은 어절 단위가 읽기 쉽다."
source: "W3C, 「Requirements for Hangul Text Layout and Typography」(klreq) 줄 나눔 기준 · CSS Text Module Level 3 word-break"
refs: ["klreq"]
note: "폭이 아주 좁은 칸에서는 어절 단위가 오른쪽에 큰 빈틈을 남긴다. 표의 좁은 칸은 글자 단위가 나을 수 있다."
web: "본문에 word-break: keep-all을 주고, 긴 주소나 영어가 칸을 뚫지 않게 overflow-wrap: anywhere를 함께 둔다."
demo: false
---
