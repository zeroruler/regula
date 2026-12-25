---
name: "숨은 비용"
en: "Hidden costs"
order: 7
trick: "처음엔 상품 가격만 보여 주고, 결제 직전에 수수료·배송비를 붙인다. 이미 시간을 들인 사람은 그대로 결제한다."
honest: "처음 보이는 가격이 실제로 내는 가격. 수수료가 있으면 목록에서부터 포함해 보여 준다."
bias: ["anchoring"]
source: "Harry Brignull, deceptive.design 「Hidden costs」"
refs: ["deceptive-design"]
mock: "<div class=\"dk\"><b>포폴 리뷰</b><span class=\"dk-big\">29,000원</span><span class=\"dk-faint\">결제 단계에서 수수료 +4,500</span></div>"
fix: "<div class=\"dk\"><b>포폴 리뷰</b><span class=\"dk-big\">33,500원</span><span class=\"dk-note\">수수료 4,500원 포함</span></div>"
examples:
  - kind: bad
    cap: "29,000원을 골랐는데 마지막 화면에서 38,500원이 됐다."
    html: |
      <div class="g2" style="align-items:start"><div class="cd"><small>목록</small><b>공연 표</b><b style="font-size:20px">29,000원</b></div><div class="cd" style="font-size:12px;padding:12px 10px;white-space:nowrap"><small>결제 직전</small><div class="sb"><span>표</span><span>29,000</span></div><div class="sb"><span>예매료</span><span>4,500</span></div><div class="sb"><span>시설료</span><span>5,000</span></div><div class="sb"><b>합계</b><b class="e">38,500</b></div></div></div>
  - kind: good
    cap: "처음부터 내는 돈을 보인다. 무엇이 들었는지도 적었다."
    html: |
      <div class="g2" style="align-items:start"><div class="cd"><small>목록</small><b>공연 표</b><b style="font-size:20px">38,500원</b><small>수수료 모두 포함</small></div><div class="cd" style="font-size:12px;padding:12px 10px;white-space:nowrap"><small>결제 직전</small><div class="sb"><span>표</span><span>29,000</span></div><div class="sb"><span>수수료</span><span>9,500</span></div><div class="sb"><b>합계</b><b>38,500</b></div></div></div>
---

## 왜 통하나

자리를 고르고 이름을 쓰는 데 10분을 들였다. 이제 와서 그만두기는 아깝다. 처음 본 29,000원도 기준으로 남아 있어 "그 정도야" 하고 넘어간다.

## 우리 화면 점검

- 목록에서 본 값과 카드에서 나가는 값이 같은가?
- 다르다면 **처음 다르다는 것을 알게 되는 화면**이 어디인가?
- 필요 없는 옵션이 합계에 들어 있지 않나?

## 이렇게 바꾼다

- 꼭 내야 하는 돈은 목록의 값에 넣는다.
- 배송비처럼 사람마다 다르면 목록에 규칙을 쓴다. "배송비 3,000원, 5만 원부터 무료".
- 장바구니에서 합계를 늘 보인다.
- 광고에서 내세운 값으로 실제로 살 수 있어야 한다.

처음 값이 높아 보여 덜 눌릴 수 있다. 대신 결제 직전에 떠나는 사람이 준다. 둘을 함께 재야 한다.
