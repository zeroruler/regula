---
name: "끝없는 권유"
en: "Nagging"
order: 9
trick: "거절해도 같은 요청(알림 켜기, 앱 설치, 평점)을 화면을 열 때마다 다시 띄운다. 거절 버튼은 \"나중에\"뿐이다."
honest: "한 번 거절하면 기억하고, 다시 묻지 않는 선택지를 준다. 요청은 그것이 필요한 순간에 이유와 함께."
bias: []
source: "Harry Brignull, deceptive.design 「Nagging」"
refs: ["deceptive-design"]
mock: "<div class=\"dk-dim\"><div class=\"dk dk-pop\"><b>알림을 켜 주세요 <small>(4번째)</small></b><span class=\"dk-b1\">켜기</span><span class=\"dk-tx\">나중에</span></div></div>"
fix: "<div class=\"dk-dim\"><div class=\"dk dk-pop\"><b>주문 상태를 알림으로 받을까요?</b><span class=\"dk-b1\">켜기</span><span class=\"dk-tx\">다시 묻지 않기</span></div></div>"
examples:
  - kind: bad
    cap: "어제도 \"나중에\"를 눌렀다. 거절할 버튼이 없다."
    html: |
      <div class="pn" style="height:240px;border-radius:12px"><div class="hd">일기</div><div class="ov"><div class="dg cr"><b>알림을 켜 주세요!</b><p>중요한 소식을 놓치고 있어요</p><span class="b w">켜기</span><small>나중에</small></div></div></div>
  - kind: good
    cap: "필요한 순간에 까닭과 함께 한 번. 안 받겠다고 하면 기억한다."
    html: |
      <div class="pn" style="height:240px;border-radius:12px"><div class="hd">일기</div><div class="bd"><div class="cd" style="gap:6px"><b>✓ 저녁 9시에 쓰기로 했어요</b><p style="font-size:13px">그 시간에 알려 드릴까요?</p><div class="rw"><span class="b" style="padding:6px 12px">알려 줘요</span><span class="b o" style="padding:6px 12px">괜찮아요</span></div></div><small>바꾸고 싶으면 설정에서</small></div></div>
---

## 왜 통하나

열 번째에는 지쳐서 누른다. 원해서가 아니라 그만 보고 싶어서다. 그렇게 켠 알림은 곧 꺼지고, 앱이 통째로 지워지기도 한다.

## 우리 화면 점검

- 같은 사람에게 같은 부탁을 **지난 한 달에 몇 번** 했나?
- 거절이 "나중에"뿐인가? "안 받을래요"가 있나?
- 부탁이 여럿이면(알림, 평점, 앱 설치, 친구 초대) 다 합쳐서 몇 번인가?

## 이렇게 바꾼다

- 그것이 **필요한 순간**에 묻는다. 배송을 시켰을 때 배송 알림을.
- 휴대폰의 허락 창은 한 번 거절되면 다시 띄우기 어렵다. 먼저 우리 화면에서 까닭을 말한다.
- 거절하면 기억하고, 정말 바뀐 것이 있을 때만 다시 묻는다.
- 부서마다 따로 띄우지 않게 한곳에서 횟수를 센다.
