---
name: "요약 목록"
en: "Summary list"
category: "화면 구성"
hide: 1
use_when: "이름과 값이 짝인 정보를 보일 때. 주문 확인, 프로필, 신청 내용. 고칠 수 있으면 줄 끝에 \"변경\"을 둔다."
avoid_when: "여러 항목을 같은 기준으로 견줄 때(표가 맞다). 이름 없는 단순한 나열."
fits: "이름–값 몇 줄에서 십여 줄"
confused_with: "표: 요약 목록은 한 가지의 여러 속성을, 표는 여러 가지를 같은 속성으로 견준다"
source: "GOV.UK Design System Summary list"
refs: ["gov-uk"]
mock: "<div style=\"display:grid;grid-template-columns:34% 1fr auto;padding:7px 0;border-bottom:1px solid var(--rule)\"><b>받는 사람</b><span>김하늘</span><u>변경</u></div><div style=\"display:grid;grid-template-columns:34% 1fr auto;padding:7px 0;border-bottom:1px solid var(--rule)\"><b>연락처</b><span>010-1234-5678</span><u>변경</u></div><div style=\"display:grid;grid-template-columns:34% 1fr auto;padding:7px 0;border-bottom:1px solid var(--rule)\"><b>배송지</b><span>서울 예시로 12</span><u>변경</u></div>"
examples:
  - kind: good
    cap: "이름과 값이 짝을 이룬다. 틀린 줄만 바로 고친다."
    html: |
      <div class="st" style="gap:0"><h6>주문 전에 확인하세요</h6><div class="li"><small style="width:72px">받는 사람</small><span style="margin:0;flex:1">김하늘</span><u>바꾸기</u></div><div class="li"><small style="width:72px">받는 곳</small><span style="margin:0;flex:1">어울림로 12, 3층</span><u>바꾸기</u></div><div class="li"><small style="width:72px">받는 날</small><span style="margin:0;flex:1">11월 25일 화요일</span><u>바꾸기</u></div></div>
  - kind: bad
    cap: "문장으로 이어 썼다. 주소가 맞는지 확인하려면 다 읽어야 하고, 고치려면 처음으로 간다."
    html: |
      <div class="st"><h6>주문 확인</h6><p>김하늘 님께 어울림로 12, 3층으로 11월 25일 화요일에 보내 드립니다. 내용이 다르면 처음부터 다시 작성해 주세요.</p><span class="b w">처음으로</span></div>
---

## 이렇게 쓴다

- **하나에 대한 여러 사실**을 보일 때. 주문 확인, 내 정보, 상품 사양, 제출 전 점검.
- 이름은 옅고 작게, 값은 진하게. 이름의 폭을 맞추면 값이 한 줄로 선다.
- 줄마다 "바꾸기"를 두면 그 칸만 고치고 이 화면으로 돌아온다.
- 비어 있는 값은 숨기지 말고 "적지 않음"이라고 쓴다.
- 휴대폰에서는 이름을 위, 값을 아래로 쌓는다.

## 표와 어떻게 다른가

항목이 **여럿**이고 같은 기준으로 견주면 표, **하나**를 설명하면 요약 목록이다.

## 흔한 실수

- "바꾸기" 링크가 열 개인데 화면 낭독기에는 모두 똑같이 들린다. "받는 곳 바꾸기"로 읽히게 숨은 글자를 더한다.

## 코드

```html
<dl>
  <div><dt>받는 곳</dt><dd>어울림로 12, 3층</dd><dd><a href="/edit/address">바꾸기<span class="sr-only"> 받는 곳</span></a></dd></div>
</dl>
```
