---
name: "막대는 0에서"
order: 2
topic: "그래프"
equation: "막대 길이 ∝ 값 → 축은 0부터"
meaning: "막대는 길이로 값을 말한다. 축을 중간에서 자르면 조금 다른 두 값이 몇 배 차이처럼 보인다. 칠한 면의 크기는 값에 비례해야 한다. 작은 차이를 보여 줘야 하면 막대 대신 점이나 선을 쓴다."
source: "Claus Wilke, 『Fundamentals of Data Visualization』 17장 「The principle of proportional ink」 · 6장"
refs: ["dataviz-wilke"]
web: "차트 라이브러리는 축을 알아서 자르기도 한다. 막대 그래프에서는 최솟값을 0으로 못 박는다."
demo: false
examples:
  - kind: good
    cap: "0에서 시작한 막대. 조금 늘었다는 사실 그대로다."
    html: |
      <div class="st"><b style="font-size:13.5px">회원이 5% 늘었다</b><div class="rw" style="align-items:flex-end;height:110px;gap:30px;border-bottom:1.5px solid var(--ink-3);padding:0 24px"><i style="flex:1;height:93%;background:var(--ink-3)"></i><i style="flex:1;height:98%;background:var(--ink)"></i></div><div class="sb" style="padding:0 40px"><small>작년 1,000</small><small>올해 1,050</small></div></div>
  - kind: bad
    cap: "950에서 시작했다. 같은 숫자인데 두 배로 는 것처럼 보인다."
    html: |
      <div class="st"><b style="font-size:13.5px">회원 폭발적 증가!</b><div class="rw" style="align-items:flex-end;height:110px;gap:30px;border-bottom:1.5px solid var(--ink-3);padding:0 24px"><i style="flex:1;height:49%;background:var(--ink-3)"></i><i style="flex:1;height:98%;background:var(--ink)"></i></div><div class="sb" style="padding:0 40px"><small>작년 1,000</small><small>올해 1,050</small></div><small style="font-size:9px">* 축은 950부터</small></div>
---

## 왜 필요한가

막대에서 우리는 끝의 자리가 아니라 **칠해진 길이**를 본다. 밑동을 자르면 길이의 비율이 값의 비율과 달라져서, 거짓말을 하지 않았는데 거짓말이 된다.

## 이렇게 쓴다

- 막대와 칠한 면은 언제나 0부터.
- 차이가 작아 안 보이면 그것이 사실이다. 작은 차이가 정말 중요하다면 **차이만 따로** 그린다. "작년보다 +50".
- 점이나 선은 자리를 읽는 그림이라 0부터가 아니어도 된다. 대신 눈금을 분명히 적는다.
- 큰 수 하나 때문에 나머지가 안 보이면 축을 끊지 말고, 큰 것을 따로 떼거나 로그 눈금의 점그래프로 바꾼다.

## 흔한 실수

- 도구의 기본값을 믿는다. 많은 차트 도구가 최솟값에서 축을 시작한다.
- "축을 잘랐음" 표시로 대신한다. 눈은 표시보다 길이를 먼저 읽는다.

## 코드

```js
new Chart(el, { type: 'bar', data, options: { scales: { y: { min: 0 } } } });
```
