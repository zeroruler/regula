---
name: "탭"
en: "Tap"
category: "제스처"
discover: 1
use_when: "버튼, 링크, 목록 항목처럼 눈에 보이는 것을 눌러서 하는 기본 행동. 다른 제스처는 모두 이것의 지름길이다."
avoid_when: "목표가 작을 때(44pt · 48dp 미만), 눌러서 무슨 일이 생길지 생김새로 알 수 없을 때."
fits: "기본 — 키보드 Enter · Space, 화면 낭독기는 두 번 탭"
confused_with: "두 번 탭: 한 자리에 탭과 두 번 탭을 같이 걸면 첫 탭이 두 번째를 기다리느라 늦어진다. 실행은 누를 때가 아니라 뗄 때"
source: "Apple HIG Gestures · Material Design 3 Gestures · WCAG 2.2 2.5.2 Pointer Cancellation"
refs: ["apple-hig", "material-design-3"]
mock: "<div class=\"ln d\"></div><div class=\"ln\" style=\"width:70%\"></div><span class=\"bm fill\" style=\"left:28px;right:28px;bottom:24px;text-align:center\">지원하기</span><i class=\"fing\" style=\"left:52%;bottom:18px\"></i>"
examples:
  - kind: good
    cap: "눌러도 되는 것처럼 생겼고, 누르면 바로 반응한다."
    html: |
      <div class="st"><span class="b w">길 찾기</span><div class="cd" style="flex-direction:row;align-items:center;justify-content:space-between;background:var(--paper)"><span><b>새봄약국</b><br><small>눌린 줄은 바탕이 어두워진다</small></span><span>›</span></div></div>
  - kind: bad
    cap: "무엇이 눌리는지 모르겠다. 화살표 끝만 눌리고 줄은 안 눌린다."
    html: |
      <div class="st"><p>길 찾기</p><div class="li"><span>새봄약국</span><span style="font-size:9px;border:1px dashed var(--error)">›</span></div></div>
---

## 이렇게 쓴다

- 누를 수 있는 것은 **생김새로 말한다.** 색, 테두리, 밑줄, 화살표.
- 누르는 순간(손을 떼기 전) 모양이 바뀌어야 눌린 줄 안다. 0.1초 안에.
- 영역은 44–48px, 이웃과 8px 이상 떨어뜨린다.
- 손을 대고 밖으로 끌었다 떼면 취소되게 한다. 잘못 누른 사람이 빠져나갈 길이다.
- 진짜 `<button>`과 `<a>`를 쓰면 키보드와 화면 낭독기까지 저절로 된다.

## 흔한 실수

- 마우스를 올려야 버튼이 나타난다. 손가락에는 "올리기"가 없다.
- 닿자마자 실행된다(`touchstart`, `pointerdown`). 스크롤하려던 손가락에 눌린다.
- 카드 안의 하트를 눌렀는데 카드가 열린다.

## 코드

```css
.row:active { background: rgb(0 0 0 / .06); }
@media (hover: hover) { .row:hover { background: rgb(0 0 0 / .03); } }
```
