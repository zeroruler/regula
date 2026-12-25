---
name: "주제와 배경"
order: 74
topic: "조형"
equation: "주제로 읽힘 ⇐ 배경과 갈라질 만큼의 비중"
meaning: "주제가 될 요소가 없으면 화면 전체가 패턴처럼 하나로 읽히고, 요소가 너무 작으면 눈은 다시 배경을 주제로 읽는다. 무엇이 주제인지는 요소 자체보다 배경과의 비율이 정한다."
source: "에이핫, 『디자인 구구단』(길벗, 2024) 2단 공간 · pp.40–50"
refs: ["design-gugudan"]
web: "사진 위 글자는 어두운 막(scrim)이나 그라데이션으로 배경과 갈라야 읽힌다. 배경 이미지가 복잡할수록 막을 진하게."
demo: false
examples:
  - kind: good
    cap: "뒤를 어둡게 눌러 상자만 떠올랐다. 지금 답할 것은 이것 하나다."
    html: |
      <div class="wn"><div class="hd">사진첩</div><div class="bd"><div class="g3"><i class="im"></i><i class="im"></i><i class="im"></i></div></div><div class="ov"><div class="dg"><h6>사진 3장을 지울까요?</h6><div class="rw" style="justify-content:flex-end"><span class="b t">취소</span><span class="b d">지우기</span></div></div></div></div>
  - kind: bad
    cap: "상자와 배경의 밝기가 같고 그림자도 없다. 사진 위에 글자가 겹친 것처럼 보인다."
    html: |
      <div class="wn"><div class="hd">사진첩</div><div class="bd"><div class="g3"><i class="im"></i><i class="im"></i><i class="im"></i></div></div><div style="position:absolute;inset:0;display:grid;place-items:center;padding:18px"><div style="width:100%;padding:18px;background:color-mix(in srgb,var(--paper) 45%,transparent)" class="st"><h6>사진 3장을 지울까요?</h6><div class="rw" style="justify-content:flex-end"><span class="b t">취소</span><span class="b t">지우기</span></div></div></div></div>
---

## 왜 필요한가

눈은 화면을 "보아야 할 것"과 "그 뒤"로 나눈다. 이 구분이 흐리면 무엇에 답해야 하는지 모른다. 창, 메뉴, 고른 항목은 모두 앞으로 나와야 하는 것들이다.

## 이렇게 쓴다

- 앞뒤를 가르는 도구는 넷이다. **밝기 차이, 그림자, 흐림, 뒤를 덮는 막.**
- 정말 멈춰야 할 때만 막을 깐다. 메뉴나 툴팁은 그림자와 테두리면 충분하다.
- 배경의 사진이나 무늬는 대비를 낮춘다. 배경이 말을 많이 하면 앞의 것이 묻힌다.
- 다크 모드에서는 그림자가 안 보이니 앞의 면을 조금 밝게 한다.

## 흔한 실수

- 막이 너무 옅다. 뒤의 버튼이 아직 눌릴 것처럼 보인다.
- 요소가 너무 작고 여백이 너무 넓다. 요소가 얼룩처럼 보인다.
