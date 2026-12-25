---
name: "키보드 단축키"
en: "Keyboard shortcuts"
category: "키보드와 구조"
shown: 6
use_when: "자주 하는 일을 빨리 하게 할 때. 글자 하나(j · k · ?)로 된 단축키는 끄거나, Ctrl · Alt 같은 키를 섞도록 바꾸거나, 그 부품에 포커스가 있을 때만 먹게 — 셋 중 하나는 꼭."
avoid_when: "글자 하나짜리 단축키를 끌 수 없게 늘 켜 두는 것. 말로 입력하는 사람이 말한 낱말의 글자가, 키보드 사용자가 잘못 누른 글자가 그대로 명령이 되어 버린다."
fits: "설정에서 단축키를 끄거나 바꿀 수 있는지, 입력칸 밖에서 글자 키를 눌러 봤을 때 무엇이 일어나는지 본다"
confused_with: "목록에서 글자로 고르기: 드롭다운 · 목록 상자에서 글자를 눌러 항목으로 가는 것은 그 부품에 포커스가 있을 때만 먹으므로 이 기준에 걸리지 않는다"
source: "WCAG 2.2 2.1.4 Character Key Shortcuts (A) · Understanding Character Key Shortcuts"
refs: ["wcag-22"]
mock: "<div class=\"kbrow\"><span><kbd>j</kbd> <kbd>k</kbd> 다음 · 이전</span></div><div class=\"kbrow\"><span>글자 하나 단축키</span><em class=\"kbsw on\"></em></div><div class=\"kbrow\"><span><kbd>Ctrl</kbd> 섞어 쓰기</span><em class=\"kbsw\"></em></div><div class=\"kbrow\"><span>포커스 있을 때만</span><em class=\"kbsw\"></em></div>"
examples:
  - kind: good
    cap: "? 를 누르면 목록이 나온다. 끄는 스위치가 있고 메뉴에도 같은 일이 있다."
    html: |
      <div class="wn"><div class="ov"><div class="dg" style="font-size:13px"><b>단축키</b><div class="sb"><span>찾기</span><span><span class="lb">Ctrl</span> <span class="lb">K</span></span></div><div class="sb"><span>새 글</span><span><span class="lb">Alt</span> <span class="lb">N</span></span></div><div class="sb"><span>글자 하나 단축키</span><b>끔</b></div></div></div></div>
  - kind: bad
    cap: "글자 D 하나로 지워진다. 자판을 잘못 스쳤을 뿐인데 메일이 사라졌다."
    html: |
      <div class="st"><div class="li"><span>회의 자료 보냅니다</span></div><div class="li" style="opacity:.3"><s>계약서 최종본</s></div><b class="e">D 키 → 바로 지우기 (끌 수 없음)</b></div>
---

## 왜 필요한가

하루에 백 번 하는 일은 손이 키보드를 떠나지 않는 편이 빠르다. 하지만 글자 하나짜리 단축키는 위험하다. 말로 입력하는 프로그램은 말을 글자로 보내므로, 말한 낱말의 글자들이 모두 명령이 된다.

## 이렇게 쓴다

- **Ctrl, Alt 같은 키를 섞는다.** 글자 하나를 쓰려면 끄거나 바꿀 수 있게 한다.
- 글을 쓰는 칸에 있을 때는 듣지 않는다.
- 단축키로 하는 일은 모두 메뉴나 버튼으로도 된다.
- 메뉴와 툴팁에 단축키를 적어 둔다. 쓰다 보면 외운다.
- 브라우저와 화면 낭독기의 키(Ctrl+T, Ctrl+W, 글자 키)를 빼앗지 않는다.
- 지우기처럼 센 일에는 되돌리기를 붙인다.

## 흔한 실수

- 한글 자판일 때 동작하지 않는다. `e.key`는 "ㅏ"를 준다. 자리를 보려면 `e.code`를 쓴다.
- 맥의 Cmd를 잊는다.

## 코드

```js
addEventListener('keydown', (e) => {
  if (e.target.closest('input, textarea, [contenteditable]')) return;
  if ((e.ctrlKey || e.metaKey) && e.code === 'KeyK') { e.preventDefault(); openSearch(); }
});
```
