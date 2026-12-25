---
name: "네오 브루탈리즘"
order: 66
topic: "비주얼 스타일"
equation: "굵은 검은 테두리 + 흐림 없는 어긋난 그림자 + 원색 + 꾸밈없는 서체"
meaning: "매끈하고 미니멀한 화면에 대한 반발. 높은 대비, 투박한 블록, 일부러 다듬지 않은 느낌입니다. 경계가 분명해 무엇을 누를지는 오히려 잘 보여요."
note: "NN/g의 권고: 색은 2–3개, 본문은 평범한 서체, 굵은 테두리 주위엔 넉넉한 여백, 누를 수 있는 것엔 호버 반응. AI에게: \"neo-brutalism, thick black borders, hard offset shadows, flat bright colors, bold type\""
source: "Hayat Sheikh, 「Neobrutalism: Definition and Best Practices」 (NN/g, 2025)"
refs: ["nngroup"]
demo: true
examples:
  - kind: show
    cap: "굵은 검은 테두리와 어긋난 그림자. 누르면 그림자 쪽으로 툭 들어간다."
    html: |
      <div style="background:#FFF3C4;color:#111;padding:22px" class="st"><div style="background:#fff;border:3px solid #111;box-shadow:6px 6px 0 #111;padding:16px" class="st"><b style="font-size:20px">헌책 장터</b><p style="color:#111">토요일 11시, 주차장에서.</p><span style="align-self:flex-start;background:#FF6B4A;border:3px solid #111;box-shadow:3px 3px 0 #111;padding:8px 16px;font-weight:700">자리 신청</span></div></div>
  - kind: bad
    cap: "모든 것이 굵고 원색이다. 소리 지르는 사람만 있는 방 같다."
    html: |
      <div style="background:#4AFF6B;color:#111;padding:14px" class="st"><div style="background:#FF4AD8;border:4px solid #111;box-shadow:7px 7px 0 #111;padding:10px;font-weight:900">헌책 장터</div><div style="background:#4AC7FF;border:4px solid #111;box-shadow:7px 7px 0 #111;padding:10px;font-weight:900">토요일 11시</div><div style="background:#FFE14A;border:4px solid #111;box-shadow:7px 7px 0 #111;padding:10px;font-weight:900">자리 신청</div></div>
---

## 언제 어울리나

축제, 독립 잡지, 개인 사이트, 젊은 도구 서비스처럼 **개성이 먼저**인 곳. 테두리가 분명해서 뜻밖에 쓰기 쉽기도 하다. 칸은 칸으로, 버튼은 버튼으로 보인다.

## 만드는 법

- 테두리 굵기를 하나로 정한다(2px 또는 3px). 그림자는 흐림 없이 한 방향으로.
- 강한 색은 한 화면에 한둘, 나머지는 흰색과 옅은 바탕.
- 서체는 꾸밈없이 굵은 고딕. 크기 차이를 크게 준다.
- 누를 때 그림자만큼 옮기면 손맛이 생긴다.

## 조심할 것

- 긴 글이나 표가 많은 화면에서는 테두리가 소음이 된다. 껍데기에만 쓰고 안은 조용하게.
- 다크 모드에서는 검은 테두리와 그림자가 사라진다. 밝은 선으로 바꾼다.

## 코드

```css
.brut { border: 3px solid #111; box-shadow: 4px 4px 0 #111; transition: translate .08s, box-shadow .08s; }
.brut:active { translate: 4px 4px; box-shadow: 0 0 0 #111; }
```
