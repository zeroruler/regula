---
name: "스와이프"
en: "Swipe"
category: "제스처"
discover: 2
use_when: "카드·사진을 옆으로 넘길 때, 탭으로 나뉜 화면을 옆으로 오갈 때. 옆에 더 있다는 단서(잘린 다음 카드, 점)를 같이 둔다."
avoid_when: "옆에 무엇이 있다는 단서가 없을 때, 세로 스크롤과 방향이 헷갈리는 좁은 영역."
fits: "이전 · 다음 버튼, 점 눌러 이동"
confused_with: "가장자리 스와이프: 화면 안쪽 스와이프는 내용을 넘기고, 가장자리에서 시작한 스와이프는 시스템이 뒤로 가기로 쓴다"
source: "Apple HIG Gestures · Material Design 3 Gestures"
refs: ["apple-hig", "material-design-3"]
mock: "<div class=\"gcards\"><span></span><span></span></div><div class=\"gdots\"><b></b><i></i><i></i></div><i class=\"fing\" style=\"left:62%;top:44px\"></i><i class=\"gtrail\" style=\"left:40%;top:56px;width:24%\"></i>"
examples:
  - kind: good
    cap: "옆 장이 걸쳐 보여 더 있는 줄 안다. 버튼으로도 넘길 수 있다."
    html: |
      <div class="st"><div class="rw" style="overflow:hidden;gap:8px"><i class="im" style="flex:0 0 80%;height:120px"></i><i class="im" style="flex:0 0 80%;height:120px;opacity:.6"></i></div><div class="sb"><span class="b o" style="padding:5px 12px">‹</span><small>2 / 6</small><span class="b o" style="padding:5px 12px">›</span></div></div>
  - kind: bad
    cap: "화면 폭에 딱 맞는 한 장. 옆으로 넘길 수 있다는 단서가 없다."
    html: |
      <div class="st"><i class="im" style="height:150px"></i><small>(옆으로 밀면 다섯 장이 더 있음)</small></div>
---

## 이렇게 쓴다

- **나란히 놓인 같은 종류**를 넘길 때. 사진, 날짜, 탭의 내용, 카드.
- 단서를 준다. 다음 장이 살짝 보이거나, 몇 장 가운데 몇 번째인지 적거나.
- 손가락을 따라 움직이다가, 절반을 넘기거나 빠르게 튕기면 넘어가고 아니면 돌아온다.
- **이전 · 다음 버튼**을 꼭 함께 둔다.

## 조심할 것

- 세로 스크롤과 다툰다. 처음 몇 픽셀로 방향을 정하고, 정해지면 바꾸지 않는다.
- 화면 가장자리는 시스템의 뒤로 가기가 쓴다. 거기서 시작하는 밀기는 피한다.
- 지도나 옆으로 미는 표 위에서는 겹친다.

## 코드

```css
.track { display: grid; grid-auto-flow: column; grid-auto-columns: 84%; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; }
.track > * { scroll-snap-align: center; }
```
