---
name: "숫자 카드"
en: "Big number"
category: "그래프"
read: 1
use_when: "값 하나가 곧 답일 때. 오늘 매출, 남은 재고. 지난번보다 늘었는지 줄었는지를 함께 적는다."
avoid_when: "견줄 기준 없이 숫자만 크게 둘 때, 열 개쯤 늘어놓아 무엇이 중요한지 알 수 없을 때."
fits: "값 1개"
confused_with: "선 그래프: 숫자 카드는 지금 얼마인지를, 선 그래프는 어떻게 여기까지 왔는지를 보여 준다"
source: "Apple HIG Charting data (요약 글을 함께 두기) · Page Laubheimer, 「Dashboards: Making Charts and Graphs Easier to Understand」 (NN/g, 2017)"
refs: ["apple-hig", "nngroup"]
mock: "<span style=\"color:var(--ink-3)\">오늘 방문</span><b style=\"display:block;font-size:34px;line-height:1.25\">1,284</b><span>▲ 지난주보다 12%</span>"
examples:
  - kind: good
    cap: "숫자 하나에 견줄 것을 붙였다. 좋은지 나쁜지 바로 안다."
    html: |
      <div class="st" style="gap:4px"><small>이번 주 새 손님</small><div style="font-size:46px;font-weight:700;line-height:1.1">128명</div><b>▲ 지난주보다 14% 늘었어요</b></div>
  - kind: bad
    cap: "큰 숫자만 여섯 개. 많은 건지 적은 건지, 무엇을 봐야 하는지 모른다."
    html: |
      <div class="g3" style="gap:8px;text-align:center"><div class="cd" style="padding:8px"><b style="font-size:19px">1,204</b><small style="font-size:10px">PV</small></div><div class="cd" style="padding:8px"><b style="font-size:19px">3.18</b><small style="font-size:10px">AVG</small></div><div class="cd" style="padding:8px"><b style="font-size:19px">41%</b><small style="font-size:10px">BR</small></div><div class="cd" style="padding:8px"><b style="font-size:19px">128</b><small style="font-size:10px">NU</small></div><div class="cd" style="padding:8px"><b style="font-size:19px">0.7</b><small style="font-size:10px">CTR</small></div><div class="cd" style="padding:8px"><b style="font-size:19px">992</b><small style="font-size:10px">UV</small></div></div>
---

## 이렇게 쓴다

- **그 숫자 하나로 무언가를 정할 때.** 남은 재고, 오늘 매출, 밀린 주문.
- 세 가지를 함께. 이름, 값, **견줄 것**(지난주, 목표, 평균).
- 늘고 준 것은 화살표와 글로도 쓴다. 색만으로는 모자라고, 환불처럼 늘면 나쁜 것도 있다.
- 큰 수는 줄인다. 1,283,400원보다 "128만 원". 누르면 정확한 값을 보인다.
- 한 화면에 서너 개. 가장 중요한 것을 왼쪽 위에.

## 흔한 실수

- 소수점 아래를 다 보인다. 14.2857%가 아니라 14%.
- 언제 기준인지 없다. "오늘 오후 3시까지"를 작게 적는다.
- 견주는 기간이 다르다. 사흘 지난 이번 주와 지난주 전체를 견준다.
