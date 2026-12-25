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
examples:
  - kind: good
    cap: "keep-all. 어절이 통째로 다음 줄로 내려간다."
    html: |
      <div style="width:143px;margin:auto;border:1px dashed var(--rule);padding:12px;word-break:keep-all"><h5>처음 만드는 사람을 위한 디자인 수업</h5></div>
  - kind: bad
    cap: "브라우저 기본값. \"사/람\", \"디자/인\"처럼 낱말이 갈라진다."
    html: |
      <div style="width:143px;margin:auto;border:1px dashed var(--rule);padding:12px;word-break:break-all"><h5>처음 만드는 사람을 위한 디자인 수업</h5></div>
---

## 왜 필요한가

제목은 한눈에 읽는 글이라 낱말이 갈라지면 바로 걸린다. 특히 휴대폰의 큰 제목은 한 줄에 열 자도 안 들어가서 거의 줄마다 갈라진다.

## 이렇게 쓴다

- **제목, 버튼, 카드, 짧은 안내문**에는 `keep-all`을 쓴다.
- 긴 주소나 영어 낱말이 칸을 뚫고 나가지 않게 `overflow-wrap: anywhere`를 함께 둔다.
- 제목의 마지막 줄에 한 낱말만 남으면 `text-wrap: balance`로 줄 길이를 고르게 나눈다.
- 아주 좁은 칸의 긴 본문은 글자 단위가 나을 수도 있다. 오른쪽이 크게 들쭉날쭉해지기 때문이다.

## 흔한 실수

- 줄을 맞추려고 `<br>`을 넣는다. 화면 폭이 바뀌면 엉뚱한 곳에서 꺾인다.
- 표의 좁은 칸에까지 `keep-all`을 준다. 열이 넘쳐 가로 스크롤이 생긴다.

## 코드

```css
body { word-break: keep-all; overflow-wrap: anywhere; }
h1, h2, h3 { text-wrap: balance; }
```
