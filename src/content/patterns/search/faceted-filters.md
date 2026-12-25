---
name: "패싯 필터"
en: "Faceted filters"
category: "찾기와 거르기"
browse: 9
use_when: "항목이 아주 많고 여러 속성(브랜드 · 가격 · 크기 · 색)으로 설명될 때. 무엇을 원하는지 아직 정하지 못한 사용자가 조건을 하나씩 걸며 무엇이 있는지 알아 가게 한다."
avoid_when: "항목이 적거나 속성이 한두 가지뿐일 때(필터 칩이면 된다). 카테고리 이름이 내부 용어일 때."
fits: "카테고리는 중요한 것부터 · 값은 사용자가 쓰는 말로"
confused_with: "필터: 필터는 항목을 빼는 모든 것이고, 패싯은 여러 필터가 내용 전체를 빠짐없이 설명하도록 짠 묶음이다. 좁은 화면에서는 결과 위에 뜨는 판(tray)으로 연다"
source: "Kathryn Whitenton, 「Filters vs. Facets: Definitions」 (NN/g, 2014) · 「Mobile Faceted Search with a Tray」 (NN/g, 2015) · Katie Sherwin, 「User Intent Affects Filter Design」 (NN/g, 2016) · Kate Moran, 「Helpful Filter Categories and Values for Better UX」 (NN/g, 2018)"
refs: ["nngroup"]
mock: "<div class=\"srp\"><div class=\"side\"><b></b><i class=\"on\"></i><i></i><i></i><b></b><i></i><i class=\"on\"></i></div><div class=\"res\"><span></span><span></span><span></span><span></span></div></div>"
examples:
  - kind: good
    cap: "조건마다 남은 수가 있다. 고르기 전에 막다른 길을 안다."
    html: |
      <div class="wn"><div style="display:grid;grid-template-columns:120px 1fr;flex:1"><div style="padding:12px;border-right:1px solid var(--rule);background:var(--surface);font-size:13px" class="st"><b>크기</b><span>☑ 20cm <small>12</small></span><span>☐ 24cm <small>18</small></span><span>☐ 28cm <small>7</small></span><b>재질</b><span>☑ 무쇠 <small>12</small></span><span style="opacity:.4">☐ 유리 <small>0</small></span></div><div class="bd"><b>냄비 12개</b><i class="im"></i><i class="im"></i></div></div></div>
  - kind: bad
    cap: "회사 안에서 쓰는 말과 끝없는 목록. 손님은 무엇을 골라야 할지 모른다."
    html: |
      <div class="wn"><div style="display:grid;grid-template-columns:140px 1fr;flex:1"><div style="padding:10px;border-right:1px solid var(--rule);background:var(--surface);font-size:11px;line-height:1.6">▸ SKU 그룹<br>▸ MD 분류 코드<br>▸ 소재(대)<br>▸ 소재(중)<br>▸ 소재(소)<br>▸ 원산지 구분<br>▸ 입점 형태<br>▸ 물류 등급<br>▸ 기타 1<br>▸ 기타 2</div><div class="bd"><b>냄비</b><i class="im"></i></div></div></div>
---

## 이렇게 쓴다

- 항목이 **수백 개이고 고르는 기준이 여럿**일 때. 쇼핑, 부동산, 채용, 자료 검색.
- 기준은 사람들이 실제로 따지는 것부터. 가격, 크기, 색, 받는 날.
- 값마다 **남은 개수**를 보이고, 0인 것은 흐리게 하거나 숨긴다.
- 같은 기준 안에서는 "또는"(20cm 또는 24cm), 다른 기준끼리는 "그리고"로 이어지는 것이 자연스럽다.
- 값이 많으면 많이 쓰는 여섯 개쯤만 보이고 "더 보기"를 둔다.

## 바로 바꿀까, 모아서 바꿀까

- 넓은 화면에서 결과가 옆에 보이면 **바로**.
- 휴대폰처럼 결과가 가려지면 모아 고른 뒤 "48개 보기"로 **한 번에**.

## 흔한 실수

- 하나를 고를 때마다 페이지가 맨 위로 튄다.
- 고른 값이 접힌 기준 안에 숨는다. 고른 것이 있는 기준은 펼쳐 둔다.
- 조건이 주소에 없어서 결과를 남에게 보내지 못한다.
