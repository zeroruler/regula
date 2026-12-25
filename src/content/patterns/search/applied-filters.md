---
name: "적용된 필터 · 결과 수"
en: "Applied filters · Result count"
category: "찾기와 거르기"
browse: 7
use_when: "필터를 여럿 걸 수 있는 곳이라면 늘. 지금 무엇으로 걸렀는지와 결과가 몇 개인지를 결과 바로 위에 보여 주고, 하나씩(×) 또는 한꺼번에 풀 수 있게 한다."
avoid_when: "필터 영역이 화면 밖이나 다른 화면에 있는데 걸린 조건을 결과 쪽에 알리지 않을 때 — 사용자는 결과가 왜 적은지 모른다."
fits: "결과 수는 필터를 고르는 동안에도 보이게"
confused_with: "필터 칩: 필터 칩은 고르는 컨트롤이고, 적용된 필터는 이미 고른 조건을 요약해 풀게 해 준다"
source: "Kathryn Whitenton, 「Mobile Faceted Search with a Tray」 (NN/g, 2015: 필터를 고르는 동안에도 전체 결과 수가 늘 보임) · WCAG 2.2 4.1.3 Status Messages (AA)"
refs: ["nngroup", "wcag-22"]
mock: "<div class=\"sra\"><b>결과 24개</b><span>파랑 ×</span><span>M ×</span><u>모두 지우기</u></div><div class=\"srl\"><i></i><b style=\"width:48%\"></b><s></s></div><div class=\"srl\"><i></i><b style=\"width:60%\"></b><s></s></div>"
examples:
  - kind: good
    cap: "결과 위에 걸린 조건이 모두 있다. 하나씩 빼면 수가 바로 바뀐다."
    html: |
      <div class="st"><div class="sb"><b>방 48개</b><u style="font-size:13px">모두 지우기</u></div><div class="rw" style="flex-wrap:wrap;gap:7px"><span class="cp">마포구 ✕</span><span class="cp">65만 원 이하 ✕</span><span class="cp">반려동물 ✕</span></div><div class="li"><span>남향 원룸 · 23㎡</span><b>60만</b></div></div>
  - kind: bad
    cap: "결과가 둘뿐인데 까닭이 안 보인다. 지난주에 건 조건이 숨어서 남아 있다."
    html: |
      <div class="st"><div class="sb"><b>방</b><span class="b o" style="padding:5px 12px">필터</span></div><div class="li"><span>남향 원룸 · 23㎡</span><b>60만</b></div><div class="li"><span>반지하 · 19㎡</span><b>45만</b></div><small style="text-align:center">방이 이것뿐인가?</small></div>
---

## 이렇게 쓴다

- 결과 **바로 위**에 두 가지를 보인다. 몇 개인지, 무엇이 걸려 있는지.
- 조건마다 ✕로 하나씩 빼고, 둘 이상이면 "모두 지우기"를 더한다.
- 조건의 이름은 사람이 읽는 말로. "price_max=650000"이 아니라 "65만 원 이하".
- 필터 화면 안에서는 버튼에 결과 수를 보인다. "48개 보기". 0이 될 것을 미리 안다.
- 숫자가 바뀐 것을 화면 낭독기에도 알린다.

## 흔한 실수

- 휴대폰에서 필터가 다른 화면에 있는데 결과 쪽에 표시가 없다. 적어도 "필터 3"처럼 개수를 보인다.
- 다음에 왔을 때 지난 조건을 그대로 두고 말하지 않는다.
- 상위와 하위를 함께 건다. "서울"과 "마포구"가 나란히 있으면 하나는 필요 없다.
