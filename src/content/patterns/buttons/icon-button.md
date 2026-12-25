---
name: "아이콘 버튼"
en: "Icon button"
category: "버튼"
emphasis: 1
use_when: "닫기, 검색, 더보기처럼 뜻이 굳은 아이콘을 툴바에 둘 때."
avoid_when: "아이콘 뜻이 모호할 때. 라벨을 붙이거나 텍스트 버튼으로 바꾼다."
per_view: "툴바 단위로 몇 개"
confused_with: "텍스트 버튼: 글자가 없으니 접근성 이름(aria-label)이 꼭 필요하고, 그림이 작아도 터치 영역은 44–48px을 지킨다"
source: "Material Design 3 Icon buttons · WCAG 2.2 4.1.2 이름·역할·값"
refs: ["material-design-3"]
mock: "<div class=\"tb\"><i class=\"ib\">✕</i><b></b><i class=\"ib\">＋</i><i class=\"ib\">⋯</i></div><div class=\"ln d\" style=\"margin-top:14px\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div>"
examples:
  - kind: good
    cap: "익숙한 아이콘 몇 개, 누르는 자리는 44px. 덜 익숙한 것은 글자와 함께."
    html: |
      <div class="wn" style="min-height:150px"><div class="hd"><span style="width:40px;height:40px;display:grid;place-items:center;font-size:20px">‹</span><span>사진</span><span class="rw" style="gap:2px"><i style="width:40px;height:40px;display:grid;place-items:center;font-style:normal;font-size:18px">⌕</i><i style="width:40px;height:40px;display:grid;place-items:center;font-style:normal;font-size:18px">⋯</i></span></div><div class="bd"><span class="b o" style="align-self:flex-start">⤴ 앨범에 옮기기</span></div></div>
  - kind: bad
    cap: "뜻 모를 아이콘 여섯 개가 다닥다닥. 하나씩 눌러 보며 알아내야 한다."
    html: |
      <div class="wn" style="min-height:150px"><div class="hd"><span>사진</span><span style="font-size:14px;letter-spacing:2px">⤴◫⟳◐✦⋯</span></div><div class="bd"><i class="bar"></i></div></div>
---

## 이렇게 쓴다

- 도구 막대, 헤더, 카드 모서리처럼 **자리가 좁고 되풀이되는 곳**에.
- 아이콘은 20–24px, 누르는 영역은 40–48px. 이웃과 겹치지 않게 벌린다.
- 이름을 꼭 준다. 화면에는 툴팁으로, 화면 낭독기에는 `aria-label`로.
- 이름은 모양이 아니라 하는 일로 짓는다. "돋보기"가 아니라 "검색".
- 넷을 넘으면 덜 쓰는 것을 ⋯ 안에 글자로 넣는다.

## 흔한 실수

- 지우기를 휴지통 아이콘 하나로 두고 바로 옆에 다른 버튼을 붙인다.
- 켜짐과 꺼짐이 색만 다르다. 채운 모양과 선 모양처럼 모양도 바꾼다.

## 코드

```html
<button type="button" class="icon-btn" aria-label="검색"><svg width="22" height="22" aria-hidden="true">…</svg></button>
```

```css
.icon-btn { width: 44px; height: 44px; display: grid; place-items: center; border: 0; background: none; border-radius: 8px; }
```
