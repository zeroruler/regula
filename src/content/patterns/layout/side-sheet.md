---
name: "사이드 시트"
en: "Side sheet"
category: "화면 구성"
hide: 8
use_when: "목록을 보면서 그 항목의 자세한 내용이나 편집 폼을 옆에 열 때. 넓은 화면에서는 목록과 나란히(고정), 좁은 화면에서는 위에 덮어(모달) 연다."
avoid_when: "좁은 화면에서 목록과 나란히 두려 할 때, 앱의 주 내용 자체일 때. 주 내비게이션은 내비게이션 드로어로."
fits: "보조 정보 · 폼 하나 · 폭 화면의 1/3쯤"
confused_with: "내비게이션 드로어: 드로어는 다른 화면으로 가는 길, 사이드 시트는 지금 화면의 보조 내용. 바텀 시트와 달리 넓은 화면에서 목록을 가리지 않고 나란히 둘 수 있다"
source: "Material Design 3 Side sheets (standard · modal)"
refs: ["material-design-3"]
mock: "<div class=\"lyl\"><i></i><b></b></div><div class=\"lyl on\"><i></i><b style=\"width:40%\"></b></div><div class=\"lyl\"><i></i><b style=\"width:50%\"></b></div><div class=\"lys\"><b></b><span></span><span></span><span style=\"width:60%\"></span></div>"
examples:
  - kind: good
    cap: "표를 보면서 한 줄을 고친다. 옆 줄을 누르면 시트의 내용만 바뀐다."
    html: |
      <div class="wn"><div style="display:grid;grid-template-columns:1fr 130px;flex:1"><div class="bd" style="gap:0"><h6>회원</h6><div class="li" style="background:var(--surface);margin:0 -8px;padding-inline:8px"><b>김하늘</b></div><div class="li"><span>이수민</span></div><div class="li"><span>박나무</span></div></div><div style="background:var(--surface);border-left:1.5px solid var(--ink);padding:12px;font-size:13px" class="st"><div class="sb"><b>김하늘</b><span>✕</span></div><div class="f"><small>등급</small><i>단골 ▾</i></div><span class="b" style="padding:6px">저장</span></div></div></div>
  - kind: bad
    cap: "휴대폰에서도 옆에서 나온다. 뒤는 안 보이는데 폭만 좁아 글이 꺾인다."
    html: |
      <div class="pn" style="height:230px;border-radius:12px"><div class="ov" style="padding:0;place-items:stretch end"><div style="background:var(--surface);width:130px;height:100%;padding:10px;font-size:12px" class="st"><b>회원 정보 수정</b><div class="f"><small>이메일 주소</small><i style="overflow:hidden">haneul@exam</i></div><span class="b" style="padding:6px">저장하기</span></div></div></div>
---

## 이렇게 쓴다

- 넓은 화면에서 **목록을 보면서 하나를 살피거나 고칠 때.** 관리 화면, 지도, 거르기.
- 폭은 320–480px. 화면의 3분의 1을 넘으면 새 화면이 낫다.
- 뒤를 함께 쓸 수 있는 시트와, 뒤를 막는 시트를 구별한다. 견주려는 것이면 막지 않는다.
- 어느 줄에 대한 것인지 목록에도 표시한다.
- 주소에 담아 두면 그 상태로 링크를 보낼 수 있다.

## 흔한 실수

- 저장하지 않고 다른 줄을 눌렀을 때 말없이 버린다.
- 좁은 화면에서 폭을 그대로 둔다. 화면 전체로 넓히거나 아래에서 올린다.
- 닫기 버튼이 스크롤과 함께 사라진다. 머리와 아래 버튼 줄은 고정한다.
