---
name: "코치마크"
en: "Coach mark"
category: "알림"
intrusiveness: 7
use_when: "처음 쓰는 기능 하나를 짚어줄 때. 한 번만."
avoid_when: "매번 보여주기, 여러 개 연달아 띄우기."
dismiss: "확인 버튼"
actions: "1개"
confused_with: "툴팁: 툴팁은 요청할 때, 코치마크는 먼저 띄움"
source: "인스타 릴스 '알림 9가지' · Nielsen Norman Group"
refs: ["nngroup"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"dim\"></div><div style=\"position:absolute;left:14px;top:46px;color:#fff;font-size:11px;font-weight:600\">여기서 포폴을 올려요</div><div style=\"position:absolute;left:14px;top:66px;background:#fff;color:#15171A;border-radius:10px;padding:2px 8px;font-size:10px\">알겠어요</div><div class=\"fab\">+</div>"
examples:
  - kind: good
    cap: "쓸 때가 됐을 때 하나만. 바로 닫을 수 있고 다시 안 나온다."
    html: |
      <div class="pn" style="height:240px;border-radius:12px"><div class="hd"><span>가계부</span><span style="outline:3px solid var(--mark);outline-offset:4px;border-radius:4px">📷</span></div><div style="position:absolute;right:12px;top:58px;width:180px;background:var(--ink);color:var(--paper);padding:12px;border-radius:6px;font-size:13px" class="st"><span>영수증을 찍으면 금액을 대신 적어 드려요</span><u style="align-self:flex-end">알겠어요</u></div></div>
  - kind: bad
    cap: "처음 켜자마자 1/7. 일곱 개를 다 넘겨도 하나도 기억나지 않는다."
    html: |
      <div class="pn" style="height:240px;border-radius:12px"><div class="hd">가계부</div><div class="ov"><div class="dg" style="font-size:13px"><b>1 / 7 홈 화면이에요</b><p>여기서 모든 기능을 볼 수 있어요</p><span class="b w">다음</span></div></div></div>
---

## 이렇게 쓴다

- **보이지 않는 기능**에만. 눈에 보이고 이름이 있으면 설명이 필요 없다.
- 그 기능이 도움이 되는 순간에. 영수증 기능은 금액을 손으로 세 번 적은 뒤에 알리면 반갑다.
- 한 번에 하나, 두 줄 안. 무엇을 누를지보다 **무엇이 좋아지는지**를 쓴다.
- 바깥을 눌러도, Esc를 눌러도 닫힌다. 한 번 닫으면 다시 뜨지 않는다.

## 흔한 실수

- 어려운 화면을 코치마크로 때운다. 설명이 필요한 화면은 먼저 고친다.
- 건너뛸 수 없게 한다. 쓰러 온 사람을 붙잡는다.
- 화면이 바뀌거나 글자를 키우면 화살표가 엉뚱한 곳을 가리킨다.
