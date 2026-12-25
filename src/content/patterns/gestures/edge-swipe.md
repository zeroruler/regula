---
name: "가장자리 스와이프"
en: "Edge swipe"
category: "제스처"
discover: 9
use_when: "화면 왼쪽 가장자리에서 밀어 뒤로 가기, 드로어 열기. 운영체제가 정한 약속을 따를 때만."
avoid_when: "앱이 가장자리에 다른 동작을 겹칠 때 — 시스템 제스처와 다툰다. 화면에 보이는 뒤로 버튼을 없앨 때."
fits: "화면 위 뒤로 버튼, 시스템 뒤로 키"
confused_with: "스와이프: 시작하는 자리가 다르다. 가장자리 몇 픽셀은 시스템의 것이라, 앱 안 스와이프는 그 안쪽에서"
source: "Apple HIG Gestures · Material Design 3 Gestures"
refs: ["apple-hig", "material-design-3"]
mock: "<div class=\"backm\"><i>‹</i><span>공고 목록</span><b>공고 상세</b></div><div class=\"ln d\" style=\"margin-top:12px;width:50%\"></div><div class=\"ln\"></div><span class=\"gedge\"></span><i class=\"fing\" style=\"left:6px;top:64px\"></i><i class=\"gtrail\" style=\"left:16px;top:76px;width:28%\"></i>"
examples:
  - kind: good
    cap: "왼쪽 끝에서 밀면 앞 화면이 뒤에 비친다. 놓기 전에 어디로 갈지 안다."
    html: |
      <div class="pn" style="height:230px;border-radius:12px"><div style="position:absolute;inset:0;background:var(--rule);padding:14px"><b style="font-size:13px">숙소 목록</b></div><div style="position:absolute;inset:0 0 0 38%;background:var(--surface);box-shadow:-8px 0 18px #0003;padding:14px" class="st"><span>‹ 목록</span><i class="im"></i><b>한옥 하룻밤</b></div></div>
  - kind: bad
    cap: "같은 자리에 앱의 메뉴를 겹쳤다. 뒤로 가려다 메뉴가 열린다."
    html: |
      <div class="pn" style="height:230px;border-radius:12px"><div class="ov" style="padding:0;place-items:stretch start"><div style="background:var(--surface);width:130px;height:100%;padding:14px" class="st"><b>메뉴</b><span>홈</span><span>설정</span></div></div><small style="position:absolute;right:10px;bottom:12px;color:#fff">어, 메뉴?</small></div>
---

## 이렇게 쓴다

- 이 자리는 **시스템의 것**이다. 아이폰과 요즘 안드로이드 모두 가장자리를 밀면 뒤로 간다.
- 앱에서는 막지 말고, 앞 화면이 비치게 두면 충분하다.
- 옆으로 미는 요소(캐러셀, 슬라이더)는 가장자리에서 16–24px쯤 떨어뜨린다.
- 화면 안의 뒤로 버튼을 함께 둔다. 이 동작을 모르거나 하기 어려운 사람이 있다.

## 조심할 것

- 쓰던 것이 있는 화면에서 실수로 밀린다. 막는 대신 저장해 둔다.
- 가운데에서도 밀려야 한다고 여기면 목록의 밀어서 지우기와 부딪힌다.

## 흔한 실수

- 서랍 메뉴를 가장자리 밀기로만 열게 한다. 버튼으로 열게 하고 밀기는 덤으로도 두지 않는 편이 안전하다.
