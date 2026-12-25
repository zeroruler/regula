---
name: "응답 시간 한계"
order: 10.4
topic: "사용성과 접근성"
equation: "0.1초 바로 반응 · 1초 생각이 안 끊김 · 10초 주의가 머묾"
meaning: "0.1초 안이면 사용자는 자기가 직접 움직였다고 느끼고, 1초 안이면 지연은 느껴도 생각의 흐름은 이어지며, 10초를 넘으면 다른 일로 주의가 떠난다. 응답이 빠를수록 사람도 빨라진다 — IBM의 1982년 보고서는 응답이 3초에서 0.3초로 줄자 프로그래머의 시간당 처리 건수가 약 180건에서 371건으로 늘었다고 적었다."
source: "Jakob Nielsen, 『Usability Engineering』 (1993) 5장 · 「Response Times: The 3 Important Limits」 (NN/g) · Walter J. Doherty · Arvind J. Thadhani, 「The Economic Value of Rapid Response Time」 (IBM, 1982)"
refs: ["nngroup","laws-of-ux"]
note: "흔히 \"도허티 임계값 400ms\"로 알려졌지만, 확인한 1982년 보고서 사본에는 400ms라는 숫자가 없고 \"1초 미만(sub-second)\" 응답을 권한다. 400ms는 출처를 확인하지 못한 수치로 둔다."
web: "누르면 0.1초 안에 눌린 상태를 보여 주고, 1초를 넘길 일은 스피너 · 스켈레톤을, 10초를 넘길 일은 진행률과 남은 시간을 보여 준다. 고르는 법은 로딩 패턴에 있다."
demo: false
examples:
  - kind: good
    cap: "걸리는 시간에 따라 보이는 것이 다르다."
    html: |
      <div class="st" style="gap:0"><div class="li"><b style="width:74px">0.1초</b><span style="margin:0;flex:1">그냥 바뀜</span><span class="cp on">✓ 켬</span></div><div class="li"><b style="width:74px">1초</b><span style="margin:0;flex:1">버튼만 바뀜</span><span class="b" style="padding:4px 10px;opacity:.7">◌ 저장 중</span></div><div class="li"><b style="width:74px">10초</b><span style="margin:0;flex:1">진행을 셈해 보임</span><i class="bar" style="width:70px;background:linear-gradient(90deg,var(--ink) 60%,var(--rule) 0)"></i></div></div>
  - kind: bad
    cap: "셋 다 똑같은 스피너. 0.2초에는 번쩍이고 20초에는 고장 난 듯하다."
    html: |
      <div class="st" style="gap:0"><div class="li"><b style="width:74px">0.2초</b><span>◌</span></div><div class="li"><b style="width:74px">2초</b><span>◌</span></div><div class="li"><b style="width:74px">20초</b><span>◌</span></div></div>
---

## 왜 필요한가

이 세 숫자는 기계가 아니라 사람 쪽의 한계다. 컴퓨터가 빨라져도 바뀌지 않는다. 그래서 "몇 초 걸리나"를 먼저 재면 무엇을 보여 줄지가 거의 정해진다.

## 이렇게 쓴다

- **0.1초 안:** 켜고 끄기, 글자 쓰기, 메뉴 열기. 아무 표시도 필요 없다.
- **1초 안:** 페이지 옮기기. 늦어질 것 같으면 누른 자리에 반응을 준다.
- **1–10초:** 기다린다는 표시. 부분이면 스피너, 전체면 스켈레톤.
- **10초 넘게:** 얼마나 남았는지, 멈추는 방법, 다른 일을 해도 되는지.

## 빠르게 느끼게 하는 법

- 누른 순간의 반응을 먼저 보인다. 결과는 조금 늦어도 된다.
- 갈 곳을 짐작해 미리 받아 둔다. 링크에 마우스를 올렸을 때처럼.
- 온 것부터 보인다. 다 모일 때까지 기다리지 않는다.

## 흔한 실수

- 사무실 인터넷에서만 잰다. 지하철의 휴대폰에서 재 본다.
