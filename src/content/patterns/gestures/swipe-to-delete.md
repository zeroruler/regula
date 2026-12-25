---
name: "밀어서 삭제"
en: "Swipe to delete"
category: "제스처"
discover: 7
use_when: "메일 · 알림 목록을 빠르게 정리할 때. 밀면 뒤에서 삭제 · 보관 버튼이 드러난다."
avoid_when: "되돌리기 없이 바로 지울 때, 삭제하는 유일한 길일 때."
fits: "⋯ 메뉴나 편집 모드의 삭제 + 되돌리기 스낵바"
confused_with: "스와이프: 목록 항목 위의 가로 스와이프는 넘기기가 아니라 그 항목에 대한 행동. 지운 뒤엔 스낵바로 되돌리기"
source: "Apple HIG Lists and tables (swipe actions) · WCAG 2.2 2.5.1 Pointer Gestures"
refs: ["apple-hig"]
mock: "<div class=\"grow\"><span></span><b></b></div><div class=\"grow slid\"><span></span><b></b><em>삭제</em></div><div class=\"grow\"><span></span><b></b></div><i class=\"fing\" style=\"left:38%;top:48px\"></i>"
examples:
  - kind: good
    cap: "밀면 무엇을 할지 글자로 보이고, 지운 뒤에는 되돌릴 수 있다."
    html: |
      <div class="pn" style="height:230px;border-radius:12px"><div class="hd">알림</div><div class="bd" style="gap:0;padding:0"><div class="li" style="padding:12px 14px"><span>수업이 내일로 바뀌었어요</span></div><div style="display:flex"><div style="flex:1;padding:12px 14px;background:var(--surface);margin-left:-60px;white-space:nowrap;overflow:hidden">　　　책 도착했어요</div><b style="background:var(--error);color:#fff;padding:12px 18px">지우기</b></div></div><div class="ts"><span>알림을 지웠어요</span><b style="text-decoration:underline">되돌리기</b></div></div>
  - kind: bad
    cap: "밀면 바로 사라진다. 스크롤하다 스쳤을 뿐인데 되돌릴 수도 없다."
    html: |
      <div class="pn" style="height:230px;border-radius:12px"><div class="hd">연락처</div><div class="bd" style="gap:0;padding:0"><div class="li" style="padding:12px 14px"><span>이수민</span></div><div style="background:var(--error);height:44px"></div><div class="li" style="padding:12px 14px"><span>박나무</span></div></div></div>
---

## 이렇게 쓴다

- **많이 지우는 목록**에 지름길로 더한다. 메일, 알림, 할 일.
- 조금 밀면 버튼이 드러나고, 끝까지 밀면 바로 실행된다.
- 지운 뒤 5초 넘게 "되돌리기"를 보인다.
- 같은 일을 하는 **보이는 길**을 둔다. 줄의 ⋯ 메뉴나 "고르기" 모드.
- 왼쪽과 오른쪽에 다른 일을 줄 수 있다. 위험한 쪽만 빨강.

## 흔한 실수

- 시스템마다 방향이 다른데 섞어 쓴다. 그 기기의 기본 앱을 따른다.
- 처음 쓰는 사람에게 알려 주지 않는다. 첫 줄을 한 번 살짝 움직여 보여 주면 된다.
- 되돌릴 수 없는 것(계정, 결제 수단)에 쓴다. 이때는 한 번 묻는다.
