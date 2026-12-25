---
name: "이해하기 쉽게 한다"
order: 30
topic: "좋은 디자인"
equation: "설명 없이도 무엇을 누를지 아는가?"
meaning: "구조가 스스로 쓰는 법을 말하게 한다. 가장 좋은 경우엔 설명이 필요 없다."
source: "Dieter Rams, 좋은 디자인 10원칙 · Vitsœ (질문은 Regula의 해석)"
refs: ["rams-good-design"]
demo: true
examples:
  - kind: good
    cap: "켜짐과 꺼짐, 지금 온도, 바꾸는 법이 모양에 다 있다."
    html: |
      <div class="cr st"><b>거실</b><div class="rw" style="gap:20px"><span class="b o" style="width:50px;height:50px;border-radius:50%;font-size:22px;padding:0">−</span><span style="font-size:44px;font-weight:700">21°</span><span class="b o" style="width:50px;height:50px;border-radius:50%;font-size:22px;padding:0">＋</span></div><small>지금 19° · 데우는 중</small></div>
  - kind: bad
    cap: "설명이 붙어 있다는 것은 모양이 말을 못 한다는 뜻이다."
    html: |
      <div class="cr st"><b>거실</b><div style="width:90px;height:90px;border-radius:50%;background:var(--ink-3)"></div><small>* 원을 시계 방향으로 돌리면 온도가 올라가고, 두 번 누르면 꺼지고, 길게 누르면 예약됩니다</small></div>
---

## 화면에서는

문에 "미세요"라고 써 붙였다면 손잡이가 잘못된 것이다. 화면의 설명글도 비슷하다. 설명을 고치기 전에 **설명이 필요 없는 모양**이 있는지 먼저 찾는다.

## 물어볼 것

- 글을 모두 가려도 무엇을 누를 수 있는지 알겠나?
- 눌렀을 때 일어날 일이 짐작한 것과 같나?
- 지금 상태가 보이나? 켜졌는지, 저장됐는지, 몇 번째인지.

## 이렇게 한다

- 눌리는 것은 눌리게, 끌리는 것은 끌리게 생기게 한다.
- 이미 아는 부품을 쓴다. 스위치, 체크박스, 탭.
- 결과를 미리 보여 준다. 글자 크기를 바꾸면 옆의 글이 바로 커진다.

## 흔한 실수

- 다섯 명에게 보여 줬더니 모두 안다고 한다. 물어보지 말고 **시켜 본다.**
- 도움말의 양을 친절함으로 여긴다.
