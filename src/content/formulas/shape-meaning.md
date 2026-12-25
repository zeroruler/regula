---
name: "원 · 삼각형 · 사각형"
order: 82
topic: "조형"
equation: "원 = 조화·보호 · 삼각형 = 방향·에너지 · 사각형 = 안정·신뢰"
meaning: "기본 도형 셋은 저마다 다른 인상을 준다. 삼각형은 놓는 방향에 따라 성장(위로)·안정(밑변이 바닥)·긴장(거꾸로)으로 표정이 바뀐다. 기하학적 형태는 정확하지만 딱딱하고, 유기적 형태는 부드럽지만 전달력이 약하다 — 유기적 그림을 원·사각 틀에 담으면 둘을 함께 얻는다."
source: "에이핫, 『디자인 구구단』(길벗, 2024) 6단 형과 형태 · pp.120–131"
refs: ["design-gugudan"]
note: "형(shape)은 2D 윤곽, 형태(form)는 빛·그림자·질감·원근으로 입체감이 생긴 3D."
web: "모서리 반경이 인상을 바꾼다. 둥글수록 친근하고 각질수록 단단해 보인다 — 버튼·카드·입력칸의 반경은 한 값으로 맞춘다."
demo: false
examples:
  - kind: show
    cap: "같은 내용도 모서리와 도형에 따라 인상이 바뀐다."
    html: |
      <div class="g3" style="font-size:12.5px;text-align:center"><div class="st cr"><span class="b" style="border-radius:99px">시작</span><i style="width:44px;height:44px;border-radius:50%;background:var(--ink)"></i><small>부드러움 · 친근함</small></div><div class="st cr"><span class="b" style="border-radius:0">시작</span><i style="width:44px;height:44px;background:var(--ink)"></i><small>단단함 · 믿음</small></div><div class="st cr"><span class="b" style="border-radius:0;clip-path:polygon(0 0,86% 0,100% 50%,86% 100%,0 100%);padding-right:24px">시작</span><svg viewBox="0 0 44 44" style="width:44px"><path d="M22 2L43 42H1Z" fill="currentColor"/></svg><small>방향 · 힘</small></div></div>
  - kind: bad
    cap: "둥근 버튼, 각진 카드, 뾰족한 배지가 한 화면에. 성격이 셋이다."
    html: |
      <div class="cd" style="border-radius:0"><div class="sb"><b>어린이 치과</b><span style="background:var(--ink);color:var(--paper);font-size:12px;padding:4px 14px;clip-path:polygon(12% 0,100% 0,88% 100%,0 100%)">신규</span></div><div class="f"><i style="border-radius:14px 2px 14px 2px">날짜 고르기</i></div><span class="b w" style="border-radius:99px">예약</span></div>
---

## 왜 필요한가

도형의 인상은 말보다 먼저 온다. 둥근 버튼은 말랑하고, 각진 상자는 단단하며, 뾰족한 것은 어디론가 향한다. 서비스의 말투와 도형의 말투가 다르면 어딘가 어색하다.

## 이렇게 쓴다

- 모서리 반지름을 **두세 단계**로 정한다. 작은 것(칩, 입력칸), 큰 것(카드, 모달), 완전히 둥근 것.
- 성격을 한마디로 정하고 거기에 맞춘다. 은행은 0–8px, 아이 서비스는 16px 이상처럼.
- 삼각형은 방향이 있는 곳에만 쓴다. 재생, 펼치기, 다음.

## 흔한 실수

- 도형의 뜻을 절대적이라고 믿는다. 문화와 맥락에 따라 다르고, 둥글다고 저절로 친절해지지는 않는다.
- 요소마다 반지름을 다르게 준다. 고른 까닭을 말할 수 없으면 통일한다.

## 코드

```css
:root { --r-s: 4px; --r-m: 10px; --r-full: 999px; }
```
