---
name: "막대 그래프"
en: "Bar chart"
category: "그래프"
read: 2
use_when: "종류끼리 크기를 견줄 때. 어느 쪽이 얼마나 큰지를 가장 정확하게 읽는다. 순서에 뜻이 없으면 큰 것부터 놓는다."
avoid_when: "축을 0에서 시작할 수 없을 때, 시간에 따라 이어지는 흐름을 보일 때."
fits: "종류 2–12개쯤(어림)"
confused_with: "원 그래프: 막대는 서로 견주기, 원은 전체에서 차지하는 몫"
source: "Claus Wilke, 『Fundamentals of Data Visualization』 6장 「Visualizing amounts」 · Kate Moran, 「Choosing Chart Types: Consider Context」 (NN/g, 2022)"
refs: ["dataviz-wilke", "nngroup"]
mock: "<svg viewBox=\"0 0 200 104\" style=\"width:100%;height:104px;display:block\" fill=\"none\" stroke-linecap=\"square\"><g fill=\"var(--ink)\"><path d=\"M46 10h140v14H46z\"/><path d=\"M46 34h98v14H46z\" fill=\"var(--ink-3)\"/><path d=\"M46 58h70v14H46z\" fill=\"var(--ink-3)\"/><path d=\"M46 82h34v14H46z\" fill=\"var(--ink-3)\"/></g><g fill=\"var(--ink-2)\" font-size=\"10\"><text x=\"6\" y=\"21\">서울</text><text x=\"6\" y=\"45\">부산</text><text x=\"6\" y=\"69\">대구</text><text x=\"6\" y=\"93\">광주</text></g></svg>"
examples:
  - kind: good
    cap: "큰 것부터, 0에서 시작해, 이름과 값을 바로 붙였다."
    html: |
      <div class="st" style="gap:7px;font-size:13px"><b>빌린 책은 소설이 가장 많다</b><div style="display:grid;grid-template-columns:46px 1fr 34px;gap:8px;align-items:center"><span>소설</span><i style="height:18px;background:var(--ink)"></i><span>420</span><span>아이</span><i style="height:18px;background:var(--ink-3);width:71%"></i><span>298</span><span>요리</span><i style="height:18px;background:var(--ink-3);width:44%"></i><span>185</span><span>여행</span><i style="height:18px;background:var(--ink-3);width:23%"></i><span>97</span></div></div>
  - kind: bad
    cap: "순서가 뒤죽박죽, 이름은 누워 있고 색은 뜻이 없다."
    html: |
      <div class="st"><svg viewBox="0 0 260 150"><g><rect x="20" y="70" width="34" height="50" fill="#e8590c"/><rect x="74" y="20" width="34" height="100" fill="#2f9e44"/><rect x="128" y="95" width="34" height="25" fill="#1971c2"/><rect x="182" y="48" width="34" height="72" fill="#9c36b5"/></g><path d="M10 120H250" stroke="currentColor"/><g font-size="11" fill="currentColor"><text x="30" y="126" transform="rotate(50 30 126)">요리</text><text x="84" y="126" transform="rotate(50 84 126)">소설</text><text x="138" y="126" transform="rotate(50 138 126)">여행</text><text x="192" y="126" transform="rotate(50 192 126)">아이</text></g></svg></div>
---

## 이렇게 쓴다

- 종류끼리 **크기를 견줄 때** 가장 먼저 떠올린다. 눈이 길이를 가장 잘 읽는다.
- 이름이 길거나 여섯을 넘으면 **가로 막대**. 글자가 눕지 않는다.
- 순서에 뜻이 없으면 큰 것부터. 요일, 나이처럼 순서가 있으면 그 순서대로.
- 축은 0부터.
- 말하려는 막대 하나만 진하게, 나머지는 회색.
- 값을 막대 끝에 적으면 눈금선은 지워도 된다.

## 흔한 실수

- 막대마다 다른 색. 이름이 이미 종류를 말하는데 색이 또 말한다.
- 입체로 그린다. 어디가 끝인지 모른다.
- 열다섯 개를 다 보인다. 앞의 여덟 개와 "그 밖에"로 묶는다.
- 막대 사이가 막대보다 넓다. 사이는 막대의 절반쯤.
