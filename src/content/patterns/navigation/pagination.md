---
name: "페이지네이션"
en: "Pagination"
category: "내비게이션"
scope: 1
use_when: "검색 결과처럼 긴 목록을 쪽으로 나눠, 지금 어디쯤인지와 특정 쪽으로 돌아가는 길을 줄 때."
avoid_when: "끝없이 훑는 피드. 그때는 \"더 보기\"나 무한 스크롤 — 다만 무한 스크롤은 바닥글에 닿을 수 없게 만든다."
fits: "목록 하나 안에서"
confused_with: "\"더 보기\" 버튼: 페이지네이션은 위치를 기억하고 공유할 수 있고, 더 보기는 흐름을 끊지 않는다"
source: "GOV.UK Design System Pagination · Nielsen Norman Group 「Infinite Scrolling: When to Use It, When to Avoid It」"
refs: ["gov-uk", "nngroup"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:80%\"></div><div class=\"ln\" style=\"width:65%\"></div><div class=\"pg\"><span>‹</span><span>1</span><span class=\"on\">2</span><span>3</span><span>…</span><span>9</span><span>›</span></div>"
examples:
  - kind: good
    cap: "전체 양과 지금 자리가 보인다. \"7쪽에 있던 것\"을 다시 찾아갈 수 있다."
    html: |
      <div class="st"><div class="li"><span>제12회 정기 공연 안내</span><small>11. 20.</small></div><div class="li"><span>주차장 공사 알림</span><small>11. 18.</small></div><div class="rw" style="justify-content:center;gap:6px"><span class="b t">‹ 이전</span><span class="cp" style="border:0">1</span><span class="cp" style="border:0">…</span><span class="cp" style="border:0">6</span><span class="cp on">7</span><span class="cp" style="border:0">8</span><span class="b t">다음 ›</span></div><small style="text-align:center">243개 중 61–70</small></div>
  - kind: bad
    cap: "번호가 열 개씩 깨알처럼. 지금이 몇 쪽인지 굵기로만 겨우 구별된다."
    html: |
      <div class="st"><div class="li"><span>제12회 정기 공연 안내</span><small>11. 20.</small></div><div style="font-size:10px;text-align:center;letter-spacing:3px">≪ ‹ 1 2 3 4 5 6 <b>7</b> 8 9 10 › ≫</div></div>
---

## 이렇게 쓴다

- 찾고 견주고 **다시 돌아오는 목록**에. 검색 결과, 게시판, 관리 화면.
- 처음, 끝, 지금의 양옆만 보이고 나머지는 "…"으로 줄인다.
- "이전 / 다음"을 가장 크게. 대부분 이것만 누른다. 휴대폰에서는 번호를 빼고 "7 / 25"만 둬도 된다.
- **쪽 번호를 주소에 넣는다.** 새로 고쳐도, 링크를 보내도 같은 곳이 나온다.
- 넘기면 목록의 맨 위로 올려 준다.

## 흔한 실수

- 첫 쪽에서 "이전"이 사라져 "다음"의 자리가 바뀐다. 연달아 누르던 손이 어긋난다. 자리는 지킨다.
- 거르기를 바꿨는데 7쪽에 그대로 있다. 1쪽으로 돌아가야 한다.
- 글 하나를 여러 쪽으로 쪼갠다. 이어 읽는 글은 한 장으로 둔다.

## 코드

```html
<nav aria-label="쪽 번호">
  <a href="?page=6" rel="prev">이전</a>
  <a href="?page=7" aria-current="page">7</a>
  <a href="?page=8" rel="next">다음</a>
</nav>
```
