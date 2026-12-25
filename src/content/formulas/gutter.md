---
name: "거터"
order: 25
topic: "그리드"
equation: "gutter > 본문 글줄 사이 여백"
meaning: "거터는 단을 가르는 여백이다. 글줄 사이보다 좁으면 눈이 옆 단으로 건너가 한 줄로 읽는다. 근접성 법칙을 열에 적용한 것."
source: "Max Wertheimer (1923) 근접성 · Josef Müller-Brockmann, 『Grid Systems in Graphic Design』 (1981) 단 간격"
refs: ["grid-systems"]
demo: true
examples:
  - kind: good
    cap: "단 사이가 줄 사이보다 분명히 넓다. 한 단을 끝까지 읽고 옆으로 간다."
    html: |
      <div class="g2" style="gap:30px;font-size:13px;line-height:1.55"><p>두부는 물을 갈아 주면 사흘은 간다. 소금을 조금 넣으면 더 단단해진다.</p><p>대파는 썰어서 얼리면 편하다. 국에 바로 넣을 수 있다.</p></div>
  - kind: bad
    cap: "단 사이가 낱말 사이만큼 좁다. 눈이 옆 단으로 건너가 엉뚱한 문장이 된다."
    html: |
      <div class="g2" style="gap:5px;font-size:13px;line-height:1.95"><p>두부는 물을 갈아 주면 사흘은 간다. 소금을 조금 넣으면 더 단단해진다.</p><p>대파는 썰어서 얼리면 편하다. 국에 바로 넣을 수 있다.</p></div>
---

## 왜 필요한가

눈은 가까운 쪽으로 간다. 줄 끝에서 다음 줄보다 옆 단이 가까우면 그리로 넘어간다. 거터는 비어 있는 자리가 아니라 "여기서 멈추라"는 표시다.

## 이렇게 쓴다

- 웹에서는 **16–32px**이 흔하다. 화면이 넓을수록 넓게.
- 글만 있는 단은 더 넓게, 테두리나 바탕이 있는 카드는 좁아도 된다. 상자가 이미 나눠 준다.
- 가로와 세로의 간격을 같게 두면 격자로, 다르게 두면 줄이나 기둥으로 읽힌다.

## 흔한 실수

- 거터 대신 세로선을 긋는다. 간격이 넉넉하면 선은 필요 없다.
- 카드마다 바깥 여백을 준다. 맨 끝 카드에도 붙어 줄이 밀린다. `gap`은 사이에만 생긴다.

## 코드

```css
.cards { display: grid; gap: 24px; }
.article { columns: 2; column-gap: 40px; }
```
