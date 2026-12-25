---
name: "슬라이더"
en: "Slider"
category: "입력"
effort: 4
use_when: "정확한 값보다 많고 적음이 중요할 때. 소리 크기, 밝기, 가격대. 움직이는 대로 결과가 바뀌면 좋다."
avoid_when: "정확한 값을 골라야 할 때. 잘 만들어도 딱 맞는 자리에 세우기 어렵고, 손가락으로는 더 어렵다. 숫자 칸을 함께 둔다."
fits: "어림잡는 범위"
confused_with: "숫자 스테퍼: 정확한 수가 필요하면 스테퍼나 직접 쓰는 칸"
source: "Aurora Harley, 「Slider Design: Rules of Thumb」 (NN/g, 2015) · W3C WAI-ARIA Authoring Practices 「Slider Pattern」"
refs: ["nngroup", "aria-apg"]
mock: "<div style=\"display:flex;justify-content:space-between;margin-bottom:16px\"><b class=\"flab\" style=\"margin:4px 0 0\"></b><b>3–7만 원</b></div><div style=\"position:relative;height:4px;background:var(--rule)\"><i style=\"position:absolute;left:25%;right:35%;top:0;bottom:0;background:var(--ink)\"></i><i style=\"position:absolute;left:25%;top:-7px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:var(--surface);border:2px solid var(--ink)\"></i><i style=\"position:absolute;left:65%;top:-7px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:var(--surface);border:2px solid var(--ink)\"></i></div>"
examples:
  - kind: good
    cap: "가격대처럼 어림이면 되는 값. 움직이는 대로 결과 수가 바뀌고, 숫자를 직접 쓸 수도 있다."
    html: |
      <div class="st"><div class="sb"><b>한 달 월세</b><b>30–65만 원</b></div><div style="position:relative;height:28px"><i style="position:absolute;left:0;right:0;top:12px;height:4px;background:var(--rule)"></i><i style="position:absolute;left:24%;right:36%;top:12px;height:4px;background:var(--ink)"></i><i style="position:absolute;left:calc(24% - 13px);top:1px;width:26px;height:26px;border-radius:50%;background:var(--surface);border:2px solid var(--ink)"></i><i style="position:absolute;right:calc(36% - 13px);top:1px;width:26px;height:26px;border-radius:50%;background:var(--surface);border:2px solid var(--ink)"></i></div><div class="g2"><div class="f"><i>30</i></div><div class="f"><i>65</i></div></div><small>방 48개</small></div>
  - kind: bad
    cap: "정확한 금액을 손가락으로 맞추라고 한다. 1만 원만 옮기려 해도 5만 원씩 튄다."
    html: |
      <div class="st"><b>보낼 금액</b><div style="position:relative;height:16px"><i style="position:absolute;left:0;right:0;top:7px;height:2px;background:var(--rule)"></i><i style="position:absolute;left:61%;top:3px;width:10px;height:10px;border-radius:50%;background:var(--ink)"></i></div><small>1,283,000원</small></div>
---

## 이렇게 쓴다

- **정확함보다 느낌**이 중요할 때. 소리, 밝기, 가격대, 사진 보정.
- 지금 값을 늘 숫자로 보이고, 손가락에 가리지 않게 위나 옆에 둔다.
- 움직이는 동안 결과가 바로 바뀌어야 뜻이 있다.
- 양 끝에 무엇이 있는지 적는다. "조용히 – 크게".
- 손잡이의 누르는 영역은 44px 이상.

## 흔한 실수

- 숫자 칸을 함께 두지 않는다. 손이 떨리거나 정확한 값이 필요한 사람은 길이 없다.
- 가격처럼 한쪽에 몰린 값을 고르게 편다. 앞쪽 10%에 대부분이 몰려 고르기 어렵다. 구간을 다르게 나눈다.
- 휴대폰에서 화면을 옆으로 넘기는 동작과 부딪힌다.

## 코드

```html
<label for="vol">소리</label>
<input id="vol" type="range" min="0" max="100" step="5" value="40" aria-valuetext="40퍼센트">
```
