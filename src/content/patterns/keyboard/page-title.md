---
name: "페이지 제목"
en: "Page title"
category: "키보드와 구조"
shown: 2
use_when: "모든 페이지에 그 페이지의 주제나 목적을 말하는 제목(title 요소)을 단다. 브라우저 탭 · 창 제목 · 검색 결과 목록에 보이는 이름이라, 페이지를 읽지 않고도 지금 어디인지 알게 한다. 구체적인 말을 앞에, 사이트 이름은 뒤에(\"결제 확인 · 상점\"). 한 주소에서 화면만 바뀌는 앱이면 화면이 바뀔 때 제목도 바꾼다."
avoid_when: "모든 페이지에 같은 제목(사이트 이름만)을 쓰는 것. 탭 여러 개를 열면 어느 것이 어느 페이지인지 알 수 없다."
fits: "탭 여러 개를 열어 탭 이름만으로 구별되는지 본다. 링크 글자와 도착한 페이지 제목이 비슷하면 더 좋다"
confused_with: "제목 구조(h1): title은 브라우저 탭과 목록에 보이는 이름이고, h1은 페이지 안 본문의 맨 위 제목이다. 둘은 대개 비슷하게 쓴다"
source: "WCAG 2.2 2.4.2 Page Titled (A) · Understanding Page Titled"
refs: ["wcag-22"]
mock: "<div class=\"kbtabs\"><span class=\"on\">결제 확인 · 상점</span><span>상점</span><span>상점</span></div><div class=\"kbtabs-body\"><div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div></div>"
examples:
  - kind: good
    cap: "탭 셋을 열어도 어느 것이 무엇인지 안다. 그 페이지의 이름이 먼저 온다."
    html: |
      <div class="st"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;font-size:12px"><span style="border:1.5px solid var(--ink);border-bottom:0;padding:8px;white-space:nowrap;overflow:hidden;border-radius:6px 6px 0 0;background:var(--paper)">환불 안내 · 구름</span><span style="border:1px solid var(--rule);border-bottom:0;padding:8px;white-space:nowrap;overflow:hidden;border-radius:6px 6px 0 0">장바구니 · 구름</span><span style="border:1px solid var(--rule);border-bottom:0;padding:8px;white-space:nowrap;overflow:hidden;border-radius:6px 6px 0 0">무쇠 냄비 · 구름</span></div><h5>환불 안내</h5></div>
  - kind: bad
    cap: "모두 같은 이름. 탭을 하나씩 눌러 봐야 한다."
    html: |
      <div class="st"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;font-size:12px"><span style="border:1.5px solid var(--ink);border-bottom:0;padding:8px;white-space:nowrap;overflow:hidden;border-radius:6px 6px 0 0;background:var(--paper)">구름상점 - 믿을 수</span><span style="border:1px solid var(--rule);border-bottom:0;padding:8px;white-space:nowrap;overflow:hidden;border-radius:6px 6px 0 0">구름상점 - 믿을 수</span><span style="border:1px solid var(--rule);border-bottom:0;padding:8px;white-space:nowrap;overflow:hidden;border-radius:6px 6px 0 0">구름상점 - 믿을 수</span></div><h5>환불 안내</h5></div>
---

## 왜 필요한가

이 한 줄은 다섯 군데에서 쓰인다. 브라우저 탭, 방문 기록, 즐겨찾기, 검색 결과, 메신저에 붙인 링크. 화면 낭독기는 페이지를 열면 이것부터 읽는다. 맞게 왔는지 여기서 안다.

## 이렇게 쓴다

- **그 페이지의 이름 → 사이트 이름** 순서로. 좁은 탭에서는 앞의 몇 글자만 보인다.
- 화면의 큰 제목(h1)과 거의 같게.
- 상태가 바뀌면 제목도. "오류: 주문하기", "(2) 쪽지", "'강릉'으로 찾은 결과".
- 여러 단계라면 몇 번째인지. "결제 (2/3) · 구름상점".

## 흔한 실수

- 모든 페이지에 회사 표어가 들어 있다.
- 화면만 바뀌는 앱에서 제목을 바꾸지 않는다. 뒤로 가기 목록이 모두 같은 이름이 된다.
- 공유할 때 보이는 `og:title`만 다르게 두고 잊는다.

## 코드

```html
<title>환불 안내 · 구름상점</title>
```
