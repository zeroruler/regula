---
name: "이미지 자리 잡기"
order: 6
topic: "아이콘과 이미지"
equation: "<img width height> 또는 aspect-ratio → 받기 전에 자리부터"
meaning: "이미지의 비율을 미리 알려 주면 브라우저가 자리를 비워 두어, 사진이 도착해도 아래 글이 밀리지 않는다. 목록의 사진은 한 비율로 통일하면 격자가 가지런하다."
source: "web.dev, 「Optimize Cumulative Layout Shift」 · Una Kravets, 「The CSS aspect-ratio property」 (web.dev)"
refs: ["web-dev"]
web: "img { width: 100%; height: auto }와 함께 width · height 속성을 적는다. 비율이 제각각인 사진은 aspect-ratio: 4 / 3; object-fit: cover로 맞춘다."
demo: false
examples:
  - kind: good
    cap: "사진이 오기 전부터 자리가 있다. 도착해도 아래 글이 움직이지 않는다."
    html: |
      <div class="g2"><div class="cd"><small>받는 중</small><div style="aspect-ratio:4/3;background:var(--rule)"></div><b>호박죽</b></div><div class="cd"><small>도착</small><i class="im" style="aspect-ratio:4/3;height:auto"></i><b>호박죽</b></div></div>
  - kind: bad
    cap: "자리를 모르니 0에서 시작한다. 읽던 글이 갑자기 아래로 밀린다."
    html: |
      <div class="g2" style="align-items:start"><div class="cd"><small>받는 중</small><b>호박죽</b></div><div class="cd"><small>도착</small><i class="im" style="aspect-ratio:4/3;height:auto"></i><b>↓ 호박죽</b></div></div>
---

## 왜 필요한가

브라우저는 이미지를 받기 전에는 높이를 모른다. 비율 하나만 알려 주면 폭으로 높이를 셈해 자리를 비워 둔다. 화면 밀림을 막는 가장 값싼 방법이다.

## 이렇게 쓴다

- `<img>`에 원본의 `width`와 `height`를 늘 적는다. CSS로 `height: auto`를 주면 비율만 쓰인다.
- 여러 사람이 올린 사진은 한 비율로 맞추고 `object-fit: cover`로 자른다. 4 : 3, 1 : 1, 16 : 9 가운데 하나.
- 얼굴이나 물건이 잘리면 `object-position`으로 보일 곳을 정한다.
- 자리에 옅은 바탕색을 깔아 둔다. 빈 구멍처럼 보이지 않는다.

## 흔한 실수

- 폭과 높이를 모두 고정해 사진이 찌그러진다.
- 물건 전체를 봐야 하는 상품 사진을 `cover`로 자른다. 이때는 `contain`과 흰 바탕을 쓴다.

## 코드

```html
<img src="soup.jpg" width="800" height="600" alt="호박죽 한 그릇">
```

```css
img { max-width: 100%; height: auto; }
.thumb { aspect-ratio: 4 / 3; object-fit: cover; width: 100%; }
```
