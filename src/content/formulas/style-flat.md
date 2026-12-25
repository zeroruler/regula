---
name: "플랫 디자인"
order: 61
topic: "비주얼 스타일"
equation: "단색 면 + 그림자 없음 + 단순한 도형"
meaning: "깊이를 모두 걷어 낸 깨끗한 면입니다. 2012년 무렵부터 퍼졌어요. 대신 누를 수 있는 것과 아닌 것을 가르는 단서(시그니파이어)가 약해져, 버튼이 그냥 색 상자로 보이기 쉽습니다."
note: "정직하게: 살짝의 그림자와 밑줄로 단서를 되살린 \"플랫 2.0\"이 쓰기 편합니다. AI에게: \"flat design, solid colors, no shadows, simple geometric shapes\""
source: "Kate Moran, 「Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better for Users」 (NN/g, 2015)"
refs: ["nngroup"]
demo: true
examples:
  - kind: show
    cap: "그림자도 테두리도 없는 단색 면. 버튼은 색과 여백, 동사로 누를 곳임을 알린다."
    html: |
      <div style="background:#F6F7F9;color:#1F2A44;padding:18px" class="st"><div style="background:#fff;padding:16px" class="st"><div class="sb"><b>전기 요금</b><b>41,200원</b></div><small style="color:#5b667d">11월 25일까지</small><span class="b" style="background:#2457D6;border-color:#2457D6;color:#fff">지금 내기</span></div></div>
  - kind: bad
    cap: "모두 단색 네모. 제목, 안내, 버튼이 같은 모양이라 눌러 봐야 안다."
    html: |
      <div style="background:#F6F7F9;color:#fff;padding:18px;font-weight:600" class="st"><div style="background:#2457D6;padding:12px">전기 요금</div><div style="background:#1FA187;padding:12px">11월 25일까지</div><div style="background:#E0533D;padding:12px">지금 내기</div></div>
---

## 언제 어울리나

내용이 주인공인 화면, 여러 크기에서 똑같이 보여야 하는 서비스에 맞다. 만들기 쉽고 가볍고 오래간다. 지금 우리가 보는 화면의 바탕이 대부분 여기서 나왔다.

## 만드는 법

- 색 수를 줄이고 **면의 색 차이와 여백**으로 층을 만든다.
- 누를 수 있는 것에는 한 가지 색을 약속으로 준다.
- 아이콘은 단순하게, 획 굵기를 맞춘다.

## 조심할 것

- **눌리는 단서를 꼭 남긴다.** 색, 밑줄, 테두리, 화살표 가운데 하나. 마우스를 올렸을 때의 변화만으로는 휴대폰에서 알 수 없다.
- 입력칸에는 테두리나 분명한 면을 준다.
- 요즘은 필요한 곳에만 옅은 그림자를 더한 절충형이 많다. 순수한 평면을 고집할 까닭은 없다.

## 코드

```css
.button { background: #2457D6; color: #fff; padding: 10px 18px; border: 0; border-radius: 6px; }
.button:hover { background: #1C46AD; }
```
