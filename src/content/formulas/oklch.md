---
name: "지각 균일한 색 공간"
order: 16
topic: "색"
equation: "oklch(L C h) — L 밝기 · C 채도 · h 색상각"
meaning: "HSL은 같은 밝기 값이어도 노랑이 파랑보다 훨씬 밝아 보인다. OKLCH는 사람 눈 기준으로 맞춰서, L만 같게 두면 색상을 돌려도 밝기가 비슷하게 유지된다."
source: "Björn Ottosson, \"A perceptual color space for image processing\" (2020) · CSS Color Module Level 4"
refs: []
demo: true
examples:
  - kind: good
    cap: "OKLCH에서 L을 0.62로 묶고 색상만 돌렸다. 어느 버튼에 올려도 흰 글자가 비슷하게 읽힌다."
    html: |
      <div class="st"><small>oklch(0.62 0.14 h)</small><div class="g3"><span class="b" style="background:oklch(.62 .14 30);border:0;color:#fff">빨강</span><span class="b" style="background:oklch(.62 .14 100);border:0;color:#fff">노랑</span><span class="b" style="background:oklch(.62 .14 150);border:0;color:#fff">초록</span><span class="b" style="background:oklch(.62 .14 200);border:0;color:#fff">청록</span><span class="b" style="background:oklch(.62 .14 260);border:0;color:#fff">파랑</span><span class="b" style="background:oklch(.62 .14 320);border:0;color:#fff">자주</span></div></div>
  - kind: bad
    cap: "HSL에서 L을 50%로 묶고 색상만 돌렸다. 숫자는 같은데 노랑과 청록에서는 글자가 사라진다."
    html: |
      <div class="st"><small>hsl(h 90% 50%)</small><div class="g3"><span class="b" style="background:hsl(0 90% 50%);border:0;color:#fff">빨강</span><span class="b" style="background:hsl(55 90% 50%);border:0;color:#fff">노랑</span><span class="b" style="background:hsl(130 90% 50%);border:0;color:#fff">초록</span><span class="b" style="background:hsl(180 90% 50%);border:0;color:#fff">청록</span><span class="b" style="background:hsl(235 90% 50%);border:0;color:#fff">파랑</span><span class="b" style="background:hsl(300 90% 50%);border:0;color:#fff">자주</span></div></div>
---

## 왜 필요한가

HSL의 "밝기 50%"는 계산하기 쉬운 숫자이지 눈이 느끼는 밝기가 아니다. 그래서 색상만 바꿔 배지 여섯 개를 만들면 어떤 것은 눈부시고 어떤 것은 어둡다. OKLCH는 눈이 느끼는 밝기를 기준으로 짜여 있어, L을 고정하면 나머지 색도 비슷한 무게로 나온다.

## 이렇게 쓴다

- **L(0–1)** 을 먼저 정한다. 글자를 올릴 면은 0.5 안팎이거나 0.9 위, 두 쪽 가운데 하나로.
- **C(채도)** 는 0이면 회색이고, 화면에서는 대개 0.25를 넘지 않는다. 색마다 낼 수 있는 최대가 다르다.
- **h(색상각)** 만 돌려 종류를 늘린다. 상태색, 그래프 색, 아바타 색을 만들 때 편하다.
- 대비가 "비슷하게" 유지될 뿐 똑같지는 않다. 글자를 올릴 색은 마지막에 대비를 잰다.

## 흔한 실수

- 채도를 화면이 낼 수 있는 것보다 높게 적는다. 브라우저가 가까운 색으로 당겨 와서 뜻밖의 색이 나온다.
- 한 색을 어둡게 할 때 L만 내린다. 아주 어둡거나 밝은 끝에서는 채도도 함께 줄여야 자연스럽다.

## 코드

```css
.badge { --h: 260; background: oklch(0.94 0.04 var(--h)); color: oklch(0.38 0.12 var(--h)); }
.badge.warn { --h: 70; }
.badge.ok { --h: 150; }
```
