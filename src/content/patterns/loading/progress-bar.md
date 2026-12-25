---
name: "진행 막대"
en: "Progress bar"
category: "로딩"
wait: 8
use_when: "10초 넘게 걸리고 진행률을 알 수 있는 작업. 업로드, 내보내기. 퍼센트나 남은 시간을 같이."
avoid_when: "진행률을 모르는데 가짜로 채울 때 — 99%에서 멈추면 신뢰를 잃는다. 그때는 단계 이름(\"압축하는 중\")이라도 보여 준다."
fits: "10초 이상 · 진행률을 아는 작업"
confused_with: "스피너: 진행 막대는 얼마나 남았는지 알려서 기다릴지 떠날지 정하게 해 준다"
source: "Jakob Nielsen (1993) 응답 시간 한계 10초 · Nielsen Norman Group 「Progress Indicators Make a Slow System Less Insufferable」"
refs: ["nngroup"]
mock: "<b class=\"flab\" style=\"width:40%\"></b><div class=\"pbm\"><i style=\"width:62%\"></i></div><span class=\"fcount\" style=\"text-align:left\">62% · 약 20초 남음</span>"
examples:
  - kind: good
    cap: "얼마나 됐고 얼마나 남았는지. 멈출 수도 있다."
    html: |
      <div class="cd"><div class="sb"><b>사진 128장 올리는 중</b><u>멈추기</u></div><div class="bar" style="background:linear-gradient(90deg,var(--ink) 48%,var(--rule) 0)"></div><div class="sb"><small>61장 끝남</small><small>2분쯤 남음</small></div></div>
  - kind: bad
    cap: "99%까지 단숨에 가더니 멈췄다. 이제 숫자를 아무도 믿지 않는다."
    html: |
      <div class="cd"><b>처리 중...</b><div class="bar" style="background:linear-gradient(90deg,var(--ink) 99%,var(--rule) 0)"></div><small>99%</small></div>
---

## 이렇게 쓴다

- **10초가 넘고 얼마나 됐는지 셀 수 있는 일**에. 올리기, 내려받기, 변환, 설치.
- 무엇을 하는지, 얼마나 됐는지, 얼마나 남았는지를 함께.
- 남은 시간은 어림으로. "2분쯤". 초 단위로 오르내리면 불안하다.
- 뒤로 가지 않는다. 여러 단계라면 단계마다 0으로 돌아가지 말고 전체로 셈한다.
- 멈추거나 뒤에서 계속하게 할 수 있으면 더 좋다.

## 진행률을 모를 때

- 지금 하는 일의 이름을 바꿔 보인다. "압축하는 중 → 보내는 중 → 확인하는 중".
- 가짜로 채우지 않는다.

## 흔한 실수

- 끝나자마자 사라진다. 100%와 "다 올렸어요"를 잠깐 보인다.
- 1%마다 화면 낭독기가 읽는다. 25%쯤마다, 또는 끝났을 때만.

## 코드

```html
<label for="up">사진 올리는 중</label>
<progress id="up" max="128" value="61">61 / 128</progress>
```
