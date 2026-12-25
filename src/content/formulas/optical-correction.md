---
name: "형태 보정"
order: 79
topic: "조형"
equation: "같은 높이면 무게 □ > ○ > △ → □는 줄이고 △는 키운다"
meaning: "눈은 치수가 아니라 덩어리의 인상으로 크기를 잰다. 사각형은 상자를 꽉 채워 가장 무겁고, 삼각형은 면적이 절반이라 가볍다. 숫자로 맞춘 뒤 흐리게 보고 다시 맞춘다."
source: "에이핫, 『디자인 구구단』(길벗, 2024) 3단 균형 · pp.60–71"
refs: ["design-gugudan"]
web: "아이콘 세트는 같은 상자 안에서 원형은 조금 크게, 사각형은 조금 작게 그려 맞춘다. 재생 버튼의 삼각형은 원 중심보다 살짝 오른쪽에 둔다."
demo: false
examples:
  - kind: good
    cap: "원과 삼각형을 조금 키우고, 재생 표시를 오른쪽으로 밀었다. 눈에는 이쪽이 같아 보인다."
    html: |
      <div class="rw" style="justify-content:space-around"><svg viewBox="0 0 200 64" style="width:220px"><g fill="currentColor"><rect x="7" y="7" width="50" height="50"/><circle cx="96" cy="32" r="28.5"/><path d="M168 1L200 61H136Z"/></g></svg><span style="width:62px;height:62px;border-radius:50%;background:var(--ink);display:grid;place-items:center"><svg viewBox="0 0 24 24" style="width:26px;margin-left:5px"><path d="M4 2L22 12 4 22Z" fill="var(--paper)"/></svg></span></div>
  - kind: bad
    cap: "모두 50px, 정확히 가운데. 숫자는 맞지만 원은 작아 보이고 재생 표시는 왼쪽으로 쏠려 보인다."
    html: |
      <div class="rw" style="justify-content:space-around"><svg viewBox="0 0 200 64" style="width:220px"><g fill="currentColor"><rect x="7" y="7" width="50" height="50"/><circle cx="96" cy="32" r="25"/><path d="M168 7L193 57H143Z"/></g></svg><span style="width:62px;height:62px;border-radius:50%;background:var(--ink);display:grid;place-items:center"><svg viewBox="0 0 24 24" style="width:26px"><path d="M4 2L22 12 4 22Z" fill="var(--paper)"/></svg></span></div>
---

## 왜 필요한가

자는 끝에서 끝까지 재지만 눈은 덩어리를 느낀다. 그래서 숫자로 맞춘 화면이 어딘가 삐뚤어 보일 때가 있다. 그럴 때는 숫자가 아니라 눈이 맞다.

## 이렇게 쓴다

- 재생 버튼의 삼각형은 뾰족한 쪽으로 **조금 민다.**
- 원형 로고는 네모 로고보다 조금 크게 놓는다.
- 글자만 있는 버튼은 위아래 여백이 같아도 글자가 아래로 처져 보일 수 있다. 서체마다 다르니 눈으로 본다.
- 둥근 상자 안의 둥근 상자는 안쪽 반지름을 작게 한다. 바깥 반지름에서 여백을 뺀 값이 기준이다.

## 흔한 실수

- 모든 것을 눈대중으로 옮긴다. 먼저 숫자로 맞추고, 어긋나 보이는 곳만 고친다.
- 고친 까닭을 적지 않는다. 다음 사람이 "버그"라며 되돌린다.

## 코드

```css
.play svg { transform: translateX(8%); } /* 삼각형의 무게 중심을 눈에 맞춤 */
.outer { --r: 20px; --p: 12px; border-radius: var(--r); padding: var(--p); }
.outer > .inner { border-radius: calc(var(--r) - var(--p)); }
```
