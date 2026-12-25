---
name: "에이전트 단계"
en: "Agent steps"
category: "AI 화면"
stage: 4
use_when: "검색, 파일 읽기, 도구 쓰기처럼 AI가 여러 단계를 혼자 할 때. 지금 무엇을 하는지와 끝난 단계를 보여 준다."
avoid_when: "메일 보내기 · 결제 · 삭제처럼 바깥에 흔적을 남기는 일을 묻지 않고 할 때. 단계가 너무 잘아서 읽히지 않을 때."
fits: "몇 초–몇 분 걸리는 여러 단계 작업"
confused_with: "단계 표시: 로딩의 단계 표시는 미리 정한 단계, 에이전트 단계는 AI가 그때그때 정한 단계라 무엇을 왜 했는지가 중요하다"
source: "Amershi 외, 「Guidelines for Human-AI Interaction」 (CHI, 2019) G11 왜 그렇게 했는지 알린다 · G16 행동의 결과를 알린다 · G8 쉽게 멈추게"
refs: ["hax-guidelines"]
mock: "<div class=\"asteps\"><span class=\"done\">공고 읽기</span><span class=\"on\">포트폴리오와 비교</span><span>정리하기</span></div><span class=\"bm out\" style=\"right:14px;bottom:12px\">멈추기</span>"
examples:
  - kind: good
    cap: "무엇을 했고 무엇을 하는 중인지. 바깥에 흔적을 남기기 전에 멈춰 묻는다."
    html: |
      <div class="st" style="gap:9px"><div class="rw"><span>✓</span><span>빈 회의실 찾기 <small>3곳</small></span></div><div class="rw"><span>✓</span><span>참석자 일정 맞추기 <small>화 3시</small></span></div><div class="cd" style="border:2px solid var(--ink)"><b>다섯 명에게 초대 메일을 보낼까요?</b><small>화요일 오후 3시 · 2층 회의실</small><div class="rw"><span class="b" style="padding:6px 14px">보내기</span><span class="b o" style="padding:6px 14px">고치기</span></div></div></div>
  - kind: bad
    cap: "다 끝낸 뒤에 알린다. 틀린 날짜로 메일이 이미 다섯 통 나갔다."
    html: |
      <div class="st"><div class="rw"><span>◌</span><span>작업 중... (3분째)</span></div><div class="rw"><span>✓</span><span>완료! 초대 메일 5통을 보냈습니다.</span></div></div>
---

## 이렇게 쓴다

- 여러 단계에 **몇 초에서 몇 분**이 걸리는 일에.
- 단계는 사람이 아는 말로 서너에서 일곱 줄. 자세한 기록은 접어 둔다.
- 끝난 것, 하는 중인 것, 남은 것을 모양으로 나눈다.
- 언제든 멈출 수 있고, 멈추면 어디까지 했는지 말한다.

## 멈춰서 물어야 하는 곳

- **되돌릴 수 없거나 남에게 닿는 일.** 메일 보내기, 결제, 지우기, 공개하기.
- 무엇을, 누구에게, 얼마를 보여 주고 버튼으로 허락받는다.
- 읽기만 하는 일까지 묻지 않는다. 매번 물으면 읽지 않고 누르게 된다.

## 흔한 실수

- 실패한 단계를 건너뛰고 "완료"라고 한다. 못 한 것을 그대로 적는다.
- 중간에 끼어들 수 없다. "잠깐, 화요일 말고 수요일"을 받을 수 있어야 한다.
