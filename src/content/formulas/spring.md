---
name: "스프링"
order: 52
topic: "움직임"
equation: "x″ = −k·(x − 목표) − c·x′  (감쇠비 ζ ≈ 0.7–1)"
meaning: "정해진 시간 대신 용수철의 단단함(k)과 마찰(c)로 움직입니다. 살짝 넘쳤다가 자리를 잡아 손으로 만진 듯 자연스럽고, 중간에 끊겨도 지금 속도에서 이어서 움직여요."
note: "UI에서: 끌다 놓은 카드, 손가락을 따라오는 시트처럼 직접 조작과 이어지는 움직임. 감쇠비가 1이면 넘치지 않고 멈춥니다."
source: "Apple SwiftUI spring(response:dampingFraction:) 애니메이션"
refs: ["apple-hig"]
demo: true
examples:
  - kind: good
    cap: "살짝 지나쳤다 돌아와 자리 잡는다. 스위치가 손끝에 걸리는 느낌이 난다."
    html: |
      <div class="st"><small>감쇠비 0.8쯤</small><div class="trk" style="--d:900ms;--e:linear(0,.29 13%,.71 26%,.95 38%,1.03 48%,1.04 56%,1.02 70%,1)"><i class="bal"></i></div><div class="wn mv" style="min-height:90px;--t:scale(.82);--o:0;--d:700ms;--e:linear(0,.29 13%,.71 26%,.95 38%,1.03 48%,1.04 56%,1.02 70%,1)"><div class="bd cr" style="justify-content:center"><b>♥ 관심 목록에 담았어요</b></div></div></div>
  - kind: show
    cap: "손을 놓은 속도를 이어받는다. 세게 튕기면 멀리, 살살 놓으면 가까이 간다."
    html: |
      <div class="st"><small>살살 놓음</small><div class="trk" style="--d:1300ms;--e:cubic-bezier(.3,.9,.4,1)"><i class="bal"></i></div><small>세게 튕김</small><div class="trk" style="--d:600ms;--e:linear(0,.55 18%,.95 34%,1.07 46%,1.05 60%,1)"><i class="bal"></i></div></div>
---

## 왜 필요한가

시간이 정해진 곡선은 중간에 끊기면 처음부터 다시 셈해야 해서 덜컥거린다. 스프링은 지금 자리와 속도에서 목표로 당기는 힘만 셈하므로, 손으로 잡았다 놓아도 매끄럽다. 끌기와 특히 잘 맞는다.

## 이렇게 쓴다

- **끌다가 놓는 것:** 바텀시트, 스와이프 카드, 당겨서 새로고침.
- **작은 확인:** 스위치, 좋아요, 체크.
- 감쇠비 1이면 넘치지 않고, 0.8쯤이면 살짝, 0.5 아래면 출렁인다. 일하는 화면은 0.8–1.
- 스크립트 라이브러리나 앱의 기본 스프링을 쓰면 끊긴 속도까지 이어진다. CSS의 `linear()`는 모양만 흉내 낸다.

## 흔한 실수

- 큰 화면 전환에 넘침을 준다. 화면 전체가 출렁이면 어지럽다.
- 투명도와 색에 스프링을 쓴다. 넘칠 자리가 없어 차이가 없다.

## 코드

```css
.toggle-knob { transition: translate 500ms linear(0, .29 13%, .71 26%, .95 38%, 1.03 48%, 1.04 56%, 1.02 70%, 1); }
```
