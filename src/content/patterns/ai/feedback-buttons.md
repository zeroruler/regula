---
name: "답변 피드백"
en: "Feedback buttons"
category: "AI 화면"
stage: 7
use_when: "답 아래 좋아요 · 별로예요로 답의 질을 알려 줄 때. 싫어요를 누르면 이유(틀림, 오래된 정보, 못 알아들음)를 짧게 고르게."
avoid_when: "피드백이 어디에 쓰이는지 말하지 않을 때, 답마다 팝업으로 물을 때 — 끝없는 권유가 된다."
fits: "답을 받은 뒤, 답마다 조용히"
confused_with: "다시 생성: 피드백은 다음을 위해 알려 주는 것, 다시 생성은 지금 다른 답을 받는 것"
source: "Amershi 외, 「Guidelines for Human-AI Interaction」 (CHI, 2019) G15 잘게 나눠 피드백을 받는다 · G13 사용자 행동에서 배운다"
refs: ["hax-guidelines"]
mock: "<div class=\"aans\">3일 일정을 하루씩 나눠 드릴게요.</div><div class=\"aacts\"><b>좋아요</b><b>별로예요</b><b>복사</b></div>"
examples:
  - kind: good
    cap: "답 아래 조용히. 별로였다면 까닭을 고르게 하고 고맙다고 한다."
    html: |
      <div class="st"><p style="color:var(--ink)">사과를 한 알 같이 넣으면 싹이 덜 나요.</p><div class="rw" style="gap:14px;color:var(--ink-3)"><span>복사</span><span>👍</span><span style="color:var(--ink)">👎</span><span>다시</span></div><div class="cd" style="padding:12px"><small>무엇이 아쉬웠나요?</small><div class="rw" style="flex-wrap:wrap;gap:6px"><span class="cp">사실과 달라요</span><span class="cp on">너무 길어요</span><span class="cp">딴 이야기예요</span></div></div></div>
  - kind: bad
    cap: "답마다 창이 떠서 별점을 묻는다. 닫느라 일을 못 한다."
    html: |
      <div class="wn"><div class="ov"><div class="dg cr"><b>방금 답변은 어땠나요?</b><span style="font-size:24px;letter-spacing:4px">☆☆☆☆☆</span><span class="b w">의견 보내기</span><small>나중에</small></div></div></div>
---

## 이렇게 쓴다

- 모든 답 아래에 **작고 옅게**. 원하는 사람만 누른다.
- 누르는 순간 끝난다. 까닭은 덧붙이고 싶을 때만 고르게 한다.
- 까닭은 고칠 수 있는 것으로 서너 개. 사실이 다름, 너무 김, 딴 이야기, 말투.
- 다시 누르면 취소된다.
- 보낸 것이 어디에 쓰이는지, 대화가 함께 가는지 알린다.

## 흔한 실수

- 👎를 누르면 답이 저절로 바뀔 것이라 기대한다. 다시 만들기는 옆에 따로 둔다.
- 좋다는 반응만 모인다. 대부분은 아무것도 누르지 않는다. 고쳐 묻기, 복사, 중간에 멈춤 같은 행동도 함께 본다.
- 두 아이콘의 고른 모습이 색 차이뿐이다.
