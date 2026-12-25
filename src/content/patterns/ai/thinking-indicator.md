---
name: "생각 중 표시"
en: "Thinking indicator"
category: "AI 화면"
stage: 3
use_when: "보낸 뒤 첫 글자가 나오기까지 1초 넘게 걸릴 때. 답이 들어올 자리에서 무언가 일어나고 있음을 보인다."
avoid_when: "10초 넘게 점 세 개만 둘 때 — 그때는 지금 하는 일(단계)이나 멈춤 버튼을 보인다."
fits: "보낸 뒤 첫 글자까지"
confused_with: "스피너: 같은 역할을 답이 들어올 자리에서 한다. 화면 낭독기에는 \"답을 쓰는 중\"을 한 번만 알린다"
source: "Jakob Nielsen, 『Usability Engineering』 (1993) 응답 시간 한계 · WCAG 2.2 4.1.3 Status Messages"
refs: []
mock: "<div class=\"aub\">대비 기준 알려 줘</div><div class=\"adots\"><i></i><i></i><i></i></div><span class=\"aq\" style=\"margin-top:4px\">답을 쓰는 중</span>"
examples:
  - kind: good
    cap: "보내자마자 반응이 있고, 길어지면 무엇을 하는지 말해 준다."
    html: |
      <div class="st"><div style="align-self:flex-end;background:var(--paper);padding:10px 14px;border-radius:12px">지난달 지출을 정리해 줘</div><div class="rw"><span style="letter-spacing:3px">●●●</span><small>지출 42건을 읽는 중</small></div><div style="align-self:flex-start"><span class="b o" style="padding:5px 12px">■ 멈추기</span></div></div>
  - kind: bad
    cap: "보냈는데 화면이 그대로다. 안 간 줄 알고 같은 질문을 세 번 보냈다."
    html: |
      <div class="st"><div style="align-self:flex-end;background:var(--paper);padding:10px 14px;border-radius:12px">지난달 지출을 정리해 줘</div><div style="align-self:flex-end;background:var(--paper);padding:10px 14px;border-radius:12px">지난달 지출을 정리해 줘</div><div style="align-self:flex-end;background:var(--paper);padding:10px 14px;border-radius:12px">안 되나요?</div></div>
---

## 시간에 따라 바꾼다

- **0.1초 안:** 보낸 말이 대화에 바로 올라간다.
- **1초쯤까지:** 점 셋이나 깜빡이는 커서.
- **몇 초가 넘으면:** 하는 일을 말한다. "자료를 찾는 중", "표를 만드는 중".
- **10초가 넘으면:** 단계를 보이고 멈출 수 있게. 에이전트 단계로 넘어간다.

## 이렇게 쓴다

- 답이 나올 바로 그 자리에 둔다. 답이 시작되면 그 자리에서 바뀐다.
- 지어낸 단계를 보이지 않는다. 실제로 하는 일만 말한다.
- 멈추기 버튼을 보내기 자리에 둔다. 손이 이미 거기 있다.

## 흔한 실수

- "사람처럼 생각하고 있어요" 같은 말로 부풀린다.
- 점이 화면 낭독기에 되풀이해 읽힌다. 시작할 때 한 번만 알린다.
