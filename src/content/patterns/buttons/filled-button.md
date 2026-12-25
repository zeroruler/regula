---
name: "채운 버튼"
en: "Filled button"
category: "버튼"
emphasis: 7
use_when: "화면이나 다이얼로그에서 가장 중요한 행동 하나. 제출, 저장, 계속."
avoid_when: "같은 영역에 둘 이상. 무게가 같으면 어느 쪽도 주 행동이 아니게 된다."
per_view: "영역당 1개"
confused_with: "위험 버튼: 무게는 같지만 되돌릴 수 없는 행동에만 쓴다"
source: "Material Design 3 Buttons (filled) · GOV.UK Design System Button (default)"
refs: ["material-design-3", "gov-uk"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:60%\"></div><span class=\"bm fill\" style=\"left:14px;right:14px;bottom:12px;text-align:center\">계속</span>"
examples:
  - kind: good
    cap: "채운 버튼은 하나. 눈이 바로 \"주문하기\"로 간다."
    html: |
      <div class="cd"><h6>귤 한 상자 · 5kg</h6><p>19,800원 · 내일 도착</p><span class="b w">주문하기</span><span class="b t">장바구니에 담기</span></div>
  - kind: bad
    cap: "채운 버튼이 셋. 무엇을 누르라는 것인지 멈춰서 읽어야 한다."
    html: |
      <div class="cd"><h6>귤 한 상자 · 5kg</h6><p>19,800원 · 내일 도착</p><span class="b w">주문하기</span><span class="b w">장바구니에 담기</span><span class="b w">선물하기</span></div>
---

## 이렇게 쓴다

- 화면을 열고 **"여기서 사람들이 가장 많이 할 일"** 하나를 고른다. 그것이 채운 버튼이다.
- 글자는 두 낱말 안팎의 동사로. "주문하기", "변경 저장".
- 높이는 44–48px, 휴대폰의 폼에서는 폭을 꽉 채운다.
- 내용이 길면 아래에 붙여 두되 마지막 내용을 가리지 않게 한다.

## 상태까지 만든다

- **올림:** 조금 어둡게. **눌림:** 더 어둡게.
- **포커스:** 바깥에 2px 테두리를 띄워서.
- **처리 중:** 폭을 그대로 두고 안에 도는 표시와 "주문하는 중".
- **못 누름:** 되도록 쓰지 않는다. 누르게 두고 무엇이 모자라는지 알려 주는 편이 낫다.

## 흔한 실수

- 목록의 줄마다 채운 버튼을 둔다. 줄이 열 개면 주 버튼도 열 개다. 줄에서는 아웃라인이나 텍스트로.
- 취소와 확인을 모두 채운다.

## 코드

```css
.btn { min-height: 44px; padding: 10px 20px; border: 0; border-radius: 6px; background: var(--action); color: #fff; font-weight: 600; }
.btn:hover { background: var(--action-dark); }
.btn:focus-visible { outline: 2px solid var(--action); outline-offset: 2px; }
```
