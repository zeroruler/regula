---
name: "자동완성 입력"
en: "Combobox"
category: "입력"
effort: 6
use_when: "선택지가 아주 많을 때. 나라, 도시, 회사 이름 — 몇 글자 치면 후보가 좁혀진다."
avoid_when: "선택지가 적을 때. 무엇을 쳐야 할지 모르는 사람에게는 목록 전체를 훑을 길도 남긴다."
fits: "딱 1개 · 수십 개 이상"
confused_with: "드롭다운: 키보드로 쳐서 찾는다는 점이 다르다. 화면 낭독기 지원은 WAI-ARIA 콤보박스 패턴을 따른다"
source: "W3C WAI-ARIA Authoring Practices 「Combobox Pattern」"
refs: []
mock: "<div class=\"fld\">대한<i class=\"caret\"></i></div><div class=\"fmenu\"><span><b>대한</b>민국</span><span><b>대한</b>항공</span></div>"
examples:
  - kind: good
    cap: "두 글자만 써도 후보가 좁혀진다. 맞는 부분을 굵게, 구별할 말을 옆에."
    html: |
      <div class="st"><div class="f"><b>학교</b><i style="border-color:var(--ink)">한빛|</i></div><div class="cd" style="padding:6px 0;gap:0;box-shadow:0 8px 18px #0002"><span style="padding:7px 12px;background:var(--paper)"><b>한빛</b>초등학교 <small>강원 원주</small></span><span style="padding:7px 12px"><b>한빛</b>중학교 <small>경기 파주</small></span><span style="padding:7px 12px"><b>한빛</b>고등학교 <small>전남 담양</small></span></div></div>
  - kind: bad
    cap: "목록에 없으면 막다른 길. 직접 쓰지도 못하고 까닭도 없다."
    html: |
      <div class="st"><div class="f"><b>학교</b><i style="border-color:var(--ink)">하늘빛 대안학교|</i></div><div class="cd" style="padding:12px"><small>결과 없음</small></div></div>
---

## 이렇게 쓴다

- 선택지가 **수십 개 이상**이고, 사람이 이름의 일부를 알 때. 학교, 나라, 역, 병원.
- 앞글자만이 아니라 **중간 글자**로도 찾게 한다. "서울역"을 "역"으로도.
- 초성, 영어 이름, 옛 이름으로도 걸리게 하면 훨씬 편하다.
- 후보는 여섯에서 여덟 줄. 같은 이름은 지역으로 구별해 준다.
- 없을 때의 길을 만든다. "찾는 학교가 없어요 → 직접 쓰기".

## 흔한 실수

- 한 글자 칠 때마다 서버에 묻고, 늦게 온 답이 새 답을 덮는다. 0.2–0.3초 기다렸다 묻고 옛 답은 버린다.
- 칸을 벗어나면 쓴 것이 지워진다.
- 화살표와 Enter로 고를 수 없다.

## 코드

```html
<label for="school">학교</label>
<input id="school" role="combobox" aria-expanded="true" aria-controls="list" aria-activedescendant="o1" autocomplete="off">
<ul id="list" role="listbox"><li id="o1" role="option" aria-selected="true">한빛초등학교</li></ul>
```
