---
name: "아웃라인 버튼"
en: "Outlined button"
category: "버튼"
emphasis: 4
use_when: "주 행동 옆에 놓는 대안. \"임시 저장\", \"이전\"."
avoid_when: "주 행동이 없는 자리에 혼자 둘 때 — 그 자리의 주 행동이라면 채운 버튼으로."
per_view: "주 버튼 옆에 1–2개"
confused_with: "텍스트 버튼: 테두리가 누를 수 있는 범위를 보여 줘서 버튼이라는 게 더 분명하다"
source: "Material Design 3 Buttons (outlined) · GOV.UK Design System Button (secondary)"
refs: ["material-design-3", "gov-uk"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:60%\"></div><span class=\"bm out\" style=\"left:14px;bottom:12px\">임시 저장</span><span class=\"bm fill\" style=\"right:14px;bottom:12px\">제출</span>"
examples:
  - kind: good
    cap: "주 버튼 옆의 두 번째 선택. 보이지만 앞서지 않는다."
    html: |
      <div class="cd"><h6>예약을 바꿀까요?</h6><p>12일 오후 2시 → 13일 오후 4시</p><div class="rw"><span class="b">이대로 바꾸기</span><span class="b o">다른 시간</span></div></div>
  - kind: bad
    cap: "주 버튼 자리에 혼자 서 있다. 눌러도 되는지, 덜 중요한 것인지 자신이 없다."
    html: |
      <div class="cd"><h6>예약을 바꿀까요?</h6><p>12일 오후 2시 → 13일 오후 4시</p><span class="b o w" style="border-color:var(--rule);color:var(--ink-3)">이대로 바꾸기</span></div>
---

## 이렇게 쓴다

- 채운 버튼과 **짝으로** 쓴다. 하나는 권하는 길, 하나는 다른 길.
- 테두리는 바탕과 3 : 1 이상으로. 연회색 테두리는 못 누르는 버튼처럼 보인다.
- 같은 무게의 선택이 여럿일 때(상품 목록의 "보기")도 좋다. 줄마다 있어도 시끄럽지 않다.
- 채운 버튼과 높이를 맞춘다. 테두리만큼 안쪽 여백을 줄이지 않으면 1–2px 커진다.

## 흔한 실수

- 사진 위에 놓는다. 가는 테두리와 글자가 사진에 묻힌다.
- 고른 칩과 비슷하게 생겼다. 칩은 고르는 것, 버튼은 하는 것이라 모서리나 크기로 나눈다.

## 코드

```css
.btn-outline { background: transparent; color: var(--text); border: 1.5px solid #767676; }
.btn-outline:hover { background: rgb(0 0 0 / .05); }
```
