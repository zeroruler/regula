---
name: "포커스 가두기"
en: "Focus trap in a modal"
category: "키보드와 구조"
shown: 8
use_when: "모달 대화 상자를 열었을 때. 포커스를 상자 안으로 옮기고, Tab · Shift+Tab은 상자 안에서만 돈다(뒤쪽 화면은 건드릴 수 없게). Esc로 닫히고, 닫히면 상자를 연 버튼으로 포커스가 돌아온다."
avoid_when: "나갈 길 없이 가두는 것 — Esc도 닫기 버튼도 안 듣는 상자는 키보드 사용자를 그 자리에 묶는다. 표준이 아닌 키로 나가게 했다면 그 방법을 알린다."
fits: "상자를 연 뒤 Tab을 여러 번 눌러 뒤쪽으로 새지 않는지, Esc로 닫고 원래 버튼으로 돌아오는지 본다"
confused_with: "키보드 함정: 둘 다 포커스를 묶지만, 포커스 가두기는 Esc · 닫기로 언제든 나갈 수 있고 키보드 함정은 나갈 수 없다"
source: "W3C WAI-ARIA APG Dialog (Modal) Pattern · WCAG 2.2 2.1.2 No Keyboard Trap (A) · Understanding No Keyboard Trap"
refs: ["wcag-22"]
mock: "<div class=\"kbdim\"><div class=\"kbdlg\"><b></b><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div><div class=\"kbbtns\"><i></i><i class=\"on\"></i></div></div><span class=\"kbloop\">Tab ↻ 안에서만 · Esc 닫기</span></div>"
examples:
  - kind: good
    cap: "창 안에서만 돈다. Esc로 닫으면 열었던 버튼으로 돌아온다."
    html: |
      <div class="wn"><div class="hd">글 목록</div><div class="ov"><div class="dg"><h6>글을 지울까요?</h6><div class="rw"><span class="b o" style="outline:3px solid var(--mark);outline-offset:2px">그대로 두기 ①</span><span class="b d">지우기 ②</span></div><small>② 다음 Tab → 다시 ①</small></div></div></div>
  - kind: bad
    cap: "창은 떴는데 포커스는 뒤에 있다. 보이지 않는 것들을 Tab으로 헤맨다."
    html: |
      <div class="wn"><div class="hd"><span>글 목록</span><span class="b o" style="padding:3px 10px;outline:3px solid var(--mark)">새 글</span></div><div class="ov" style="align-items:end"><div class="dg"><h6>글을 지울까요?</h6><div class="rw"><span class="b o">그대로 두기</span><span class="b d">지우기</span></div></div></div></div>
---

## 왜 필요한가

눈으로 보면 창이 앞에 있지만 Tab은 HTML의 순서만 안다. 포커스를 옮기고 가두지 않으면, 창을 띄운 채 뒤의 버튼을 누르게 된다. "가둔다"는 말이 나쁘게 들리지만 **나가는 문(Esc, 닫기)이 늘 열려 있다면** 길을 잃지 않게 돕는 울타리다.

## 네 가지를 지킨다

1. 열면 포커스가 창 안으로. 대개 첫 번째 칸이나 가장 안전한 버튼으로.
2. 마지막에서 Tab을 누르면 처음으로 돈다.
3. Esc와 보이는 닫기 버튼으로 닫힌다.
4. 닫으면 열었던 버튼으로 돌아온다.

## 가장 쉬운 방법

브라우저의 `<dialog>`를 `showModal()`로 열면 뒤가 저절로 막히고 Esc로 닫히며 포커스도 돌아온다. 직접 만들 까닭이 거의 없다.

## 흔한 실수

- 뒤를 막지 않는 것(팝오버, 툴팁)까지 가둔다.
- 창 안의 내용이 바뀌어 포커스가 있던 버튼이 사라진다. 다음 갈 곳을 정해 옮겨 준다.

## 코드

```js
openButton.addEventListener('click', () => dialog.showModal());
closeButton.addEventListener('click', () => dialog.close());
```
