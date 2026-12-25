---
name: "라디오 버튼"
en: "Radio button"
category: "입력"
effort: 3
use_when: "서로 배타적인 선택지 2–5개를 한눈에 비교하게 할 때."
avoid_when: "선택지가 많아 화면이 길어질 때. 또 아무것도 안 고른 상태가 필요하면 처음부터 하나를 골라 두지 않는다."
fits: "딱 1개 · 2–5개(어림)"
confused_with: "드롭다운: 둘 다 하나를 고르지만, 라디오는 선택지가 다 보여서 비교가 쉽다"
source: "Jakob Nielsen, 「Checkboxes vs. Radio Buttons」 (NN/g, 2004) · GOV.UK Design System Radios"
refs: ["nngroup", "gov-uk"]
mock: "<div class=\"frow\"><i class=\"rb\"></i><b></b></div><div class=\"frow\"><i class=\"rb on\"></i><b style=\"width:40%\"></b></div><div class=\"frow\"><i class=\"rb\"></i><b style=\"width:56%\"></b></div>"
examples:
  - kind: good
    cap: "두 가지를 한눈에 견주고 하나를 고른다. 차이가 되는 말을 옆에 적었다."
    html: |
      <div class="st"><b>어떻게 받을까요?</b><div class="cd" style="border:2px solid var(--ink);flex-direction:row;padding:11px 14px"><i style="flex:none;width:20px;height:20px;border-radius:50%;border:6px solid var(--ink)"></i><span style="flex:1">집 앞 배송</span><small>내일 · 3,000원</small></div><div class="cd" style="flex-direction:row;padding:11px 14px"><i style="flex:none;width:20px;height:20px;border-radius:50%;border:2px solid var(--ink-3)"></i><span style="flex:1">편의점 찾기</span><small>모레 · 무료</small></div></div>
  - kind: bad
    cap: "두 개뿐인 답을 드롭다운에 숨겼다. 무엇이 있는지 보려면 한 번 더 눌러야 한다."
    html: |
      <div class="f"><b>어떻게 받을까요?</b><i class="ph"><span>고르세요</span><span>▾</span></i></div>
---

## 이렇게 쓴다

- **2–5개 가운데 하나**를 고를 때 가장 먼저 떠올린다. 모두 보이니 견주기 쉽다.
- 세로로 놓고, 순서는 많이 고르는 것부터 또는 작은 것부터.
- 안전하고 흔한 답이 있으면 미리 골라 둔다. 성별이나 동의처럼 사람이 정해야 하는 것은 비워 둔다.
- "해당 없음"이나 "잘 모르겠어요"가 필요한지 생각한다. 한 번 고르면 되돌려 비울 수 없다.

## 흔한 실수

- 라디오를 네모로 그린다. 네모는 여러 개, 동그라미는 하나라는 약속이 있다.
- 고르자마자 다음 화면으로 넘어간다. 화살표 키로 훑는 사람은 보기도 전에 넘어간다.
- 카드로 만들면서 동그라미를 없앤다. 무엇을 골랐는지 색으로만 알게 된다.

## 코드

```html
<fieldset>
  <legend>어떻게 받을까요?</legend>
  <label><input type="radio" name="ship" value="home" checked> 집 앞 배송</label>
  <label><input type="radio" name="ship" value="store"> 편의점 찾기</label>
</fieldset>
```
