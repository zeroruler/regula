---
name: "간격 스케일"
order: 4
topic: "비율과 간격"
equation: "다음 단계 ≈ 이전 단계 × 1.25 이상 · 작은 쪽은 촘촘히, 큰 쪽은 성기게"
meaning: "간격을 그때그때 정하지 않고 미리 정한 단계 안에서만 고른다. 작은 값은 2 · 4씩, 큰 값은 16 · 32씩 벌어지게 만들어 이웃한 두 단계가 눈으로 구별되게 한다. 12와 13처럼 거의 같은 값이 둘 있으면 어느 쪽을 쓸지 매번 고민하고, 보는 사람도 차이를 못 느낀다."
source: "IBM Carbon, Spacing (2 · 4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 160) · Atlassian Design System, Spacing (0–80px) · Adam Wathan · Steve Schoger, 『Refactoring UI』 「Establish a spacing and sizing system」 p.60"
refs: ["ibm-carbon","refactoring-ui"]
note: "25%라는 숫자는 『Refactoring UI』의 기준으로 알려져 있지만 책 본문은 직접 읽지 못했다(목차만 확인). Carbon 스케일도 40→48, 80→96은 20%라, 법칙이라기보다 어림으로 본다. Carbon은 스케일 밖의 값은 되도록 쓰지 말고, 브레이크포인트에서는 한두 단계 건너뛰어 줄이라고 한다."
web: "계산 도구의 간격 스케일에서 단계 사이 비율을 볼 수 있다. 좁은 화면에서는 값을 새로 만들지 말고 같은 스케일에서 한 단계 아래 값을 쓴다(예: padding 24 → 16)."
demo: true
examples:
  - kind: show
    cap: "작은 쪽은 촘촘하고 큰 쪽은 성기다. 이웃한 두 단계가 눈으로 구별된다."
    html: |
      <div class="st" style="gap:7px;font-size:12.5px"><div class="rw"><span style="width:26px">4</span><i style="width:4px;height:14px;background:var(--ink)"></i></div><div class="rw"><span style="width:26px">8</span><i style="width:8px;height:14px;background:var(--ink)"></i></div><div class="rw"><span style="width:26px">12</span><i style="width:12px;height:14px;background:var(--ink)"></i></div><div class="rw"><span style="width:26px">16</span><i style="width:16px;height:14px;background:var(--ink)"></i></div><div class="rw"><span style="width:26px">24</span><i style="width:24px;height:14px;background:var(--ink)"></i></div><div class="rw"><span style="width:26px">32</span><i style="width:32px;height:14px;background:var(--ink)"></i></div><div class="rw"><span style="width:26px">48</span><i style="width:48px;height:14px;background:var(--ink)"></i></div><div class="rw"><span style="width:26px">64</span><i style="width:64px;height:14px;background:var(--ink)"></i></div><div class="rw"><span style="width:26px">96</span><i style="width:96px;height:14px;background:var(--ink)"></i></div></div>
  - kind: bad
    cap: "4씩 똑같이 늘린 단계. 44와 48은 나란히 놓아도 구별이 안 돼 고르는 사람마다 다르다."
    html: |
      <div class="st" style="gap:7px;font-size:12.5px"><div class="rw"><span style="width:26px">36</span><i style="width:72px;height:14px;background:var(--ink-3)"></i></div><div class="rw"><span style="width:26px">40</span><i style="width:80px;height:14px;background:var(--ink-3)"></i></div><div class="rw"><span style="width:26px">44</span><i style="width:88px;height:14px;background:var(--ink-3)"></i></div><div class="rw"><span style="width:26px">48</span><i style="width:96px;height:14px;background:var(--ink-3)"></i></div><div class="rw"><span style="width:26px">52</span><i style="width:104px;height:14px;background:var(--ink-3)"></i></div></div>
---

## 왜 필요한가

눈은 차이를 뺄셈이 아니라 비율로 느낀다. 4와 8은 두 배라 크게 다르지만 60과 64는 같아 보인다. 그래서 큰 쪽으로 갈수록 간격을 더 벌려야 "한 단계 위"라는 느낌이 유지된다.

## 이렇게 쓴다

- 여덟에서 열 단계면 대부분의 화면을 덮는다.
- 고를 때는 한 값을 넣어 보고 **한 단계 위와 아래를 함께** 본다. 셋 가운데 하나는 분명히 낫다.
- 이름은 번호나 크기로 짓는다. `space-4`처럼 쓰면 중간에 끼워 넣기 쉽다.

## 흔한 실수

- 단계를 너무 많이 둔다. 스무 개면 다시 감으로 고르게 된다.
- 작은 쪽에 비율을 그대로 적용한다. 4, 5, 6, 8이 되어 쓸모없는 단계가 생긴다.
