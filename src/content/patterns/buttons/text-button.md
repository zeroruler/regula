---
name: "텍스트 버튼"
en: "Text button"
category: "버튼"
emphasis: 2
use_when: "덜 중요한 행동. 카드 안의 \"더 보기\", 다이얼로그의 \"취소\"."
avoid_when: "화면의 주 행동. 또 페이지를 옮기기만 한다면 버튼이 아니라 링크를 쓴다."
per_view: "제한 없음 · 한 묶음에 1–2개"
confused_with: "링크: 링크는 다른 곳으로 이동, 버튼은 지금 화면에서 무언가를 실행"
source: "Material Design 3 Buttons (text) · GOV.UK Design System Button"
refs: ["material-design-3", "gov-uk"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div><span class=\"bm txt\" style=\"right:12px;bottom:12px\">더 보기</span>"
examples:
  - kind: good
    cap: "가장 가벼운 행동. 색이나 굵기로 글과 구별되고, 누르는 자리는 보이는 것보다 넓다."
    html: |
      <div class="cd"><div class="sb"><h6>받는 곳</h6><b style="text-decoration:underline;text-underline-offset:3px">바꾸기</b></div><p>서울 마포구 어울림로 12, 3층</p></div>
  - kind: bad
    cap: "본문과 똑같이 생겼다. 누를 수 있다는 것을 아무도 모른다."
    html: |
      <div class="cd"><div class="sb"><h6>받는 곳</h6><p>바꾸기</p></div><p>서울 마포구 어울림로 12, 3층</p></div>
---

## 이렇게 쓴다

- 카드나 줄의 **덧붙은 행동**: 바꾸기, 더 보기, 건너뛰기.
- 대화상자에서 취소처럼 조용해야 하는 쪽.
- 글자만 보여도 누르는 영역은 위아래 여백으로 44px까지 넓힌다.
- 단서를 하나 준다. 색, 굵기, 밑줄, 작은 화살표 가운데 하나.

## 링크와 어떻게 다른가

- **다른 곳으로 가면** 링크(`<a>`), **이 자리에서 무언가 일어나면** 버튼(`<button>`).
- 생김새가 같아도 코드는 달라야 한다. 새 탭으로 열기, Space 키, 화면 낭독기의 안내가 달라진다.

## 흔한 실수

- 화면에서 꼭 해야 할 일을 텍스트 버튼으로 둔다.
- 왼쪽 여백 때문에 글자가 본문의 선보다 들어가 보인다. 왼쪽 바깥 여백을 음수로 주어 글자를 선에 맞춘다.
