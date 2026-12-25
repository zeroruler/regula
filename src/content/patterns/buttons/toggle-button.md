---
name: "토글 버튼"
en: "Toggle button"
category: "버튼"
emphasis: 3
use_when: "같은 버튼으로 켜고 끌 때. 음소거, 굵게, 찜하기. 눌린 상태를 모양으로 보이고 aria-pressed로도 알린다."
avoid_when: "켜고 끌 때마다 버튼 이름까지 바꿀 때. \"음소거\"가 켜졌는지 \"음소거 해제\"가 켜졌는지 헷갈린다. 이름이나 상태 하나만 바꾼다."
per_view: "묶음마다 자유롭게"
confused_with: "토글 스위치: 스위치는 설정을 켜고 끄고, 토글 버튼은 지금 보는 것에 바로 하는 행동이다"
source: "W3C WAI-ARIA Authoring Practices 「Button Pattern」 (aria-pressed)"
refs: ["aria-apg"]
mock: "<div style=\"display:flex;gap:6px;margin-bottom:14px;font-size:13px\"><b style=\"width:28px;height:28px;display:grid;place-items:center;background:var(--ink);color:var(--paper)\">가</b><i style=\"width:28px;height:28px;display:grid;place-items:center;border:1px solid var(--rule)\">가</i><u style=\"width:28px;height:28px;display:grid;place-items:center;border:1px solid var(--rule)\">가</u></div><b style=\"font-size:13px\">굵게 켜진 글자</b>"
---
