---
name: "선 그래프"
en: "Line chart"
category: "그래프"
read: 4
use_when: "시간처럼 순서가 있는 값이 어떻게 변하는지 보일 때. 점을 이어 앞뒤가 있다는 것을 드러낸다."
avoid_when: "순서가 없는 종류를 이을 때, 선이 많아 엉킬 때. 띄엄띄엄 잰 값이면 점도 함께 찍는다."
fits: "선 1–4개"
confused_with: "막대 그래프: 선은 변하는 모양을, 막대는 하나하나의 크기를 읽게 한다"
source: "Claus Wilke, 『Fundamentals of Data Visualization』 13장 「Visualizing time series」"
refs: ["dataviz-wilke"]
mock: "<svg viewBox=\"0 0 200 104\" style=\"width:100%;height:104px;display:block\" fill=\"none\" stroke-linecap=\"square\"><path d=\"M12 8V92H192\" stroke=\"var(--ink-3)\"/><path d=\"M16 78 46 66 76 70 106 44 136 48 172 20\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><path d=\"M16 84 46 80 76 74 106 76 136 66 172 62\" stroke=\"var(--ink-3)\" stroke-width=\"2\"/><g fill=\"var(--ink-2)\" font-size=\"10\"><text x=\"176\" y=\"18\">앱</text><text x=\"176\" y=\"60\">웹</text></g></svg>"
examples:
  - kind: good
    cap: "선 끝에 이름, 말하려는 선만 진하게. 제목이 결론을 말한다."
    html: |
      <div class="st"><b style="font-size:13.5px">여름부터 자전거가 버스를 앞질렀다</b><svg viewBox="0 0 280 130"><path d="M10 110H220" stroke="var(--rule)"/><path d="M10 60H220" stroke="var(--rule)"/><path d="M10 52L45 56 80 60 115 62 150 66 185 70 220 74" fill="none" stroke="var(--ink-3)" stroke-width="2"/><path d="M10 98L45 92 80 80 115 64 150 44 185 32 220 26" fill="none" stroke="currentColor" stroke-width="3"/><g font-size="12" fill="currentColor"><text x="226" y="30" font-weight="700">자전거</text><text x="226" y="78" fill="var(--ink-2)">버스</text><text x="10" y="126" fill="var(--ink-3)">1월</text><text x="200" y="126" fill="var(--ink-3)">7월</text></g></svg></div>
  - kind: bad
    cap: "여섯 선이 엉켰다. 범례와 선을 번갈아 보며 색을 외워야 한다."
    html: |
      <div class="st"><svg viewBox="0 0 280 120"><g fill="none" stroke-width="2"><path d="M10 90L60 40 110 80 160 30 210 70 260 20" stroke="#e8590c"/><path d="M10 40L60 70 110 30 160 80 210 40 260 90" stroke="#2f9e44"/><path d="M10 60L60 90 110 50 160 60 210 90 260 50" stroke="#1971c2"/><path d="M10 100L60 60 110 96 160 50 210 100 260 70" stroke="#9c36b5"/><path d="M10 30L60 50 110 70 160 100 210 30 260 40" stroke="#e8b10c"/><path d="M10 75L60 30 110 60 160 42 210 56 260 100" stroke="#0c8599"/></g></svg><small style="font-size:10px">■A ■B ■C ■D ■E ■F</small></div>
---

## 이렇게 쓴다

- **때를 따라 변하는 것**에. 가로축은 늘 때, 왼쪽이 옛날.
- 선은 넷까지. 더 있으면 하나만 진하게 하고 나머지는 회색으로 깔거나, 작은 그래프 여럿으로 나눈다.
- 이름은 범례 대신 선 끝에.
- 세로축은 꼭 0에서 시작하지 않아도 된다. 기울기를 읽는 그림이라서다. 다만 눈금은 분명히 적는다.
- 큰일이 있던 때에 한마디를 적는다. "6월 · 자전거길 열림".

## 흔한 실수

- 순서가 없는 종류(서울, 부산, 대구)를 선으로 잇는다.
- 빠진 날을 0으로 그린다. 선을 끊거나 점선으로.
- 세로축 둘을 겹친다. 만나는 자리에 뜻이 있는 것처럼 보인다.
- 곡선으로 부드럽게 한다. 없던 봉우리가 생긴다.
