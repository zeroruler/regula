---
name: "내비게이션 드로어"
en: "Navigation drawer"
category: "내비게이션"
scope: 9
use_when: "목적지가 많고 자주 오가지 않는 앱, 좁은 화면에서 사이드바를 접어 둘 때."
avoid_when: "자주 쓰는 최상위 목적지를 숨길 때. 숨은 메뉴는 덜 쓰이고, 찾는 데 더 오래 걸린다."
fits: "6곳 이상 · 자주 안 쓰는 곳"
confused_with: "하단 탭 바: 탭 바는 늘 보이고, 드로어(햄버거 메뉴)는 한 번 더 눌러야 보인다"
source: "Kara Pernice · Raluca Budiu, 「Hamburger Menus and Hidden Navigation Hurt UX Metrics」 (NN/g, 2016) · Material Design 3 Navigation drawer (modal)"
refs: ["nngroup", "material-design-3"]
mock: "<div class=\"ln d\" style=\"margin-left:22px\"></div><div class=\"ln\"></div><div class=\"dim\"></div><div class=\"drw\"><b>≡</b><span class=\"on\"></span><span></span><span></span><span></span><span></span></div>"
examples:
  - kind: good
    cap: "자주 안 가는 여러 곳을 접어 두었다. \"메뉴\"라고 적혀 있고 바깥을 누르면 닫힌다."
    html: |
      <div class="pn" style="height:270px"><div class="hd">도서관</div><div class="ov" style="padding:0;place-items:stretch start"><div style="background:var(--surface);width:172px;height:100%;padding:16px" class="st"><div class="sb"><b>메뉴</b><span>✕</span></div><b style="background:var(--paper);padding:6px 8px;margin:0 -8px">책 찾기</b><span>빌린 책</span><span>열람실 자리</span><span>프로그램</span><span>이용 안내</span><span>오시는 길</span></div></div></div>
  - kind: bad
    cap: "가장 자주 쓰는 두 곳을 줄 셋 뒤에 숨겼다. 화면에는 빈자리가 많은데도."
    html: |
      <div class="pn" style="height:270px"><div class="hd"><span style="font-size:18px">≡</span></div><div class="bd cr" style="justify-content:center"><h5>도서관</h5><small>책 찾기는 어디에?</small></div></div>
---

## 이렇게 쓴다

- 갈 곳이 **여섯을 넘고 가끔 가는 곳**일 때. 가장 자주 가는 두세 곳은 밖에 꺼내 둔다.
- 줄 셋 아이콘에 "메뉴"라고 글자를 붙인다.
- 지금 있는 곳을 표시하고, 여는 버튼과 같은 자리에 닫는 버튼을 둔다.
- 바깥을 누르기, Esc, 옆으로 밀기로 닫힌다. 열려 있는 동안 뒤는 눌리지 않는다.
- 넓은 화면에서는 펼쳐 둔다. 자리가 있는데 숨길 까닭이 없다.

## 흔한 실수

- 화면이 깔끔해 보인다는 까닭으로 숨긴다. 안 보이는 것은 덜 쓰인다.
- 로그아웃, 설정, 광고, 앱 정보까지 모두 넣어 창고가 된다.
- 열린 뒤 Tab을 누르면 뒤 페이지로 간다.

## 코드

```html
<button type="button" aria-expanded="false" aria-controls="menu">≡ 메뉴</button>
<dialog id="menu" aria-label="메뉴">…</dialog>
```
