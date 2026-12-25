---
name: "부품 간격과 레이아웃 간격"
order: 4.2
topic: "비율과 간격"
equation: "부품 안 0–8 · 큰 부품 12–24 · 레이아웃 32–80 (px)"
meaning: "간격은 쓰이는 자리에 따라 범위가 다르다. 아이콘과 글자 사이, 배지 · 표 칸의 안쪽처럼 작은 부품 안은 8 이하, 버튼 안쪽이나 카드 속 요소 사이는 12–24, 머리글과 본문 사이처럼 화면의 큰 구역은 32 이상을 쓴다. Spectrum은 둘을 따로 된 스케일로 두는데, 커지는 속도가 서로 다르기 때문이다."
source: "Atlassian Design System, Spacing 「Spacing usage」(Small · Medium · Large values) · Adobe Spectrum, Spacing (layout spacing · component spacing)"
refs: []
web: "버튼 padding은 12–24 사이에서, 페이지 구역 사이 margin은 32–80 사이에서 고른다. 버튼 안쪽에 48을 주거나 구역 사이를 8로 두면 범위가 뒤바뀐 것이다."
demo: false
examples:
  - kind: good
    cap: "버튼 안의 아이콘과 글자는 6, 카드 안은 16, 카드 줄 사이는 32. 자리마다 쓰는 범위가 다르다."
    html: |
      <div class="st" style="gap:26px"><div class="cd" style="padding:16px"><b>장보기 목록</b><div class="rw" style="gap:8px"><span class="b" style="gap:6px">＋ 더하기</span><span class="cp">우유</span></div></div><div class="cd" style="padding:16px"><b>냉장고</b><small>달걀 6 · 두부 1</small></div></div>
  - kind: bad
    cap: "버튼 안에 구역만 한 여백을 주고, 구역 사이는 배지만큼 좁다."
    html: |
      <div class="st" style="gap:5px"><div class="cd" style="padding:5px"><b>장보기 목록</b><div class="rw" style="gap:30px"><span class="b" style="gap:30px;padding:16px 26px">＋ 더하기</span></div></div><div class="cd" style="padding:5px"><b>냉장고</b><small>달걀 6 · 두부 1</small></div></div>
---

## 왜 필요한가

같은 24px도 버튼 안에서는 휑하고 구역 사이에서는 답답하다. 간격 단계를 "부품용"과 "배치용"으로 나눠 두면, 스케일 안에서 골랐는데도 이상한 일이 줄어든다.

## 이렇게 쓴다

- **부품 안(0–8):** 아이콘과 글자, 배지의 위아래, 표 칸.
- **조금 큰 부품(12–24):** 버튼 좌우, 입력칸, 카드의 안쪽.
- **배치(32–80):** 구역과 구역, 제목 블록과 본문, 페이지 위아래.
- 부품은 화면이 좁아져도 거의 그대로, 배치 간격은 폭에 따라 줄인다.

## 흔한 실수

- 부품에 바깥 여백(margin)을 박아 둔다. 어디에 놓든 같은 여백이 따라와 배치가 꼬인다. 바깥 간격은 담는 쪽에서 `gap`으로 준다.
- 정보가 많은 관리 화면에 소개 페이지의 여백을 쓴다. 화면의 성격에 따라 한 단계 낮춘다.
