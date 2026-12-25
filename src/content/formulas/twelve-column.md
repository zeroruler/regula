---
name: "12단 그리드"
order: 23
topic: "그리드"
equation: "12 ÷ {2, 3, 4, 6} = 정수"
meaning: "12는 2, 3, 4, 6으로 모두 나뉘는 가장 작은 수라, 반·삼분·사분 배치를 한 그리드에서 다 맞출 수 있다. 웹 그리드의 사실상 표준이 된 이유."
source: "Bootstrap 문서 「Grid system」(12열) · Josef Müller-Brockmann, 『Grid Systems in Graphic Design』 (1981)"
refs: ["grid-systems"]
demo: true
examples:
  - kind: show
    cap: "같은 12칸 위에 반, 삼분, 사분, 본문과 옆 칸이 모두 맞는다."
    html: |
      <div class="st" style="gap:8px;font-size:12.5px;text-align:center"><div style="display:grid;grid-template-columns:repeat(12,1fr);gap:6px"><i style="height:20px;background:var(--rule)"></i><i style="height:20px;background:var(--rule)"></i><i style="height:20px;background:var(--rule)"></i><i style="height:20px;background:var(--rule)"></i><i style="height:20px;background:var(--rule)"></i><i style="height:20px;background:var(--rule)"></i><i style="height:20px;background:var(--rule)"></i><i style="height:20px;background:var(--rule)"></i><i style="height:20px;background:var(--rule)"></i><i style="height:20px;background:var(--rule)"></i><i style="height:20px;background:var(--rule)"></i><i style="height:20px;background:var(--rule)"></i></div><div style="display:grid;grid-template-columns:repeat(12,1fr);gap:6px"><b class="cd" style="grid-column:span 6;padding:8px">6</b><b class="cd" style="grid-column:span 6;padding:8px">6</b><b class="cd" style="grid-column:span 4;padding:8px">4</b><b class="cd" style="grid-column:span 4;padding:8px">4</b><b class="cd" style="grid-column:span 4;padding:8px">4</b><b class="cd" style="grid-column:span 3;padding:8px">3</b><b class="cd" style="grid-column:span 3;padding:8px">3</b><b class="cd" style="grid-column:span 3;padding:8px">3</b><b class="cd" style="grid-column:span 3;padding:8px">3</b><b class="cd" style="grid-column:span 8;padding:8px">8 본문</b><b class="cd" style="grid-column:span 4;padding:8px">4 옆 칸</b></div></div>
  - kind: bad
    cap: "줄마다 폭을 따로 정했다. 위아래 가장자리가 한 군데도 맞지 않는다."
    html: |
      <div class="st" style="gap:8px;font-size:12.5px;text-align:center"><div class="rw" style="gap:6px"><b class="cd" style="width:53%;padding:8px">53%</b><b class="cd" style="width:44%;padding:8px">44%</b></div><div class="rw" style="gap:9px"><b class="cd" style="width:36%;padding:8px">36%</b><b class="cd" style="width:29%;padding:8px">29%</b><b class="cd" style="width:31%;padding:8px">31%</b></div><div class="rw" style="gap:4px"><b class="cd" style="width:71%;padding:8px">71%</b><b class="cd" style="width:24%;padding:8px">24%</b></div></div>
---

## 왜 필요한가

페이지를 내려가면 카드 셋, 사진과 글, 표가 번갈아 나온다. 구역마다 폭을 새로 정하면 가장자리가 계속 어긋난다. 같은 12칸 위에 몇 칸씩 놓을지만 정하면 어떤 배치든 세로선이 이어진다.

## 이렇게 쓴다

- 칸이 아니라 **칸을 묶은 덩어리**를 본다. 한 칸짜리 요소는 거의 없다.
- 넓은 화면 12칸, 태블릿 8칸, 휴대폰 4칸으로 줄인다.
- 글은 12칸을 다 쓰지 않는다. 가운데 8칸이나 왼쪽 7칸이면 줄 길이가 맞는다.
- 단순한 카드 목록은 12칸이 없어도 된다. `auto-fill`이 알아서 나눈다.

## 흔한 실수

- 바탕색까지 그리드 안에 가둔다. 색 띠는 화면 끝까지, 내용은 그리드 안에.
- 다섯 개를 억지로 나눈다. 5는 12에 들어맞지 않는다. 3 + 2나 여섯 개로 바꾼다.

## 코드

```css
.grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 24px; }
.main { grid-column: span 8; }
.side { grid-column: span 4; }
```
