---
name: "오류 요약"
en: "Error summary"
category: "알림"
intrusiveness: 6
use_when: "폼을 냈는데 고칠 칸이 있을 때, 페이지 맨 위에 모아 보인다. 줄마다 그 칸으로 가는 링크이고, 포커스를 여기로 옮긴다."
avoid_when: "칸 옆의 문구를 빼고 요약만 둘 때. 요약과 칸 옆의 말이 다를 때. 같은 문구를 두 곳에 똑같이 둔다."
dismiss: "고쳐서 다시 내면 사라짐"
actions: "칸마다 링크 1개"
confused_with: "인라인 오류: 요약은 무엇이 몇 개 틀렸는지, 인라인 오류는 그 칸에서 어떻게 고치는지. 둘을 함께 쓴다"
source: "GOV.UK Design System Error summary"
refs: ["gov-uk"]
mock: "<div style=\"border:2px solid var(--error);padding:9px 11px;display:grid;gap:4px;background:var(--surface)\"><b style=\"font-size:12px\">두 곳을 고쳐 주세요</b><u style=\"color:var(--error)\">이메일을 써 주세요</u><u style=\"color:var(--error)\">생일은 숫자로 써 주세요</u></div>"
examples:
  - kind: good
    cap: "페이지 맨 위에 고칠 것을 모았다. 누르면 그 칸으로 간다."
    html: |
      <div class="st"><div style="border:3px solid var(--error);padding:12px" class="st"><b>두 군데를 고쳐 주세요</b><u style="color:var(--error);font-weight:600">전화번호를 11자리로 써 주세요</u><u style="color:var(--error);font-weight:600">받을 날짜를 골라 주세요</u></div><div class="f er"><b>전화번호</b><i>010-1234</i><em class="e">전화번호를 11자리로 써 주세요</em></div></div>
  - kind: bad
    cap: "긴 폼을 제출했는데 아무 일도 없다. 틀린 칸은 한참 위에 있다."
    html: |
      <div class="wn"><div class="bd" style="justify-content:flex-end"><div class="f"><b>배송 요청</b><i>문 앞에 놓아 주세요</i></div><div class="f"><b>쿠폰</b><i></i></div><span class="b w">주문하기</span><small style="text-align:center">(아무 반응 없음)</small></div></div>
---

## 이렇게 쓴다

- 칸이 **여러 개이거나 화면보다 긴 폼**에. 하나만 틀려도 요약을 보인다.
- 제목은 "두 군데를 고쳐 주세요"처럼 할 일로.
- 줄마다 그 칸으로 가는 링크. 칸 옆의 문구와 **똑같은 말**을 쓴다.
- 제출한 뒤 포커스를 이 상자로 옮긴다. 화면 낭독기도 바로 읽는다.
- 순서는 화면에 나오는 칸의 순서대로.
- 페이지 제목 앞에 "오류:"를 붙이면 탭에서도 보인다.

## 흔한 실수

- 요약만 있고 칸에는 표시가 없다. 내려가면 무엇을 고치려 했는지 잊는다.
- 토스트로 띄운다. 고치는 동안 계속 보여야 한다.

## 코드

```html
<div role="alert" tabindex="-1" id="errors">
  <h2>두 군데를 고쳐 주세요</h2>
  <ul><li><a href="#phone">전화번호를 11자리로 써 주세요</a></li></ul>
</div>
```
