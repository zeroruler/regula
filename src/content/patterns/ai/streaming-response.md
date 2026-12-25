---
name: "스트리밍 답변"
en: "Streaming response"
category: "AI 화면"
stage: 5
use_when: "답을 다 쓰는 데 몇 초 이상 걸릴 때. 쓰는 대로 보여 주면 첫 글자까지의 기다림이 짧아지고, 앞부분을 읽다가 멈출 수 있다."
avoid_when: "끝까지 받아야 맞는지 알 수 있는 결과(계산, 코드 실행)일 때, 화면을 강제로 따라 내려 읽던 자리를 잃게 할 때, 화면 낭독기에 한 글자씩 읽힐 때, 멈춤 버튼이 없을 때."
fits: "답을 쓰는 동안"
confused_with: "진행 막대: 진행 막대는 얼마나 남았는지를, 스트리밍은 결과 자체를 조금씩 보여 준다. 멈춤 버튼과 \"다 썼음\" 알림이 짝이다"
source: "Jakob Nielsen (1993) 응답 시간 한계 · Amershi 외, 「Guidelines for Human-AI Interaction」 (CHI, 2019) G8 쉽게 멈추게 · WCAG 2.2 4.1.3 Status Messages"
refs: ["hax-guidelines"]
mock: "<div class=\"aub\">모달이랑 바텀시트 차이?</div><div class=\"strm\" style=\"top:50px\">모달은 하던 일을 멈추고<i></i></div><span class=\"bm out\" style=\"right:14px;bottom:12px\">■ 멈추기</span>"
examples:
  - kind: good
    cap: "써지는 대로 보이고, 읽던 자리는 그대로다. 멈출 수 있다."
    html: |
      <div class="st"><div style="align-self:flex-end;background:var(--paper);padding:10px 14px;border-radius:12px">감자 오래 두는 법?</div><p style="color:var(--ink)">빛과 습기를 막는 것이 먼저예요.<br>1. 신문지에 싸서 상자에 담아요.<br>2. 사과를 한 알 같이 넣으면 싹이 덜 나<b>▍</b></p><div class="rw" style="justify-content:space-between"><span class="b o" style="padding:5px 12px">■ 멈추기</span><small>↓ 이어 쓰는 중</small></div></div>
  - kind: bad
    cap: "새 줄이 올 때마다 맨 아래로 끌려간다. 앞부분을 읽을 수가 없다."
    html: |
      <div class="wn" style="min-height:190px"><div class="bd" style="justify-content:flex-end"><p>…다섯째로는 씻지 않은 채로 보관하는 것이 중요한데 그 까닭은 물기가 남으면 쉽게 썩기 때문이며 또한 여섯째로 냉장고에 넣지 않는 것이 좋은데 이는<b>▍</b></p></div><small style="position:absolute;right:10px;top:10px">↑ 1번이 뭐였지?</small></div>
---

## 이렇게 쓴다

- **읽으면서 기다릴 수 있는 글**에. 설명, 초안, 요약.
- 처음 몇 글자가 빨리 나오는 것이 전체가 빨리 끝나는 것보다 크게 느껴진다.
- 글자 하나하나보다 **낱말이나 줄 단위**로 내보내면 덜 흔들린다.
- 멈추기를 누르면 거기까지 쓴 것은 남는다.
- 사용자가 위로 올렸으면 따라 내려가지 않는다. "↓ 새 글"을 띄워 준다.
- 표와 코드는 모양이 잡힌 뒤에 그린다. 반쯤 그려진 표는 읽을 수 없다.

## 쓰지 않을 곳

- 끝까지 받아야 맞는지 아는 것. 계산 결과, 실행할 코드, 자동으로 채울 값.

## 접근성

- 화면 낭독기에 한 글자씩 읽히지 않게 한다. 시작과 끝을 한 번씩 알리고, 끝난 글을 읽게 한다.
- 움직임 줄이기를 켰으면 깜빡이는 커서를 멈춘다.

## 코드

```html
<div class="answer" aria-busy="true">…</div>
<p role="status" class="sr-only">답을 쓰는 중</p> <!-- 끝나면 "답을 다 썼어요" -->
```
