---
name: "링크"
en: "Link"
category: "버튼"
emphasis: 1
use_when: "다른 페이지나 다른 자리로 갈 때. 글 속에서는 밑줄로 링크임을 보인다."
avoid_when: "누르면 저장 · 삭제 · 열기처럼 무언가 일어날 때(버튼이 맞다). 링크를 버튼처럼, 버튼을 링크처럼 꾸며 뜻을 흐릴 때."
per_view: "제한 없음"
confused_with: "텍스트 버튼: 링크는 어디로 가고, 버튼은 무엇을 한다"
source: "Jakob Nielsen, 「Command Links」 (NN/g, 2007) · GOV.UK Design System Links · WCAG 2.2 1.4.1 Use of Color (A)"
refs: ["nngroup", "gov-uk", "wcag-22"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div style=\"font-size:12px;margin:8px 0\">자세한 내용은 <u>환불 규정</u>에 있어요.</div><div class=\"ln\" style=\"width:70%\"></div>"
examples:
  - kind: good
    cap: "글 속에서 밑줄로 드러나고, 가면 무엇이 있는지 이름으로 말한다."
    html: |
      <div class="st"><p>이사한 뒤에는 14일 안에 신고해야 해요. 방문 전에 <u style="color:var(--ink);font-weight:600">전입신고 준비물</u>을 확인하세요. 온라인으로도 할 수 있어요. <u style="color:var(--ink);font-weight:600">정부24에서 신고하기 (새 창)</u></p></div>
  - kind: bad
    cap: "색도 밑줄도 없고 이름은 \"여기\". 어디가 링크인지, 어디로 가는지 모른다."
    html: |
      <div class="st"><p>이사한 뒤에는 14일 안에 신고해야 해요. 준비물은 여기를 참고하세요. 온라인으로도 할 수 있어요. 여기를 누르세요.</p></div>
---

## 이렇게 쓴다

- **글 속의 링크에는 밑줄을 둔다.** 색만으로는 알아보지 못하는 사람이 있다.
- 메뉴나 카드 제목처럼 모두 링크인 곳에서는 밑줄이 없어도 된다. 자리로 안다.
- 다녀온 링크의 색을 다르게 하면 자료가 많은 곳에서 큰 도움이 된다.
- 새 창으로 열거나 파일을 내려받는다면 미리 적는다. "신청서 (PDF, 2MB)".
- 문장 전체가 아니라 **이름에 해당하는 말**만 묶는다.

## 흔한 실수

- 지우기를 링크로 만든다. 미리 열어 보는 프로그램이 눌러 버릴 수도 있다. 일이 일어나는 것은 버튼으로.
- 제목이나 강조에 밑줄을 긋는다.
- `<div onclick>`으로 만든다. 새 탭으로 열기도, 주소 복사도, 키보드도 안 된다.

## 코드

```css
.article a { color: #1D4ED8; text-decoration: underline; text-underline-offset: 3px; }
.article a:visited { color: #6B3FA0; }
.article a:hover { text-decoration-thickness: 2px; }
```
