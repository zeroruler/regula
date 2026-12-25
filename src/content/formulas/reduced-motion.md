---
name: "움직임 줄이기"
order: 92
topic: "사용성과 접근성"
equation: "@media (prefers-reduced-motion: reduce) → 큰 이동 · 확대 · 시차 끄기"
meaning: "화면 전환의 큰 이동, 시차 스크롤, 확대 애니메이션은 전정 장애가 있는 사람에게 어지럼증을 일으킨다. 운영체제에서 움직임 줄이기를 켠 사람에게는 움직임 없이 바로 바뀌거나 짧은 페이드로 대신한다."
source: "WCAG 2.2 2.3.3 Animation from Interactions (AAA) · MDN prefers-reduced-motion"
refs: ["wcag-22"]
web: "의미 있는 상태 변화(로딩 표시, 진행)는 남기고 장식적인 이동만 끈다. 5초 넘게 저절로 움직이는 것은 멈출 수단을 준다(2.2.2, A)."
demo: false
examples:
  - kind: good
    cap: "줄이기를 켠 사람에게는 제자리에서 흐리게 나타난다. 바뀐 것은 알리되 화면은 움직이지 않는다."
    html: |
      <div class="wn" style="min-height:180px"><div class="hd">설정 · 움직임 줄이기 켬</div><div class="bd"><i class="bar"></i><i class="bar" style="width:70%"></i></div><div class="sh mv" style="--o:0;--d:250ms"><b>글자 크기</b><span class="b w">크게</span></div></div>
  - kind: bad
    cap: "설정을 켰는데도 화면이 크게 확대되며 바뀐다. 어지럼증이 있는 사람은 창을 닫는다."
    html: |
      <div class="wn" style="min-height:180px"><div class="hd">설정 · 움직임 줄이기 켬</div><div class="bd mv" style="--t:scale(3.4) translateY(40px);--d:900ms"><h5>글자 크기</h5><i class="bar"></i><i class="bar" style="width:70%"></i></div></div>
---

## 왜 필요한가

어떤 사람에게 큰 움직임은 멋이 아니라 멀미다. 운영체제에 이미 그 사람이 남긴 답이 있으니, 물어보지 않고도 알 수 있다. 존중하기만 하면 된다.

## 이렇게 쓴다

- **끄는 것:** 화면 전체의 이동과 확대, 스크롤에 따라 다르게 움직이는 배경, 저절로 도는 배너, 튀는 효과.
- **남기는 것:** 짧은 페이드, 색 바뀜, 진행 표시. 무슨 일이 일어났는지는 알려야 한다.
- 움직임을 기본으로 두고 끄는 대신, **괜찮다고 한 사람에게만 더하는** 순서로 쓰면 빠뜨리지 않는다.
- 스크립트로 움직이는 것도 `matchMedia`로 확인한다.

## 흔한 실수

- 모든 전환을 0초로 만든다. 끝났다는 신호를 기다리는 스크립트가 멈출 수 있고, 갑작스러운 변화를 놓친다.
- 자동 재생 동영상을 잊는다. 움직이는 배경 영상도 멈춘 그림으로 바꾼다.

## 코드

```css
@media (prefers-reduced-motion: no-preference) {
  .sheet { transition: transform 280ms cubic-bezier(0, 0, .2, 1); }
}
@media (prefers-reduced-motion: reduce) {
  .sheet { transition: opacity 150ms; }
}
```
