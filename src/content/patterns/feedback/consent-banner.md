---
name: "동의 배너"
en: "Consent banner, cookie banner"
category: "알림"
intrusiveness: 7
use_when: "꼭 필요하지 않은 쿠키나 추적을 쓰기 전에 물을 때. 받기와 거절을 같은 무게로 나란히 둔다."
avoid_when: "꼭 필요한 쿠키만 쓸 때(묻지 않고 안내만). 거절을 숨기거나 한 번 더 누르게 할 때. 미리 체크해 둘 때."
dismiss: "고를 때까지 남아 있음"
actions: "받기 · 거절 2개"
confused_with: "배너: 배너는 알리고, 동의 배너는 답을 받는다"
source: "GOV.UK Design System Cookie banner · GDPR 전문 32항 (침묵이나 미리 체크된 상자는 동의가 아님)"
refs: ["gov-uk"]
mock: "<div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div><div style=\"position:absolute;left:10px;right:10px;bottom:10px;background:var(--surface);border:1px solid var(--ink);padding:10px\"><span>이용 분석 쿠키를 써도 될까요?</span><div style=\"display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;text-align:center\"><b style=\"border:1.5px solid var(--ink);padding:4px;font-weight:500\">받기</b><b style=\"border:1.5px solid var(--ink);padding:4px;font-weight:500\">거절</b></div></div>"
examples:
  - kind: good
    cap: "무엇을 왜 쓰는지 한 문장. 받기와 거절이 같은 크기, 같은 무게다."
    html: |
      <div class="wn"><div class="bd"><h6>동네 소식</h6><i class="bar"></i><i class="bar" style="width:60%"></i></div><div style="border-top:2px solid var(--ink);background:var(--surface);padding:14px" class="st"><b>방문 기록을 모아도 될까요?</b><p style="font-size:13px">어떤 글이 많이 읽히는지 알려고 써요. 광고에는 쓰지 않아요.</p><div class="g2"><span class="b">받기</span><span class="b">거절</span></div><u style="font-size:13px">하나씩 고르기</u></div></div>
  - kind: bad
    cap: "받기는 크게, 거절은 \"설정\" 안에 숨겼다. 고르게 하는 척만 한다."
    html: |
      <div class="wn"><div class="bd"><h6>동네 소식</h6></div><div style="border-top:2px solid var(--ink);background:var(--surface);padding:14px" class="st"><p style="font-size:12.5px">저희와 148개 파트너는 더 나은 경험을 제공하기 위하여 쿠키 및 유사 기술을 사용합니다.</p><span class="b w">모두 동의하고 계속</span><small style="font-size:10.5px;text-align:center">옵션 관리</small></div></div>
---

## 이렇게 쓴다

- **꼭 필요한 것만 쓴다면 묻지 않아도 된다.** 로그인 유지, 장바구니는 동의 없이 되고, 무엇을 쓰는지 안내만 한다. 먼저 정말 필요한지부터 본다.
- 고르기 전에는 분석 도구나 광고를 켜지 않는다.
- 거절도 한 번에. 받기와 같은 층, 같은 크기로.
- 언제든 바꿀 수 있게 바닥글에 링크를 둔다.
- 본문을 다 덮지 않고, Tab으로 들른 것을 가리지 않게 한다.

## 흔한 실수

- "계속 보면 동의한 것으로 봅니다". 고른 것이 아니다.
- 거절한 사람에게만 페이지마다 다시 묻는다.

나라마다 법이 다르다. 여기 적은 것은 디자인의 기준이고 법률 조언이 아니다. 실제로 쓰기 전에 해당하는 법을 확인한다.
