---
name: "대체 텍스트"
order: 93
topic: "사용성과 접근성"
equation: "뜻이 있는 이미지 → alt=\"뜻\" · 장식 이미지 → alt=\"\" · 아이콘 버튼 → aria-label"
meaning: "화면 낭독기는 이미지 대신 대체 텍스트를 읽는다. 무엇이 그려졌는지가 아니라 그 자리에서 무엇을 전하는지 적는다. 장식이면 비워서 건너뛰게 한다."
source: "WCAG 2.2 1.1.1 Non-text Content (A) · WAI Images Tutorial"
refs: ["wcag-22"]
web: "돋보기 아이콘 버튼의 이름은 \"돋보기\"가 아니라 \"검색\". 그래프 이미지는 핵심 수치를 한 문장으로."
demo: false
examples:
  - kind: good
    cap: "그림이 하는 말을 적었다. 못 보는 사람도 같은 것을 안다."
    html: |
      <div class="st"><svg viewBox="0 0 260 96"><path d="M10 86H250" stroke="var(--ink-3)"/><path d="M14 74L60 70 106 60 152 44 198 28 246 14" fill="none" stroke="currentColor" stroke-width="3"/></svg><pre style="white-space:pre-wrap">alt="회원 수. 1월 200명에서 6월 1,040명으로 다섯 배가 됐다"</pre></div>
  - kind: bad
    cap: "파일 이름을 그대로 읽거나, 그림이라는 것만 말한다."
    html: |
      <div class="st"><svg viewBox="0 0 260 96"><path d="M10 86H250" stroke="var(--ink-3)"/><path d="M14 74L60 70 106 60 152 44 198 28 246 14" fill="none" stroke="currentColor" stroke-width="3"/></svg><pre style="white-space:pre-wrap">🔊 "아이엠지 언더바 4021 점 피엔지"
      🔊 "그래프 이미지"</pre></div>
---

## 무엇을 적을까

"이 그림을 전화로 읽어 준다면 뭐라고 할까?"를 떠올린다. **그 자리에서 그림이 하는 일**을 적는다. 같은 사진도 자리에 따라 다르다.

| 그림 | 적을 것 |
|---|---|
| 상품 사진 | 색, 모양, 상태. "손잡이가 두 개인 검은 무쇠 냄비" |
| 그래프 | 결론. 자세한 값은 표로 따로 |
| 그림이 링크 | 가는 곳. "홈으로" |
| 아이콘 버튼 | 하는 일. "검색" |
| 분위기 사진, 무늬 | 비워 둔다 `alt=""` |
| 옆에 같은 말이 있는 아이콘 | 비워 둔다 |

## 이렇게 쓴다

- 한 문장, 필요하면 두 문장. "~의 사진"은 빼도 된다. 낭독기가 그림이라고 말해 준다.
- 글자가 든 그림은 그 글자를 그대로.
- 사람 사진은 글과 관계있는 만큼만. 이름, 하는 일, 표정.

## 흔한 실수

- `alt`를 아예 빼먹는다. 파일 이름을 읽는다. **비워 두는 것과 없는 것은 다르다.**
- 검색에 걸리려고 낱말을 늘어놓는다.
- 올리는 사람에게 묻지 않는다. 사진 올리는 화면에 "못 보는 분께 설명하기" 칸을 둔다.

## 코드

```html
<img src="pot.avif" alt="손잡이가 두 개인 검은 무쇠 냄비">
<img src="wave.svg" alt="">
<button aria-label="검색"><svg aria-hidden="true">…</svg></button>
```
