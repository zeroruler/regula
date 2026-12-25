---
name: "고정폭 숫자"
order: 26
topic: "타이포그래피"
equation: "font-variant-numeric: tabular-nums → 1과 8의 폭이 같다"
meaning: "많은 서체의 숫자는 저마다 폭이 달라, 세로로 쌓으면 자릿수가 어긋나고 값이 바뀔 때 글자가 흔들린다. 고정폭 숫자는 모든 숫자에 같은 폭을 준다."
source: "W3C, CSS Fonts Module Level 4 (font-variant-numeric)"
refs: []
web: "표의 숫자 열, 금액, 시계, 타이머에 준다. 숫자 열은 오른쪽 맞춤과 함께. 서체가 이 기능을 담고 있어야 듣는다."
demo: false
examples:
  - kind: good
    cap: "숫자의 폭이 같아 자릿수가 세로로 맞는다. 큰 금액이 한눈에 튀어나온다."
    html: |
      <table style="width:100%;font-variant-numeric:tabular-nums"><tbody><tr><td>월세</td><td style="text-align:right">611,000</td></tr><tr><td>식비</td><td style="text-align:right">248,900</td></tr><tr><td>교통</td><td style="text-align:right">71,150</td></tr><tr><td><b>합계</b></td><td style="text-align:right"><b>931,050</b></td></tr></tbody></table>
  - kind: bad
    cap: "폭이 제각각인 숫자를 왼쪽에 맞췄다. 71만 원인지 7만 원인지 세어 봐야 한다."
    html: |
      <table style="width:100%;font-variant-numeric:proportional-nums"><tbody><tr><td>월세</td><td style="font-family:Georgia,serif">611,000</td></tr><tr><td>식비</td><td style="font-family:Georgia,serif">248,900</td></tr><tr><td>교통</td><td style="font-family:Georgia,serif">71,150</td></tr><tr><td><b>합계</b></td><td style="font-family:Georgia,serif"><b>931,050</b></td></tr></tbody></table>
---

## 왜 필요한가

숫자는 읽기보다 견주는 글자다. 일의 자리끼리, 천의 자리끼리 줄이 맞으면 길이만 봐도 큰 수를 안다. 타이머나 실시간 가격처럼 계속 바뀌는 숫자는 폭이 같아야 옆의 글자가 흔들리지 않는다.

## 이렇게 쓴다

- **표의 금액 · 수량:** 고정폭 + 오른끝 맞춤.
- **타이머, 진행률, 점수판:** 고정폭. 1이 들어와도 움직이지 않는다.
- **본문 속 숫자:** 그대로 둔다. "2024년"의 1과 2 사이가 벌어지면 오히려 어색하다.
- 소수점 자릿수도 같게 맞춘다. 3.5와 12.25가 섞이면 오른끝을 맞춰도 어긋난다.

## 흔한 실수

- 고정폭 숫자가 없는 서체에서 속성만 믿는다. 적용됐는지 111과 888의 폭을 견줘 본다.
- 숫자를 모두 코딩용 서체로 바꾼다. 숫자만 바꾸고 싶으면 속성 하나로 된다.

## 코드

```css
td.num, .timer { font-variant-numeric: tabular-nums; text-align: right; }
```
