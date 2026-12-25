---
name: "연속성"
order: 21
topic: "게슈탈트"
equation: "덜 꺾이는 경로 = 하나의 선"
meaning: "매끄러운 선이나 곡선 위에 놓인 요소는 중간이 가려지거나 끊겨도 하나로 이어 읽힌다. 정렬선이 조금만 어긋나도 눈에 띄는 이유다."
source: "Max Wertheimer, 「Untersuchungen zur Lehre von der Gestalt II」, Psychologische Forschung 4 (1923) — 좋은 연속(gute Fortsetzung)"
refs: []
demo: true
examples:
  - kind: good
    cap: "왼쪽 끝을 하나의 선에 맞췄다. 보이지 않는 선을 따라 눈이 내려간다."
    html: |
      <div class="st" style="padding-left:14px"><h5>김치볶음밥</h5><small>15분 · 1인분</small><p>기름에 파를 먼저 볶는다.</p><p>신 김치를 잘게 썰어 넣는다.</p><span class="b" style="align-self:flex-start">저장</span></div>
  - kind: bad
    cap: "줄마다 몇 픽셀씩 어긋났다. 선이 끊겨서 어디가 잘못됐는지 모르게 불안하다."
    html: |
      <div class="st" style="padding-left:14px"><h5>김치볶음밥</h5><small style="margin-left:7px">15분 · 1인분</small><p style="margin-left:-4px">기름에 파를 먼저 볶는다.</p><p style="margin-left:11px">신 김치를 잘게 썰어 넣는다.</p><span class="b" style="align-self:flex-start;margin-left:4px">저장</span></div>
---

## 왜 필요한가

눈은 가던 길로 계속 가려 한다. 줄이 맞은 것들은 실제로 선이 없어도 한 줄로 이어 읽히고, 가려진 뒤에도 계속될 것이라 짐작한다. 이 짐작을 이용하면 말없이 방향을 알려 줄 수 있다.

## 이렇게 쓴다

- 화면의 세로 기준선을 두세 개로 줄인다. 새 요소는 있는 선에 붙인다.
- 옆으로 넘기는 목록은 **마지막 카드를 살짝 잘라** 더 있다는 것을 보인다.
- 단계 표시와 시간 순서는 선으로 잇는다.

## 흔한 실수

- 화면 폭에 카드가 딱 맞게 끝난다. 옆으로 더 있는 줄 모른다.
- 아이콘이 있는 줄과 없는 줄의 글자 시작이 다르다. 아이콘 자리를 비워 두어 글자를 맞춘다.

## 코드

```css
.row { display: grid; grid-auto-flow: column; grid-auto-columns: 42%; gap: 12px; overflow-x: auto; }
/* 42%라 두 장이 다 보이고 세 번째가 잘려 보인다 */
```
