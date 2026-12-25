---
name: "시각적 무게"
order: 78
topic: "조형"
equation: "무게 ↑ ⇐ 크다 · 어둡다 · 채도 높다 · 결이 복잡하다"
meaning: "시선은 무거운(주목도 높은) 것에서 가벼운 것으로 흐르고, 이 순서가 시각적 위계다. 비중이 가장 큰 속성은 크기와 색. 그래서 작고 어두운 것과 크고 밝은 것은 무게가 비슷해질 수 있다. 헷갈리면 눈을 가늘게 뜨고 덩어리만 본다."
source: "에이핫, 『디자인 구구단』(길벗, 2024) 3단 균형 · pp.60–71"
refs: ["design-gugudan"]
web: "주 버튼이 커다란 사진에 밀리면 버튼을 키우기 전에 색을 진하게 바꿔 본다. 화면을 흐리게 했을 때 가장 먼저 남는 덩어리가 주 행동이어야 한다."
demo: false
examples:
  - kind: good
    cap: "왼쪽의 큰 글과 오른쪽의 작고 진한 버튼. 크기와 진하기가 서로 균형을 이룬다."
    html: |
      <div style="display:grid;grid-template-columns:1.7fr 1fr;gap:14px;align-items:center"><div class="st"><div style="font-size:24px;font-weight:300;line-height:1.3">버스가 언제 오는지<br>먼저 알려 드려요</div></div><span class="b w" style="padding:16px 8px">설치하기</span></div>
  - kind: bad
    cap: "진한 그림, 굵은 제목, 검은 띠가 모두 왼쪽에. 화면이 한쪽으로 기울었다."
    html: |
      <div style="display:grid;grid-template-columns:1.7fr 1fr;gap:14px;align-items:center"><div style="background:var(--ink);color:var(--paper);padding:18px" class="st"><div style="font-size:24px;font-weight:800;line-height:1.3">버스가 언제 오는지 먼저 알려 드려요</div><i class="im" style="height:40px"></i></div><small style="text-align:center">설치하기</small></div>
---

## 왜 필요한가

화면 위의 것들은 저마다 끌어당기는 힘이 다르다. 큰 것, 어두운 것, 진한 색, 복잡한 무늬가 무겁다. 이 힘의 순서가 곧 보는 순서이고, 힘의 합이 좌우로 비슷하면 안정돼 보인다.

## 이렇게 쓴다

- 눈을 가늘게 뜨거나 화면을 흐리게 해 본다. **가장 먼저 남는 얼룩**이 지금의 주인공이다.
- 주인공이 아닌 것이 남는다면 그것의 색이나 굵기를 던다.
- 작은 것을 무겁게 하려면 진하게, 큰 것을 가볍게 하려면 옅거나 가늘게.
- 사람 얼굴은 크기에 비해 훨씬 무겁다. 얼굴 사진 옆의 글은 밀린다.

## 흔한 실수

- 보조 버튼을 회색 면으로 채워 주 버튼만큼 무겁게 만든다.
- 아이콘은 진한 면, 글자는 가는 선. 아이콘만 보인다.
