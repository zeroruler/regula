---
name: "포커스가 가려지지 않게"
order: 87
topic: "사용성과 접근성"
equation: "포커스 받은 요소 ∩ 고정 헤더·쿠키 배너 ≠ 전부"
meaning: "Tab으로 내려가다 포커스가 붙박이 헤더나 하단 배너 밑으로 숨으면 사용자는 길을 잃는다. 적어도 일부는 보여야 한다."
source: "WCAG 2.2 2.4.11 Focus Not Obscured (Minimum) (AA, 2.2에서 새로 추가)"
refs: ["wcag-22"]
web: "고정 헤더가 있으면 html { scroll-padding-top: 헤더 높이 }로 포커스가 헤더 아래로 숨지 않게 한다."
demo: false
examples:
  - kind: good
    cap: "포커스가 헤더 아래에 멈추도록 여유를 뒀다."
    html: |
      <div class="wn"><div class="hd" style="box-shadow:0 2px 8px #0002">구름상점</div><div class="bd"><span class="b o" style="align-self:flex-start;outline:3px solid var(--mark);outline-offset:3px">환불 안내</span><i class="bar"></i><i class="bar" style="width:70%"></i></div><div style="border-top:1px solid var(--rule);padding:10px 14px;background:var(--surface);font-size:13px" class="sb"><span>쿠키 안내</span><u>닫기</u></div></div>
  - kind: bad
    cap: "쿠키 띠 뒤로 숨었다. Tab을 눌러도 아무 일도 없는 것 같다."
    html: |
      <div class="wn"><div class="hd">구름상점</div><div class="bd"><i class="bar"></i><i class="bar" style="width:70%"></i><i class="bar"></i><span class="b o" style="align-self:flex-start;outline:3px solid var(--mark);outline-offset:3px;margin-top:26px">환불 안내</span></div><div style="position:absolute;left:0;right:0;bottom:0;padding:18px 14px;background:var(--ink);color:var(--paper);font-size:13px" class="sb"><span>쿠키를 써도 될까요?</span><u>네</u></div></div>
---

## 왜 필요한가

브라우저는 포커스 받은 것을 화면 안으로 스크롤해 준다. 하지만 위에 덮인 헤더나 띠는 셈에 넣지 않는다. 그래서 화면 안에 있는데도 안 보이는 일이 생긴다.

## 이렇게 고친다

- 위에 고정된 것이 있으면 그 높이만큼 `scroll-padding-top`을 준다. 아래에 있으면 `scroll-padding-bottom`.
- 쿠키 띠와 상담 버튼은 작게, 닫을 수 있게.
- 화면이 낮을 때(확대, 옆으로 눕힌 휴대폰)는 고정을 푼다.
- 뒤를 다 덮는 창이라면 포커스를 창 안으로 옮긴다.

## 확인하는 법

- 창 높이를 절반으로 줄이고 Tab과 Shift+Tab으로 처음부터 끝까지 가 본다. 테두리가 사라지는 자리를 적는다.

일부라도 보이면 최소 기준은 지킨 것이지만, 다 보이게 하는 것을 목표로 한다.

## 코드

```css
html { scroll-padding-top: 72px; scroll-padding-bottom: 88px; }
@media (max-height: 500px) { .header, .cookie { position: static; } }
```
