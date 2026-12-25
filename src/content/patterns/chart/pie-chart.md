---
name: "원 그래프"
en: "Pie chart, donut"
category: "그래프"
read: 8
use_when: "전체에서 차지하는 몫을, 조각이 두셋이고 절반이나 4분의 1처럼 쉬운 몫일 때. 둘을 합쳐 절반이 넘는지 보일 때."
avoid_when: "조각끼리 크기를 견줄 때, 조각이 많을 때, 시간에 따른 변화를 보일 때. 각도와 넓이는 눈으로 재기 어렵다."
fits: "조각 2–3개"
confused_with: "막대 그래프: 비슷한 조각의 크기를 견주려면 막대가 정확하다"
source: "Claus Wilke, 『Fundamentals of Data Visualization』 10장 「Visualizing proportions」 · Page Laubheimer, 「Dashboards: Making Charts and Graphs Easier to Understand」 (NN/g, 2017)"
refs: ["dataviz-wilke", "nngroup"]
mock: "<svg viewBox=\"0 0 200 104\" style=\"width:100%;height:104px;display:block\" fill=\"none\" stroke-linecap=\"square\"><circle cx=\"70\" cy=\"52\" r=\"34\" stroke=\"var(--rule)\" stroke-width=\"18\"/><circle cx=\"70\" cy=\"52\" r=\"34\" stroke=\"var(--ink)\" stroke-width=\"18\" stroke-dasharray=\"133 214\" transform=\"rotate(-90 70 52)\" stroke-linecap=\"butt\"/><text x=\"124\" y=\"48\" font-size=\"18\" font-weight=\"600\" fill=\"var(--ink)\">62%</text><text x=\"124\" y=\"64\" font-size=\"10\" fill=\"var(--ink-3)\">휴대폰</text></svg>"
examples:
  - kind: good
    cap: "조각 둘, 절반을 넘는다는 것 하나만 말한다."
    html: |
      <div class="rw" style="gap:22px"><svg viewBox="0 0 100 100" style="width:120px"><circle cx="50" cy="50" r="46" fill="var(--rule)"/><path d="M50 50V4A46 46 0 1 1 18.5 83.5Z" fill="currentColor"/></svg><div class="st" style="gap:4px"><b style="font-size:26px">62%</b><span>휴대폰으로 왔다</span><small>컴퓨터 38%</small></div></div>
  - kind: bad
    cap: "여섯 조각에 비슷비슷한 크기. 2등과 3등을 가릴 수 없다."
    html: |
      <div class="rw" style="gap:18px"><svg viewBox="0 0 100 100" style="width:130px"><path d="M50 50V4A46 46 0 0 1 91.7 30.4Z" fill="#e8590c"/><path d="M50 50L91.7 30.4A46 46 0 0 1 88 75.9Z" fill="#2f9e44"/><path d="M50 50L88 75.9A46 46 0 0 1 48.4 96Z" fill="#1971c2"/><path d="M50 50L48.4 96A46 46 0 0 1 10.6 73.7Z" fill="#9c36b5"/><path d="M50 50L10.6 73.7A46 46 0 0 1 10.6 26.3Z" fill="#e8b10c"/><path d="M50 50L10.6 26.3A46 46 0 0 1 50 4Z" fill="#0c8599"/></svg><small>■ 10대 ■ 20대 ■ 30대 ■ 40대 ■ 50대 ■ 60대</small></div>
---

## 이렇게 쓴다

- **전체에서 차지하는 몫**이 절반, 4분의 1처럼 쉬운 크기이고 조각이 두셋일 때.
- 12시에서 시작해 큰 조각부터 시계 방향으로.
- 조각 위나 옆에 이름과 값을 바로 적는다.
- 가운데를 비운 도넛은 그 자리에 핵심 숫자를 넣을 수 있다. 읽기 쉬워지는 것은 아니다.

## 대부분은 막대가 낫다

조각이 넷을 넘거나, 서로 견주거나, 지난달과 이번 달을 견준다면 막대로 바꾼다. 눈은 각도보다 길이를 훨씬 잘 읽는다.

## 흔한 실수

- 더해서 100%가 아닌 것을 그린다. 여러 개를 고른 설문이 그렇다.
- 원 두 개를 나란히 놓고 달라진 점을 찾으라고 한다.
- 입체로 기울인다. 앞쪽 조각이 실제보다 커 보인다.
