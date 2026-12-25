---
name: "능동적 사용자의 역설"
order: 10.8
topic: "사용성과 접근성"
equation: "설명서를 읽는 시간 = 0 → 안내는 쓰는 자리에"
meaning: "사용자는 설명서를 읽지 않고 바로 쓰기 시작한다. 처음에 조금 배워 두면 길게 보아 이득인데도 그렇다 — 그래서 역설이다. 화면은 이상적으로 합리적인 사용자가 아니라 실제로 이렇게 움직이는 사람을 기준으로 만든다."
source: "John M. Carroll · Mary Beth Rosson, 「Paradox of the active user」 (『Interfacing Thought』, MIT Press, 1987) · Jakob Nielsen, 「Paradox of the Active User」 (NN/g, 1998-10-04)"
refs: ["laws-of-ux","nngroup"]
web: "기능 소개 슬라이드 다섯 장보다, 처음 그 기능을 쓰는 순간에 한 줄 도움말을 띄운다. 빈 상태 화면이 첫 안내 자리다."
demo: false
examples:
  - kind: good
    cap: "읽지 않아도 시작된다. 도움말은 막히는 칸 바로 옆에 있다."
    html: |
      <div class="st"><h6>첫 글 쓰기</h6><div class="f"><b>제목</b><i>주말에 다녀온 산|</i></div><div class="rw"><span class="b o" style="padding:6px 12px">사진 넣기</span><small>끌어다 놓아도 돼요</small></div><small>쓰는 대로 저장돼요</small></div>
  - kind: bad
    cap: "시작하기 전에 설명 다섯 쪽. 모두 \"건너뛰기\"를 누르고 나서 헤맨다."
    html: |
      <div class="wn"><div class="ov"><div class="dg" style="font-size:12.5px"><b>이용 안내 1 / 5</b><p>본 편집기는 블록 기반 구조로 되어 있으며 각 블록은 유형을 변경할 수 있고 하위 블록을 포함할 수 있습니다. 먼저 블록의 종류를 알아보겠습니다.</p><div class="sb"><u>건너뛰기</u><span class="b" style="padding:6px 12px">다음</span></div></div></div></div>
---

## 왜 필요한가

설명서를 읽으면 결국 더 빠르다는 것을 알면서도 읽지 않는다. 사람들은 배우러 온 것이 아니라 하러 왔기 때문이다. 이것을 고치려 하지 말고 받아들인 채 만든다.

## 이렇게 쓴다

- 첫 화면에서 **진짜 일을 바로** 하게 한다. 연습이 아니라.
- 안내는 필요한 순간, 필요한 자리에 한 줄씩.
- 틀려도 괜찮게 만든다. 되돌리기가 있으면 눌러 보며 배운다.
- 빈 화면, 예시 자료, 미리 채운 값이 설명서보다 많이 읽힌다.
- 도움말은 찾아보는 사람을 위해 잘 써 둔다. 막혔을 때는 읽는다.

## 흔한 실수

- 새 기능 안내를 창으로 띄운다. 하던 일을 하려고 닫는다.
- 안내를 건너뛴 사람이 다시 볼 길이 없다.
- "사용자가 안 읽었다"를 문제의 까닭으로 적는다. 읽지 않아도 되게 고친다.
