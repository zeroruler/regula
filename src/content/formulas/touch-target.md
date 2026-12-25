---
name: "터치 영역"
order: 11
topic: "사용성과 접근성"
equation: "iOS 기본 44 × 44pt · Android 48 × 48dp · 웹 최소 24 × 24px"
meaning: "눈에 보이는 아이콘이 작아도 눌리는 영역은 이만큼 확보합니다. Apple은 기본 44pt를 권하고 최소 28pt까지 허용하며, WCAG는 24px를 최소로 둡니다."
source: "Apple HIG Accessibility (기본 44 × 44pt · 최소 28 × 28pt) · Material Design · WCAG 2.2 2.5.8 Target Size (Minimum) (AA, 24 × 24 CSS px) · 2.5.5 Target Size (Enhanced) (AAA, 44 × 44 CSS px)"
refs: ["apple-hig","material-design-3","wcag-22"]
note: "WCAG의 간격 예외: 24px보다 작은 목표도 각 목표 중심에 지름 24px 원을 그렸을 때 다른 목표나 다른 원과 겹치지 않으면 통과한다. 문장 속 링크처럼 크기가 글줄 높이에 묶인 목표도 예외."
web: "아이콘이 16px이어도 버튼 상자(padding)를 키워 눌리는 영역을 24px 이상으로, 가능하면 44px로. 작은 목표끼리 붙여 놓았다면 중심 사이를 24px 이상 띄운다."
demo: true
examples:
  - kind: good
    cap: "아이콘은 작아도 점선만큼이 눌린다. 이웃과 겹치지 않는다."
    html: |
      <div class="sb"><b>안건 정리.txt</b><div class="rw" style="gap:4px"><span style="width:46px;height:46px;border:1.5px dashed var(--ink-3);display:grid;place-items:center;font-size:18px">✎</span><span style="width:46px;height:46px;border:1.5px dashed var(--ink-3);display:grid;place-items:center;font-size:18px">🗑</span></div></div>
  - kind: bad
    cap: "보이는 만큼만 눌린다. 고치려다 지운다."
    html: |
      <div class="sb"><b>안건 정리.txt</b><div class="rw" style="gap:1px"><span style="width:18px;height:18px;border:1.5px dashed var(--error);display:grid;place-items:center;font-size:14px">✎</span><span style="width:18px;height:18px;border:1.5px dashed var(--error);display:grid;place-items:center;font-size:14px">🗑</span></div></div>
---

## 왜 필요한가

손가락 끝은 마우스 화살표보다 훨씬 뭉툭하고, 누르는 순간 목표를 가린다. 걷는 중이거나 한 손이면 더 흔들린다. 잘못 누르면 되돌아오는 시간까지 든다.

## 이렇게 쓴다

- 보이는 크기와 눌리는 크기를 **따로** 정한다. 아이콘 20px, 영역 44px.
- 넓힐 자리가 없으면 **사이를 벌린다.** 작은 버튼도 떨어져 있으면 덜 틀린다.
- 체크박스와 라디오는 글자까지 눌리게 한다. `<label>`로 감싸면 된다.
- 목록은 줄 전체가 눌리게 하고, 줄 안의 다른 버튼은 오른쪽 끝에 둔다.
- 위험한 버튼은 자주 쓰는 버튼에서 멀리.

## 흔한 실수

- 영역을 넓히다가 이웃과 겹친다. 겹친 자리는 위에 그려진 쪽이 눌린다.
- 화면 맨 끝에 붙인다. 시스템 제스처와 다투고 케이스에 가린다.

## 코드

```css
.small-icon { position: relative; }
.small-icon::after { content: ""; position: absolute; inset: 50%; width: 44px; height: 44px; translate: -50% -50%; }
```
