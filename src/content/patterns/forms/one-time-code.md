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
---
