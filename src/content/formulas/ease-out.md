---
name: "이즈 아웃"
order: 51
topic: "움직임"
equation: "cubic-bezier(0, 0, 0.58, 1) — 처음엔 빠르게, 끝에서 느리게"
meaning: "빠르게 출발해 부드럽게 멈춥니다. 화면 안으로 들어오는 것에 맞아요 — 바로 반응한 것처럼 보이고, 도착 자리를 눈으로 따라갈 시간이 생깁니다. UI에서 가장 자주 쓰는 곡선."
note: "UI에서: 열리는 메뉴, 올라오는 시트, 나타나는 카드. 들어오고 나가는 둘 다면 ease-in-out. Material 3 토큰으로는 standard-decelerate cubic-bezier(0, 0, 0, 1), 강조할 때 emphasized-decelerate cubic-bezier(0.05, 0.7, 0.1, 1)."
source: "W3C CSS Easing Functions Level 1 (ease-out 키워드) · Material 3 토큰 md.sys.motion (material-web 저장소 tokens/versions/v0_192)"
refs: ["material-design-3"]
demo: true
examples:
  - kind: good
    cap: "들어올 때. 누르자마자 튀어나오고 부드럽게 멈춘다. 기다린 느낌이 없다."
    html: |
      <div class="wn" style="min-height:190px"><div class="hd">장보기</div><div class="bd"><i class="bar"></i><i class="bar" style="width:60%"></i></div><div class="sh mv" style="--t:translateY(110%);--d:500ms;--e:cubic-bezier(0,0,.2,1)"><b>무엇을 더할까요?</b><span class="b w">우유</span></div></div>
  - kind: show
    cap: "같은 거리, 같은 시간. 위는 처음에 거의 다 가고, 아래는 고르게 간다."
    html: |
      <div class="st"><small>ease-out</small><div class="trk" style="--d:1000ms;--e:cubic-bezier(0,0,.2,1)"><i class="bal"></i></div><small>linear</small><div class="trk" style="--d:1000ms;--e:linear"><i class="bal" style="opacity:.4"></i></div></div>
---

## 왜 필요한가

누른 뒤 첫 순간에 많이 움직이면 "알아들었다"는 대답이 된다. 끝에서 느려지면 어디에 도착하는지 눈이 따라잡는다. 같은 300ms라도 빠르게 느껴지는 까닭이다.

## 이렇게 쓴다

- 메뉴, 시트, 모달, 토스트, 새로 생긴 줄처럼 **나타나는 것**에 쓴다.
- 작은 것은 150–200ms, 화면을 덮는 큰 것은 250–350ms에서 시작한다.
- CSS의 `ease-out`은 꽤 순하다. 더 또렷하게 하려면 `cubic-bezier(0, 0, .2, 1)`처럼 끝을 더 늘인다.
- 헷갈리면 일단 ease-out. 화면에서는 가장 틀릴 일이 적다.

## 흔한 실수

- 시간을 길게 잡는다. 500ms가 넘으면 세 번째부터 답답하다.
- `transition: all`을 쓴다. 뜻하지 않은 속성까지 움직이고 느려진다. 바꿀 것만 적는다.

## 코드

```css
.menu { transition: transform 180ms cubic-bezier(0, 0, .2, 1), opacity 180ms; }
```
