---
name: "율동"
order: 84
topic: "조형"
equation: "율동 = 방향 + 반복, 속성 하나만 일정하게 바꾼다"
meaning: "같은 간격·같은 크기의 반복(정적인 율동)은 안정적이지만 지루하다. 그 안에서 크기·명도·간격 같은 속성 하나를 규칙적으로 바꾸면 흐름이 생기고(동적인 율동), 하나만 다르게 두면 그곳이 하이라이트가 된다. 여러 속성이 제각각 바뀌면 반복이 사라져 율동도 사라진다."
source: "에이핫, 『디자인 구구단』(길벗, 2024) 8단 율동 · pp.160–171"
refs: ["design-gugudan"]
note: "패턴이 있으면 뇌가 정보를 덜 힘들게 처리하고 더 잘 기억한다."
web: "목록과 카드 격자는 같은 간격의 반복으로 두고, 새 항목·추천처럼 하나만 다르게 표시한다. 강조가 둘 셋이면 아무것도 강조되지 않는다."
demo: false
examples:
  - kind: good
    cap: "같은 간격으로 되풀이하다 하나만 다르다. 달라진 곳에서 눈이 멈춘다."
    html: |
      <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;align-items:end;height:130px"><i style="height:52px;background:var(--ink-3)"></i><i style="height:52px;background:var(--ink-3)"></i><i style="height:52px;background:var(--ink-3)"></i><i style="height:118px;background:var(--ink)"></i><i style="height:52px;background:var(--ink-3)"></i><i style="height:52px;background:var(--ink-3)"></i></div>
  - kind: bad
    cap: "크기, 간격, 진하기가 모두 제각각. 되풀이가 없으니 변화도 보이지 않는다."
    html: |
      <div style="display:flex;gap:4px;align-items:end;height:130px"><i style="width:30px;height:70px;background:var(--ink)"></i><i style="width:52px;height:34px;background:var(--rule);margin-left:14px"></i><i style="width:18px;height:112px;background:var(--ink-3)"></i><i style="width:44px;height:88px;background:var(--ink-2);margin-left:22px"></i><i style="width:36px;height:20px;background:var(--ink)"></i><i style="width:24px;height:60px;background:var(--ink-3);margin-left:9px"></i></div>
---

## 왜 필요한가

되풀이는 예상을 만들고, 변화는 그 예상을 깨서 눈길을 끈다. 되풀이만 있으면 졸리고 변화만 있으면 어지럽다. 긴 페이지를 끝까지 내려가게 하는 힘은 이 둘의 비율에서 나온다.

## 이렇게 쓴다

- 구역의 뼈대를 정해 되풀이한다. 제목, 한 줄 설명, 내용.
- 서너 번 되풀이한 뒤 **속성 하나만** 바꾼다. 바탕색을 어둡게 하거나, 사진을 크게 하거나.
- 목록에서 큰 카드 하나를 끼우면 "추천"이라고 쓰지 않아도 추천으로 읽힌다.

## 흔한 실수

- 구역마다 새로운 배치를 뽐낸다. 만드는 사람은 즐겁지만 읽는 사람은 매번 새로 배운다.
- 바꿀 때 색, 크기, 모양을 다 바꾼다. 다른 사이트가 끼어든 것처럼 보인다.
