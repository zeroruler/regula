---
name: "날짜 입력"
en: "Date input"
category: "입력"
effort: 6
use_when: "생일이나 발급일처럼 이미 아는 날짜는 연 · 월 · 일 칸에 직접 쓰게 한다. 예약처럼 요일과 앞뒤를 봐야 하는 가까운 날짜는 달력에서 고르게 한다."
avoid_when: "아는 날짜를 달력에서 찾게 할 때. 몇십 년을 넘겨야 한다. 달력만 두고 직접 쓰는 길을 막을 때."
fits: "아는 날짜 = 칸 3개 · 1년 안 = 달력"
confused_with: "드롭다운: 연도 목록을 굴려 찾는 것보다 네 자리를 쓰는 것이 빠르다"
source: "GOV.UK Design System Date input · GOV.UK Design System Dates · Angie Li, 「Date-Input Form Fields: UX Design Guidelines」 (NN/g, 2017)"
refs: ["gov-uk", "nngroup"]
mock: "<b class=\"flab\" style=\"width:26%\"></b><div style=\"display:flex;gap:8px\"><span style=\"display:grid;gap:3px;color:var(--ink-3)\">연<b class=\"fld\" style=\"width:52px;color:var(--ink);font-weight:400\">1996</b></span><span style=\"display:grid;gap:3px;color:var(--ink-3)\">월<b class=\"fld\" style=\"width:34px;color:var(--ink);font-weight:400\">3</b></span><span style=\"display:grid;gap:3px;color:var(--ink-3)\">일<b class=\"fld\" style=\"width:34px;color:var(--ink);font-weight:400\">27</b></span></div>"
examples:
  - kind: good
    cap: "아는 날짜는 쓰게 하고, 가까운 날짜는 달력에서 고르게 한다."
    html: |
      <div class="st"><div class="f"><b>생년월일</b><small>예: 1996 3 27</small></div><div class="rw" style="align-items:flex-end"><div class="f" style="width:70px"><small>연</small><i>1996</i></div><div class="f" style="width:48px"><small>월</small><i>3</i></div><div class="f" style="width:48px"><small>일</small><i>27</i></div></div></div>
  - kind: bad
    cap: "생일을 달력으로만. 30년 전까지 \"이전 달\"을 눌러야 한다."
    html: |
      <div class="cd"><div class="sb"><b>‹</b><b>2026년 12월</b><b>›</b></div><div style="display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:12px;gap:5px"><small>일</small><small>월</small><small>화</small><small>수</small><small>목</small><small>금</small><small>토</small><span></span><span></span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span></div></div>
---

## 이렇게 쓴다

- **이미 아는 날짜**(생일, 발급일)는 연 · 월 · 일 칸 셋. 외운 것을 그대로 치면 된다.
- **고르는 날짜**(예약, 여행)는 달력. 요일과 빈 날을 봐야 한다.
- 달력을 쓰더라도 직접 쓰는 칸을 함께 둔다.
- 예약 달력에는 못 고르는 날을 흐리게, 가격이나 남은 자리를 작게 보인다.
- "03"도 "3"도 받는다. 칸을 저절로 넘기지 않는다. 고치려 할 때 방해가 된다.

## 흔한 실수

- `type="date"` 하나로 끝낸다. 가까운 날짜에는 괜찮지만 브라우저마다 모양이 다르고 오래된 날짜에는 불편하다.
- 31일이 없는 달을 막지 않는다. "4월은 30일까지 있어요"처럼 말해 준다.
- 날짜를 03/04/05처럼 보여 준다. 나라마다 순서가 다르다. 달을 글자로 쓰면 헷갈리지 않는다.

## 코드

```html
<fieldset>
  <legend>생년월일</legend>
  <label>연 <input type="text" inputmode="numeric" autocomplete="bday-year" size="4"></label>
  <label>월 <input type="text" inputmode="numeric" autocomplete="bday-month" size="2"></label>
  <label>일 <input type="text" inputmode="numeric" autocomplete="bday-day" size="2"></label>
</fieldset>
```
