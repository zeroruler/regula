---
name: "핀치"
en: "Pinch to zoom"
category: "제스처"
discover: 4
use_when: "사진, 지도, 문서처럼 크게 보고 싶은 내용을 두 손가락으로 확대 · 축소할 때."
avoid_when: "웹 페이지에서 확대를 막을 때(user-scalable=no) — 글자를 키워 읽는 사람을 막는다. 두 손가락이 유일한 방법일 때."
fits: "+ · − 버튼, 두 번 탭 확대"
confused_with: "두 번 탭: 둘 다 확대에 쓰이지만 핀치는 배율을 자유롭게, 두 번 탭은 정해진 배율로. 여러 손가락 동작에는 한 손가락 대체 수단"
source: "Apple HIG Gestures · WCAG 2.2 2.5.1 Pointer Gestures · 1.4.4 Resize Text"
refs: ["apple-hig"]
mock: "<div class=\"gzoom\"><i></i></div><i class=\"fing\" style=\"left:30%;top:70px\"></i><i class=\"fing\" style=\"left:62%;top:34px\"></i>"
examples:
  - kind: good
    cap: "두 손가락으로도, 버튼으로도 키운다. 한 손으로 든 사람도 쓸 수 있다."
    html: |
      <div class="wn"><div style="flex:1;background:repeating-linear-gradient(30deg,var(--rule) 0 2px,transparent 2px 34px),repeating-linear-gradient(120deg,var(--rule) 0 2px,transparent 2px 46px),var(--surface);position:relative;min-height:190px"><b style="position:absolute;left:44%;top:44%">📍 약국</b><div style="position:absolute;right:12px;bottom:12px;background:var(--surface);border:1.5px solid var(--ink);border-radius:6px;text-align:center"><div style="padding:9px 15px;border-bottom:1px solid var(--rule)">＋</div><div style="padding:9px 15px">−</div></div></div></div>
  - kind: bad
    cap: "확대를 막아 둔 페이지. 작은 글씨를 키워 볼 방법이 없다."
    html: |
      <div class="pn" style="height:210px;border-radius:12px"><div class="hd">약 설명서</div><div class="bd" style="font-size:8.5px;line-height:1.5"><p>성인은 1회 1정을 1일 3회 식후 30분에 복용하며 다른 해열진통제와 함께 복용하지 않습니다. 간 질환이 있는 사람은 의사와 상의하십시오.</p><b class="e">🚫 user-scalable=no</b></div></div>
---

## 이렇게 쓴다

- 지도, 사진, 도면처럼 **가까이 보는 것**에.
- 손가락 사이의 자리를 중심으로 커진다. 화면 가운데가 아니다.
- **＋ · − 버튼**이나 두 번 누르기를 함께. 한 손, 마우스, 키보드로도 된다.
- 너무 작아지거나 커지지 않게 한계를 두고, 처음 크기로 돌아가는 길을 둔다.

## 페이지 확대를 막지 않는다

- `user-scalable=no`나 `maximum-scale=1`을 넣지 않는다. 글자를 키워 읽는 사람의 길이다.
- 확대해도 배치가 견디는지 본다.

## 흔한 실수

- 페이지 안의 작은 지도가 스크롤을 붙잡는다. 두 손가락일 때만 지도를 움직이게 하거나 눌러서 크게 열게 한다.

## 코드

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```
