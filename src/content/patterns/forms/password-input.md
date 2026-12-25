---
name: "비밀번호 입력"
en: "Password input"
category: "입력"
effort: 8
use_when: "비밀번호를 만들거나 쓸 때. 기본은 가려 두고 \"보기\" 버튼으로 확인하게 한다. 붙여넣기와 비밀번호 관리자를 막지 않는다."
avoid_when: "인증번호나 주민등록번호처럼 비밀번호가 아닌 것을 가릴 때. 확인 칸을 하나 더 두어 두 번 쓰게 할 때."
fits: "만들기 new-password · 로그인 current-password"
confused_with: "텍스트 입력: 가려진다는 점과 보기 버튼, 맞춤법 검사 · 자동 대문자를 끈다는 점이 다르다"
source: "GOV.UK Design System Password input · WCAG 2.2 3.3.8 Accessible Authentication (Minimum) (AA)"
refs: ["gov-uk", "wcag-22"]
mock: "<b class=\"flab\" style=\"width:26%\"></b><div class=\"fld\" style=\"height:32px;font-size:14px\">••••••••<span style=\"font-size:10.5px;border-left:1px solid var(--rule);padding-left:8px\">보기</span></div><span class=\"fcount\" style=\"text-align:left\">15자 이상</span>"
examples:
  - kind: good
    cap: "조건을 미리 알리고, 눈으로 확인하게 하고, 붙여넣기를 막지 않는다."
    html: |
      <div class="st"><div class="f"><b>새 비밀번호</b><small>15자 이상. 낱말 몇 개를 이어도 좋아요.</small><i><span>비오는날 우산 세개는 파란색</span><u>숨기기</u></i></div><small>✓ 15자</small></div>
  - kind: bad
    cap: "특수문자, 대문자, 석 달마다 바꾸기, 두 번 쓰기. 결국 종이에 적어 붙인다."
    html: |
      <div class="st"><div class="f er"><b>비밀번호</b><i>••••••••</i><em class="e">대문자 · 숫자 · 특수문자 중 3종 이상, 연속 3자 금지</em></div><div class="f"><b>비밀번호 확인</b><i class="ph">붙여넣기 금지</i></div></div>
---

## 이렇게 쓴다

- **보이기 버튼**을 둔다. 휴대폰에서는 무엇을 쳤는지 알기 어렵다. 이것이 있으면 확인 칸은 필요 없다.
- 길이를 가장 중요하게 본다. 긴 문장은 외우기 쉽고 뚫기 어렵다.
- 조건은 쓰기 전에 보이고, 채운 것을 바로 표시한다.
- **비밀번호 관리자와 붙여넣기를 막지 않는다.** 만들 때는 `new-password`, 로그인은 `current-password`.
- 이미 새어 나간 흔한 비밀번호는 막고 까닭을 말한다.

## 흔한 실수

- 틀렸을 때 "아이디 또는 비밀번호"를 모두 지운다. 아이디는 남긴다.
- 정해진 날마다 억지로 바꾸게 한다. 끝에 숫자만 하나씩 는다.
- 패스키나 간편 로그인처럼 비밀번호가 필요 없는 길을 숨긴다.

## 코드

```html
<label for="pw">새 비밀번호</label>
<input id="pw" type="password" autocomplete="new-password" minlength="15" spellcheck="false">
<button type="button" aria-controls="pw" aria-label="비밀번호 보이기">보이기</button>
```
