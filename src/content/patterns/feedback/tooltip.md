---
name: "툴팁"
en: "Tooltip"
category: "알림"
intrusiveness: 2
use_when: "용어나 숫자에 붙는 짧은 보조 설명."
avoid_when: "꼭 알아야 하는 정보. 터치 기기에선 호버가 없어요."
dismiss: "포인터가 벗어나면"
actions: "없음"
confused_with: "코치마크: 툴팁은 요청할 때, 코치마크는 먼저 띄움"
source: "인스타 릴스 '알림 9가지' · Material Design 3 Tooltips"
refs: ["material-design-3"]
mock: "<div class=\"ln d\"></div><div class=\"tip\" style=\"left:20px;top:44px\">최근 3개월 기준</div><div style=\"position:absolute;left:20px;bottom:22px;font-size:20px;font-weight:600\">24%</div>"
examples:
  - kind: good
    cap: "몰라도 쓸 수 있지만 알면 좋은 짧은 설명. 마우스를 올리거나 Tab으로 들르면 뜬다."
    html: |
      <div class="cr st" style="padding-top:30px"><div style="position:relative"><span style="position:absolute;bottom:calc(100% + 10px);left:50%;translate:-50%;background:var(--ink);color:var(--paper);padding:6px 12px;border-radius:4px;font-size:13px;white-space:nowrap">굵게 (Ctrl+B)</span><span class="b o" style="width:44px;height:44px;padding:0;font-weight:800">가</span></div></div>
  - kind: bad
    cap: "꼭 알아야 할 조건을 물음표 뒤에 숨겼다. 휴대폰에서는 볼 방법도 없다."
    html: |
      <div class="st"><div class="f"><b>쿠폰 번호 <span class="lb" style="border-radius:50%">?</span></b><i class="ph">번호 쓰기</i></div><div style="background:var(--ink);color:var(--paper);padding:10px 12px;border-radius:4px;font-size:12.5px">3만 원 이상, 11월까지, 한 사람 한 장만 쓸 수 있고 다른 할인과 함께 쓸 수 없습니다. <u>자세히 보기</u></div></div>
---

## 이렇게 쓴다

- 아이콘 버튼의 이름, 단축키, 줄임말의 풀이처럼 **한 줄이면 끝나는 것**에.
- 마우스와 **키보드 포커스** 둘 다에서 뜨게 한다. Esc로 닫힌다.
- 0.3–0.5초쯤 머문 뒤에 띄운다. 지나가기만 해도 뜨면 정신없다.
- 풍선 위로 마우스를 옮겨도 사라지지 않게 한다. 화면을 확대해 보는 사람이 읽을 수 있다.

## 흔한 실수

- 안에 링크나 버튼을 넣는다. 다가가면 사라진다. 누를 것이 있으면 팝오버로.
- 이미 화면에 있는 글자를 되풀이한다. "저장" 버튼의 툴팁이 "저장"이다.
- HTML의 `title`에 맡긴다. 키보드와 휴대폰에서는 안 보인다.

## 코드

```html
<button type="button" aria-describedby="tip-bold">가</button>
<span role="tooltip" id="tip-bold">굵게 (Ctrl+B)</span>
```
