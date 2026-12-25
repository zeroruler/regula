---
name: "8pt 그리드"
order: 3
topic: "비율과 간격"
equation: "spacing ∈ {4, 8, 12, 16, 24, 32, 48, 64 …}"
meaning: "간격과 크기를 8의 배수(작은 곳은 4, 더 작게는 2)로만 씁니다. 자의적인 13px 같은 값이 사라지고, 화면을 여러 사람이 만들어도 간격이 맞아떨어집니다."
source: "Atlassian Design System, Spacing (8px 기본 단위) · U.S. Web Design System, Spacing units (8px 배수) · IBM Carbon, Spacing (2 · 4 · 8의 배수)"
refs: ["ibm-carbon","material-design-3","refactoring-ui"]
note: "Material Design 3의 간격 문서는 스크립트로 그려져 본문을 직접 읽지 못했다."
web: "CSS 변수로 --space-1: 4px, --space-2: 8px …를 정해 두고 margin · padding · gap에는 그 변수만 쓴다."
demo: false
examples:
  - kind: good
    cap: "안쪽 여백 16, 글 사이 8, 버튼 위 16. 모든 값이 8의 배수라 어긋남이 없다."
    html: |
      <div class="cd" style="padding:16px;gap:8px"><b>요가 입문반</b><p>월 · 수 저녁 7시</p><div class="rw" style="gap:8px;margin-top:8px"><span class="b">신청</span><span class="b o">문의</span></div></div>
  - kind: bad
    cap: "13, 7, 19, 5px. 하나씩은 티가 안 나지만 모아 놓으면 줄이 비뚤다."
    html: |
      <div class="cd" style="padding:13px 19px 11px 15px;gap:5px"><b style="margin-left:3px">요가 입문반</b><p>월 · 수 저녁 7시</p><div class="rw" style="gap:5px;margin-top:3px;margin-left:5px"><span class="b" style="padding:9px 13px">신청</span><span class="b o" style="padding:6px 17px">문의</span></div></div>
---

## 왜 필요한가

"여기는 13px이 좋아 보여"가 쌓이면 화면마다 간격이 다르다. 고를 수 있는 값을 줄이면 고민이 줄고, 여러 사람이 만든 화면도 이어 붙었을 때 맞는다. 8은 2와 4로 나눠떨어져 화면 배율이 1.5배, 2배여도 흐려지는 일이 적다.

## 이렇게 쓴다

- **안쪽 여백, 요소 사이, 구역 사이**에 먼저 적용한다.
- 아이콘과 글자 사이처럼 좁은 곳은 4를 쓴다.
- 글자 크기까지 8의 배수일 필요는 없다. 대신 줄 높이를 4의 배수로 맞추면 덩어리의 높이가 맞는다.
- 테두리 1px은 예외로 둔다.

## 흔한 실수

- 값만 8의 배수이고 순서가 없다. 요소 안보다 요소 사이가 넓어야 한다.
- 아이콘이 눈에 가운데가 아닌데 숫자를 지킨다. 마지막 1–2px은 눈을 따른다.

## 코드

```css
:root { --s1: 4px; --s2: 8px; --s3: 12px; --s4: 16px; --s6: 24px; --s8: 32px; --s12: 48px; }
.card { padding: var(--s4); display: grid; gap: var(--s2); }
```
