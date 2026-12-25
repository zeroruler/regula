---
name: "스피너"
en: "Spinner"
category: "로딩"
wait: 3
use_when: "1–10초쯤 걸리는 부분 작업. 버튼 안, 목록 끝의 \"더 불러오기\"처럼 좁은 자리."
avoid_when: "1초도 안 걸리는 작업(번쩍였다 사라져 오히려 거슬린다), 10초 넘는 작업(멈췄는지 돌아가는지 모른다)."
fits: "1–10초 · 끝을 모르는 작업"
confused_with: "스켈레톤: 스피너는 무언가 돌아간다는 것만, 스켈레톤은 무엇이 어디에 올지까지 보여 준다"
source: "Nielsen Norman Group 「Progress Indicators Make a Slow System Less Insufferable」 · Jakob Nielsen (1993) 응답 시간 한계"
refs: ["nngroup"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div><i class=\"spinm\"></i>"
examples:
  - kind: good
    cap: "몇 초면 끝나는 작은 부분에. 무엇을 기다리는지 한마디를 붙였다."
    html: |
      <div class="cd"><b>배송 조회</b><div class="cr st" style="padding:18px 0"><span style="width:30px;height:30px;border-radius:50%;border:3px solid var(--rule);border-top-color:var(--ink)"></span><small>택배사에 묻는 중이에요</small></div></div>
  - kind: bad
    cap: "화면 전체를 덮고 말없이 돈다. 멈춘 건지 도는 건지, 얼마나 남았는지 모른다."
    html: |
      <div class="wn"><div class="hd">배송 조회</div><div class="ov"><span style="width:52px;height:52px;border-radius:50%;border:5px solid #fff5;border-top-color:#fff"></span></div></div>
---

## 기다리는 시간으로 고른다

- **1초 아래:** 아무것도 보이지 않는다. 번쩍이면 더 느리게 느껴진다.
- **1–10초:** 부분이면 스피너, 화면 전체의 첫 로드면 스켈레톤.
- **10초 넘게:** 얼마나 남았는지 알려 주는 진행 막대나 단계 이름.

## 이렇게 쓴다

- 바뀔 **그 자리**에 둔다. 나머지는 계속 쓸 수 있게.
- 무엇을 하는 중인지 짧게. "불러오는 중"보다 "택배사에 묻는 중".
- 5초쯤 지나면 말을 바꿔 준다. "조금 더 걸리고 있어요".
- 실패할 길을 만든다. 끝없이 도는 스피너가 가장 나쁘다.

## 흔한 실수

- 화면 곳곳에서 스피너 여섯 개가 따로 돈다. 하나로 묶거나 스켈레톤으로.
- 움직임 줄이기를 켠 사람에게도 빠르게 돈다. 느리게 하거나 깜빡이는 점으로 바꾼다.

## 코드

```css
.spin { width: 1em; aspect-ratio: 1; border: 2px solid currentColor; border-top-color: transparent; border-radius: 50%; animation: turn .8s linear infinite; }
@keyframes turn { to { rotate: 1turn; } }
@media (prefers-reduced-motion: reduce) { .spin { animation-duration: 3s; } }
```
