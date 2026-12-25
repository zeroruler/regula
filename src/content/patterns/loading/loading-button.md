---
name: "로딩 버튼"
en: "Loading button"
category: "로딩"
wait: 2
use_when: "누른 버튼이 서버 응답을 기다리는 1–3초. 저장, 보내기, 결제처럼 두 번 누르면 곤란한 행동. 버튼 안에 작은 스피너를 넣고 그동안 다시 못 누르게 한다."
avoid_when: "화면 전체를 불러올 때(그때는 스켈레톤), 버튼 너비가 바뀌어 레이아웃이 흔들릴 때 — 라벨 자리를 지킨다."
fits: "1–3초 · 누른 그 자리"
confused_with: "스피너: 로딩 버튼은 무엇을 기다리는지(내가 누른 그 행동)가 분명하고, 중복 제출을 막는 역할까지 한다"
source: "GOV.UK Design System Button (중복 제출 막기) · 토스 TDS Button (loading이면 로딩 표시를 보이고 버튼 너비는 그대로) · Jakob Nielsen, 『Usability Engineering』 (1993) 응답 시간 한계"
refs: ["gov-uk", "toss-tds"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:60%\"></div><span class=\"bm fill\" style=\"left:14px;right:14px;bottom:12px;display:grid;place-items:center;height:26px\"><i class=\"spinbtn\"></i></span>"
examples:
  - kind: good
    cap: "폭은 그대로, 안의 말이 바뀐다. 두 번 눌리지 않고 무엇을 하는 중인지 안다."
    html: |
      <div class="st"><span class="b w">주문하기</span><span class="b w" style="opacity:.75">◌ 주문하는 중</span><span class="b w">✓ 주문했어요</span></div>
  - kind: bad
    cap: "글자가 사라지고 버튼이 줄어들었다. 누른 것이 맞나 싶어 옆을 누른다."
    html: |
      <div class="rw"><span class="b">주문하기</span><span>→</span><span class="b" style="padding:8px 10px">◌</span><span class="b o" style="margin-left:-4px">취소</span></div>
---

## 이렇게 쓴다

- 누른 뒤 **1초가 넘을 수 있는 일**에. 저장, 보내기, 결제.
- 바로 바꾸지 말고 0.3초쯤 기다렸다 바꾼다. 빨리 끝나면 깜빡이지 않는다.
- 버튼의 폭을 지킨다. 세 상태 가운데 가장 긴 글에 맞춘다.
- 다시 눌러도 한 번만 보내지게 한다. 서버에서도 같은 요청을 거른다.
- 끝나면 결과를 말한다. 다음 화면으로 가거나, "주문했어요"를 잠깐 보이거나.

## 흔한 실수

- `disabled`로 바꾸는 순간 포커스가 사라진다. `aria-disabled`를 주고 눌림만 막는 편이 낫다.
- 실패했는데 계속 돈다. 시간을 정해 두고 "다시 시도"로 바꾼다.
- 목록의 버튼 하나를 눌렀는데 모든 버튼이 돈다.

## 코드

```html
<button type="submit" aria-disabled="true"><span class="spin" aria-hidden="true"></span> 주문하는 중</button>
<p role="status" class="sr-only">주문하는 중이에요</p>
```
