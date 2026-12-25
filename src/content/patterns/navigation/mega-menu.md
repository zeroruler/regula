---
name: "메가 메뉴"
en: "Mega menu"
category: "내비게이션"
scope: 7
use_when: "갈래가 많은 큰 사이트에서 하위 목록을 한 판에 다 펼쳐 보일 때. 묶음마다 제목을 단다."
avoid_when: "갈래가 몇 개뿐일 때, 좁은 화면. 마우스가 스치기만 해도 열릴 때. 0.5초쯤 머문 뒤에 연다."
fits: "하위 항목 수십 개"
confused_with: "내비게이션 드로어: 메가 메뉴는 넓은 화면에서 옆으로 펼치고, 드로어는 좁은 화면에서 옆에서 나온다"
source: "Jakob Nielsen · Angie Li, 「Mega Menus Work Well for Site Navigation」 (NN/g, 2017)"
refs: ["nngroup"]
mock: "<div style=\"display:flex;gap:14px;padding-bottom:7px;border-bottom:1px solid var(--ink)\"><b>의류</b><span style=\"color:var(--ink-3)\">신발</span><span style=\"color:var(--ink-3)\">가방</span></div><div style=\"display:grid;grid-template-columns:repeat(3,1fr);gap:10px;background:var(--surface);border:1px solid var(--rule);border-top:0;padding:10px\"><div style=\"display:grid;gap:7px\"><i style=\"height:6px;width:60%;background:var(--ink)\"></i><i style=\"height:5px;background:var(--rule)\"></i><i style=\"height:5px;background:var(--rule)\"></i><i style=\"height:5px;width:70%;background:var(--rule)\"></i></div><div style=\"display:grid;gap:7px\"><i style=\"height:6px;width:60%;background:var(--ink)\"></i><i style=\"height:5px;background:var(--rule)\"></i><i style=\"height:5px;background:var(--rule)\"></i><i style=\"height:5px;width:70%;background:var(--rule)\"></i></div><div style=\"display:grid;gap:7px\"><i style=\"height:6px;width:60%;background:var(--ink)\"></i><i style=\"height:5px;background:var(--rule)\"></i><i style=\"height:5px;background:var(--rule)\"></i><i style=\"height:5px;width:70%;background:var(--rule)\"></i></div></div>"
examples:
  - kind: good
    cap: "한 판에 다 펼쳐 묶음으로 보인다. 외우지 않고 눈으로 고른다."
    html: |
      <div class="wn"><div class="hd" style="gap:18px;font-size:13.5px"><b style="border-bottom:2px solid var(--ink)">부엌 ▴</b><span style="margin:0">침실</span><span style="margin:0">욕실</span></div><div style="background:var(--surface);padding:16px;box-shadow:0 10px 18px #0002" class="g3"><div class="st" style="gap:4px;font-size:13px"><b>조리</b><span>냄비</span><span>프라이팬</span><span>칼</span></div><div class="st" style="gap:4px;font-size:13px"><b>담기</b><span>접시</span><span>컵</span></div><div class="st" style="gap:4px;font-size:13px"><b>정리</b><span>선반</span><span>통</span></div></div></div>
  - kind: bad
    cap: "옆으로 옆으로 이어지는 메뉴. 마우스가 조금만 벗어나면 모두 닫힌다."
    html: |
      <div class="wn"><div class="hd" style="font-size:13.5px"><b>부엌 ▾</b></div><div style="position:relative;font-size:13px;height:150px"><div class="cd" style="position:absolute;left:8px;top:4px;width:80px;padding:8px">조리 ›</div><div class="cd" style="position:absolute;left:84px;top:22px;width:80px;padding:8px">냄비 ›</div><div class="cd" style="position:absolute;left:160px;top:42px;width:80px;padding:8px">무쇠 ›</div></div></div>
---

## 이렇게 쓴다

- 하위 항목이 **수십 개인 넓은 사이트**에. 쇼핑몰, 대학, 공공 기관.
- 두세 칸으로 나누고 칸마다 제목을 단다. 하위의 하위까지 펼치지 않는다.
- 마우스로 연다면 0.5초쯤 머문 뒤에, 벗어나도 잠깐 기다렸다 닫는다. 비스듬히 움직이는 길이 끊기지 않게.
- **눌러서 여는 방식**이 더 확실하다. 휴대폰과 키보드에서도 똑같다.
- 그림은 고르는 데 도움이 될 때만.

## 흔한 실수

- 화면을 다 덮어 어디에 있었는지 잊는다.
- 키보드로는 열 수 없거나, 닫으려면 서른 번 Tab을 눌러야 한다. Esc로 닫히게 한다.
- 휴대폰에서도 같은 판을 욱여넣는다. 한 단계씩 들어가는 목록으로 바꾼다.

## 코드

```html
<button type="button" aria-expanded="true" aria-controls="m-kitchen">부엌</button>
<div id="m-kitchen"><h2>조리</h2><ul>…</ul></div>
```
