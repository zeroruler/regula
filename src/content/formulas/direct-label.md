---
name: "이름을 바로 붙이기"
order: 3
topic: "그래프"
equation: "범례 ✕ → 선 끝 · 막대 옆에 이름"
meaning: "범례는 눈이 그림과 표 사이를 오가며 색을 외우게 한다. 이름을 선 끝이나 막대 옆에 바로 붙이면 그 수고가 사라지고, 색을 구분하기 어려운 사람도 읽을 수 있다."
source: "Claus Wilke, 『Fundamentals of Data Visualization』 20장 「Redundant coding」 · 13장 · WCAG 2.2 1.4.1 Use of Color (A)"
refs: ["dataviz-wilke", "wcag-22"]
web: "선이 겹쳐 이름 놓을 자리가 없으면 범례를 두되, 범례의 순서를 선의 위아래 순서와 맞춘다."
demo: false
examples:
  - kind: good
    cap: "이름이 선 끝에 있다. 눈이 한 번만 움직인다."
    html: |
      <svg viewBox="0 0 280 130"><path d="M10 112H210" stroke="var(--ink-3)"/><g fill="none" stroke-width="2.5"><path d="M10 90L60 80 110 60 160 44 208 28" stroke="currentColor"/><path d="M10 60L60 62 110 66 160 70 208 72" stroke="var(--ink-3)"/><path d="M10 100L60 98 110 100 160 96 208 98" stroke="var(--ink-3)" stroke-dasharray="4 4"/></g><g font-size="13" fill="currentColor"><text x="214" y="32" font-weight="700">자전거</text><text x="214" y="76">버스</text><text x="214" y="102">택시</text></g></svg>
  - kind: bad
    cap: "비슷한 회색 셋과 멀리 있는 범례. 두세 번 오가야 짝이 맞는다."
    html: |
      <div class="st"><svg viewBox="0 0 280 110"><path d="M10 100H270" stroke="var(--ink-3)"/><g fill="none" stroke-width="2.5"><path d="M10 80L75 70 140 50 205 34 268 18" stroke="#6b7280"/><path d="M10 50L75 52 140 56 205 60 268 62" stroke="#7d8593"/><path d="M10 90L75 88 140 90 205 86 268 88" stroke="#8f97a3"/></g></svg><div class="rw" style="font-size:11px;justify-content:center"><span><b style="color:#7d8593">■</b> 버스</span><span><b style="color:#8f97a3">■</b> 택시</span><span><b style="color:#6b7280">■</b> 자전거</span></div></div>
---

## 왜 필요한가

범례를 읽는 일은 색을 기억했다가 그림에서 찾고, 다시 범례로 가는 되풀이다. 셋만 넘어도 힘들고, 색을 구별하기 어려운 사람에게는 풀 수 없는 문제다. 이름을 옮겨 붙이면 이 일이 통째로 사라진다.

## 이렇게 쓴다

- **선:** 오른쪽 끝에. 글자 색을 선과 같게 하면 더 분명하다(대비는 확인).
- **막대:** 이름은 막대 앞, 값은 막대 끝.
- **원 · 누적:** 조각 안이나 바로 옆.
- 겹치면 위아래로 조금 밀고 가는 선으로 잇는다.

## 범례가 필요할 때

- 선이 빽빽해 이름 놓을 자리가 없을 때, 작은 그래프 여럿이 같은 색을 나눠 쓸 때.
- 이때는 범례의 순서를 그림의 위아래 순서와 맞추고 그림 가까이에 둔다.

## 흔한 실수

- 마우스를 올려야만 이름이 나온다. 휴대폰과 인쇄물에는 없다.
