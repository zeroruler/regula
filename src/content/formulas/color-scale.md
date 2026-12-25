---
name: "색 단계"
order: 22
topic: "색"
equation: "1–2 바탕 · 3–5 부품 면 · 6–8 선 · 9–10 채운 면 · 11–12 글자"
meaning: "한 색을 밝기 단계로 펼쳐 놓고, 단계마다 쓰임을 정해 둔다. Radix Colors는 12단계에 바탕부터 글자까지 자리를 하나씩 맡긴다. 새 색이 필요할 때마다 고르지 않고 단계에서 꺼낸다."
source: "Radix Colors, 「Understanding the scale」"
refs: []
web: "회색 하나와 강조색 하나만 단계로 펼쳐도 대부분의 화면이 된다. 단계 값은 자료실의 색 견본에서 볼 수 있다."
demo: false
examples:
  - kind: show
    cap: "파랑 하나를 12단계로 펼치고 자리마다 일을 맡겼다."
    html: |
      <div class="st"><div style="display:grid;grid-template-columns:repeat(12,1fr)"><i style="height:44px;background:oklch(.99 .005 255)"></i><i style="height:44px;background:oklch(.975 .013 255)"></i><i style="height:44px;background:oklch(.95 .03 255)"></i><i style="height:44px;background:oklch(.92 .05 255)"></i><i style="height:44px;background:oklch(.88 .065 255)"></i><i style="height:44px;background:oklch(.83 .08 255)"></i><i style="height:44px;background:oklch(.77 .1 255)"></i><i style="height:44px;background:oklch(.7 .125 255)"></i><i style="height:44px;background:oklch(.58 .19 258)"></i><i style="height:44px;background:oklch(.54 .19 258)"></i><i style="height:44px;background:oklch(.49 .16 258)"></i><i style="height:44px;background:oklch(.3 .08 258)"></i></div><div class="sb" style="font-size:12px;color:var(--ink-3)"><span>1–2 바탕</span><span>3–5 면</span><span>6–8 선</span><span>9–10 버튼</span><span>11–12 글자</span></div></div>
  - kind: good
    cap: "그 단계로 만든 알림 상자. 바탕 3, 선 6, 글자 11 · 12, 버튼 9."
    html: |
      <div style="background:oklch(.95 .03 255);border:1px solid oklch(.83 .08 255);color:oklch(.3 .08 258);padding:16px;border-radius:6px" class="st"><b>새 버전이 나왔어요</b><p style="color:oklch(.45 .16 258)">저장하지 않은 글은 그대로 남아요.</p><span class="b" style="background:oklch(.54 .19 258);border:0;color:#fff;align-self:flex-start">새로 고침</span></div>
---

## 왜 필요한가

색을 필요할 때마다 고르면 비슷한 파랑이 열 가지쯤 쌓인다. 한 번 펼쳐 놓고 자리마다 일을 정해 두면 고민이 "몇 번이냐"로 줄고, 다른 색(초록, 빨강)도 같은 번호로 바꿔 끼울 수 있다.

## 이렇게 쓴다

- **밝은 쪽은 촘촘하게.** 바탕, 마우스 올림, 눌림처럼 옅은 면이 여러 개 필요하다.
- **9번쯤이 가장 진한 자리.** 브랜드 색을 여기에 놓고 양쪽으로 펼친다.
- **글자 단계는 대비로 정한다.** 1–2번 바탕 위에서 4.5 : 1을 넘는지 재서 고른다.
- 회색도 같은 방식으로 한 벌 만든다. 화면의 대부분은 회색이 맡는다.

## 흔한 실수

- 번호를 보고 아무 데나 쓴다. 3번은 면, 6번은 선이라는 약속이 있어야 화면이 고르다.
- 검정과 흰색을 섞어 만든다. 중간이 탁해지기 쉬우니 밝기와 채도를 함께 조정한다.
