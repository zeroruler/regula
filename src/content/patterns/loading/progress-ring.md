---
name: "진행 링"
en: "Progress ring"
category: "로딩"
wait: 7
use_when: "진행률을 아는 작업인데 막대를 놓을 가로 자리가 없을 때. 카드 안, 업로드 중인 썸네일 위, 작은 위젯."
avoid_when: "진행률을 모를 때(그때는 스피너), 남은 양을 정확히 견줘야 할 때 — 같은 퍼센트도 원보다 막대가 읽기 쉽다."
fits: "10초 이상 · 진행률을 아는 작업 · 좁은 자리"
confused_with: "스피너: 둘 다 원이지만 진행 링은 채워진 만큼이 뜻이 있고 숫자를 함께 둔다. 스피너는 끝을 모른다"
source: "Material Design 3 Progress indicators (circular) · Nielsen Norman Group 「Progress Indicators Make a Slow System Less Insufferable」"
refs: ["material-design-3", "nngroup"]
mock: "<div class=\"ringm\" style=\"--p:15\"><span>15%</span></div>"
examples:
  - kind: good
    cap: "작은 자리에서 얼마나 됐는지. 숫자를 함께 적었다."
    html: |
      <div class="li"><svg viewBox="0 0 44 44" style="width:46px"><circle cx="22" cy="22" r="18" fill="none" stroke="var(--rule)" stroke-width="5"/><circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="73.5 113.1" transform="rotate(-90 22 22)"/></svg><div><b>제주 지도 받는 중</b><br><small>65% · 42MB 남음</small></div></div>
  - kind: bad
    cap: "네 링을 견주라고 한다. 68%와 74%는 원으로는 구별되지 않는다."
    html: |
      <div class="rw" style="justify-content:space-between"><svg viewBox="0 0 44 44" style="width:54px"><circle cx="22" cy="22" r="18" fill="none" stroke="var(--rule)" stroke-width="5"/><circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="76.9 113.1" transform="rotate(-90 22 22)"/></svg><svg viewBox="0 0 44 44" style="width:54px"><circle cx="22" cy="22" r="18" fill="none" stroke="var(--rule)" stroke-width="5"/><circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="83.7 113.1" transform="rotate(-90 22 22)"/></svg><svg viewBox="0 0 44 44" style="width:54px"><circle cx="22" cy="22" r="18" fill="none" stroke="var(--rule)" stroke-width="5"/><circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="80.3 113.1" transform="rotate(-90 22 22)"/></svg><svg viewBox="0 0 44 44" style="width:54px"><circle cx="22" cy="22" r="18" fill="none" stroke="var(--rule)" stroke-width="5"/><circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="72.4 113.1" transform="rotate(-90 22 22)"/></svg></div>
---

## 이렇게 쓴다

- 진행률을 알고, **자리가 정사각형으로 좁을 때.** 앱 아이콘 위, 목록의 앞, 버튼 안.
- 12시에서 시작해 시계 방향으로 찬다.
- 32px보다 크면 가운데에 숫자를 넣고, 작으면 옆에 쓴다.
- 받는 중이면 눌러서 멈출 수 있게 하는 것이 흔하다. 가운데에 네모를 그린다.
- 하루 목표처럼 다 채우는 것이 기쁜 일에도 잘 맞는다.

## 흔한 실수

- 여러 개를 견주게 한다. 그때는 막대로.
- 진행률을 모르는데 천천히 채우다 90%에서 멈춘다.
- 도는 스피너와 생김새가 같다. 빈 길(옅은 원)을 함께 그리면 얼마나 남았는지 보여 구별된다.

## 코드

```html
<svg viewBox="0 0 44 44" role="progressbar" aria-valuenow="65" aria-valuemin="0" aria-valuemax="100" aria-label="제주 지도 받는 중">
  <circle cx="22" cy="22" r="18" pathLength="100" stroke-dasharray="65 100" transform="rotate(-90 22 22)"/>
</svg>
```
