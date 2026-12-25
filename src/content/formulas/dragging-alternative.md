---
name: "끌기의 대안"
order: 94
topic: "사용성과 접근성"
equation: "끌어서 하는 일 = 한 번 누르기로도 (순서 바꾸기 → 위·아래 버튼)"
meaning: "끌기는 손 떨림이 있거나 마우스스틱 · 음성으로 조작하는 사람에게 어렵다. 끌어서 순서를 바꾸거나 값을 고르는 기능에는 누르기만으로 같은 일을 하는 길을 함께 둔다."
source: "WCAG 2.2 2.5.7 Dragging Movements (AA, 2.2에서 새로 추가)"
refs: ["wcag-22"]
web: "목록 정렬은 끌기 손잡이 옆에 위 · 아래 버튼, 슬라이더는 값 입력칸이나 +/- 버튼."
demo: false
examples:
  - kind: good
    cap: "끌어도 되고, 위 · 아래 버튼을 눌러도 된다."
    html: |
      <div class="st" style="gap:8px"><div class="cd" style="flex-direction:row;align-items:center;padding:8px 12px"><span>⠿</span><span style="flex:1">1. 수영</span><span class="b o x" style="padding:4px 10px">↑</span><span class="b o" style="padding:4px 10px">↓</span></div><div class="cd" style="flex-direction:row;align-items:center;padding:8px 12px"><span>⠿</span><span style="flex:1">2. 달리기</span><span class="b o" style="padding:4px 10px">↑</span><span class="b o" style="padding:4px 10px">↓</span></div></div>
  - kind: bad
    cap: "카드를 옆 칸으로 끌어야만 상태가 바뀐다. 마우스를 누른 채 움직이기 어려운 사람은 쓸 수 없다."
    html: |
      <div class="g2"><div class="cd" style="background:var(--paper)"><small>할 일</small><div class="cd" style="padding:8px">치과 예약</div></div><div class="cd" style="background:var(--paper);border-style:dashed"><small>끝남</small><small>여기로 끌기</small></div></div>
---

## 왜 필요한가

끌기는 세 가지를 한꺼번에 해야 한다. 누르고, 누른 채로 정확히 옮기고, 맞는 자리에서 뗀다. 손 떨림, 관절염, 한쪽 손, 머리로 움직이는 마우스를 쓰는 사람에게는 큰 벽이다. 흔들리는 버스 안에서는 누구나 그렇다.

## 이렇게 쓴다

| 끌기 | 누르기로 바꾸면 |
|---|---|
| 순서 바꾸기 | ↑ ↓ 버튼, "맨 위로" |
| 칸 옮기기 | 카드의 "상태 바꾸기" 메뉴 |
| 슬라이더 | 눌러서 옮기기, 숫자 칸 |
| 지도 움직이기 | 화살표 버튼, 찾기 |
| 파일 놓기 | "파일 고르기" 버튼 |

## 헷갈리기 쉬운 것

- **키보드로 된다고 끝이 아니다.** 이 기준은 마우스나 손가락으로 "누르기만" 해서도 되는지를 본다.
- 그림 그리기나 서명처럼 끌기가 꼭 필요한 일은 빠진다.
- 브라우저가 원래 하는 스크롤은 괜찮다.
