---
name: "필터 칩"
en: "Filter chips"
category: "찾기와 거르기"
browse: 6
use_when: "자주 쓰는 조건 몇 개를 결과 바로 위에서 한 번에 켜고 끌 때. 무료 배송 · 오늘 도착 · 할인 중처럼 켜짐/꺼짐 하나로 끝나는 조건."
avoid_when: "조건 종류가 많고 값이 여럿일 때(패싯 필터). 칩이 한 줄을 넘어 결과를 밀어낼 때."
fits: "조건 몇 개 · 켜짐은 체크 표시와 채움으로"
confused_with: "태그 · 배지: 필터 칩은 눌러서 결과를 거르는 컨트롤이고, 태그는 항목에 붙은 설명이다. 실행 칩(assist chip)은 거르지 않고 동작을 한다"
source: "Material Design (material-components-android Chip 문서: filter chip은 태그나 짧은 말로 내용을 거르고, 토글 버튼 · 체크박스의 대안) · Apple HIG Search fields(scope bar · token)"
refs: ["material-design-3", "apple-hig"]
mock: "<div class=\"srchips\"><span class=\"on\">✓ 무료 배송</span><span>오늘 도착</span><span>할인</span></div><div class=\"srl\"><i></i><b style=\"width:54%\"></b><s></s></div><div class=\"srl\"><i></i><b style=\"width:42%\"></b><s></s></div>"
examples:
  - kind: good
    cap: "많이 쓰는 조건을 한 번에 켜고 끈다. 켜진 것은 채우고 체크를 붙였다."
    html: |
      <div class="st"><div class="rw" style="flex-wrap:wrap;gap:7px"><span class="cp on">✓ 지금 열림</span><span class="cp">주차 됨</span><span class="cp on">✓ 1km 안</span><span class="cp">24시간</span></div><small>약국 3곳</small><div class="li"><span>새봄약국</span><small>120m</small></div><div class="li"><span>온누리약국</span><small>300m</small></div></div>
  - kind: bad
    cap: "칩이 세 줄. 결과는 화면 아래로 밀려났고 무엇이 켜졌는지도 흐릿하다."
    html: |
      <div class="rw" style="flex-wrap:wrap;gap:6px"><span class="cp">내과</span><span class="cp" style="background:var(--paper)">외과</span><span class="cp">피부과</span><span class="cp">이비인후과</span><span class="cp">안과</span><span class="cp" style="background:var(--paper)">치과</span><span class="cp">한의원</span><span class="cp">소아과</span><span class="cp">산부인과</span><span class="cp">정형외과</span><span class="cp">신경과</span><span class="cp">비뇨기과</span></div>
---

## 이렇게 쓴다

- **자주 쓰는 조건 서너에서 여섯 개**를 결과 바로 위에. 누르면 바로 걸러진다.
- 켜짐은 채움 + 체크 표시. 색만으로 보이지 않는다.
- 넘치면 줄을 바꾸지 말고 옆으로 밀게 한다. 마지막 칩이 잘려 보이게.
- 켜진 칩을 앞으로 모으면 찾기 쉽다. 다만 누르는 순간 자리가 바뀌면 놀라니 다음에 열 때 옮긴다.
- 조건이 더 있으면 맨 앞에 "필터" 칩을 두어 전체 화면을 연다.

## 흔한 실수

- 하나만 고를 수 있는 칩과 여럿 고를 수 있는 칩이 똑같이 생겼다.
- 눌렀는데 아무 일이 없고 "적용"을 또 눌러야 한다.
- 결과가 0이 되는 칩을 그대로 둔다. 흐리게 하거나 개수를 함께 보인다.

## 코드

```html
<button type="button" class="chip" aria-pressed="true"><span aria-hidden="true">✓</span> 지금 열림</button>
```
