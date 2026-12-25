---
name: "하단 탭 바"
en: "Tab bar"
category: "내비게이션"
scope: 8
use_when: "모바일 앱의 최상위 목적지 3–5곳을 늘 보이게, 엄지가 닿는 곳에 둘 때."
avoid_when: "목적지가 6곳 이상(\"더 보기\"에 묻힌다), 화면 안의 행동(글쓰기 같은 행동은 버튼으로)."
fits: "3–5곳"
confused_with: "탭: 탭 바는 앱 전체를 오가고 각 탭이 자기 위치를 기억한다. 아이콘엔 라벨을 같이 단다"
source: "Apple HIG Tab bars · Material Design 3 Navigation bar (3–5곳: material-components-android 문서 Navigation bar)"
refs: ["apple-hig", "material-design-3"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div><div class=\"tbar\"><span class=\"on\"><i></i>홈</span><span><i></i>검색</span><span><i></i>저장</span><span><i></i>나</span></div>"
examples:
  - kind: good
    cap: "늘 쓰는 네 곳. 엄지가 닿고, 지금 있는 곳이 채워져 있다."
    html: |
      <div class="pn" style="height:260px"><div class="hd">오늘</div><div class="bd"><div class="cd" style="padding:10px"><b>영어 단어 20개</b><small>7분</small></div><div class="cd" style="padding:10px"><b>듣기 한 편</b><small>5분</small></div></div><div class="nv"><span class="on">●<br>오늘</span><span>○<br>단어장</span><span>○<br>기록</span><span>○<br>나</span></div></div>
  - kind: bad
    cap: "여섯 칸에 \"글쓰기\"와 \"더 보기\"까지. 글자가 작아지고 행동과 장소가 섞였다."
    html: |
      <div class="pn" style="height:260px"><div class="hd">오늘</div><div class="bd"><i class="bar"></i></div><div class="nv" style="font-size:9px"><span class="on">●<br>오늘</span><span>○<br>단어장</span><span>＋<br>글쓰기</span><span>○<br>기록</span><span>○<br>이벤트</span><span>⋯<br>더 보기</span></div></div>
---

## 이렇게 쓴다

- 앱에서 **가장 자주 오가는 3–5곳**. 어느 화면에서든 한 번에 간다.
- 아이콘과 글자를 함께. 고른 것은 채운 아이콘과 진한 글자로.
- 탭마다 **보던 자리를 기억한다.** 다른 탭에 다녀와도 그대로.
- 이미 있는 탭을 다시 누르면 그 탭의 처음으로, 맨 위로.
- 스크롤해도 보이게 두고, 키보드가 올라오면 숨긴다.

## 흔한 실수

- 가운데에 큰 만들기 버튼을 넣어 "가는 곳"과 "하는 일"이 섞인다. 자주 쓰면 괜찮지만 생김새를 확실히 다르게.
- 다른 화면으로 들어가면 탭 바가 사라졌다 나타났다 한다. 규칙을 정한다.
- 컴퓨터의 넓은 화면에서도 아래에 둔다. 옆으로 옮긴다.

## 코드

```css
.tabbar { position: fixed; inset: auto 0 0; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; padding-bottom: env(safe-area-inset-bottom); }
@media (min-width: 840px) { .tabbar { inset: 0 auto 0 0; grid-auto-flow: row; } }
```
