---
name: "유동 글자 크기"
order: 25
topic: "타이포그래피"
equation: "font-size: clamp(최소, 기울기, 최대)"
meaning: "화면 폭에 따라 글자 크기가 매끄럽게 커지되, 정한 최소와 최대를 넘지 않는다. 제목처럼 큰 글자에 맞는다. 본문은 폭에 따라 바꿀 까닭이 적다."
source: "MDN, 「clamp()」 · Adrian Bece, 「Modern Fluid Typography Using CSS Clamp」 (Smashing Magazine, 2022) · WCAG 2.2 1.4.4 Resize Text (AA)"
refs: ["wcag-22"]
web: "font-size: clamp(1.75rem, 1.2rem + 2.4vw, 3rem). 가운데 값에 vw만 쓰면 사용자가 확대해도 글자가 커지지 않으니 rem을 더하고, 200%까지 커지는지 확인한다."
demo: false
examples:
  - kind: show
    cap: "같은 제목이 폭에 따라 매끄럽게 커진다. 22px보다 작아지지 않고 40px에서 멈춘다."
    html: |
      <div class="st" style="gap:8px"><div style="width:44%;border:1.5px solid var(--ink);padding:8px 10px"><b style="font-size:14px;line-height:1.25;display:block">봄의 첫 수확</b><small style="font-size:10.5px">폭 360 → 22px</small></div><div style="width:68%;border:1.5px solid var(--ink);padding:8px 10px"><b style="font-size:20px;line-height:1.25;display:block">봄의 첫 수확</b><small style="font-size:10.5px">폭 768 → 30px</small></div><div style="border:1.5px solid var(--ink);padding:8px 10px"><b style="font-size:27px;line-height:1.25;display:block">봄의 첫 수확</b><small style="font-size:10.5px">폭 1305부터 → 40px</small></div></div>
  - kind: bad
    cap: "vw로만 적었다. 휴대폰에서는 깨알, 큰 모니터에서는 한 글자가 손바닥만 하다."
    html: |
      <div class="rw" style="align-items:flex-end"><div style="width:84px;border:1.5px solid var(--ink);border-radius:8px;padding:12px 8px;height:120px"><b style="font-size:7px;display:block">봄의 첫 수확</b><small style="font-size:10px">4vw</small></div><div style="flex:1;border:1.5px solid var(--ink);border-radius:4px;padding:12px;height:120px;overflow:hidden"><b style="font-size:52px;line-height:1.1;display:block;white-space:nowrap">봄의 첫 수확</b></div></div>
---

## 왜 필요한가

브레이크포인트마다 제목 크기를 따로 적으면 경계에서 툭툭 바뀌고, 그 사이의 폭에서는 늘 조금 어색하다. 기울기와 한계만 정해 두면 어느 폭에서도 맞는다.

## 이렇게 쓴다

- **최소, 기울기, 최대** 순서로 적는다. 최소는 휴대폰에서 두 줄 안에 들어가는 크기로.
- 기울기에 `rem`을 섞는다. `vw`만 쓰면 사용자가 글자 크기를 키워도 커지지 않는다.
- 큰 제목, 구역 사이 여백처럼 **크게 변해야 하는 값**에만 쓴다.
- 본문은 16–18px로 두고 바꾸지 않는다.

## 흔한 실수

- 최대를 잊는다. 32인치 화면에서 제목이 화면을 채운다.
- 200% 확대에서 확인하지 않는다. 최대와 최소의 차이가 너무 크면 확대해도 덜 커질 수 있다.

## 코드

```css
h1 { font-size: clamp(1.375rem, 0.95rem + 1.9vw, 2.5rem); }
```
