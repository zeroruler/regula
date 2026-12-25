---
name: "다시 생성"
en: "Regenerate"
category: "AI 화면"
stage: 8
use_when: "같은 질문으로 다른 답을 받아 보고 싶을 때. 이전 답은 지우지 않고 1/2, 2/2로 오갈 수 있게 남긴다."
avoid_when: "이전 답을 지워 버릴 때, 무엇이 달라질지 모르는 채 계속 누르게 할 때 — 고칠 점을 말할 수 있게 고쳐 묻기를 같이 둔다."
fits: "답이 마음에 들지 않을 때"
confused_with: "고쳐 묻기: 다시 생성은 질문은 그대로 답만 새로, 고쳐 묻기는 질문을 바꾼다"
source: "Amershi 외, 「Guidelines for Human-AI Interaction」 (CHI, 2019) G9 쉽게 고치게"
refs: ["hax-guidelines"]
mock: "<div class=\"aans\">첫날은 동쪽, 둘째 날은 서쪽으로 가 보세요.</div><div class=\"aacts\"><b>↻ 다시 생성</b><span class=\"mono\">1 / 2</span></div>"
examples:
  - kind: good
    cap: "앞의 답이 남아 있어 견줄 수 있다. 어떻게 바꿀지도 고른다."
    html: |
      <div class="st"><div class="sb"><small>답 2 / 2</small><span class="rw" style="gap:4px"><span class="b o" style="padding:2px 10px">‹</span><span class="b o x" style="padding:2px 10px">›</span></span></div><p style="color:var(--ink)">안녕하세요. 화요일 회의를 수요일로 옮길 수 있을까요?</p><div class="rw" style="flex-wrap:wrap;gap:6px"><span class="cp">↻ 다시</span><span class="cp">더 짧게</span><span class="cp">더 공손하게</span></div></div>
  - kind: bad
    cap: "다시를 눌렀더니 앞의 답이 사라졌다. 아까 것이 더 나았는데."
    html: |
      <div class="st"><p style="color:var(--ink)">저기요, 회의 수요일로 바꿔요.</p><span class="b o" style="align-self:flex-start">↻ 다시 생성</span><small>앞의 답은 지워졌어요</small></div>
---

## 이렇게 쓴다

- 물음은 맞는데 **답이 아쉬울 때**. 물음이 모자랐다면 고쳐 묻기가 맞다.
- 앞의 답을 남기고 "1 / 2"로 오가게 한다.
- 그냥 "다시"보다 **어떻게 다르게**를 고르게 한다. 짧게, 쉽게, 다른 생각으로.
- 글의 한 부분만 골라 그 부분만 다시 쓰게 하면 더 좋다.
- 그 뒤에 이어진 대화가 있다면 어떻게 되는지 알린다.

## 흔한 실수

- 뽑기처럼 끝없이 누르게 만든다. 두세 번 되풀이하면 "무엇을 바꾸면 좋을까요?"라고 묻는다.
- 누를 때마다 쓰는 한도가 줄어드는데 말하지 않는다.
- 오류로 끊긴 답에도 같은 버튼을 쓴다. 이때는 "이어 쓰기"나 "다시 시도"가 맞다.
