---
name: "텍스트 입력"
en: "Text input"
category: "입력"
effort: 7
use_when: "이름, 이메일, 우편번호처럼 짧은 자유 답."
avoid_when: "고를 수 있는 답. 칸 너비를 답 길이와 다르게 만들 때 — 우편번호 칸이 화면 끝까지 길면 무엇을 쓸지 헷갈린다."
fits: "한 줄 · 칸 너비 = 답의 길이"
confused_with: "여러 줄 입력: 줄바꿈이 필요한 답인지가 기준. type · inputmode · autocomplete를 맞추면 모바일 키보드와 자동 채우기가 따라온다"
source: "GOV.UK Design System Text input · WCAG 2.2 1.3.5 Identify Input Purpose"
refs: ["gov-uk"]
mock: "<b class=\"flab\"></b><div class=\"fld\" style=\"width:52%\"></div><b class=\"flab\" style=\"width:30%;margin-top:12px\"></b><div class=\"fld\" style=\"width:30%\"></div>"
examples:
  - kind: good
    cap: "라벨은 늘 위에, 형식은 칸 밖에, 칸의 폭은 답의 길이만큼."
    html: |
      <div class="st"><div class="f"><b>받는 사람</b><i>김하늘</i></div><div class="f" style="width:42%"><b>우편번호</b><small>숫자 5자리</small><i style="border-color:var(--ink);border-width:2px">041|</i></div></div>
  - kind: bad
    cap: "라벨이 칸 안에 있다. 쓰기 시작하면 무엇을 쓰는 칸인지 사라진다."
    html: |
      <div class="st"><div class="f"><i>김하늘</i></div><div class="f"><i>04</i></div><div class="f"><i class="ph" style="border:0;padding:0;min-height:0">　상세주소 (필수, 특수문자 불가)</i></div></div>
---

## 이렇게 쓴다

- **라벨 → 도움말 → 칸 → 오류** 순서로 위에서 아래로 놓는다.
- 라벨은 늘 보이게. 예시가 필요하면 라벨 아래에 쓴다.
- 칸의 폭이 답의 길이를 알려 준다. 우편번호는 짧게, 주소는 길게.
- 글자 크기는 16px 이상. 더 작으면 아이폰이 누를 때마다 화면을 확대한다.
- `autocomplete`를 채워 두면 이름과 주소를 한 번에 채운다.
- 키보드를 맞춰 준다. 이메일이면 `type="email"`, 숫자 코드면 `inputmode="numeric"`.

## 흔한 실수

- 없어도 되는 것을 묻는다. 한 칸을 줄이는 것이 어떤 개선보다 크다.
- 쓰는 도중에 "형식이 틀렸습니다"를 띄운다. 다 쓰고 나갈 때 말한다.
- 필수 칸에만 별표를 단다. 대부분이 필수라면 "선택"을 적는 편이 깔끔하다.

## 코드

```html
<label for="zip">우편번호</label>
<span id="zip-hint">숫자 5자리</span>
<input id="zip" inputmode="numeric" autocomplete="postal-code" aria-describedby="zip-hint">
```
