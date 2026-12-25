---
name: "고정 헤더"
en: "Sticky header"
category: "내비게이션"
scope: 3
use_when: "긴 화면을 내려도 제목·주요 행동(장바구니, 검색)을 계속 쓸 수 있어야 할 때. 표의 머리 행처럼 지금 무엇을 보는지 잊지 않게."
avoid_when: "작은 화면에서 높이를 많이 차지할 때 — 내릴 땐 줄이고 올릴 땐 다시 보이게. 고정 요소가 포커스된 요소를 가리면 안 된다."
fits: "한 화면 · 낮고 가볍게"
confused_with: "하단 탭 바: 고정 헤더는 지금 화면의 제목과 행동을, 탭 바는 앱 전체의 목적지를 늘 보이게 둔다"
source: "Nielsen Norman Group 「Sticky Headers: 5 Ways to Make Them Better」 · WCAG 2.2 2.4.11 Focus Not Obscured (Minimum)"
refs: ["nngroup"]
mock: "<div class=\"shead\"><b>장바구니</b><span>12</span></div><div style=\"margin-top:30px\"><div class=\"ln\"></div><div class=\"ln\" style=\"width:80%\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:65%\"></div><div class=\"ln\"></div></div>"
examples:
  - kind: good
    cap: "내려가면 한 줄로 줄어 제목과 할 일만 남는다."
    html: |
      <div class="wn"><div class="hd" style="box-shadow:0 2px 8px #0002;padding:8px 14px"><span>캠핑 의자</span><span class="b" style="padding:5px 12px">담기</span></div><div class="bd"><i class="bar"></i><i class="bar"></i><i class="bar" style="width:70%"></i><i class="im"></i></div></div>
  - kind: bad
    cap: "배너, 로고, 메뉴, 검색이 모두 붙어 따라온다. 글을 볼 창이 손바닥만 하다."
    html: |
      <div class="wn"><div style="background:var(--ink);color:var(--paper);padding:8px 14px;font-size:12px">무료 배송 이벤트</div><div class="hd">가게 이름</div><div class="rw" style="padding:9px 14px;border-bottom:1px solid var(--rule);font-size:13px"><span>신상</span><span>의류</span><span>가구</span><span>세일</span></div><div style="padding:8px 14px;border-bottom:1px solid var(--rule)"><div class="f"><i class="ph">검색</i></div></div><div class="bd" style="flex:none;height:42px"><i class="bar"></i></div></div>
---

## 이렇게 쓴다

- 긴 페이지에서 **내려간 뒤에도 자주 쓰는 것**만 남긴다. 장바구니, 찾기, 지금 보는 것의 이름.
- 높이는 휴대폰에서 56px 안팎. 옆으로 눕힌 화면에서는 고정을 푼다.
- 내릴 때 숨기고 올릴 때 보이는 방식은 자리를 아낀다. 갑자기 튀지 않게 부드럽게.
- 바탕을 불투명하게 하고 옅은 그림자나 선으로 떠 있음을 알린다.
- 긴 표라면 표의 머리글을 고정하는 것이 더 쓸모 있다.

## 흔한 실수

- 페이지 안 링크로 갔더니 제목이 헤더에 가린다.
- Tab으로 들른 것이 헤더 뒤에 숨는다. `scroll-padding-top`을 준다.
- 스크롤마다 스크립트로 셈해 버벅인다. `position: sticky`면 된다.

## 코드

```css
html { scroll-padding-top: 72px; }
.header { position: sticky; top: 0; background: var(--bg); z-index: 10; }
thead th { position: sticky; top: 56px; background: var(--bg); }
```
