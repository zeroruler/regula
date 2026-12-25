---
name: "세그먼트 컨트롤"
en: "Segmented control"
category: "입력"
effort: 2
use_when: "서로 가까운 보기 몇 개 가운데 하나를 고르고 바로 화면이 바뀔 때. 일 · 주 · 월, 지도 · 목록."
avoid_when: "보기가 많거나 이름이 길 때, 고른 뒤 제출해야 하는 폼에서(라디오가 맞다). 고르는 칸과 실행하는 칸을 섞지 않는다."
fits: "2–5개 · 넓은 화면 7개까지"
confused_with: "라디오 버튼: 세그먼트는 누르면 바로 바뀌고, 라디오는 골라 두었다가 제출한다"
source: "Apple HIG Segmented controls"
refs: ["apple-hig"]
mock: "<div style=\"display:grid;grid-template-columns:repeat(3,1fr);border:1.5px solid var(--ink);margin-bottom:14px;text-align:center\"><span style=\"padding:6px\">일</span><span style=\"padding:6px;background:var(--ink);color:var(--paper)\">주</span><span style=\"padding:6px\">월</span></div><div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div>"
examples:
  - kind: good
    cap: "같은 자료를 보는 단위만 바꾼다. 고르는 즉시 아래가 바뀐다."
    html: |
      <div class="st"><div style="display:grid;grid-template-columns:repeat(3,1fr);border:1.5px solid var(--ink);border-radius:6px;overflow:hidden;text-align:center"><span style="padding:8px">일</span><span style="padding:8px;background:var(--ink);color:var(--paper);font-weight:600">주</span><span style="padding:8px">월</span></div><div class="sb"><b>이번 주 걸음</b><b>41,200</b></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:60px"><i class="bar n" style="height:60%"></i><i class="bar n" style="height:80%"></i><i class="bar n" style="height:45%"></i><i class="bar n" style="height:100%"></i><i class="bar n" style="height:70%"></i><i class="bar n" style="height:30%"></i><i class="bar n" style="height:52%"></i></div></div>
  - kind: bad
    cap: "여섯 칸에 긴 이름, 게다가 \"내보내기\"는 보기가 아니라 행동이다."
    html: |
      <div style="display:grid;grid-template-columns:repeat(6,1fr);border:1.5px solid var(--ink);border-radius:6px;overflow:hidden;text-align:center;font-size:11px;word-break:break-all"><span style="padding:6px 3px">오늘 하루</span><span style="padding:6px 3px;background:var(--ink);color:var(--paper)">이번 주간</span><span style="padding:6px 3px">이번 달</span><span style="padding:6px 3px">지난 석 달</span><span style="padding:6px 3px">올해 전체</span><span style="padding:6px 3px">내보내기</span></div>
---

## 이렇게 쓴다

- **같은 내용을 다르게 볼 때:** 일 · 주 · 월, 지도 · 목록, 전체 · 안 읽음.
- 칸의 폭을 같게 한다. 이름은 한 낱말, 길이도 비슷하게.
- 늘 하나가 골라져 있다. 처음 값은 가장 많이 쓰는 것으로.
- 고른 것을 기억해 두면 다음에 다시 고르지 않아도 된다.

## 무엇과 헷갈리나

- **탭**은 다른 내용으로 옮겨 가고, 세그먼트는 같은 내용의 모양을 바꾼다.
- **라디오**는 폼 안에서 고른 뒤 제출한다.
- **필터 칩**은 여러 개를 함께 켤 수 있다.

## 흔한 실수

- 고른 칸과 아닌 칸이 옅은 회색 차이뿐이다.
- 글자와 아이콘을 섞는다. 모두 글자거나 모두 아이콘으로.

## 코드

```html
<fieldset class="seg">
  <legend class="sr-only">보는 단위</legend>
  <label><input type="radio" name="unit" value="day"><span>일</span></label>
  <label><input type="radio" name="unit" value="week" checked><span>주</span></label>
</fieldset>
```
