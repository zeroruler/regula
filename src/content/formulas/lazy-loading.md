---
name: "보일 때 불러오기"
order: 9
topic: "아이콘과 이미지"
equation: "첫 화면 밖 이미지 → loading=\"lazy\" · 첫 화면의 큰 이미지 → 바로"
meaning: "화면에 들어올 때쯤 이미지를 받으면 처음 여는 속도가 빨라진다. 반대로 첫 화면의 주인공 이미지까지 미루면 가장 중요한 것이 늦게 뜬다."
source: "web.dev, 「Browser-level image lazy loading for the web」"
refs: ["web-dev"]
web: "첫 화면의 큰 이미지에는 loading=\"lazy\"를 붙이지 않는다. 미루는 이미지에는 width · height를 꼭 적어 자리를 잡아 둔다."
demo: false
examples:
  - kind: good
    cap: "첫 화면의 큰 사진은 바로, 아래의 사진은 다가갈 때 받는다."
    html: |
      <div class="st" style="gap:8px"><div style="border:1.5px solid var(--ink);padding:10px" class="st"><i class="im" style="height:66px"></i><small>첫 화면 · 바로 받음</small></div><div class="g3" style="opacity:.55"><div style="border:1.5px dashed var(--ink-3);height:46px"></div><div style="border:1.5px dashed var(--ink-3);height:46px"></div><div style="border:1.5px dashed var(--ink-3);height:46px"></div></div><small>화면 밖 · 가까워지면 받음</small></div>
  - kind: bad
    cap: "모든 사진에 lazy를 붙였다. 정작 첫 화면의 주인공이 가장 늦게 뜬다."
    html: |
      <div class="st" style="gap:8px"><div style="border:1.5px solid var(--ink);padding:10px" class="st"><div style="height:66px;border:1.5px dashed var(--error);display:grid;place-items:center" class="e">아직 비어 있음</div><small>첫 화면 · 늦게 시작</small></div><div class="g3" style="opacity:.55"><div style="border:1.5px dashed var(--ink-3);height:46px"></div><div style="border:1.5px dashed var(--ink-3);height:46px"></div><div style="border:1.5px dashed var(--ink-3);height:46px"></div></div></div>
---

## 왜 필요한가

긴 페이지의 사진 서른 장을 처음부터 다 받으면, 보지도 않을 사진이 먼저 볼 사진의 길을 막는다. 미루면 처음 뜨는 속도가 빨라지고 데이터도 아낀다. 속성 하나면 된다.

## 이렇게 쓴다

- 화면 아래의 `<img>`와 `<iframe>`에 `loading="lazy"`를 붙인다.
- 첫 화면의 대표 이미지에는 붙이지 않는다. 오히려 `fetchpriority="high"`로 먼저 받게 한다.
- 폭과 높이를 꼭 함께 적는다. 늦게 오는 만큼 밀림도 크게 느껴진다.
- 자리에 옅은 색이나 흐린 미리보기를 깔아 두면 빈 구멍이 덜 보인다.

## 흔한 실수

- 스크립트로 직접 만든다. 브라우저에 이미 있는 기능이고, 스크립트가 실패하면 사진이 영영 안 뜬다.
- 캐러셀의 두 번째 장을 미뤄 놓고, 넘기는 순간에 받기 시작한다. 바로 옆 장은 미리 받는다.

## 코드

```html
<img src="hero.avif" fetchpriority="high" width="1600" height="900" alt="…">
<img src="photo-12.avif" loading="lazy" width="800" height="600" alt="…">
```
