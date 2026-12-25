---
name: "떠올리기보다 알아보기"
order: 40
topic: "사용성과 접근성"
equation: "고르게 한다 > 기억해 쓰게 한다"
meaning: "아무 단서 없이 떠올리는 것보다 보고 알아보는 것이 쉽다. 단서가 많을수록 기억이 잘 살아나기 때문이다. 메뉴, 최근 본 것, 자동완성은 모두 떠올리는 일을 알아보는 일로 바꾼다."
source: "Raluca Budiu, 「Memory Recognition and Recall in User Interfaces」 (NN/g, 2024)"
refs: ["nngroup"]
web: "앞 단계에서 고른 값을 다음 화면에도 보여 준다. 명령어를 외우게 하는 기능에는 같은 일을 하는 메뉴를 함께 둔다."
demo: false
examples:
  - kind: good
    cap: "지난번 주소와 많이 고르는 요청이 있다. 외울 것이 없다."
    html: |
      <div class="st"><b>어디로 보낼까요?</b><div class="cd" style="border:2px solid var(--ink);padding:11px 14px"><b>집</b><small>어울림로 12, 3층</small></div><div class="cd" style="padding:11px 14px"><b>회사</b><small>강변로 88</small></div><u>새 주소 쓰기</u></div>
  - kind: bad
    cap: "지난번에 쓴 주소 코드를 기억해서 쓰라고 한다."
    html: |
      <div class="st"><div class="f"><b>배송지 코드</b><i class="ph">예: ADDR-0031</i></div><small>코드는 가입 메일에서 확인하세요</small></div>
---

## 왜 필요한가

"작년에 본 그 영화"의 제목은 안 떠올라도 포스터를 보면 바로 안다. 보기가 있으면 머리는 맞는지 아닌지만 판단하면 된다. 화면이 기억을 대신하면 사용자는 하려던 일에 힘을 쓴다.

## 이렇게 쓴다

- **최근 것, 자주 쓴 것, 즐겨찾기**를 먼저 보인다.
- 빈 칸 대신 고를 것을, 빈 칸이어야 한다면 자동완성을.
- 앞 단계에서 고른 것을 다음 단계에도 보인다. "월요일 2시 · 두 명".
- 명령에는 이름을 붙여 메뉴에 둔다. 단축키는 그 옆에 적어 천천히 익히게.
- 견줘야 할 것은 한 화면에.

## 흔한 실수

- 아이콘만 남겨 뜻을 떠올리게 한다.
- 오류 문구가 "3번 규칙을 확인하세요"라고 한다. 3번이 무엇인지 그 자리에 쓴다.
- 비밀번호 조건을 틀린 뒤에야 알려 주고 다음 화면에서는 다시 숨긴다.
