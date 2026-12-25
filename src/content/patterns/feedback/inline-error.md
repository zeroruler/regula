---
name: "인라인 오류"
en: "Inline error"
category: "알림"
intrusiveness: 5
use_when: "입력값이 틀렸을 때, 그 칸 바로 아래에."
avoid_when: "페이지 전체 오류. 그건 배너로."
dismiss: "고치면 사라짐"
actions: "없음"
confused_with: "토스트: 오류를 토스트로 띄우면 어느 칸인지 모름"
source: "인스타 릴스 '알림 9가지' · GOV.UK Design System Error message"
refs: ["gov-uk"]
mock: "<div class=\"label\" style=\"font-size:9.5px\">이메일</div><div class=\"field\">woody@mail</div><div class=\"err\">이메일 형식이 아니에요. @ 뒤 도메인을 확인해 주세요.</div>"
examples:
  - kind: good
    cap: "틀린 칸 바로 아래에서, 무엇이 왜 틀렸고 어떻게 고칠지 말한다. 쓴 것은 그대로 있다."
    html: |
      <div class="st"><div class="f"><b>이름</b><i>김하늘</i></div><div class="f er"><b>이메일</b><i>haneul@mail</i><em class="e">⚠ 끝에 .com 같은 주소가 빠졌어요</em></div><span class="b w">가입하기</span></div>
  - kind: bad
    cap: "맨 위에 빨간 한 줄만. 어느 칸인지 찾아야 하고 쓴 것도 지워졌다."
    html: |
      <div class="st"><em class="e">입력값이 올바르지 않습니다.</em><div class="f"><b>이름</b><i></i></div><div class="f"><b>이메일</b><i></i></div><span class="b w">가입하기</span></div>
---

## 언제 말할까

- **쓰는 도중에는 기다린다.** 이메일을 치는 동안 "틀렸습니다"가 떠 있으면 짜증이 난다.
- **칸을 떠날 때** 형식을 본다. 고치는 동안에는 맞는 순간 바로 지운다.
- **제출할 때** 비어 있는 칸을 알린다. 지나쳤을 뿐인 빈칸을 미리 혼내지 않는다.

## 이렇게 쓴다

- 칸 바로 아래나 위에. 색, 아이콘, 글을 함께.
- 고치는 법을 쓴다. "올바르지 않습니다"가 아니라 "숫자 11자리로 써 주세요".
- 제출했을 때 여러 칸이 틀렸다면 첫 칸으로 포커스를 옮기거나 위에 요약을 둔다.

## 흔한 실수

- 문구가 나타나며 아래 버튼을 밀어 누르려던 것을 놓친다. 자리를 조금 비워 둔다.
- 맞은 칸마다 초록 체크를 단다. 이름 칸이 "맞다"는 것은 뜻이 없다.

## 코드

```html
<label for="mail">이메일</label>
<input id="mail" type="email" aria-invalid="true" aria-describedby="mail-e">
<p id="mail-e">끝에 .com 같은 주소가 빠졌어요</p>
```
