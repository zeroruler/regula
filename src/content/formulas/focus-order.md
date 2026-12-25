---
name: "포커스 순서"
order: 88
topic: "사용성과 접근성"
equation: "Tab 순서 = 읽는 순서 (DOM 순서 = 보이는 순서)"
meaning: "CSS로 배치를 바꿔도 Tab은 HTML 순서를 따른다. 보이는 순서와 HTML 순서가 어긋나면 포커스가 화면을 건너뛰며 오간다. tabindex에 양수를 넣어 순서를 억지로 맞추지 않는다."
source: "WCAG 2.2 2.4.3 Focus Order (A)"
refs: ["wcag-22"]
web: "flex의 order, grid 배치, row-reverse로 순서를 바꿨다면 Tab으로 한 번 지나가 본다."
demo: true
examples:
  - kind: good
    cap: "보이는 차례대로 이름, 전화, 다음."
    html: |
      <div class="st"><div class="g2"><div class="f"><b>① 이름</b><i></i></div><div class="f"><b>② 전화</b><i></i></div></div><div class="rw" style="justify-content:space-between"><span class="b o">③ 이전</span><span class="b">④ 다음</span></div></div>
  - kind: bad
    cap: "CSS로 자리만 바꿨다. 포커스가 화면을 이리저리 건너뛴다."
    html: |
      <div class="st"><div class="g2"><div class="f"><b>③ 이름</b><i></i></div><div class="f"><b>① 전화</b><i></i></div></div><div class="rw" style="justify-content:space-between"><span class="b o">④ 이전</span><span class="b">② 다음</span></div></div>
---

## 왜 필요한가

Tab을 누를 때 다음이 어디일지 짐작할 수 있어야 한다. 화면을 크게 확대해 일부만 보는 사람은 포커스가 튀면 어디로 갔는지 찾지도 못한다.

## 이렇게 쓴다

- **HTML을 읽는 순서로 쓴다.** 그러면 따로 할 일이 없다.
- `order`, `grid-area`, `row-reverse`로 자리를 바꿀 때 Tab으로 확인한다. 보이는 것만 바뀌고 순서는 그대로다.
- 새로 나타난 것은 누른 것 바로 뒤에 넣는다. 펼친 내용은 그 버튼 다음에.
- `tabindex`는 0과 −1만 쓴다. 양수는 페이지 전체의 순서를 흩뜨린다.

## 창이 열리고 닫힐 때

- 모달은 안으로 옮기고 닫으면 되돌린다.
- 줄을 지웠으면 다음 줄이나 목록의 제목으로. 그냥 두면 페이지 맨 위로 떨어진다.

## 확인하는 법

- 마우스를 치우고 처음부터 끝까지 Tab만으로 일 하나를 끝내 본다.
