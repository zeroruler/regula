---
name: "자간"
order: 20
topic: "타이포그래피"
equation: "대문자만 쓴 라틴 +0.05–0.12em · 소문자 본문 0"
meaning: "서체는 본문 크기에서 알맞은 자간으로 만들어져 있어 본문은 건드리지 않는다. 대문자는 소문자 옆에 놓일 것을 셈하고 그린 글자라, 대문자만 이어 쓰면 빽빽해 보여 5–12% 벌린다. 아주 작은 글자는 조금 벌리고, 큰 제목은 조금 좁히는 것이 조판가들의 습관이다."
source: "Matthew Butterick, 『Practical Typography』 「Letterspacing」 · WCAG 2.2 1.4.12 Text Spacing"
refs: ["practical-typography", "wcag-22"]
note: "한글 자간을 숫자로 권한 출처는 찾지 못했다. 한글은 기본값에서 시작해 눈으로 맞춘다."
web: "영어 대문자 라벨에 letter-spacing: .05em부터 준다. 값은 em으로 적어야 글자 크기가 바뀌어도 비율이 지켜진다."
demo: false
examples:
  - kind: good
    cap: "대문자 라벨만 0.08em 벌리고, 한글 본문은 그대로 둔다."
    html: |
      <div class="st"><span style="font-size:12px;font-weight:600;letter-spacing:.08em">NEW ARRIVALS</span><h5>겨울 이불이 들어왔어요</h5><p>목화솜 100%, 세탁기로 빨 수 있어요.</p></div>
  - kind: bad
    cap: "대문자는 붙어 있고, 본문은 멋을 내느라 벌렸다. 낱말이 흩어져 읽는 속도가 준다."
    html: |
      <div class="st"><span style="font-size:12px;font-weight:600;letter-spacing:-.04em">NEW ARRIVALS</span><h5 style="letter-spacing:.16em">겨울 이불이 들어왔어요</h5><p style="letter-spacing:.18em">목화솜 100%, 세탁기로 빨 수 있어요.</p></div>
---

## 왜 필요한가

낱말은 글자 하나하나가 아니라 덩어리의 모양으로 읽힌다. 자간을 벌리면 덩어리가 풀리고, 지나치게 좁히면 획이 붙는다. 그래서 대부분은 서체를 만든 사람이 정한 값을 그대로 두는 것이 답이다.

## 이렇게 쓴다

- **그대로 두기:** 본문, 버튼, 입력칸.
- **조금 벌리기:** 영어 대문자만 쓴 짧은 라벨, 12px 안팎의 아주 작은 글자.
- **조금 좁히기:** 28px이 넘는 굵은 제목. −0.01em에서 −0.03em 사이에서 눈으로 맞춘다.
- `em`으로 적는다. 글자가 커지면 간격도 같은 비율로 커진다.

## 흔한 실수

- 고급스러워 보이려고 한글 본문을 벌린다. 띄어쓰기와 자간이 구별되지 않는다.
- 폭에 맞추려고 자간을 줄인다. 글자 크기나 문장을 고친다.

## 코드

```css
.label-en { text-transform: uppercase; letter-spacing: .08em; }
h1 { letter-spacing: -.02em; }
```
