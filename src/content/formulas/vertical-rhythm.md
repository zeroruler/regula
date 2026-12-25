---
name: "수직 리듬"
order: 4.3
topic: "비율과 간격"
equation: "세로 여백 = 본문 행간 × n (n = ½, 1, 2 …)"
meaning: "본문 한 줄의 높이를 박자로 삼아 문단 사이, 제목 위아래 여백도 그 배수로 맞춘다. 글줄이 일정한 간격의 가로줄 위에 놓여 긴 글이 차분하게 읽힌다. 여백 하나만 박자에서 어긋나도 그 아래 글줄이 모두 밀린다. 동아시아 문서에서는 글줄은 박자에 맞추되 테두리나 여백이 끼면 억지로 당기지 않고 박자를 밀어내는 느슨한 방식이 널리 쓰였다."
source: "W3C, CSS Rhythmic Sizing Module Level 1 (Working Draft, 2026-02-17) §1.1 Vertical Rhythms · MDN, <length> (lh · rlh 단위)"
refs: []
note: "block-step · line-height-step처럼 리듬을 강제하는 CSS 속성은 아직 초안이다."
web: "문단 사이를 margin-block: 1lh처럼 lh 단위로 잡는다. 제목은 행간이 달라 박자가 쉽게 어긋나므로, 엄격히 맞추기보다 본문 문단 사이만 맞춰도 효과가 크다."
demo: true
examples:
  - kind: good
    cap: "줄 높이 24를 박자로 삼았다. 제목 아래 12, 문단 사이 24. 글줄이 고른 간격에 놓인다."
    html: |
      <div style="background:repeating-linear-gradient(var(--surface) 0 23px,var(--rule) 23px 24px);padding:0 6px"><div style="font-size:19px;font-weight:700;line-height:24px;margin-bottom:0">국수 삶는 법</div><p style="line-height:24px;margin-bottom:24px">물이 끓으면 소금을 넣고 면을 펼쳐 넣는다.</p><p style="line-height:24px">넘치려 하면 찬물을 반 컵 붓는다.</p></div>
  - kind: bad
    cap: "같은 글을 제각각의 간격으로. 글줄이 기준선에서 조금씩 떠다닌다."
    html: |
      <div style="background:repeating-linear-gradient(var(--surface) 0 23px,var(--rule) 23px 24px);padding:0 6px"><div style="font-size:19px;font-weight:700;line-height:31px;margin-bottom:9px">국수 삶는 법</div><p style="line-height:21px;margin-bottom:17px">물이 끓으면 소금을 넣고 면을 펼쳐 넣는다.</p><p style="line-height:21px">넘치려 하면 찬물을 반 컵 붓는다.</p></div>
---

## 왜 필요한가

긴 글에서 여백이 들쭉날쭉하면 까닭 없이 산만하다. 본문 한 줄의 높이를 단위로 삼으면 제목, 그림, 인용이 끼어들어도 다시 같은 박자로 돌아온다. 음악에서 박자가 한결같은 것과 비슷하다.

## 이렇게 쓴다

- 본문의 줄 높이를 먼저 정한다. 16px에 1.5면 24px이 한 박자다.
- 문단 사이는 한 박자, 소제목 위는 두 박자, 아래는 반 박자처럼 배수로 정한다.
- `rlh` 단위(문서 뿌리의 줄 높이)를 쓰면 배수를 그대로 적을 수 있다.

## 흔한 실수

- 모든 줄을 기준선에 억지로 맞춘다. 웹에서는 그림 높이와 글자 크기가 늘 바뀌니 배수만 지켜도 충분하다.
- 앱의 도구 화면에까지 적용한다. 긴 글에서 가장 쓸모 있다.

## 코드

```css
:root { line-height: 1.5; }
p { margin-bottom: 1rlh; }
h2 { margin: 2rlh 0 .5rlh; }
```
