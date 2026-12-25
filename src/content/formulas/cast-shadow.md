---
name: "그림자와 높이"
order: 76
topic: "조형"
equation: "던진 그림자와 물체 사이 거리 ∝ 떠 있는 높이"
meaning: "그림자는 물체 표면의 어두운 면(물체 그림자)과 바닥에 드리운 그림자(던진 그림자) 두 가지다. 던진 그림자가 물체에서 떨어지고 옅어질수록 높이 떠 보인다. 요소의 겹침과 틀(프레임)도 평면 위에 앞뒤를 만든다."
source: "에이핫, 『디자인 구구단』(길벗, 2024) 2단 공간 · pp.40–50"
refs: ["design-gugudan"]
web: "카드 → 드롭다운 → 대화상자 순으로 그림자를 크고 흐리게 해 떠 있는 높이(elevation)를 단계로 정해 둔다."
demo: false
examples:
  - kind: show
    cap: "그림자가 가까우면 바닥에 붙어 있고, 멀고 옅으면 높이 떠 있다."
    html: |
      <div class="g3" style="gap:22px;padding:14px 4px;text-align:center;font-size:12.5px"><div style="padding:24px 4px;background:var(--surface);box-shadow:0 1px 2px #0005;border-radius:6px">카드</div><div style="padding:24px 4px;background:var(--surface);box-shadow:0 6px 14px #0004;border-radius:6px">메뉴</div><div style="padding:24px 4px;background:var(--surface);box-shadow:0 18px 38px #0004;border-radius:6px">모달</div></div>
  - kind: bad
    cap: "진하고 짧은 그림자가 사방에. 떠 있는 것이 아니라 때가 묻은 것처럼 보인다."
    html: |
      <div class="g3" style="gap:22px;padding:14px 4px;text-align:center;font-size:12.5px"><div style="padding:24px 4px;background:var(--surface);box-shadow:0 0 10px 3px #000a;border-radius:6px">카드</div><div style="padding:24px 4px;background:var(--surface);box-shadow:-6px -6px 8px #0009;border-radius:6px">메뉴</div><div style="padding:24px 4px;background:var(--surface);box-shadow:8px 2px 4px #000b;border-radius:6px">모달</div></div>
---

## 왜 필요한가

그림자는 장식이 아니라 "이것이 저것보다 위에 있다"는 말이다. 높이가 정해져 있으면 사용자는 무엇이 잠깐 떠 있는 것인지, 무엇이 바닥인지 바로 안다.

## 이렇게 쓴다

- 높이를 **서너 단계**로 정한다. 바닥, 카드, 메뉴, 모달.
- 높이 올라갈수록 **멀리, 흐리게, 옅게**. 셋을 함께 바꾼다.
- 빛은 한 방향에서만 온다. 웹에서는 대개 위쪽이라 그림자가 아래로 진다.
- 짧고 진한 것과 길고 옅은 것, 두 겹을 겹치면 자연스럽다.

## 흔한 실수

- 순수한 검정을 진하게 쓴다. 바탕색을 어둡게 한 색으로 옅게 까는 편이 깨끗하다.
- 테두리, 그림자, 바탕색을 한꺼번에 준다. 하나로 충분한지 먼저 본다.

## 코드

```css
:root {
  --e1: 0 1px 2px rgb(20 30 40 / .12);
  --e2: 0 2px 4px rgb(20 30 40 / .08), 0 8px 20px rgb(20 30 40 / .12);
  --e3: 0 4px 8px rgb(20 30 40 / .08), 0 24px 48px rgb(20 30 40 / .18);
}
```
