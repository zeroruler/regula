---
name: "숫자 스테퍼"
en: "Input stepper"
category: "입력"
effort: 3
use_when: "기본값에서 한두 번만 바꾸면 되는 작은 수. 인원, 수량. 화면 키보드를 띄우지 않아도 된다."
avoid_when: "값의 폭이 넓을 때(나이, 금액). 수십 번 눌러야 한다. 가운데 숫자를 직접 고칠 수도 있게 둔다."
fits: "기본값에서 ±몇"
confused_with: "슬라이더: 스테퍼는 정확한 작은 수, 슬라이더는 어림잡는 넓은 범위"
source: "「Design Guidelines for Input Steppers」 (NN/g, 2018)"
refs: ["nngroup"]
mock: "<b class=\"flab\" style=\"width:24%\"></b><div style=\"display:inline-grid;grid-template-columns:32px 44px 32px;border:1.5px solid var(--ink);text-align:center;line-height:30px;background:var(--surface);font-size:14px\"><span style=\"border-right:1px solid var(--rule)\">−</span><b>2</b><span style=\"border-left:1px solid var(--rule)\">+</span></div>"
examples:
  - kind: good
    cap: "두 명에서 세 명으로. 한 번만 누르면 되고, 끝에 닿으면 버튼이 잠긴다."
    html: |
      <div class="st"><div class="sb"><span><b>어른</b><br><small>13세 이상</small></span><div class="rw"><span class="b o" style="width:42px;height:42px;padding:0;border-radius:50%">−</span><b style="width:22px;text-align:center;font-size:18px">2</b><span class="b o" style="width:42px;height:42px;padding:0;border-radius:50%">＋</span></div></div><div class="sb"><span><b>아이</b><br><small>2–12세</small></span><div class="rw"><span class="b o x" style="width:42px;height:42px;padding:0;border-radius:50%">−</span><b style="width:22px;text-align:center;font-size:18px">0</b><span class="b o" style="width:42px;height:42px;padding:0;border-radius:50%">＋</span></div></div></div>
  - kind: bad
    cap: "태어난 해를 스테퍼로. 서른 번 넘게 눌러야 하고 버튼은 손톱만 하다."
    html: |
      <div class="f"><b>태어난 해</b><i><span>2026</span><span style="font-size:8px;line-height:1">▲<br>▼</span></i></div>
---

## 이렇게 쓴다

- **처음 값에서 한두 칸** 바꾸는 것에. 인원, 수량, 방 개수.
- 처음 값은 가장 흔한 답으로 둔다. 숙소라면 2명.
- 버튼은 크게, 숫자의 양옆에. 숫자를 눌러 직접 쓸 수도 있게 한다.
- 최소와 최대에 닿으면 버튼을 잠그고, 왜 더 못 늘리는지 짧게 적는다. "한 번에 4장까지".

## 흔한 실수

- 0에서 −를 누르면 갑자기 장바구니에서 사라진다. 지우는 것이라면 아이콘을 휴지통으로 바꿔 알린다.
- 누를 때마다 화면을 새로 불러온다. 연달아 누르는 것을 모아서 한 번에 보낸다.
- 값의 폭이 넓은데 쓴다. 나이, 금액, 몸무게는 직접 쓰는 칸이 빠르다.

## 코드

```html
<label for="adult">어른</label>
<button type="button" aria-label="어른 한 명 줄이기">−</button>
<input id="adult" type="text" inputmode="numeric" value="2">
<button type="button" aria-label="어른 한 명 늘리기">＋</button>
```
