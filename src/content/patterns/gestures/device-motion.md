---
name: "흔들기 · 기울이기"
en: "Device motion"
category: "제스처"
discover: 9
use_when: "기기를 흔들어 실행 취소, 기울여 다음 장으로 넘기기처럼 몸으로 하는 동작을 지름길로 둘 때. 같은 일을 하는 화면 위 버튼을 함께 두고, 설정에서 이 동작을 끌 수 있게 한다."
avoid_when: "흔들거나 기울이는 것이 유일한 방법일 때 — 기기를 휠체어 같은 곳에 고정해 둔 사람이나 그 동작을 하기 어려운 사람은 쓸 수 없다. 끌 수 없게 두면 실수로 움직여도 실행된다."
fits: "실행 취소 · 다음 버튼, 설정에서 끄기"
confused_with: "QR 코드 비추기 · 걸음 수 세기: 카메라를 대상에 맞추려고 기기를 움직이는 것, 만보기처럼 움직임 자체를 재는 것은 입력 동작이 아니라 이 기준에 들지 않는다"
source: "WCAG 2.2 2.5.4 Motion Actuation (A) · Understanding Motion Actuation"
refs: ["wcag-22"]
mock: "<div class=\"gphone\"><div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div><span class=\"gundo\">실행 취소</span></div><i class=\"gshk l\"></i><i class=\"gshk r\"></i>"
examples:
  - kind: good
    cap: "흔들면 되돌리기. 버튼이 늘 있고, 설정에서 끌 수 있다."
    html: |
      <div class="st"><div class="wn" style="min-height:120px"><div class="hd"><span>메모</span><span>↶ 되돌리기</span></div><div class="bd"><p>우유, 달걀, 대파</p></div></div><div class="li"><span>흔들어서 되돌리기</span><span style="width:46px;height:26px;border-radius:99px;background:var(--ink);position:relative"><i style="position:absolute;right:3px;top:3px;width:20px;height:20px;border-radius:50%;background:var(--surface)"></i></span></div></div>
  - kind: bad
    cap: "휴대폰을 기울여야 다음 장으로 간다. 누워서 보거나 거치대에 둔 사람은 못 넘긴다."
    html: |
      <div class="cr st"><span style="font-size:44px;rotate:18deg">📱</span><b>기울여서 넘기세요</b><small>다른 방법 없음</small></div>
---

## 이렇게 쓴다

- **움직임 자체가 내용일 때**만. 수평계, 걸음 수, 게임, 별자리 지도.
- 그 밖의 일에는 덤으로만 쓰고, 같은 일을 하는 버튼을 화면에 둔다.
- 끌 수 있게 한다. 버스에서는 늘 흔들린다.

## 누가 못 쓰나

- 기기를 휠체어나 거치대에 고정해 둔 사람.
- 손이 떨려 뜻하지 않게 실행되는 사람.
- 태블릿을 책상에 놓고 쓰는 사람, 컴퓨터로 보는 사람.

## 웹에서는

- 아이폰의 브라우저는 움직임 센서를 쓰기 전에 허락을 받아야 한다. 버튼을 눌렀을 때 물어본다.
- 거절했을 때도 모든 것이 되어야 한다.

## 흔한 실수

- 흔들어서 신고, 흔들어서 추첨처럼 알리지 않은 동작을 숨겨 둔다. 가방 안에서 눌린다.
