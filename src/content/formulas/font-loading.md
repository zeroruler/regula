---
name: "웹폰트 불러오기"
order: 27
topic: "타이포그래피"
equation: "WOFF2 + 쓰는 글자만(unicode-range) + font-display"
meaning: "서체 파일이 늦으면 글자가 안 보이거나, 다른 서체로 보이다가 바뀌며 화면이 밀린다. 가장 잘 줄어드는 WOFF2 형식을 쓰고, 필요한 글자 조각만 받게 나눈다. 한중일 서체는 글자 수가 많아 이 일이 특히 어렵다."
source: "web.dev, 「Best practices for fonts」"
refs: ["web-dev"]
web: "한글 서체는 조각으로 나눠 주는 배포판(dynamic subset)이나 Google Fonts를 쓴다. font-display: swap은 글자를 먼저 보여 주고, optional은 늦으면 바꾸지 않아 화면이 밀리지 않는다."
demo: false
examples:
  - kind: good
    cap: "먼저 기기 서체로 글을 보여 주고, 다 받으면 바꾼다. 기다리는 동안에도 읽을 수 있다."
    html: |
      <div class="g2"><div class="cd"><small>0.4초</small><b style="font-family:sans-serif">오늘의 공지</b><p style="font-family:sans-serif;font-size:13px">도서관은 6시에 닫아요.</p></div><div class="cd"><small>1.8초</small><b style="font-family:var(--display)">오늘의 공지</b><p style="font-size:13px">도서관은 6시에 닫아요.</p></div></div>
  - kind: bad
    cap: "서체가 올 때까지 글자를 숨겼다. 느린 통신에서는 빈 화면이다."
    html: |
      <div class="g2"><div class="cd" style="min-height:104px"><small>0.4초</small></div><div class="cd" style="min-height:104px"><small>1.8초</small></div></div>
---

## 왜 필요한가

한글 서체 파일은 글자가 만 자 넘게 들어 있어 라틴 서체보다 훨씬 크다. 통째로 받으면 페이지에서 가장 무거운 것이 사진이 아니라 서체일 때도 있다. 읽으러 온 사람을 서체 때문에 기다리게 할 수는 없다.

## 이렇게 쓴다

- **조각으로 나눈 것을 쓴다.** Google Fonts나 dynamic subset을 주는 배포본은 화면에 있는 글자의 조각만 받는다.
- **굵기는 두세 개만.** 굵기 하나가 파일 하나다. 가변 서체라면 하나로 묶을 수 있다.
- **`font-display: swap`** 이면 기기 서체로 먼저 보인다. 바뀔 때의 흔들림이 싫다면 `optional`을 쓴다.
- 대신할 기기 서체의 크기를 비슷하게 맞추면(`size-adjust`) 바뀔 때 덜 밀린다.

## 흔한 실수

- 제목 한 줄에 쓸 서체를 통째로 받는다. 정해진 글자만 있으면 그 글자만 뽑아 쓴다.
- 서체의 라이선스를 보지 않고 조각을 낸다. 고쳐서 나눠 쓰는 것을 막는 서체도 있다.

## 코드

```css
@font-face {
  font-family: "본문";
  src: url("/fonts/body-kr-01.woff2") format("woff2");
  font-display: swap;
  unicode-range: U+AC00-AC7F;   /* 이 조각에 든 글자 */
}
```
