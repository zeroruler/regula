---
name: "길게 누르기"
en: "Long press"
category: "제스처"
discover: 8
use_when: "보조 메뉴, 미리보기, 여러 개 고르기 시작처럼 자주 쓰는 사람을 위한 지름길."
avoid_when: "그 기능의 유일한 길일 때 — 길게 눌러 볼 생각을 하는 사람은 적다."
fits: "⋯ 버튼, 편집 · 선택 모드"
confused_with: "탭: 길게 누르기는 \"이것에 대해 더\"를, 탭은 \"이것을 연다\"를 뜻한다. 누르는 동안 무엇이 일어날지 보여 준다"
source: "Apple HIG Gestures · Material Design 3 Gestures"
refs: ["apple-hig", "material-design-3"]
mock: "<div class=\"grow\"><span></span><b></b></div><div class=\"gmenu\"><b>보관</b><b>삭제</b><b>공유</b></div><i class=\"fing hold\" style=\"left:30%;top:26px\"></i>"
examples:
  - kind: good
    cap: "길게 누르면 메뉴가 나온다. 같은 메뉴가 ⋯에도 있다."
    html: |
      <div class="pn" style="height:290px;border-radius:12px"><div class="hd"><span>사진</span></div><div class="bd"><div class="g2"><div style="position:relative;outline:3px solid var(--ink)"><i class="im"></i><span style="position:absolute;right:6px;top:2px;color:var(--surface)">⋯</span></div><i class="im" style="opacity:.4"></i></div><div class="cd" style="gap:8px;padding:12px;box-shadow:0 8px 18px #0003"><span>앨범에 넣기</span><span>보내기</span><span style="color:var(--error)">지우기</span></div></div></div>
  - kind: bad
    cap: "지우는 방법이 길게 누르기뿐이다. 도움말을 찾아봐야 안다."
    html: |
      <div class="pn" style="height:240px;border-radius:12px"><div class="hd">사진</div><div class="bd"><div class="g2"><i class="im"></i><i class="im"></i><i class="im"></i><i class="im"></i></div><small style="text-align:center">지우려면 어떻게 하지?</small></div></div>
---

## 이렇게 쓴다

- **익숙한 사람의 지름길**로. 메뉴 열기, 여러 개 고르기 시작, 미리 보기.
- 0.5초쯤 누르면 반응한다. 반응하는 순간 살짝 커지거나 진동을 준다.
- 같은 일을 ⋯ 버튼이나 "고르기"로도 할 수 있게 한다.
- 컴퓨터에서는 오른쪽 누르기에 같은 메뉴를 붙인다.

## 조심할 것

- 웹의 링크와 그림에는 브라우저의 길게 누르기 메뉴(새 탭, 저장)가 있다. 가로막지 않는다.
- 글자를 고르려고 길게 누르는 사람이 많다. 글 위에는 쓰지 않는다.
- 손을 오래 대고 있기 어려운 사람이 있다. 시간을 늘리는 설정이 있다면 따른다.

## 흔한 실수

- 길게 눌러야만 이름이 보이는 아이콘. 보이는 글자가 먼저다.
