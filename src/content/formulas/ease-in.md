---
name: "이즈 인"
order: 50
topic: "움직임"
equation: "cubic-bezier(0.42, 0, 1, 1) — 처음엔 느리게, 끝에서 빠르게"
meaning: "천천히 출발해 점점 빨라집니다. 화면 밖으로 나가는 것에 맞아요 — 떠나는 물체는 가속하며 사라지니까. 들어오는 것에 쓰면 도착할 때 쾅 부딪히는 느낌이 납니다."
note: "UI에서: 닫히는 시트, 사라지는 토스트처럼 나가는 움직임. 나가는 쪽은 들어오는 쪽보다 조금 짧게. Material 3 토큰으로는 standard-accelerate cubic-bezier(0.3, 0, 1, 1), 강조할 때 emphasized-accelerate cubic-bezier(0.3, 0, 0.8, 0.15)."
source: "W3C CSS Easing Functions Level 1 (ease-in 키워드) · Material 3 토큰 md.sys.motion (material-web 저장소 tokens/versions/v0_192)"
refs: ["material-design-3"]
demo: true
examples:
  - kind: good
    cap: "닫힐 때. 천천히 떠나기 시작해 빨라지며 사라진다. 뒤돌아보지 않는 느낌이다."
    html: |
      <div class="st"><small>나가기 · ease-in 250ms (느리게 보려고 1초로 늘림)</small><div class="trk" style="--d:1000ms;--e:cubic-bezier(.42,0,1,1)"><i class="bal"></i></div><small>일정한 속도</small><div class="trk" style="--d:1000ms;--e:linear"><i class="bal" style="opacity:.4"></i></div></div>
  - kind: bad
    cap: "들어올 때 썼다. 누른 뒤 한참 꿈쩍하지 않다가 끝에서 쾅 부딪힌다."
    html: |
      <div class="wn" style="min-height:190px"><div class="hd">장보기</div><div class="bd"><i class="bar"></i><i class="bar" style="width:60%"></i></div><div class="sh mv" style="--t:translateY(110%);--d:900ms;--e:cubic-bezier(.42,0,1,1)"><b>무엇을 더할까요?</b><span class="b w">우유</span></div></div>
---

## 왜 필요한가

사라지는 것은 눈으로 끝까지 따라갈 필요가 없다. 그래서 끝에서 빨라져도 괜찮고, 오히려 미련 없이 떠나는 것처럼 보인다. 반대로 들어오는 것은 도착한 뒤에 읽어야 하므로 끝이 느려야 한다.

## 이렇게 쓴다

- 닫히는 창, 지워지는 줄, 화면 밖으로 밀려나는 알림에 쓴다.
- **나가는 시간은 들어오는 시간보다 짧게.** 300ms로 들어왔다면 200ms로 나간다.
- 완전히 사라진다면 투명도도 함께 줄인다.

## 흔한 실수

- 버튼을 누른 반응에 쓴다. 처음이 느려서 고장 난 것처럼 느껴진다.
- 화면 안에서 자리를 옮기는 것에 쓴다. 이때는 처음과 끝이 모두 부드러운 ease-in-out이 맞다.

## 코드

```css
.sheet[data-state="closing"] { transform: translateY(100%); transition: transform 200ms cubic-bezier(.42, 0, 1, 1); }
```
