---
name: "추천 질문 칩"
en: "Suggested prompts"
category: "AI 화면"
stage: 1
use_when: "빈 대화창에서 무엇을 물을 수 있는지 모를 때. 실제로 잘 하는 일 서너 개를 눌러서 바로 보낼 수 있게."
avoid_when: "잘 못 하는 일을 예시로 둘 때, 칩이 입력창을 가리거나 대화 중에도 계속 남을 때."
fits: "대화를 시작하기 전"
confused_with: "자동완성: 자동완성은 쓰던 말을 이어 주고, 추천 질문은 쓰기 전에 할 수 있는 일을 보여 준다"
source: "Amershi 외, 「Guidelines for Human-AI Interaction」 (CHI, 2019) G1 무엇을 할 수 있는지 알린다 · Google PAIR People + AI Guidebook"
refs: ["hax-guidelines"]
mock: "<span class=\"aq\">이렇게 물어볼 수 있어요</span><div class=\"achips\"><b>버튼 위계 정리</b><b>모달 vs 바텀시트</b><b>대비 기준</b></div><div class=\"ainput\">메시지 입력</div>"
examples:
  - kind: good
    cap: "실제로 잘하는 일을 보여 준다. 누르면 칸에 채워져 고쳐 보낼 수 있다."
    html: |
      <div class="st"><h5>무엇을 도와드릴까요?</h5><div class="rw" style="flex-wrap:wrap;gap:8px"><span class="cp">긴 글을 세 줄로 줄이기</span><span class="cp">회의 메모를 할 일로</span><span class="cp">영어 메일 다듬기</span></div><div class="f"><i class="ph" style="min-height:44px"><span>물어볼 것을 써 보세요</span><b style="color:var(--ink)">↑</b></i></div></div>
  - kind: bad
    cap: "뻔한 말과 못 하는 일. 눌러도 별것이 없어 다시 누르지 않는다."
    html: |
      <div class="st"><h5>안녕하세요! 저는 AI입니다</h5><div class="rw" style="flex-wrap:wrap;gap:8px"><span class="cp">안녕</span><span class="cp">넌 누구야?</span><span class="cp">내일 비행기 예약해 줘</span><span class="cp">아무거나</span></div><div class="f"><i class="ph" style="min-height:44px">메시지</i></div></div>
---

## 왜 필요한가

빈 칸 앞에서 사람은 멈춘다. 무엇을 할 수 있는지, 어떻게 말해야 하는지 모르기 때문이다. 좋은 예시 서너 개는 설명서보다 빨리 가르친다.

## 이렇게 쓴다

- **서너 개**, 서로 다른 종류로. 줄이기, 만들기, 고치기.
- 결과가 떠오르게 쓴다. "글쓰기"보다 "긴 글을 세 줄로 줄이기".
- 지금 상황에 맞춘다. 문서를 열었다면 그 문서로 할 수 있는 일을.
- 누르면 바로 보내기보다 칸에 채워 고칠 수 있게 하면 말하는 법을 배운다.
- 대화를 시작하면 비켜난다. 답 뒤에는 이어 물을 만한 것을 한두 개만.

## 흔한 실수

- 못 하는 일을 예로 든다. 첫 경험이 실패가 된다.
- 날마다 같은 셋. 익숙해진 사람에게는 끌 수 있게.
