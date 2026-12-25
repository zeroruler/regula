---
name: "체크박스"
en: "Checkbox"
category: "입력"
effort: 2
use_when: "서로 독립된 항목을 여러 개 고를 때. 약관 동의처럼 하나만 켜고 끌 때."
avoid_when: "하나만 골라야 하는 선택지. 그때는 라디오 버튼."
fits: "0개 이상 · 항목 10개 안쪽(어림)"
confused_with: "라디오 버튼: 체크박스는 여럿을 고르고, 라디오는 하나만 고른다. 모양(네모/동그라미)이 그 약속이다"
source: "Jakob Nielsen, 「Checkboxes vs. Radio Buttons」 (NN/g, 2004) · GOV.UK Design System Checkboxes"
refs: ["nngroup", "gov-uk"]
mock: "<div class=\"frow\"><i class=\"cb on\">✓</i><b></b></div><div class=\"frow\"><i class=\"cb\"></i><b style=\"width:46%\"></b></div><div class=\"frow\"><i class=\"cb on\">✓</i><b style=\"width:58%\"></b></div>"
examples:
  - kind: good
    cap: "여럿을 고른다. 칸과 글자가 함께 눌리고, 몇 개를 골랐는지 보인다."
    html: |
      <div class="st"><b>어떤 소식을 받을까요?</b><small>원하는 만큼 고르세요</small><div class="rw"><i style="width:20px;height:20px;background:var(--ink);color:var(--paper);display:grid;place-items:center;font-style:normal;font-size:13px;border-radius:3px">✓</i>새 강의</div><div class="rw"><i style="width:20px;height:20px;border:2px solid var(--ink-3);border-radius:3px"></i>할인</div><div class="rw"><i style="width:20px;height:20px;background:var(--ink);color:var(--paper);display:grid;place-items:center;font-style:normal;font-size:13px;border-radius:3px">✓</i>숙제 마감</div></div>
  - kind: bad
    cap: "부정문에 미리 체크. \"받지 않지 않겠다\"가 된다."
    html: |
      <div class="st"><div class="rw" style="align-items:flex-start"><i style="flex:none;width:20px;height:20px;background:var(--ink);color:var(--paper);display:grid;place-items:center;font-style:normal;font-size:13px;border-radius:3px">✓</i><span>소식을 받지 않으려면 체크를 풀지 마세요</span></div></div>
---

## 이렇게 쓴다

- **0개, 1개, 여러 개**가 모두 답이 될 때. 하나만 골라야 하면 라디오.
- 한 줄에 하나씩, 세로로 놓는다. 가로로 늘어놓으면 어느 글자가 어느 칸의 것인지 헷갈린다.
- 이름은 긍정문으로. "소식 받기".
- 묶음에는 제목을 달고, 몇 개까지 고를 수 있는지 먼저 말한다.
- 목록이 길면 "모두 고르기"를 두고, 일부만 골랐을 때는 가로줄(－)로 보인다.

## 흔한 실수

- 칸만 눌리고 글자는 안 눌린다. `<label>`로 감싼다.
- 필수 약관과 선택 약관을 "모두 동의" 하나로 뭉친다. 선택은 따로 보이게 한다.
- 원하지도 않는 것을 미리 체크해 둔다.

## 코드

```html
<fieldset>
  <legend>어떤 소식을 받을까요?</legend>
  <label><input type="checkbox" name="news" value="class"> 새 강의</label>
  <label><input type="checkbox" name="news" value="sale"> 할인</label>
</fieldset>
```
