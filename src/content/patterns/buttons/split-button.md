---
name: "분할 버튼"
en: "Split button"
category: "버튼"
emphasis: 6
use_when: "비슷한 행동 여럿 가운데 하나를 대부분 고를 때. 저장 옆의 화살표를 누르면 \"다른 이름으로 저장\"이 나온다."
avoid_when: "기본 행동이 뚜렷하지 않을 때(메뉴 버튼이 맞다). 화살표 칸이 작아 손가락으로 누르기 어려울 때."
per_view: "1개"
confused_with: "드롭다운: 드롭다운은 값을 고르고, 분할 버튼은 행동을 고른다"
source: "Page Laubheimer, 「Split Buttons: Definition」 (NN/g, 2019)"
refs: ["nngroup"]
mock: "<div style=\"display:inline-flex;background:var(--ink);color:var(--paper);font-size:12px\"><span style=\"padding:7px 14px\">저장</span><span style=\"padding:7px 9px;border-left:1px solid var(--ink-3)\">▾</span></div><div class=\"fmenu\" style=\"width:62%\"><span>저장</span><span>다른 이름으로 저장</span></div>"
examples:
  - kind: good
    cap: "대부분은 왼쪽을 누르고, 가끔 오른쪽 화살표로 다른 방법을 고른다."
    html: |
      <div style="padding-bottom:110px;position:relative"><div class="rw" style="gap:0"><span class="b" style="border-radius:4px 0 0 4px">보내기</span><span class="b" style="border-radius:0 4px 4px 0;border-left:1px solid var(--paper);padding-inline:14px">▾</span></div><div class="cd" style="position:absolute;top:46px;width:190px;box-shadow:0 8px 20px #0003"><span>예약해서 보내기</span><span>나에게 먼저 보내기</span></div></div>
  - kind: bad
    cap: "화살표 칸이 너무 좁고 이어진 티가 안 난다. 예약하려다 바로 보내 버린다."
    html: |
      <div><div class="rw" style="gap:0"><span class="b" style="border-radius:4px;padding-right:4px">보내기 <small style="color:inherit;font-size:8px">▾</small></span></div></div>
---

## 이렇게 쓴다

- **기본 행동이 뚜렷하고**, 그 변형이 몇 개 있을 때. 보내기 / 예약해서 보내기, 저장 / 다른 이름으로 저장.
- 화살표 칸도 44px 가까이 넓힌다. 둘 사이에 선을 하나 긋는다.
- 메뉴에는 같은 종류의 행동만 넣는다. 보내기 버튼 메뉴에 "지우기"를 넣지 않는다.
- 고른 것을 다음부터 기본으로 바꿀지 정한다. 바꾼다면 버튼의 글자도 바뀌어야 한다.

## 다른 방법과 견주기

- 기본이 뚜렷하지 않다면 "만들기 ▾"처럼 **메뉴를 여는 버튼** 하나로.
- 변형이 하나뿐이면 아웃라인 버튼을 옆에 두는 편이 낫다.
- 휴대폰에서는 두 칸을 정확히 누르기 어렵다. 아래에서 올라오는 시트로 바꾼다.

## 코드

```html
<div class="split" role="group" aria-label="보내기">
  <button type="submit">보내기</button>
  <button type="button" aria-haspopup="menu" aria-expanded="false" aria-label="보내는 방법 더 보기">▾</button>
</div>
```
