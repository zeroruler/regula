---
name: "상태 태그"
en: "Status tag"
category: "화면 구성"
hide: 1
use_when: "목록의 항목이 저마다 다른 상태일 때. 배송 중, 완료. 상태를 나타내는 말로 짧게 쓴다."
avoid_when: "누를 수 있게 만들 때. 태그처럼 생긴 버튼은 헷갈린다. 모든 줄에 같은 태그가 붙을 때. 색만으로 상태를 나눌 때."
fits: "항목마다 1개"
confused_with: "필터 칩: 칩은 눌러서 거르고, 태그는 읽기만 한다"
source: "GOV.UK Design System Tag · WCAG 2.2 1.4.1 Use of Color (A)"
refs: ["gov-uk", "wcag-22"]
mock: "<div style=\"display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--rule)\"><i style=\"height:6px;width:46%;background:var(--ink-3)\"></i><b style=\"font-weight:500;padding:1px 7px;background:var(--ink);color:var(--paper)\">배송 중</b></div><div style=\"display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--rule)\"><i style=\"height:6px;width:38%;background:var(--ink-3)\"></i><b style=\"font-weight:500;padding:1px 7px;border:1px solid var(--ink-3)\">완료</b></div><div style=\"display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--rule)\"><i style=\"height:6px;width:52%;background:var(--ink-3)\"></i><b style=\"font-weight:500;padding:1px 7px;border:1px solid var(--ink-3)\">완료</b></div>"
examples:
  - kind: good
    cap: "눈여겨봐야 할 것에만 태그가 있다. 글자가 뜻을 말하고 색은 거든다."
    html: |
      <div class="st" style="gap:0"><div class="li"><span>11월 전기 요금</span><span class="lb" style="border-color:var(--error);color:var(--error);font-weight:600">늦음</span></div><div class="li"><span>11월 수도 요금</span><span class="lb">오늘까지</span></div><div class="li"><span>10월 전기 요금</span><small>냈어요</small></div></div>
  - kind: bad
    cap: "모든 줄에 알록달록한 태그. 버튼처럼 생겨서 눌러 보게 된다."
    html: |
      <div class="st" style="gap:0"><div class="li"><span>11월 전기 요금</span><span class="b" style="padding:4px 14px;background:#C2382D;border:0;color:#fff">D-3</span></div><div class="li"><span>11월 수도 요금</span><span class="b" style="padding:4px 14px;background:#2563EB;border:0;color:#fff">PND</span></div><div class="li"><span>10월 전기 요금</span><span class="b" style="padding:4px 14px;background:#1F7A4D;border:0;color:#fff">OK</span></div></div>
---

## 이렇게 쓴다

- **상태가 서로 다르고, 그 차이가 할 일을 바꿀 때**만. 늦음, 검토 중, 새 글.
- 말은 형용사나 짧은 명사로. "처리"보다 "처리 중". 줄임말과 코드는 쓰지 않는다.
- 상태의 종류를 먼저 정해 표로 만든다. 다섯을 넘으면 줄일 수 있는지 본다.
- 끝난 상태는 조용하게. 색은 손이 필요한 것에 쓴다.
- 누를 수 없으니 그림자, 진한 채움, 큰 여백을 피한다.

## 흔한 실수

- 필터 칩과 생김새가 같다. 하나는 눌리고 하나는 안 눌린다.
- 색만 다르고 글자가 없다.
- 태그가 제목보다 먼저 보인다. 오른쪽 끝이나 제목 뒤에 작게.
