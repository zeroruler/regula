---
name: "아름답다"
order: 29
topic: "좋은 디자인"
equation: "정렬 · 간격 · 글자 크기가 규칙대로인가?"
meaning: "매일 쓰는 것의 생김새는 쓰는 사람의 기분에 닿는다. 잘 만들어진 것만 아름다울 수 있다 — UI에서는 규칙을 지킨 정렬과 리듬이 그 바탕이다."
source: "Dieter Rams, 좋은 디자인 10원칙 · Vitsœ (질문은 Regula의 해석)"
refs: ["rams-good-design"]
demo: true
examples:
  - kind: good
    cap: "꾸민 것이 없다. 줄, 간격, 글자 크기만 맞췄다."
    html: |
      <div class="cd" style="gap:14px;padding:20px"><div class="st" style="gap:3px"><h5>주간 식단</h5><small>12월 1일 – 7일</small></div><div class="st" style="gap:8px"><div class="sb"><span>월</span><span>콩나물밥</span></div><div class="sb"><span>화</span><span>된장찌개</span></div><div class="sb"><span>수</span><span>잔치국수</span></div></div></div>
  - kind: bad
    cap: "장식은 많은데 줄이 안 맞는다. 정성은 보이지만 읽기 싫다."
    html: |
      <div class="cd" style="gap:6px;padding:14px;border:3px double var(--ink);border-radius:20px"><div style="text-align:center;font-size:21px;font-style:italic;font-weight:800">✿ 주간 식단 ✿</div><small style="text-align:right">12월 1일 – 7일</small><div class="rw" style="gap:26px"><b>월</b><i>콩나물밥</i></div><div class="rw" style="gap:8px;padding-left:16px"><u>화</u><b style="font-size:17px">된장찌개</b></div><div style="text-align:center">수 ♥ 잔치국수</div></div>
---

## 화면에서는

아름다움은 마지막에 바르는 것이 아니라 **지킨 규칙이 드러나는 것**이다. 줄이 맞고, 간격이 고르고, 글자 크기에 까닭이 있으면 꾸미지 않아도 좋아 보인다. 날마다 쓰는 화면일수록 그렇다.

## 물어볼 것

- 세로로 선을 그으면 몇 줄인가?
- 간격이 정해 둔 단계에 들어 있나?
- 크기, 굵기, 색이 저마다 하는 일이 있나?

## 순서

1. 회색만으로 만든다. 여기서 보기 좋으면 뼈대가 됐다.
2. 색을 하나 더한다. 눌러야 할 것에.
3. 그래도 심심하면 사진이나 서체에서 표정을 찾는다. 장식을 더하기 전에.

## 흔한 실수

- 유행하는 스타일로 덮는다. 줄이 안 맞는 화면은 유리를 씌워도 안 맞는다.
- 시안에서만 아름답다. 진짜 글과 진짜 사진을 넣어 본다.
