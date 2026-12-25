---
name: "인증번호 입력"
en: "One-time code"
category: "입력"
effort: 7
use_when: "문자로 받은 번호로 본인을 확인할 때. 칸 하나에 autocomplete=\"one-time-code\"를 달면 휴대폰이 번호를 채워 준다."
avoid_when: "type=\"number\"로 만들 때. 번호는 세는 수가 아니라서 칸에 화살표가 붙고 뜻밖의 동작이 생긴다. 붙여넣기를 막을 때."
fits: "번호 5–6자리 · 유효 시간과 다시 받기를 함께"
confused_with: "텍스트 입력: 숫자 키보드(inputmode=\"numeric\")와 자동 채우기가 붙은 텍스트 칸이다"
source: "web.dev, 「SMS OTP form best practices」 · GOV.UK Design System Confirm a phone number"
refs: ["web-dev", "gov-uk"]
mock: "<b class=\"flab\" style=\"width:30%\"></b><div class=\"fld\" style=\"letter-spacing:.35em;font-size:14px;height:32px\">4829<i class=\"caret\"></i></div><div style=\"display:flex;justify-content:space-between;margin-top:8px\"><span>2:41 남음</span><u>다시 받기</u></div>"
examples:
  - kind: good
    cap: "문자로 온 번호를 휴대폰이 바로 채워 준다. 남은 시간과 다시 받는 길이 함께 있다."
    html: |
      <div class="st"><b>문자로 온 6자리 번호</b><div class="f"><i style="font-size:22px;letter-spacing:.35em;font-family:var(--mono)">482 9</i></div><div class="sb"><small>010-****-5678로 보냈어요 · 2:41</small><u>다시 받기</u></div><div style="background:var(--paper);padding:10px;text-align:center;font-size:13px">문자에서 가져옴 <b>482917</b></div></div>
  - kind: bad
    cap: "한 글자씩 여섯 칸. 붙여넣기가 안 되고, 하나를 지우려면 칸을 거슬러 가야 한다."
    html: |
      <div class="st"><b>인증번호</b><div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px"><div class="f"><i>4</i></div><div class="f"><i>8</i></div><div class="f"><i></i></div><div class="f"><i></i></div><div class="f"><i></i></div><div class="f"><i></i></div></div><small class="e">붙여넣기를 할 수 없습니다</small></div>
---

## 이렇게 쓴다

- **칸은 하나로.** 자동 채우기와 붙여넣기가 자연스럽게 된다.
- `autocomplete="one-time-code"`를 달면 문자의 번호를 키보드 위에 띄워 준다.
- 숫자 키보드가 뜨게 `inputmode="numeric"`을 준다.
- 어디로 보냈는지 일부를 가려서 보이고, 번호가 틀렸다면 바꿀 수 있게 한다.
- 빈칸이나 줄표가 섞여 붙어도 알아서 지운다.

## 흔한 실수

- 시간이 다 되면 처음부터 다시 하게 한다. 같은 화면에서 "다시 받기"만 누르면 되게 한다.
- 다시 받았는데 앞의 번호도 뒤의 번호도 안 된다. 어느 것이 맞는지 말해 준다.
- 멋을 내려고 여섯 칸으로 나눴다면, 실제로는 하나의 칸 위에 줄만 여섯 개 그린다.

## 코드

```html
<label for="code">문자로 온 6자리 번호</label>
<input id="code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="8">
```
