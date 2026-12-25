---
name: "사이드바"
en: "Sidebar"
category: "내비게이션"
scope: 6
use_when: "넓은 화면에서 섹션이 많은 사이트나 도구. 목적지가 늘 보이고, 하위 항목을 펼칠 수 있다."
avoid_when: "좁은 화면 — 본문 자리를 빼앗는다. 그때는 하단 탭 바나 레일로 바꾸거나 접는다."
fits: "5–10곳 이상 · 하위 단계 포함"
confused_with: "내비게이션 드로어: 같은 목록이지만 사이드바는 늘 펼쳐져 있고, 드로어는 열어야 보인다"
source: "Material Design 3 Navigation drawer (standard) · Apple HIG Sidebars"
refs: ["material-design-3", "apple-hig"]
mock: "<div class=\"sbar\"><span class=\"on\"></span><span></span><span></span><span style=\"margin-left:10px;width:50%\"></span><span></span></div><div class=\"sbody\"><div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div></div>"
examples:
  - kind: good
    cap: "갈 곳이 많은 도구. 묶음 제목이 있고, 지금 있는 곳이 분명하다."
    html: |
      <div class="wn"><div style="display:grid;grid-template-columns:110px 1fr;flex:1"><div style="background:var(--surface);border-right:1px solid var(--rule);padding:12px 0;font-size:13px" class="st"><b style="padding:0 12px">가게 관리</b><small style="padding:0 12px">매일</small><b style="background:var(--ink);color:var(--paper);padding:5px 12px">주문 12</b><span style="padding:0 12px">상품</span><small style="padding:0 12px">가끔</small><span style="padding:0 12px">정산</span><span style="padding:0 12px">설정</span></div><div class="bd"><h6>새 주문 12건</h6><div class="li"><span>의자 2개</span><b>확인</b></div></div></div></div>
  - kind: bad
    cap: "스무 개를 묶음 없이 늘어놓았다. 찾을 때마다 처음부터 읽는다."
    html: |
      <div class="wn"><div style="display:grid;grid-template-columns:110px 1fr;flex:1"><div style="background:var(--surface);border-right:1px solid var(--rule);padding:8px 12px;font-size:11px;line-height:1.5">대시보드<br>주문조회<br>주문등록<br>반품<br>교환<br>상품목록<br>상품등록<br>옵션<br>재고<br>쿠폰<br>적립금<br>회원<br>등급<br>정산<br>세금</div><div class="bd"><h6>주문조회</h6></div></div></div>
---

## 이렇게 쓴다

- 갈 곳이 **여섯을 넘고 오가는 일이 잦은 도구**에. 관리 화면, 문서, 메일.
- 여섯에서 일곱마다 묶음 제목을 단다. 자주 쓰는 묶음을 위로.
- 지금 있는 곳은 바탕색이나 굵은 선으로 뚜렷이.
- 폭은 220–260px. 이름이 잘리지 않게.
- 좁은 화면에서는 아이콘과 글자가 있는 좁은 띠로, 더 좁으면 서랍이나 하단 탭으로 바꾼다.

## 흔한 실수

- 접으면 아이콘만 남아 뜻을 모른다. 마우스를 올리면 이름이 보이게 한다.
- 누를 때마다 하위 메뉴가 펼쳐졌다 닫혀 줄이 오르내린다. 펼친 것은 그대로 둔다.
- 조직도를 그대로 옮긴다. 팀 이름이 아니라 하는 일로 묶는다.

## 코드

```html
<nav aria-label="주 메뉴">
  <h2>매일</h2>
  <ul><li><a href="/orders" aria-current="page">주문</a></li><li><a href="/items">상품</a></li></ul>
</nav>
```
