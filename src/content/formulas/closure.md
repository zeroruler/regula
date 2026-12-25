---
name: "폐합"
order: 22
topic: "게슈탈트"
equation: "끊긴 윤곽 → 닫힌 도형으로 채워 봄"
meaning: "윤곽에 빈틈이 있어도 형태를 결정하는 부분(모서리 등)이 남아 있으면 닫힌 도형으로 읽는다. 아이콘과 점선 영역을 덜 그려도 되는 근거."
source: "Max Wertheimer, Psychologische Forschung 4 (1923) · Kurt Koffka, 『Principles of Gestalt Psychology』 (1935)"
refs: []
demo: true
examples:
  - kind: show
    cap: "세 조각만 있어도 원으로, 귀퉁이만 있어도 상자로 읽힌다."
    html: |
      <div class="rw" style="justify-content:space-around"><svg viewBox="0 0 90 90" style="width:90px"><circle cx="45" cy="45" r="34" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="52 19.2"/></svg><svg viewBox="0 0 90 90" style="width:90px"><path d="M10 28V10H28M62 10H80V28M80 62V80H62M28 80H10V62" fill="none" stroke="currentColor" stroke-width="6"/></svg></div>
  - kind: good
    cap: "점선 테두리만으로 \"여기에 놓는 자리\"가 된다. 다 그리지 않아서 비어 있음도 함께 전한다."
    html: |
      <div style="border:2px dashed var(--ink-3);padding:28px 14px;text-align:center" class="st"><b>사진을 여기에 놓으세요</b><small>또는 눌러서 고르기</small></div>
---

## 왜 필요한가

눈은 빈틈을 메운다. 그래서 다 그리지 않아도 되고, 덜 그릴수록 작은 크기에서 또렷하다. 다만 메울 실마리는 남겨야 한다. 귀퉁이나 휘는 방향처럼 모양을 정하는 부분이 그 실마리다.

## 이렇게 쓴다

- **아이콘:** 24px 안에서는 겹치는 선을 끊어 틈을 준다. 획이 붙지 않아 잘 읽힌다.
- **스캔 화면:** 네 귀퉁이만 그려도 맞춰야 할 틀이 보인다.
- **불러오는 중:** 도는 원호는 원의 일부라서 "아직 다 안 됨"을 말한다.
- **사진 자르기:** 얼굴의 가장자리가 조금 잘려도 얼굴로 읽힌다.

## 흔한 실수

- 귀퉁이를 비우고 변만 남긴다. 선 네 개로 보일 뿐 상자가 되지 않는다.
- 중요한 글자를 멋으로 끊는다. 글자는 짐작이 틀릴 수 있다.
