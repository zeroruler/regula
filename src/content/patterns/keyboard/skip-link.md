---
name: "건너뛰기 링크"
en: "Skip link"
category: "키보드와 구조"
shown: 4
use_when: "여러 페이지에 되풀이되는 머리말 · 메뉴가 본문 앞에 있을 때. 페이지의 첫 링크로 \"본문으로 건너뛰기\"를 두면, Tab을 수십 번 누르지 않고 본문에 닿는다. 늘 보이게 두는 것이 가장 좋고, 숨기더라도 Tab으로 들어오면 눈에 보이게."
avoid_when: "포커스를 받아도 계속 안 보이게 숨기는 것 — 화면을 보며 키보드를 쓰는 사람은 지금 어디에 있는지 모른다. 되풀이되는 메뉴가 본문 뒤(아래)에만 있다면 따로 두지 않아도 된다."
fits: "새로 연 페이지에서 Tab을 한 번 눌러 맨 처음 나타나는지, Enter를 누르면 본문으로 가는지 본다"
confused_with: "맨 위로 버튼: 맨 위로는 긴 글을 다 읽은 뒤 돌아가는 길이고, 건너뛰기 링크는 페이지에 들어오자마자 반복되는 부분을 지나는 길이다"
source: "WCAG 2.2 2.4.1 Bypass Blocks (A) · Understanding Bypass Blocks · Technique G1"
refs: ["wcag-22"]
mock: "<div class=\"kbskip\">본문으로 건너뛰기</div><div class=\"kbnav\"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:66%\"></div>"
examples:
  - kind: good
    cap: "Tab을 한 번 누르면 맨 위에 나타난다. Enter를 누르면 본문이다."
    html: |
      <div class="wn"><span style="position:absolute;left:10px;top:8px;background:var(--ink);color:var(--paper);padding:8px 14px;outline:3px solid var(--mark);z-index:2;font-weight:600">본문으로 건너뛰기</span><div class="hd" style="gap:16px;font-size:13px;justify-content:flex-end"><span style="margin:0">신상</span><span style="margin:0">의류</span><span style="margin:0">가구</span></div><div class="bd"><h6>무쇠 냄비 20cm</h6><i class="im"></i></div></div>
  - kind: bad
    cap: "메뉴 서른두 개를 Tab으로 지나야 본문이다. 페이지를 옮길 때마다 되풀이된다."
    html: |
      <div class="wn"><div class="bd" style="flex:none"><div class="rw" style="flex-wrap:wrap;gap:4px;font-size:10.5px"><span class="lb">1</span><span class="lb">2</span><span class="lb">3</span><span class="lb">4</span><span class="lb">5</span><span class="lb">6</span><span class="lb">7</span><span class="lb">8</span><span class="lb">9</span><span class="lb">10</span><span class="lb">11</span><span class="lb">12</span><span class="lb">13</span><span class="lb">14</span><span class="lb">15</span><span class="lb">16</span><span>… 32</span></div></div><div class="bd"><h6>33번째 Tab에 본문</h6></div></div>
---

## 왜 필요한가

마우스를 쓰면 본문을 바로 누른다. 키보드나 스위치 하나로 쓰는 사람은 앞에서부터 하나씩 지나야 한다. 손을 움직이는 것이 힘든 사람에게 서른 번은 큰 수다.

## 이렇게 쓴다

- 페이지에서 **가장 먼저 포커스를 받는 링크**로 둔다.
- 평소에는 화면 밖에 숨기고 포커스를 받으면 보인다.
- 누르면 화면만 내려가는 것이 아니라 **포커스가 본문으로** 옮겨 간다.
- 목록이 긴 페이지라면 "거르기 건너뛰기"를 더 둘 수 있다. 두셋까지만.

## 흔한 실수

- `display: none`으로 숨긴다. 포커스도 받지 못한다.
- 포커스를 받아도 계속 숨어 있다. 화면을 보며 키보드를 쓰는 사람이 길을 잃는다.
- 고정 헤더 뒤에 나타난다. 위로 올린다.

## 코드

```html
<a class="skip" href="#main">본문으로 건너뛰기</a>
…
<main id="main" tabindex="-1">
```

```css
.skip { position: absolute; left: 8px; top: 8px; translate: 0 -200%; background: #111; color: #fff; padding: 10px 16px; z-index: 100; }
.skip:focus { translate: 0; }
```
