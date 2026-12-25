---
name: "끼워 팔기"
en: "Sneak into basket (Sneaking)"
order: 5
trick: "고르지 않은 상품(보험, 기부, 추가 옵션)을 장바구니에 슬쩍 넣어 둔다. 빼지 않으면 같이 결제된다."
honest: "추가 상품은 제안만 하고, 넣는 것은 사용자가. 합계에 무엇이 들어 있는지 한 줄씩 보이게."
bias: ["default-effect"]
source: "Harry Brignull, deceptive.design 「Sneaking」 · Mathur 외, 「Dark Patterns at Scale」 (CSCW, 2019)"
refs: ["deceptive-design"]
mock: "<div class=\"dk\"><b>장바구니</b><span class=\"dk-row\"><i>이력서 첨삭</i><i>30,000</i></span><span class=\"dk-ck on\">파손 보험 +3,000</span><span class=\"dk-row dk-sum\"><i>합계</i><i>33,000원</i></span></div>"
fix: "<div class=\"dk\"><b>장바구니</b><span class=\"dk-row\"><i>이력서 첨삭</i><i>30,000</i></span><span class=\"dk-ck\">파손 보험 추가 +3,000</span><span class=\"dk-row dk-sum\"><i>합계</i><i>30,000원</i></span></div>"
examples:
  - kind: bad
    cap: "담은 적 없는 보험이 들어 있다. 빼지 않으면 함께 결제된다."
    html: |
      <div class="st"><h6>장바구니 2</h6><div class="li"><span>여행 가방</span><b>89,000</b></div><div class="li"><span>안심 보험 <small style="font-size:9px">추천 상품 자동 추가</small></span><b>6,900</b></div><div class="sb"><b>합계</b><b>95,900원</b></div><span class="b w">결제하기</span></div>
  - kind: good
    cap: "권하기만 하고, 담는 것은 사용자가 한다."
    html: |
      <div class="st"><h6>장바구니 1</h6><div class="li"><span>여행 가방</span><b>89,000</b></div><div class="cd" style="flex-direction:row;padding:10px 12px;align-items:center;justify-content:space-between"><span>안심 보험 <small>6,900원 · 1년</small></span><span class="b o" style="padding:4px 12px">더하기</span></div><div class="sb"><b>합계</b><b>89,000원</b></div><span class="b w">결제하기</span></div>
---

## 왜 통하나

장바구니는 내가 담은 것만 있다고 믿는 곳이다. 그래서 꼼꼼히 보지 않는다. 금액이 작을수록 눈치채지 못하고, 눈치채도 되돌려 받기 귀찮아 넘어간다.

## 우리 화면 점검

- 장바구니에 있는 것 가운데 **사용자가 직접 누르지 않은 것**이 있나?
- 무료 사은품이라도 다음 달에 돈이 나가지 않나?
- 기부, 포장, 보험이 처음부터 켜져 있나?

## 이렇게 바꾼다

- 제안은 합계 **밖에** 따로 두고 "더하기" 버튼을 준다.
- 합계는 줄마다 이름과 값을 적고, 하나하나 뺄 수 있게.
- 더했을 때 합계가 바뀌는 것을 바로 보인다.
- 어떤 물건에 왜 어울리는지 한 줄로 설득한다. 필요한 사람은 스스로 담는다.
