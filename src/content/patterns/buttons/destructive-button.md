---
name: "위험 버튼"
en: "Destructive button"
category: "버튼"
emphasis: 8
use_when: "되돌릴 수 없는 삭제·해지. 대개 확인 다이얼로그 안에서."
avoid_when: "되돌릴 수 있는 행동. 그때는 바로 실행하고 스낵바로 \"되돌리기\"를 준다."
per_view: "확인 단계에 1개"
confused_with: "채운 버튼: 색만 바꾸면 색을 못 가리는 사람은 구분하지 못한다. 라벨에 \"삭제\"처럼 결과를 적는다"
source: "GOV.UK Design System Button (warning) · Apple Human Interface Guidelines Buttons (destructive role)"
refs: ["gov-uk", "apple-hig"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"dim\"></div><div class=\"box\" style=\"left:14%;right:14%;top:22px\"><b style=\"font-size:11px\">계정을 삭제할까요?</b><span style=\"color:var(--ink-3);font-size:9.5px\">되돌릴 수 없어요</span><div class=\"btns\"><span>취소</span><span>⚠ 삭제</span></div></div>"
examples:
  - kind: good
    cap: "무엇이 사라지는지 적고, 버튼에 결과를 쓰고, 빠져나갈 길을 옆에 둔다."
    html: |
      <div class="wn"><div class="ov"><div class="dg"><h6>'2019 여행' 앨범을 지울까요?</h6><p>사진 128장이 함께 지워지고 되돌릴 수 없어요.</p><div class="rw" style="justify-content:flex-end"><span class="b o">그대로 두기</span><span class="b d">128장 지우기</span></div></div></div></div>
  - kind: bad
    cap: "\"정말 하시겠습니까? 예 / 아니요\". 무엇을 하는지 읽지 않고 습관대로 \"예\"를 누른다."
    html: |
      <div class="wn"><div class="ov"><div class="dg"><h6>알림</h6><p>정말 하시겠습니까?</p><div class="rw" style="justify-content:flex-end"><span class="b">예</span><span class="b">아니요</span></div></div></div></div>
---

## 먼저 물을 것

**되돌릴 수 있게 만들 수는 없나?** 휴지통에 30일 두거나 "되돌리기"를 몇 초 보여 주면 확인 창이 필요 없다. 확인 창은 자주 뜰수록 읽지 않게 된다.

## 이렇게 쓴다

- 빨간 채움은 **마지막 확인 단계에서만.** 목록이나 설정에서는 빨간 글자 정도로 둔다.
- 버튼에 동사와 대상을 쓴다. "128장 지우기".
- 주 버튼과 떨어뜨려 놓는다. 저장 바로 옆에 두지 않는다.
- 계정 삭제처럼 아주 큰일은 이름을 직접 쓰게 해서 한 번 더 멈춘다.

## 흔한 실수

- 빨강이 싫다고 회색으로 둔다. 위험한 줄 모른다.
- "취소"가 둘이다. 예약 취소 창의 "취소" 버튼은 창을 닫는 건지 예약을 없애는 건지 모른다. "예약 유지" / "예약 취소"로 쓴다.
- 처음 포커스를 지우기 버튼에 둔다. Enter 한 번에 사라진다. 안전한 쪽에 둔다.
