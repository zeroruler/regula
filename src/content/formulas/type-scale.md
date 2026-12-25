---
name: "모듈러 타입 스케일"
order: 2
topic: "타이포그래피"
equation: "size(n) = base × ratioⁿ"
meaning: "기준 크기에 같은 비율을 거듭 곱해 글자 크기를 정합니다. 단계 사이 간격이 일정하게 느껴져요."
source: "Tim Brown, \"More Meaningful Typography\" (A List Apart)"
refs: []
demo: false
examples:
  - kind: good
    cap: "16px에 1.25를 거듭 곱한 네 크기만 썼다. 단계가 분명해서 어디가 제목인지 바로 보인다."
    html: |
      <div class="st" style="gap:8px"><div style="font-size:31px;font-weight:700;line-height:1.2">가을 산책 모임</div><div style="font-size:20px;font-weight:600">준비물과 만나는 곳</div><p style="font-size:16px">편한 신발과 물 한 병이면 충분해요. 북문 앞에서 만납니다.</p><small style="font-size:12.8px">31 · 20 · 16 · 12.8px</small></div>
  - kind: bad
    cap: "그때그때 정한 19 · 18 · 17 · 15px. 다르긴 한데 왜 다른지 알 수 없다."
    html: |
      <div class="st" style="gap:8px"><div style="font-size:19px;font-weight:600;line-height:1.3">가을 산책 모임</div><div style="font-size:18px;font-weight:500">준비물과 만나는 곳</div><p style="font-size:17px">편한 신발과 물 한 병이면 충분해요. 북문 앞에서 만납니다.</p><small style="font-size:15px">19 · 18 · 17 · 15px</small></div>
---

## 왜 필요한가

크기가 조금씩만 다르면 눈은 "다른 역할"이 아니라 "실수"로 읽는다. 비율을 하나 정해 거듭 곱하면 이웃한 두 단계가 늘 같은 만큼 벌어져서, 크기만 보고도 무엇이 위인지 안다. 고를 때마다 고민하지 않아도 되는 것이 더 큰 이득이다.

## 이렇게 쓴다

- **기준은 본문.** 웹에서는 16px에서 시작하는 것이 무난하다.
- **비율은 화면의 성격으로.** 정보가 많은 도구는 1.125–1.2, 글 위주는 1.25, 소개 페이지는 1.333 이상.
- 한 화면에서 쓰는 크기는 네댓 개로 묶는다. 나머지는 굵기와 색으로 나눈다.
- 계산값은 반올림해도 된다. 31.25px은 31px이나 32px이면 충분하다.

## 흔한 실수

- 휴대폰에서도 같은 비율을 쓴다. 폭이 좁으면 큰 제목이 두세 줄로 꺾이니 비율을 한 단계 낮춘다.
- 스케일에 없는 크기를 "이번만" 더한다. 필요하면 스케일을 고친다.

## 코드

```css
:root {
  --r: 1.25;
  --t0: 1rem;
  --t1: calc(var(--t0) * var(--r));   /* 20px */
  --t2: calc(var(--t1) * var(--r));   /* 25px */
  --t3: calc(var(--t2) * var(--r));   /* 31px */
}
```
