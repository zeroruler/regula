---
name: "이미지 형식"
order: 7
topic: "아이콘과 이미지"
equation: "로고 · 아이콘 → SVG · 사진 → AVIF / WebP"
meaning: "단순한 도형으로 된 그림은 얼마나 키워도 깨끗한 SVG가 맞다. 사진처럼 복잡한 장면은 SVG로 그리면 오히려 무겁고 사진 같지도 않아, 점으로 된 형식을 쓴다. WebP와 AVIF는 JPEG · PNG보다 대체로 더 작게 줄어든다."
source: "web.dev, 「Choose the right image format」"
refs: ["web-dev"]
web: "글자가 든 이미지는 만들지 않고 글자로 쓴다. 화면을 찍은 그림도 사진처럼 AVIF · WebP로 줄이고, 한 점도 달라지면 안 되는 그림만 PNG로 둔다."
demo: false
examples:
  - kind: show
    cap: "그림의 종류로 고른다. 선과 도형은 SVG, 사진은 AVIF · WebP, 한 점도 달라지면 안 되면 PNG."
    html: |
      <div class="g3" style="text-align:center;font-size:12.5px"><div class="cd cr"><svg viewBox="0 0 24 24" style="width:46px" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M8 13l3 3 5-7"/></svg><b>SVG</b><small>로고 · 아이콘</small></div><div class="cd cr"><i class="im" style="width:100%;height:46px"></i><b>AVIF / WebP</b><small>사진</small></div><div class="cd cr"><i style="width:46px;height:46px;background:repeating-conic-gradient(var(--ink) 0 25%,var(--surface) 0 50%) 0 0/12px 12px"></i><b>PNG</b><small>QR · 도장</small></div></div>
  - kind: bad
    cap: "로고를 작은 JPG로. 키우면 가장자리에 얼룩이 생기고 투명한 바탕도 안 된다."
    html: |
      <div class="rw" style="justify-content:center;background:var(--paper);padding:26px"><div style="background:#fff;color:#333;padding:12px 18px;filter:blur(1.4px) contrast(1.3);font-size:26px;font-weight:800">동네빵집</div></div>
---

## 왜 필요한가

같은 그림도 형식에 따라 파일 크기가 몇 배씩 다르다. 이미지는 대개 페이지에서 가장 무거운 것이라, 형식 하나 바꾸는 것이 다른 최적화 열 가지보다 낫기도 하다.

## 이렇게 쓴다

- **SVG:** 로고, 아이콘, 단순한 그림, 그래프. 크기를 바꿔도 깨끗하고 CSS로 색을 바꿀 수 있다.
- **AVIF, WebP:** 사진과 화면을 찍은 그림. 옛 브라우저를 위해 JPG를 함께 준다.
- **PNG:** 한 점도 바뀌면 안 될 때.
- **움직이는 그림:** GIF 대신 소리 없는 동영상이 훨씬 가볍다.

## 흔한 실수

- 사진을 PNG로 저장한다. 몇 배나 커진다.
- 복잡한 그림을 자동 변환해 SVG로 만든다. 점이 수만 개가 되어 더 무겁다.
- 휴대폰으로 찍은 4000px 원본을 그대로 올린다. 형식보다 크기를 먼저 줄인다.

## 코드

```html
<picture>
  <source srcset="room.avif" type="image/avif">
  <source srcset="room.webp" type="image/webp">
  <img src="room.jpg" width="1200" height="800" alt="창이 큰 거실">
</picture>
```
