---
name: "줄 맞춤"
order: 3
topic: "시선"
equation: "같은 선에 놓임 = 같은 무리 · 들여 놓임 = 딸린 것"
meaning: "가장자리를 맞추면 눈이 따라갈 선이 생겨 훑기 쉽다. 사람들은 줄이 맞은 것끼리 관련 있다고 여기고, 안으로 들어간 것은 위 항목에 딸린 것으로 읽는다. 어긋난 정렬은 뜻 없는 신호가 된다."
source: "Apple HIG Layout"
refs: ["apple-hig"]
web: "한 화면에서 왼쪽 기준선을 하나나 둘로 줄인다. 카드 안의 글, 아이콘, 버튼이 저마다 다른 선에서 시작하면 선부터 맞춘다."
demo: false
examples:
  - kind: good
    cap: "글자는 왼쪽, 금액은 오른쪽 선에 맞췄다. 딸린 줄만 안으로 들였다."
    html: |
      <div class="st" style="gap:8px"><div class="sb"><b>관리비</b><b>182,400원</b></div><div class="sb" style="padding-left:16px"><p>전기</p><p>41,200원</p></div><div class="sb" style="padding-left:16px"><p>수도</p><p>18,700원</p></div><div class="sb"><b>주차</b><b>30,000원</b></div></div>
  - kind: bad
    cap: "가운데, 왼쪽, 오른쪽이 섞였다. 무엇이 무엇에 딸렸는지 알 수 없다."
    html: |
      <div class="st" style="gap:8px"><div style="text-align:center"><b>관리비 182,400원</b></div><div class="rw"><p>전기</p><p>41,200원</p></div><div class="rw" style="justify-content:flex-end"><p>수도</p><p>18,700원</p></div><div class="rw" style="padding-left:34px"><b>주차</b><b>30,000원</b></div></div>
---

## 왜 필요한가

정렬은 정돈돼 보이려는 것만이 아니다. 같은 선에 놓인 것은 같은 급으로, 안으로 들어간 것은 딸린 것으로 읽힌다. 말 없이 구조를 전하는 문법인 셈이다.

## 이렇게 쓴다

- **글자는 왼쪽, 숫자는 오른쪽.** 표의 머리글도 그 열의 내용과 같은 쪽으로 맞춘다.
- 크기가 다른 글자를 나란히 둘 때는 가운데가 아니라 **글자 밑선**에 맞춘다.
- 들여쓰기는 두 단계까지. 그보다 깊으면 화면을 나눈다.
- 다 만든 뒤 세로선을 그어 본다. 선이 다섯 개가 넘으면 줄일 곳이 있다.

## 흔한 실수

- 아이콘과 글자가 숫자로는 가운데인데 눈으로는 어긋난다. 글자에는 위아래 빈칸이 있어서 1px쯤 옮겨야 할 때가 있다.
- 화면이 좁아졌을 때 오른쪽에 있던 버튼이 혼자 다음 줄로 떨어진다.

## 코드

```css
.price { display: flex; align-items: baseline; gap: 4px; }
```
