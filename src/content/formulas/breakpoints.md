---
name: "브레이크포인트"
order: 26
topic: "그리드"
equation: "600 · 840에서 4 → 8 → 12열"
meaning: "화면 너비 구간마다 열 수와 마진을 바꾼다. 기기 이름이 아니라 너비로 나누고, 구간 안에서는 열 너비만 늘고 준다. Bootstrap은 576 · 768 · 992 · 1200 · 1400처럼 더 잘게 나눈다."
source: "Material Design 3 「Window size classes」 (경계 600 · 840dp는 androidx WindowSizeClass 소스로 확인) · Bootstrap 문서 「Breakpoints」"
refs: ["material-design-3"]
demo: true
examples:
  - kind: good
    cap: "폭이 좁아지면 카드가 셋에서 둘, 하나로 줄어든다. 카드의 폭은 늘 읽을 만하다."
    html: |
      <div class="rw" style="align-items:flex-end"><div style="flex:3;border:1.5px solid var(--ink);padding:8px"><div class="g3" style="gap:6px"><i class="im" style="height:54px"></i><i class="im" style="height:54px"></i><i class="im" style="height:54px"></i></div><small>1200</small></div><div style="flex:1.8;border:1.5px solid var(--ink);padding:8px"><div class="g2" style="gap:6px"><i class="im" style="height:46px"></i><i class="im" style="height:46px"></i><i class="im" style="height:46px"></i></div><small>768</small></div><div style="flex:.9;border:1.5px solid var(--ink);padding:8px"><div class="st" style="gap:6px"><i class="im" style="height:40px"></i><i class="im" style="height:40px"></i><i class="im" style="height:40px"></i></div><small>375</small></div></div>
  - kind: bad
    cap: "휴대폰에서도 세 칸. 카드가 손가락만 해져 글이 두 글자씩 꺾인다."
    html: |
      <div class="pn" style="height:230px;width:170px"><div class="hd">숙소</div><div class="g3" style="gap:4px;padding:8px;font-size:10px;word-break:break-all"><div><i class="im" style="height:40px"></i>한옥 숙소 전주 2인</div><div><i class="im" style="height:40px"></i>바닷가 민박 강릉</div><div><i class="im" style="height:40px"></i>산장 평창 4인</div></div></div>
---

## 왜 필요한가

한 배치로 모든 폭을 감당할 수는 없다. 다만 나누는 기준이 "아이폰", "아이패드"이면 새 기기가 나올 때마다 틀린다. 창을 천천히 좁히면서 **내용이 불편해지는 자리**에 경계를 둔다.

## 이렇게 쓴다

- 좁은 화면을 먼저 만들고 넓어질 때 더한다. 덮어쓸 규칙이 줄어든다.
- 큰 뼈대는 두세 군데면 충분하다. 600과 840 언저리에서 시작해 본다.
- 카드 목록은 경계 없이도 된다. 최소 폭만 정하면 들어가는 만큼 놓인다.
- 경계의 바로 앞뒤 폭(599, 600)과 320px을 꼭 확인한다.

## 흔한 실수

- 휴대폰에서 내용을 숨긴다. 필요 없으면 넓은 화면에서도 필요 없는 것일 때가 많다.
- 폭만 본다. 옆으로 눕힌 휴대폰은 넓지만 아주 낮다. 위에 고정된 헤더가 화면의 절반을 가릴 수 있다.

## 코드

```css
.cards { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); }
@media (min-width: 840px) { .page { grid-template-columns: 240px 1fr; } }
```
