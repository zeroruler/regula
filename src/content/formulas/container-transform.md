---
name: "확대 전환"
order: 57
topic: "움직임"
equation: "카드의 상자 → 화면 전체 상자 (위치 · 크기 · 모서리를 함께)"
meaning: "누른 카드가 그대로 커지며 새 화면이 됩니다. 새 화면이 바로 그 카드에서 나왔다는 것을 보여 줘서, 닫을 때 어디로 돌아갈지도 알게 해요."
note: "UI에서: 목록의 카드 → 상세, 플로팅 버튼 → 새 글 쓰기. 커지는 동안 안의 내용은 페이드로 바꿔 끼운다."
source: "Material Design 3 Motion (easing · duration) (container transform 전환)"
refs: ["material-design-3"]
demo: true
examples:
  - kind: good
    cap: "누른 카드가 그대로 커져 상세 화면이 된다. 닫으면 그 자리로 돌아간다."
    html: |
      <div class="wn" style="min-height:220px"><div class="bd"><div class="g2"><i class="im"></i><i class="im"></i><i class="im"></i><i class="im"></i></div></div><div class="mv" style="position:absolute;inset:0;background:var(--surface);transform-origin:8% 12%;--t:scale(.42,.36);--d:600ms;--e:cubic-bezier(.2,0,0,1)"><i class="im" style="height:110px"></i><div class="bd"><h6>감자수제비</h6><p>멸치 육수에 20분</p></div></div></div>
  - kind: bad
    cap: "상관없는 화면이 가운데서 튀어나왔다. 어느 카드를 눌렀는지 잊는다."
    html: |
      <div class="wn" style="min-height:220px"><div class="bd"><div class="g2"><i class="im"></i><i class="im"></i><i class="im"></i><i class="im"></i></div></div><div class="mv" style="position:absolute;inset:0;background:var(--surface);--t:scale(0) rotate(-20deg);--d:600ms"><i class="im" style="height:110px"></i><div class="bd"><h6>감자수제비</h6><p>멸치 육수에 20분</p></div></div></div>
---

## 왜 필요한가

상자가 이어지면 두 화면이 하나로 느껴진다. "새 곳으로 갔다"가 아니라 "이것을 가까이에서 본다"가 된다. 돌아갈 자리도 눈으로 기억한다.

## 이렇게 쓴다

- 카드 → 상세, 플로팅 버튼 → 새 글 쓰기, 검색 아이콘 → 검색 화면.
- 상자의 자리, 크기, 모서리를 함께 바꾸고, 안의 내용은 중간에 짧게 흐리며 바꾼다.
- 300ms 안팎. 화면이 클수록 조금 길게.
- 닫을 때 목록이 스크롤돼 카드가 화면 밖이면 그냥 페이드로 닫는다.

## 흔한 실수

- 글자까지 늘려서 찌그러져 보인다. 상자만 늘이고 내용은 제 크기로 둔다.
- 목록과 상세의 모서리, 바탕색이 다른데 끝에서 툭 바뀐다.

## 코드

```css
/* 같은 이름을 주면 브라우저가 두 상자를 이어 준다 */
.card.selected, .detail { view-transition-name: recipe; }
@view-transition { navigation: auto; }
```
