---
name: "두 번 탭"
en: "Double tap"
category: "제스처"
discover: 6
use_when: "사진 좋아요, 확대와 원래 크기 오가기처럼 자주 하는 일의 지름길."
avoid_when: "그 일을 하는 유일한 길일 때, 탭 한 번에도 다른 일이 걸려 있을 때(첫 탭이 늦어진다)."
fits: "보이는 좋아요 버튼, 확대 버튼"
confused_with: "탭: 두 번 탭은 지름길일 뿐, 같은 일을 하는 버튼이 화면에 있어야 한다"
source: "Apple HIG Gestures · Material Design 3 Gestures"
refs: ["apple-hig", "material-design-3"]
mock: "<div class=\"gphoto\"></div><div class=\"frow\" style=\"margin-top:8px\"><i class=\"heart on\" style=\"margin-left:0\">♥</i><b style=\"width:30%;margin-left:6px\"></b></div><i class=\"fing x2\" style=\"left:46%;top:30px\"></i>"
examples:
  - kind: good
    cap: "좋아요 버튼이 있고, 두 번 누르기는 지름길이다."
    html: |
      <div class="cd" style="padding:0;overflow:hidden"><div style="position:relative"><i class="im" style="height:130px"></i><span style="position:absolute;inset:0;display:grid;place-items:center;font-size:54px;color:var(--surface)">♥</span></div><div class="sb" style="padding:0 14px 12px"><span class="b o" style="padding:6px 14px">♥ 좋아요</span><small>사진을 두 번 눌러도 돼요</small></div></div>
  - kind: bad
    cap: "좋아요 버튼을 없앴다. 두 번 누르면 된다는 것을 아무도 모른다."
    html: |
      <div class="cd" style="padding:0;overflow:hidden"><i class="im" style="height:160px"></i><small style="padding:0 14px 12px">이수민 · 2시간 전</small></div>
---

## 이렇게 쓴다

- **이미 버튼이 있는 일의 지름길**로만. 좋아요, 확대, 낱말 고르기.
- 되돌리기 쉬운 일이어야 한다. 실수로도 자주 눌린다.
- 두 번 눌렀을 때 그 자리에서 크게 반응한다. 하트가 피어나거나 그림이 커지거나.

## 조심할 것

- 한 번 누르기에도 다른 일이 있으면, 두 번째를 기다리느라 첫 반응이 0.3초쯤 늦어진다. 같은 자리에 둘을 겹치지 않는다.
- 웹에서는 두 번 누르기가 페이지 확대로 쓰이기도 한다. 버튼 위에서는 `touch-action: manipulation`으로 막아 바로 반응하게 한다.
- 손이 떨리는 사람은 뜻하지 않게 두 번 누른다. 결제나 보내기는 한 번만 받게 한다.

## 코드

```css
button, a { touch-action: manipulation; } /* 확대는 두고, 두 번 누르기 확대만 끈다 */
```
