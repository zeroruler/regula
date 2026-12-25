---
name: "숨은 해지"
en: "Hard to cancel (Roach motel)"
order: 1
trick: "가입은 버튼 한 번인데, 해지는 메뉴 깊숙이 숨기거나 고객센터 전화로만 받는다. 해지를 누르면 혜택 화면으로 돌려보낸다."
honest: "가입한 것과 같은 수고로 해지. 설정에서 바로 보이게 두고, 확인은 한 번. 붙잡고 싶으면 해지 뒤에 다시 돌아오는 길을 안내한다."
bias: ["default-effect", "loss-aversion"]
source: "Harry Brignull, deceptive.design 「Hard to cancel」 (옛 이름 Roach motel)"
refs: ["deceptive-design"]
mock: "<div class=\"dk\"><b>구독 관리</b><span class=\"dk-b1\">계속 이용하기</span><span class=\"dk-b2\">혜택 더 보기</span><span class=\"dk-faint\">해지는 고객센터로 문의</span></div>"
fix: "<div class=\"dk\"><b>구독 관리</b><span class=\"dk-b2\">구독 유지</span><span class=\"dk-tx\">구독 해지하기</span><span class=\"dk-note\">이번 달 말까지 쓸 수 있어요</span></div>"
examples:
  - kind: bad
    cap: "해지를 찾아 네 번 들어갔더니 전화하란다. 그것도 평일 낮에만."
    html: |
      <div class="st"><small>설정 › 계정 › 이용 정보 › 기타 문의</small><h6>해지를 원하시나요?</h6><p>해지는 고객센터(평일 10–16시)로만 가능합니다.</p><span class="b w">혜택 계속 받기</span></div>
  - kind: good
    cap: "가입한 것과 같은 수고로 해지한다. 언제까지 쓸 수 있는지 알려 준다."
    html: |
      <div class="st"><small>설정 › 이용권</small><h6>이용권을 해지할까요?</h6><p>1월 14일까지는 그대로 쓸 수 있고, 그 뒤로는 돈이 나가지 않아요. 만든 글은 남아요.</p><div class="rw"><span class="b">해지하기</span><span class="b o">그대로 두기</span></div></div>
---

## 왜 통하나

들어오기는 쉽고 나가기는 어렵게 만들면, 귀찮아서 미루는 사람이 생긴다. 그 사람들이 내는 돈이 매출에 잡힌다. 다만 카드사 문의와 나쁜 후기도 함께 온다.

## 우리 화면 점검

- 가입까지 몇 번 누르나, 해지까지 몇 번 누르나? **두 수를 나란히** 적는다.
- "해지"라는 말로 찾으면 나오나? "이용 정보 변경"으로 숨겨 두지 않았나?
- 가입한 곳(웹, 앱)에서 해지도 되나?

## 이렇게 바꾼다

- 설정 첫 화면이나 결제 화면에 "해지하기"를 그 이름대로 둔다.
- 까닭은 묻되 안 써도 넘어가게 한다.
- 다른 제안(쉬기, 싼 이용권)은 한 번, 해지 버튼과 같은 화면에서.
- 끝나는 날과 자료가 어떻게 되는지 메일로도 남긴다.
