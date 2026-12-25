---
name: "포커스 표시"
order: 86
topic: "사용성과 접근성"
equation: "키보드 포커스 = 늘 보인다 (outline: none 금지, 대신 :focus-visible)"
meaning: "키보드로 움직이는 사람에게 포커스 표시는 마우스 커서와 같다. 브라우저 기본 테두리를 지우면 지금 어디 있는지 알 길이 없다. 모양이 싫으면 지우지 말고 다시 그린다."
source: "WCAG 2.2 2.4.7 Focus Visible (AA) · 더 엄격한 기준: 2.4.13 Focus Appearance (AAA) — 두께 2 CSS px 이상의 테두리만큼의 면적, 포커스 전후 대비 3:1"
refs: ["wcag-22"]
web: "a:focus-visible처럼 :focus-visible을 쓰면 마우스로 누를 땐 숨고 키보드로 올 때만 보인다."
demo: true
examples:
  - kind: good
    cap: "지금 어디 있는지 또렷하다. 바탕색이 무엇이든 보이게 두 겹으로."
    html: |
      <div class="rw" style="justify-content:center;gap:18px"><span class="b o">이전</span><span class="b" style="outline:3px solid var(--ink);outline-offset:3px;box-shadow:0 0 0 3px var(--mark)">다음</span><span class="b o">취소</span></div>
  - kind: bad
    cap: "테두리를 지웠다. 셋 가운데 어디에 있을까?"
    html: |
      <div class="rw" style="justify-content:center;gap:18px"><span class="b o">이전</span><span class="b">다음</span><span class="b o">취소</span></div>
---

## 왜 필요한가

키보드로 쓸 때 이 테두리는 마우스 화살표다. 지우면 화살표가 보이지 않는 마우스를 쥔 것과 같다. 키보드는 장애가 있는 사람만 쓰는 것이 아니다. 표에 숫자를 넣는 사람, 마우스가 고장 난 사람, 텔레비전 리모컨을 쥔 사람도 쓴다.

## 이렇게 쓴다

- `outline: none`을 쓰지 않는다. 모양이 싫으면 **바꾼다.**
- `:focus-visible`에 스타일을 준다. 마우스로 눌렀을 때는 안 보이고 키보드일 때만 보인다.
- 두께 2px 이상, 둘레와 3 : 1 이상. 버튼에서 2px쯤 띄우면 잘 보인다.
- 어떤 바탕에서도 보이게 밝은 줄과 어두운 줄을 겹친다.
- 카드, 칩, 직접 만든 부품까지 모두 확인한다.

## 흔한 실수

- 바탕색만 살짝 바꾼다. 어디로 갔는지 놓친다.
- `overflow: hidden`인 상자 안에서 테두리가 잘린다. `outline-offset`을 음수로 준다.

## 코드

```css
:focus-visible { outline: 3px solid #111; outline-offset: 2px; box-shadow: 0 0 0 2px #fff; }
```

직접 해 보려면 이 페이지에서 마우스를 놓고 Tab을 눌러 본다.
