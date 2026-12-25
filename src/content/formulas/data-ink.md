---
name: "잉크 줄이기"
order: 5
topic: "그래프"
equation: "데이터를 그린 것 ÷ 그린 것 전부 → 크게, 읽히는 만큼만"
meaning: "테두리, 짙은 격자, 그림자는 값을 말하지 않는다. 지우고 격자는 옅게 남긴다. 다만 다 지우면 눈금까지 사라져 무엇을 보는지 모르게 된다. 어수선함을 치우는 데서 멈춘다."
source: "Edward Tufte, 『The Visual Display of Quantitative Information』 (data–ink ratio) · Claus Wilke, 『Fundamentals of Data Visualization』 23장"
refs: ["dataviz-wilke"]
web: "차트 라이브러리의 기본 그림에서 테두리와 세로 격자를 끄고, 가로 격자만 옅은 회색으로 남긴다."
demo: false
examples:
  - kind: good
    cap: "격자와 테두리를 지우고 값만 남겼다. 그림이 조용해져 차이가 들린다."
    html: |
      <svg viewBox="0 0 280 120"><g fill="var(--ink-3)"><rect x="24" y="52" width="40" height="50"/><rect x="88" y="38" width="40" height="64"/><rect x="216" y="60" width="40" height="42"/></g><rect x="152" y="18" width="40" height="84" fill="currentColor"/><path d="M14 102H266" stroke="var(--ink-3)"/><g font-size="12" fill="currentColor" text-anchor="middle"><text x="44" y="46">50</text><text x="108" y="32">64</text><text x="172" y="12" font-weight="700">84</text><text x="236" y="54">42</text><text x="44" y="116">봄</text><text x="108" y="116">여름</text><text x="172" y="116">가을</text><text x="236" y="116">겨울</text></g></svg>
  - kind: bad
    cap: "테두리, 진한 격자, 바탕색, 무늬, 그림자. 정작 값이 가장 약하다."
    html: |
      <svg viewBox="0 0 280 120" style="background:var(--rule);border:3px double var(--ink)"><g stroke="var(--ink-2)" stroke-width="1"><path d="M10 12H270M10 26H270M10 40H270M10 54H270M10 68H270M10 82H270M10 96H270M40 6V104M72 6V104M104 6V104M136 6V104M168 6V104M200 6V104M232 6V104"/></g><g fill="var(--ink-3)" stroke="var(--ink)" stroke-width="2"><rect x="24" y="52" width="40" height="50"/><rect x="88" y="38" width="40" height="64"/><rect x="152" y="18" width="40" height="84"/><rect x="216" y="60" width="40" height="42"/></g></svg>
---

## 왜 필요한가

화면의 모든 선은 눈길을 조금씩 가져간다. 값을 말하지 않는 선이 많으면 값에게 갈 눈길이 모자란다. 지우는 것은 멋이 아니라 값의 목소리를 키우는 일이다.

## 하나씩 지워 본다

- 그래프를 둘러싼 테두리.
- 바탕색, 그림자, 입체.
- 진한 격자. 옅게 하거나 가로선만 남긴다.
- 값을 직접 적었다면 세로축의 눈금.
- 뜻 없는 색.

## 어디서 멈출까

- 다 지우면 떠 있는 막대만 남아 **무엇을 기준으로** 읽는지 모른다. 바닥선과 옅은 눈금 몇 개는 돕는다.
- 익숙하지 않은 사람에게는 조금 더 남긴다.
- 하나를 지우고 물어본다. "읽기 쉬워졌나?" 아니면 되돌린다.
