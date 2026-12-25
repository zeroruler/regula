---
name: "반응형 이미지"
order: 8
topic: "아이콘과 이미지"
equation: "srcset + sizes → 크기만 다르게 · <picture> → 다르게 자른 그림"
meaning: "휴대폰에 데스크톱용 큰 사진을 보내면 데이터만 버리고, 작은 사진을 크게 늘리면 흐려진다. 같은 그림을 여러 크기로 주고 브라우저가 고르게 한다. 좁은 화면에서 주제가 너무 작아지면 아예 다르게 자른 그림을 준다."
source: "MDN, 「Using responsive images in HTML」"
refs: []
web: "<img srcset=\"s.jpg 480w, l.jpg 1200w\" sizes=\"(max-width: 600px) 100vw, 50vw\">. 고해상도 화면은 더 큰 것을 알아서 받는다."
demo: false
examples:
  - kind: good
    cap: "휴대폰은 작은 파일을, 큰 화면은 큰 파일을 고른다. 휴대폰용은 인물 쪽으로 잘랐다."
    html: |
      <div class="rw" style="align-items:flex-end"><div style="width:92px;border:1.5px solid var(--ink);border-radius:10px;overflow:hidden"><svg viewBox="0 0 92 116"><rect width="92" height="116" fill="var(--rule)"/><circle cx="46" cy="50" r="20" fill="var(--ink-2)"/><path d="M8 116c4-48 72-48 76 0Z" fill="var(--ink-2)"/></svg></div><div style="flex:1;border:1.5px solid var(--ink)"><svg viewBox="0 0 260 110"><rect width="260" height="110" fill="var(--rule)"/><path d="M0 84L60 40l40 30 50-46 110 66v20H0Z" fill="var(--ink-3)"/><circle cx="190" cy="60" r="9" fill="var(--ink)"/><path d="M172 110c2-40 34-40 36 0Z" fill="var(--ink)"/></svg></div></div><div class="sb"><small>480w · 세로</small><small>1600w · 가로</small></div>
  - kind: bad
    cap: "큰 사진을 그대로 줄였다. 사람은 점이 되고, 필요 없는 데이터를 받는다."
    html: |
      <div class="rw" style="align-items:flex-end;justify-content:center"><div style="width:92px;border:1.5px solid var(--ink);border-radius:10px;overflow:hidden;height:130px"><svg viewBox="0 0 260 110"><rect width="260" height="110" fill="var(--rule)"/><path d="M0 84L60 40l40 30 50-46 110 66v20H0Z" fill="var(--ink-3)"/><circle cx="190" cy="60" r="9" fill="var(--ink)"/><path d="M172 110c2-40 34-40 36 0Z" fill="var(--ink)"/></svg><small style="padding:6px;display:block">1600w</small></div></div>
---

## 왜 필요한가

화면 폭은 320부터 3000이 넘게까지 있고, 화소의 촘촘함도 다르다. 파일 하나로는 누군가는 낭비하고 누군가는 흐린 그림을 본다. 여러 크기를 적어 주면 고르는 일은 브라우저가 한다.

## 이렇게 쓴다

- **같은 그림, 다른 크기**는 `srcset`과 `sizes`로. 폭 두 배쯤씩 서너 개면 된다.
- **다른 그림**(휴대폰에서는 세로로 자른 것)은 `<picture>`로.
- `sizes`에는 "이 이미지가 화면에서 얼마나 넓게 보이는지"를 적는다. 틀리면 엉뚱한 크기를 받는다.
- 아이콘과 로고는 SVG 하나로 끝낸다.

## 흔한 실수

- `sizes`를 빼먹는다. 브라우저는 화면 전체 폭이라고 여기고 큰 파일을 받는다.
- 개발자 도구에서 확인하지 않는다. 실제로 받은 파일 이름을 보면 바로 안다.

## 코드

```html
<img
  src="lake-800.jpg"
  srcset="lake-480.jpg 480w, lake-800.jpg 800w, lake-1600.jpg 1600w"
  sizes="(max-width: 640px) 100vw, 50vw"
  width="1600" height="900" alt="안개 낀 호수">
```
