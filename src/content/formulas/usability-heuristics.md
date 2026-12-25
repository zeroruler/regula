---
name: "사용성 휴리스틱 10가지"
order: 42
topic: "사용성과 접근성"
equation: "상태 보이기 · 현실의 말 · 되돌리기 · 일관성 · 오류 막기 · 알아보기 · 지름길 · 덜어내기 · 오류 회복 · 도움말"
meaning: "화면을 점검할 때 가장 널리 쓰는 열 가지 물음. ① 지금 상태가 보이는가 ② 사용자의 말로 쓰였는가 ③ 되돌릴 수 있는가 ④ 같은 것은 같게 했는가 ⑤ 오류를 미리 막는가 ⑥ 외우게 하지 않는가 ⑦ 익숙한 사람의 지름길이 있는가 ⑧ 군더더기가 없는가 ⑨ 오류를 알아보고 고칠 수 있는가 ⑩ 도움말이 있는가."
source: "Jakob Nielsen, 「10 Usability Heuristics for User Interface Design」 (NN/g, 1994)"
refs: ["nngroup"]
web: "시안을 놓고 열 가지를 차례로 묻는다. 규칙이 아니라 어림잡는 물음이라, 어긋난다고 다 틀린 것은 아니다."
demo: false
examples:
  - kind: show
    cap: "화면 하나에 열 가지를 물어본다. 걸리는 것부터 고친다."
    html: |
      <div class="st" style="gap:5px;font-size:12.5px"><div class="g2" style="gap:6px 14px"><span>① 지금 상태가 보이나</span><span>⑥ 외우지 않아도 되나</span><span>② 아는 말로 쓰였나</span><span>⑦ 지름길이 있나</span><span>③ 되돌릴 수 있나</span><span>⑧ 군더더기는 없나</span><span>④ 늘 같은 방식인가</span><span>⑨ 오류를 풀 수 있나</span><span>⑤ 실수를 막아 주나</span><span>⑩ 도움말이 있나</span></div></div>
  - kind: good
    cap: "실제로 점검한 모습. 어디에서 무엇이 걸렸고 얼마나 급한지 적는다."
    html: |
      <div class="st" style="gap:0;font-size:13px"><div class="li"><span><b>⑤ 예약 날짜</b><br><small>지난 날짜도 골라진다</small></span><span class="lb on">급함</span></div><div class="li"><span><b>① 결제 버튼</b><br><small>눌러도 반응이 없다</small></span><span class="lb on">급함</span></div><div class="li"><span><b>② "PG 오류"</b><br><small>손님이 모르는 말</small></span><span class="lb">고치기</span></div></div>
---

## 왜 필요한가

사용자를 부르기 전에도 스스로 찾을 수 있는 문제가 많다. 다만 "어딘가 불편하다"로는 고칠 수 없다. 열 가지 물음은 불편함에 이름을 붙여 준다.

## 점검하는 법

1. 실제로 하는 일 하나를 정한다. "방을 찾아 예약하기".
2. 혼자서 처음부터 끝까지 두 번 간다. 한 번은 흐름, 한 번은 화면 하나하나.
3. 걸리는 곳마다 **어디서, 무엇이, 몇 번**을 적는다.
4. 서너 명이 따로 한 뒤 모은다. 한 사람은 절반도 못 찾는다.
5. 급한 정도를 매기고 급한 것부터 고친다.

## 어디까지 믿을까

- 법칙이 아니라 어림잡는 기준이다. 어긴다고 꼭 틀린 것은 아니다.
- 사용자 테스트를 대신하지 않는다. 전문가가 걸린 곳과 사용자가 걸리는 곳은 다르다.
- 이 사이트의 항목들은 대부분 열 가지 가운데 하나로 이어진다. 되돌리기는 스낵바, 막아 주기는 날짜 입력, 외우지 않기는 자동완성.
