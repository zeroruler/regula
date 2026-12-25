---
name: "드래그"
en: "Drag and drop"
category: "제스처"
discover: 5
use_when: "목록 순서 바꾸기, 파일이나 카드를 다른 곳으로 옮기기. 끌 수 있는 곳에 손잡이(⋮⋮)를 보인다."
avoid_when: "손잡이 없이 아무 데나 끌게 할 때, 끌기가 유일한 방법일 때 — 손이 떨리거나 키보드만 쓰는 사람은 못 한다."
fits: "위로 · 아래로 버튼, \"옮기기\" 메뉴에서 위치 고르기"
confused_with: "스와이프: 드래그는 무엇을 집어서 옮기고, 스와이프는 화면을 넘긴다. 끄는 도중 놓일 자리를 미리 보여 준다"
source: "WCAG 2.2 2.5.7 Dragging Movements · Material Design 3 Gestures"
refs: ["material-design-3"]
mock: "<div class=\"grow\"><span>1</span><b></b></div><div class=\"grow\"><span>2</span><b></b></div><div class=\"grow lift\"><span>3</span><b></b><em>⋮⋮</em></div><i class=\"fing\" style=\"right:22px;top:86px\"></i>"
examples:
  - kind: good
    cap: "잡을 곳이 보이고, 놓일 자리가 비며, 버튼으로도 옮길 수 있다."
    html: |
      <div class="st" style="gap:8px"><div class="cd" style="flex-direction:row;padding:10px 12px"><span style="color:var(--ink-3)">⠿</span><span style="flex:1">도입</span><span>↑ ↓</span></div><div style="border:2px dashed var(--ink-3);height:40px"></div><div class="cd" style="flex-direction:row;padding:10px 12px;box-shadow:0 10px 22px #0004;margin:-34px -6px 0 14px;border-color:var(--ink)"><span>⠿</span><b style="flex:1">사례 두 가지</b><span>↑ ↓</span></div><div class="cd" style="flex-direction:row;padding:10px 12px"><span style="color:var(--ink-3)">⠿</span><span style="flex:1">마무리</span><span>↑ ↓</span></div></div>
  - kind: bad
    cap: "\"끌어서 순서를 바꾸세요\"라는 글뿐. 손잡이도 없고 다른 길도 없다."
    html: |
      <div class="st" style="gap:8px"><small>* 끌어서 순서를 바꾸세요</small><div class="cd" style="padding:10px 12px">도입</div><div class="cd" style="padding:10px 12px">사례 두 가지</div><div class="cd" style="padding:10px 12px">마무리</div></div>
---

## 이렇게 쓴다

- 순서 바꾸기, 칸 옮기기, 파일 올리기, 크기 조절처럼 **자리 자체가 뜻인 일**에.
- 손잡이(⠿)를 보이고, 휴대폰에서는 손잡이에서만 끌리게 한다. 스크롤과 다투지 않는다.
- 드는 순간 살짝 떠오르고, **놓일 자리**를 비워 보인다.
- 화면 끝에 가면 저절로 스크롤된다.
- 놓은 뒤 되돌리기를 준다.

## 끌지 않는 길

- 위 · 아래 버튼, "맨 위로", "옮기기 → 어디로" 메뉴. 셋 가운데 하나는 꼭.
- 키보드로는 Space로 들고 화살표로 옮기고 다시 Space로 놓게 한다.

## 흔한 실수

- 목록이 길면 끌어서 옮기기가 고역이다. 번호를 직접 쓰거나 메뉴로 보내게 한다.
- 놓을 수 없는 곳에 놓았을 때 아무 말이 없다.
