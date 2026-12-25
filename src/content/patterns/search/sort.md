---
name: "정렬"
en: "Sort"
category: "찾기와 거르기"
browse: 5
use_when: "결과를 하나도 빼지 않고 순서만 바꿔 보고 싶을 때 — 가격 낮은 순, 최신 순, 평점 순. 표라면 열 머리를 눌러 정렬한다."
avoid_when: "사용자가 원하는 것이 일부를 빼는 일일 때(필터). 지금 무슨 순서인지 보이지 않게 둘 때."
fits: "기준 몇 개 · 지금 기준을 늘 표시"
confused_with: "필터: 정렬은 개수를 그대로 두고 순서만 바꾸고, 필터는 조건에 안 맞는 항목을 뺀다"
source: "W3C WAI-ARIA APG Sortable Table (정렬된 열 머리에 aria-sort, 머리 글자는 버튼으로) · Page Laubheimer, 「Data Tables: Four Major User Tasks」 (NN/g, 2022)"
refs: ["nngroup"]
mock: "<div class=\"srt\"><b></b><span>낮은 가격순 ▾</span></div><div class=\"srl\"><i></i><b style=\"width:50%\"></b><s></s></div><div class=\"srl\"><i></i><b style=\"width:62%\"></b><s></s></div><div class=\"srl\"><i></i><b style=\"width:40%\"></b><s></s></div>"
examples:
  - kind: good
    cap: "지금 어떤 순서인지 버튼에 쓰여 있다. 누르면 네 가지 가운데 고른다."
    html: |
      <div class="st"><div class="sb"><small>숙소 48곳</small><span class="b o" style="padding:6px 12px">낮은 가격순 ▾</span></div><div class="li"><span>강변 민박</span><b>52,000</b></div><div class="li"><span>숲길 게스트하우스</span><b>58,000</b></div><div class="li"><span>바닷가 민박</span><b>70,000</b></div></div>
  - kind: bad
    cap: "\"추천순\"인데 무엇을 추천했는지 말이 없다. 맨 위 둘은 광고다."
    html: |
      <div class="st"><div class="sb"><small>숙소 48곳</small><span class="b o" style="padding:6px 12px">추천순 ▾</span></div><div class="li"><span>리버뷰 호텔 <small style="font-size:8px">AD</small></span><b>310,000</b></div><div class="li"><span>스카이 리조트 <small style="font-size:8px">AD</small></span><b>280,000</b></div><div class="li"><span>강변 민박</span><b>52,000</b></div></div>
---

## 이렇게 쓴다

- 정렬은 **순서만**, 필터는 **양을** 바꾼다. 두 버튼을 나란히 두되 섞지 않는다.
- 지금 기준을 버튼에 그대로 쓴다. 아이콘만 두지 않는다.
- 기준은 네댓 개. 사람이 정말 묻는 것으로. 싼 순, 가까운 순, 새것 순, 후기 좋은 순.
- 방향까지 이름에 담는다. "가격순"이 아니라 "낮은 가격순".
- 처음 순서는 가장 많은 사람에게 도움이 되는 것으로 하고, 추천순이라면 무엇을 보고 정했는지 알린다.

## 흔한 실수

- 정렬을 바꾸면 걸어 둔 필터가 풀린다.
- 후기 하나에 5점인 것이 맨 위로 온다. 개수까지 함께 셈한다.
- 광고를 섞으면서 표시를 숨긴다.
