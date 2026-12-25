---
name: "토스트"
en: "Toast"
category: "알림"
intrusiveness: 3
use_when: "방금 한 행동이 성공했다는 짧은 확인."
avoid_when: "실패 알림. 읽기 전에 사라질 수 있어요."
dismiss: "몇 초 뒤 자동 (Carbon v10 기준 5초)"
actions: "없음"
confused_with: "스낵바: 토스트에 액션 버튼이 붙으면 스낵바"
source: "인스타 릴스 '알림 9가지' · IBM Carbon Notification"
refs: ["ibm-carbon"]
mock: "<div class=\"ln d\"></div><div class=\"ln\" style=\"width:80%\"></div><div class=\"tag\" style=\"left:50%;bottom:14px;transform:translateX(-50%)\">저장했어요</div>"
examples:
  - kind: good
    cap: "이미 된 일을 짧게. 못 봐도 아무 문제가 없다."
    html: |
      <div class="pn" style="height:210px;border-radius:12px"><div class="hd">설정</div><div class="bd"><div class="li"><span>별명</span><b>구름</b></div></div><div class="ts"><span>별명을 바꿨어요</span></div></div>
  - kind: bad
    cap: "결제 실패를 3초짜리 토스트로. 화면에서 눈을 뗀 사이 사라졌다."
    html: |
      <div class="pn" style="height:210px;border-radius:12px"><div class="hd">결제</div><div class="bd"><div class="li"><span>합계</span><b>32,000원</b></div><span class="b w">결제하기</span></div><div class="ts" style="background:var(--error);color:#fff;bottom:auto;top:52px"><span>결제 실패 (E-4012)</span></div></div>
---

## 이렇게 쓴다

- **성공했다는 작은 확인**에만. 저장, 복사, 보관.
- 한 문장, 열다섯 자 안팎. 무엇이 됐는지 쓴다. "링크를 복사했어요".
- 시간은 글 길이에 맞춘다. 짧으면 3–4초, 두 줄이면 더 길게.
- 화면 아래, 엄지와 하단 탭 바를 가리지 않는 자리. 여러 개면 하나씩.
- 결과가 화면에 이미 보이면(줄이 사라졌다면) 토스트는 없어도 된다.

## 흔한 실수

- **실패, 경고, 다음에 할 일**을 토스트로 알린다. 읽기 전에 사라진다. 그 자리의 글이나 배너로.
- 안에 버튼을 넣는다. 그때는 스낵바이고 시간도 더 길어야 한다.
- 화면 낭독기에 전하지 않는다.

## 코드

```html
<div role="status" class="toast-area"></div>
<!-- 상자는 처음부터 있고, 글만 넣는다: 그래야 읽어 준다 -->
```
