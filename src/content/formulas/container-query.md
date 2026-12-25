---
name: "컨테이너 쿼리"
order: 20
topic: "그리드"
equation: "@container (width > 400px) → 화면이 아니라 담긴 칸의 폭으로"
meaning: "같은 카드도 넓은 본문에 놓일 때와 좁은 사이드바에 놓일 때 모양이 달라야 한다. 화면 폭을 보는 미디어 쿼리는 이 차이를 모른다. 컨테이너 쿼리는 부품이 담긴 칸의 폭을 본다."
source: "MDN, 「CSS container queries」"
refs: []
web: "담는 쪽에 container-type: inline-size를 주고, 부품에서 @container로 배치를 바꾼다. 페이지 뼈대는 미디어 쿼리, 부품은 컨테이너 쿼리로 나눈다."
demo: false
examples:
  - kind: good
    cap: "같은 카드인데 넓은 칸에서는 가로로, 좁은 칸에서는 세로로 스스로 바뀐다."
    html: |
      <div style="display:grid;grid-template-columns:1.8fr 1fr;gap:12px;align-items:start"><div class="cd" style="flex-direction:row"><i class="im" style="width:42%;height:96px"></i><div class="st" style="gap:4px"><b>한옥 숙소</b><small>전주 · 2인</small><b>8만 원</b></div></div><div class="cd"><i class="im" style="height:56px"></i><b>한옥 숙소</b><small>전주 · 2인</small></div></div>
  - kind: bad
    cap: "화면 폭만 봤다. 넓은 화면의 좁은 옆 칸에서도 가로로 놓여 글이 찌그러진다."
    html: |
      <div style="display:grid;grid-template-columns:1.8fr 1fr;gap:12px;align-items:start"><div class="cd" style="flex-direction:row"><i class="im" style="width:42%;height:96px"></i><div class="st" style="gap:4px"><b>한옥 숙소</b><small>전주 · 2인</small><b>8만 원</b></div></div><div class="cd" style="flex-direction:row;padding:8px;word-break:break-all"><i class="im" style="width:62%;height:110px"></i><div style="font-size:12px;width:38%"><b>한옥 숙소</b><br>전주 · 2인</div></div></div>
---

## 왜 필요한가

카드를 만드는 사람은 그 카드가 어디에 놓일지 모른다. 본문에 셋이 놓일 수도, 옆 칸에 하나가 놓일 수도 있다. 화면이 아니라 "내가 놓인 칸"을 보고 모양을 고르면 어디에 옮겨도 깨지지 않는다.

## 이렇게 쓴다

- 페이지 뼈대(열 수, 메뉴 접기)는 미디어 쿼리로, **부품 안의 배치**는 컨테이너 쿼리로 나눈다.
- 담는 쪽에 `container-type: inline-size`를 주고, 안쪽 부품이 그 폭을 묻는다.
- 폭에 비례하는 글자나 여백은 `cqi` 단위로 적을 수 있다(1cqi = 칸 폭의 1%).

## 흔한 실수

- 묻는 요소 자신에게 `container-type`을 준다. 자기 폭으로 자기 모양을 바꿀 수는 없어서 한 겹 바깥에 둔다.
- 모든 상자를 컨테이너로 만든다. 여러 자리에 놓이는 부품만 골라 쓴다.

## 코드

```css
.cell { container-type: inline-size; }
.card { display: grid; gap: 12px; }
@container (width > 400px) {
  .card { grid-template-columns: 2fr 3fr; }
}
```
