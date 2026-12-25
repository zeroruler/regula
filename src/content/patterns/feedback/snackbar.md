---
name: "스낵바"
en: "Snackbar"
category: "알림"
intrusiveness: 4
use_when: "되돌릴 수 있는 행동 직후. \"되돌리기\" 하나를 제공."
avoid_when: "버튼이 두 개 이상 필요할 때."
dismiss: "4–10초 (MDC Web 허용 범위 · Compose M3 짧게 4초 · 길게 10초) · 호버 · 포커스 중엔 멈춤 (어림)"
actions: "1개"
confused_with: "토스트: 액션 유무가 유일한 차이"
source: "인스타 릴스 '알림 9가지' · Material Design 3 Snackbar · 시간: material-components-web mdc-snackbar constants.ts (4000–10000ms, 기본 5000) · androidx Compose Material3 SnackbarHost.kt (Short 4000 · Long 10000ms)"
refs: ["material-design-3"]
mock: "<div class=\"ln d\"></div><div class=\"tag\" style=\"left:12px;right:12px;bottom:12px;border-radius:6px;display:flex;justify-content:space-between\"><span>지원서를 삭제했어요</span><span style=\"color:var(--mark)\">되돌리기</span></div>"
examples:
  - kind: good
    cap: "지웠다고 알리고 되돌릴 기회를 준다. 확인 창보다 빠르고 안전하다."
    html: |
      <div class="pn" style="height:210px;border-radius:12px"><div class="hd">받은 편지</div><div class="bd"><div class="li"><span>도서관 반납 안내</span></div><div class="li"><span>수강 신청 결과</span></div></div><div class="ts"><span>편지를 지웠어요</span><b style="text-decoration:underline">되돌리기</b></div></div>
  - kind: bad
    cap: "버튼이 셋에 긴 글. 스낵바가 아니라 작은 모달이 됐다. 읽다 보면 사라진다."
    html: |
      <div class="pn" style="height:210px;border-radius:12px"><div class="hd">받은 편지</div><div class="bd"><div class="li"><span>도서관 반납 안내</span></div></div><div class="ts" style="flex-wrap:wrap"><span>편지 1통이 휴지통으로 옮겨졌고 30일 뒤에 완전히 지워집니다</span><u>되돌리기</u><u>휴지통 보기</u><u>닫기</u></div></div>
---

## 이렇게 쓴다

- **되돌릴 수 있는 행동 바로 뒤에.** 지우기, 보관, 옮기기.
- 버튼은 하나, 되도록 "되돌리기". 두 번째가 필요하면 다른 그릇을 찾는다.
- 5–10초. 마우스를 올리거나 포커스가 들어오면 시간을 멈춘다.
- 사라진 뒤에도 되돌릴 길(휴지통, Ctrl+Z)을 남긴다.

## 흔한 실수

- 연달아 지우면 앞의 되돌리기가 사라진다. "편지 3통을 지웠어요"로 묶는다.
- 플로팅 버튼을 가린다. 스낵바가 뜨면 버튼을 그만큼 올린다.
- 되돌리기를 누르면 맨 아래에 다시 생긴다. 있던 자리로 돌아와야 한다.

## 토스트와 견주기

버튼이 없으면 토스트, 하나 있으면 스낵바로 부르는 것이 흔하다. 이름은 시스템마다 다르니 팀 안에서만 정해 두면 된다.
