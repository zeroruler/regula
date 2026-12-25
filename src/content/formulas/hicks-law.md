---
name: "힉의 법칙"
order: 10
topic: "사용성과 접근성"
equation: "RT = a + b · log₂(n + 1)"
meaning: "선택지(n)가 늘수록 결정 시간이 늘어납니다. 메뉴는 줄이고, 많으면 단계로 나눠요."
source: "Hick (1952) · Hyman (1953)"
refs: ["laws-of-ux"]
demo: false
examples:
  - kind: good
    cap: "처음엔 셋만. 고르면 그다음 물음이 나온다."
    html: |
      <div class="st"><b>무엇이 궁금하세요?</b><div class="cd" style="padding:12px 14px"><div class="sb"><span>배송</span><span>›</span></div></div><div class="cd" style="padding:12px 14px"><div class="sb"><span>환불 · 교환</span><span>›</span></div></div><div class="cd" style="padding:12px 14px"><div class="sb"><span>그 밖에</span><span>›</span></div></div></div>
  - kind: bad
    cap: "스무 가지를 한 번에. 다 읽어야 내 것을 찾는다."
    html: |
      <div class="st"><b>문의 유형을 선택하세요</b><div class="rw" style="flex-wrap:wrap;gap:5px;font-size:11px"><span class="lb">배송지연</span><span class="lb">배송조회</span><span class="lb">오배송</span><span class="lb">부분배송</span><span class="lb">반품접수</span><span class="lb">반품비</span><span class="lb">교환접수</span><span class="lb">환불일정</span><span class="lb">카드취소</span><span class="lb">계좌환불</span><span class="lb">쿠폰</span><span class="lb">적립금</span><span class="lb">회원정보</span><span class="lb">탈퇴</span><span class="lb">상품문의</span><span class="lb">재입고</span><span class="lb">영수증</span><span class="lb">세금계산서</span><span class="lb">제휴</span><span class="lb">신고</span></div></div>
---

## 왜 필요한가

고를 것이 늘면 정하는 시간도 는다. 다만 똑같은 비율로 느는 것은 아니다. 둘에서 넷이 될 때는 티가 나고, 스물에서 스물둘은 거의 같다. 처음 몇 개를 줄이는 것이 가장 효과가 크다.

## 이렇게 쓴다

- **하나를 추천한다.** 고르기 어려운 사람은 그대로 따르면 된다.
- 드물게 쓰는 것은 "더 보기"에 넣는다.
- 많으면 묶어서 두 번에 나눠 고르게 한다. 단, 묶음 이름이 분명해야 한다.
- 이미 아는 것을 찾는 목록이라면 가나다처럼 **익숙한 순서**로. 찾는 일과 고르는 일은 다르다.

## 어디까지 믿을까

- 이 법칙은 단순한 선택에서 나왔다. 글을 읽고 견줘야 하는 화면에서는 읽는 시간이 더 크다.
- 단계를 너무 잘게 나누면 누르는 횟수가 늘고 길을 잃는다. 셋으로 줄이려고 다섯 번 묻지 않는다.
