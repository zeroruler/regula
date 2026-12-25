---
name: "눌렀을 때의 반응 (INP)"
order: 2
topic: "속도"
equation: "INP ≤ 200ms · 500ms 넘으면 나쁨"
meaning: "누르거나 키를 친 뒤 화면이 바뀌기까지 걸린 시간 가운데 가장 느린 축의 값. 한 번만 재지 않고 머무는 동안의 모든 조작을 본다."
source: "web.dev, 「Interaction to Next Paint (INP)」"
refs: ["web-dev"]
web: "무거운 계산 전에 눌린 모양부터 그린다. 버튼을 누르자마자 상태가 바뀌면 나머지 일은 그 뒤에 해도 된다."
demo: false
examples:
  - kind: good
    cap: "누르자마자 눌린 티가 난다. 오래 걸리는 셈은 그다음에 한다."
    html: |
      <div class="st"><div class="rw"><span class="b">거르기</span><small>0ms 누름</small></div><div class="rw"><span class="b" style="opacity:.6">◌ 거르는 중</span><small><b>80ms 바뀜</b></small></div><div class="rw"><span class="cp">결과 48개</span><small>600ms</small></div></div>
  - kind: bad
    cap: "셈을 다 끝낸 뒤에야 화면이 바뀐다. 안 눌린 줄 알고 두 번 더 누른다."
    html: |
      <div class="st"><div class="rw"><span class="b">거르기</span><small>0ms 누름</small></div><div class="rw"><span class="b">거르기</span><small>300ms 그대로</small></div><div class="rw"><span class="b">거르기</span><small class="e">700ms에야 바뀜</small></div></div>
---

## 왜 필요한가

처음 뜨는 속도가 빨라도, 누를 때마다 멈칫하면 느린 사이트다. 그래서 머무는 동안의 모든 누르기와 키 입력을 보고 가장 느린 축을 대표값으로 삼는다. 한 번의 버벅임이 인상을 정하기 때문이다.

## 디자인에서 할 일

- 누른 순간의 모습을 꼭 만든다. 눌림, 고름, 처리 중.
- 한 번 누를 때 바뀌는 양을 줄인다. 거르기 하나에 카드 500장을 다시 그리지 않는다.
- 쓰는 동안 바로바로 결과를 바꾸는 화면이라면, 입력칸이 먼저 반응하고 결과는 뒤따르게.

## 만드는 쪽에서 할 일

- 긴 일을 잘게 나누고 사이사이에 브라우저에게 순서를 넘긴다.
- 화면 갱신을 먼저, 기록이나 분석 전송은 나중에.
- 안 보이는 줄은 그리지 않는다. 화면의 요소 수를 줄인다.

## 코드

```js
button.addEventListener('click', async () => {
  showBusy();                                       // 먼저 보이는 반응
  await (window.scheduler?.yield?.() ?? new Promise((r) => setTimeout(r)));
  renderResults(filter(items));                     // 그다음 무거운 일
});
```
