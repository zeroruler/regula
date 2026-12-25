---
name: "단계 표시"
en: "Stepper"
category: "로딩"
wait: 8
use_when: "여러 단계를 거치는 긴 작업이나 과정. 퍼센트는 몰라도 \"업로드 → 분석 → 정리\"처럼 지금 몇 번째 단계인지는 알 때."
avoid_when: "단계가 하나뿐이거나 단계 이름이 사용자에게 뜻이 없을 때(\"작업 2/3\"), 단계 사이를 자유롭게 오가야 할 때 — 그때는 탭."
fits: "단계 3–5개 · 긴 작업이나 여러 화면에 걸친 입력"
confused_with: "진행 막대: 진행 막대는 양을, 단계 표시는 순서와 지금 위치를 보여 준다. 끝난 단계는 체크로"
source: "IBM Carbon Progress indicator · Nielsen Norman Group 「Progress Indicators Make a Slow System Less Insufferable」"
refs: ["ibm-carbon", "nngroup"]
mock: "<div class=\"stepm\"><i class=\"done\">✓</i><b class=\"done\"></b><i class=\"on\">2</i><b></b><i>3</i></div><div class=\"stepl\"><span>업로드</span><span>분석</span><span>정리</span></div>"
examples:
  - kind: good
    cap: "세 단계 가운데 두 번째. 지난 단계로 돌아가 고칠 수 있다."
    html: |
      <div class="st"><div class="sb" style="font-size:13px"><span><b>✓</b> <u>받는 곳</u></span><i style="flex:1;height:2px;background:var(--ink)"></i><b>② 결제</b><i style="flex:1;height:2px;background:var(--rule)"></i><small>③ 확인</small></div><h6>어떻게 낼까요?</h6><div class="f"><i>카드 ▾</i></div><span class="b w">다음: 확인</span></div>
  - kind: bad
    cap: "\"4 / 9단계\"인데 이름이 없다. 다음에 무엇이 나올지, 카드가 필요한지 모른다."
    html: |
      <div class="st"><div style="display:grid;grid-template-columns:repeat(9,1fr);gap:4px"><i class="bar n"></i><i class="bar n"></i><i class="bar n"></i><i class="bar n"></i><i class="bar"></i><i class="bar"></i><i class="bar"></i><i class="bar"></i><i class="bar"></i></div><small>STEP 4 / 9</small><div class="f"><i></i></div><span class="b w">다음</span></div>
---

## 이렇게 쓴다

- **차례대로 해야 하는 긴 입력**에. 주문, 가입, 신청서.
- 단계는 셋에서 다섯. 이름은 할 일로. "정보 입력"보다 "받는 곳".
- 끝난 단계는 눌러서 돌아가고, 쓴 것은 그대로 남아 있다.
- 다음 버튼에 다음 단계의 이름을 쓰면 마음의 준비가 된다.
- 휴대폰에서는 이름을 다 늘어놓지 말고 "2 / 3 결제"만.

## 흔한 실수

- 짧은 폼을 쪼개서 단계를 만든다. 한 화면에 들어가면 한 화면이 낫다.
- 진행 막대와 헷갈린다. 컴퓨터가 하는 일은 막대, 사람이 하는 일은 단계 표시.
- 답에 따라 단계 수가 갑자기 는다. 정해지지 않았다면 "대략"이라고 말한다.

## 코드

```html
<ol class="steps">
  <li><a href="/order/address">받는 곳 <span class="sr-only">(끝남)</span></a></li>
  <li aria-current="step">결제</li>
  <li>확인</li>
</ol>
```
