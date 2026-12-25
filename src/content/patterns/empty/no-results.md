---
name: "결과 없음"
en: "No results"
category: "빈 상태"
block: 5
use_when: "검색이나 필터에 맞는 것이 없을 때. 무엇으로 찾았는지 다시 보여 주고, 조건을 넓히는 길을 준다."
avoid_when: "필터가 걸려 있는 걸 숨길 때 — 사람들은 데이터가 없다고 오해한다. 비슷한 결과를 억지로 채워 넣을 때."
fits: "조건에 맞는 게 없을 때"
confused_with: "오류: 결과 없음은 제대로 찾았는데 없는 것, 오류는 찾지 못한 것. 둘의 문구를 반드시 다르게"
source: "Nielsen Norman Group 「Designing Empty States in Complex Applications: 3 Guidelines」 (Kate Kaplan, 2021)"
refs: ["nngroup"]
mock: "<div class=\"fld\" style=\"margin-bottom:10px\">쿠키<span>✕</span></div><div class=\"emm\" style=\"padding-top:0\"><b>‘쿠키’ 결과가 없어요</b><span>더 짧은 말로 찾아보세요</span><em class=\"bm out\" style=\"position:static\">필터 지우기</em></div>"
examples:
  - kind: good
    cap: "무엇으로 찾았는지, 왜 없을 수 있는지, 다음에 할 일이 있다."
    html: |
      <div class="st"><div class="f"><i>⌕　강능 민박</i></div><b>'강능 민박'에 맞는 숙소가 없어요</b><p>혹시 <u style="font-weight:600;color:var(--ink)">강릉 민박</u>을 찾으세요?</p><div class="rw" style="flex-wrap:wrap"><small>걸린 조건</small><span class="cp">5만 원 이하 ✕</span></div></div>
  - kind: bad
    cap: "\"검색 결과가 없습니다\". 막다른 길이다."
    html: |
      <div class="cr st"><span style="font-size:34px">☹</span><b>검색 결과가 없습니다</b></div>
---

## 이렇게 쓴다

- **찾은 말을 되풀이해 준다.** 오타를 스스로 알아챈다.
- 고칠 길을 준다. 비슷한 말, 띄어쓰기, 더 넓은 분류.
- 필터가 걸려 있으면 **그것 때문**이라고 말하고 하나씩 빼게 한다. "5만 원 이하를 빼면 12곳".
- 그래도 없으면 다른 길. 인기 항목, 알림 받기, 직접 묻기.
- 찾는 칸은 그대로 두고 쓴 말도 남긴다.

## 흔한 실수

- 상관없는 것을 결과인 척 채운다. 추천이면 추천이라고 쓴다.
- 못 불러온 것을 "없음"이라고 한다. 서버 오류는 오류라고 말한다.
- 실패한 검색어를 모아 보지 않는다. 사람들이 부르는 이름과 우리가 부르는 이름이 다르다는 신호다.
