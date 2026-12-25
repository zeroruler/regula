---
name: "배너"
en: "Banner"
category: "알림"
intrusiveness: 6
use_when: "계속 알고 있어야 하는 상태 (마감, 오프라인, 점검)."
avoid_when: "방금 한 행동의 결과."
dismiss: "사용자가 닫을 때까지"
actions: "0–2개"
confused_with: "모달: 배너는 작업을 막지 않음"
source: "인스타 릴스 '알림 9가지'"
refs: []
mock: "<div class=\"bnr\"><span>서류 마감이 3일 남았어요</span><span>×</span></div><div style=\"margin-top:34px\"><div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div></div>"
examples:
  - kind: good
    cap: "서비스 전체에 걸린 사실. 무엇이, 언제까지, 무엇을 하면 되는지."
    html: |
      <div class="wn"><div style="background:var(--mark);color:var(--mark-ink);padding:10px 14px;font-size:13px" class="sb"><span><b>12일 새벽 2–4시</b>에는 이체가 안 돼요</span><span>✕</span></div><div class="hd">내 통장</div><div class="bd"><h5>1,204,000원</h5><i class="bar"></i></div></div>
  - kind: bad
    cap: "배너 셋이 쌓였다. 점검 안내가 광고 사이에 묻힌다."
    html: |
      <div class="wn"><div style="background:var(--ink);color:var(--paper);padding:8px 14px;font-size:12.5px">🎁 친구를 부르면 5천 원!</div><div style="background:var(--mark);color:var(--mark-ink);padding:8px 14px;font-size:12.5px">새벽 점검 안내</div><div style="background:var(--ink-3);color:#fff;padding:8px 14px;font-size:12.5px">앱으로 보면 더 편해요</div><div class="hd">내 통장</div></div>
---

## 이렇게 쓴다

- **지금 상태에 대한 소식**에. 인터넷 끊김, 점검, 체험 기간 끝, 확인 안 한 이메일.
- 그 일이 끝날 때까지 남아 있거나, 닫으면 다시 뜨지 않는다.
- 자리는 맨 위. 한 구역에만 해당하면 그 구역의 위에 둔다.
- 급한 정도를 색으로 나누되 셋을 넘기지 않는다. 알림, 주의, 문제.
- 동시에 하나만. 여럿이면 가장 급한 것부터.

## 흔한 실수

- 늦게 나타나며 본문을 밀어낸다. 처음부터 자리를 잡거나 위에 겹쳐 띄운다.
- "닫기"를 눌렀는데 다음 페이지에서 또 나온다.
- 광고에 쓴다. 정말 중요한 날 아무도 읽지 않는다.
