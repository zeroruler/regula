---
name: "안전 영역"
order: 21
topic: "그리드"
equation: "padding: max(기본 여백, env(safe-area-inset-*))"
meaning: "휴대폰의 둥근 모서리, 카메라 구멍, 홈 표시줄에 가리지 않는 구역. 화면 끝까지 바탕을 채우되, 글자와 버튼은 이 안에 둔다."
source: "MDN, 「env()」 · Apple HIG Layout (Guides and safe areas)"
refs: ["apple-hig"]
web: "viewport-fit=cover를 켰다면 하단 고정 버튼에 padding-bottom: max(16px, env(safe-area-inset-bottom))을 준다."
demo: false
examples:
  - kind: good
    cap: "바탕은 끝까지 채우고, 버튼은 홈 표시줄 위로 올렸다."
    html: |
      <div class="pn" style="height:260px"><div style="height:26px;display:grid;place-items:center"><i style="width:64px;height:14px;border-radius:99px;background:var(--ink)"></i></div><div class="bd"><h5>장바구니</h5><div class="li"><span>사과 한 봉지</span><span>6,900원</span></div></div><div style="padding:10px 14px 26px;background:var(--surface);border-top:1px solid var(--rule);position:relative"><span class="b w">주문하기</span><i style="position:absolute;left:35%;right:35%;bottom:8px;height:4px;border-radius:9px;background:var(--ink)"></i></div></div>
  - kind: bad
    cap: "버튼이 화면 맨 아래에 붙었다. 홈 표시줄과 겹쳐 누르려다 앱이 닫힌다."
    html: |
      <div class="pn" style="height:260px"><div class="bd" style="padding-top:4px"><div style="display:flex;justify-content:center;margin-bottom:-22px"><i style="width:64px;height:14px;border-radius:99px;background:var(--ink)"></i></div><h5>장바구니</h5><div class="li"><span>사과 한 봉지</span><span>6,900원</span></div></div><div style="background:var(--surface);position:relative"><span class="b w" style="border-radius:0">주문하기</span><i style="position:absolute;left:35%;right:35%;bottom:5px;height:4px;border-radius:9px;background:var(--ink-3)"></i></div></div>
---

## 왜 필요한가

요즘 휴대폰은 네 귀퉁이가 둥글고 위에는 카메라 구멍, 아래에는 홈 표시줄이 있다. 화면 끝까지 쓰면 시원하지만 글자가 잘리거나 버튼이 시스템 동작과 겹친다. 바탕과 내용을 따로 생각하면 둘 다 얻는다.

## 이렇게 쓴다

- 먼저 `viewport-fit=cover`로 끝까지 쓰겠다고 알린다. 이것이 없으면 브라우저가 알아서 안쪽에 그린다.
- 아래 고정 버튼, 하단 탭 바, 화면을 덮는 메뉴에 `env()`를 더한다.
- `max()`로 묶으면 구멍이 없는 기기에서도 기본 여백이 남는다.
- 옆으로 눕혔을 때 왼쪽과 오른쪽도 확인한다.

## 흔한 실수

- 여백을 34px처럼 숫자로 박는다. 기기마다 다르다.
- 전체를 안전 영역에 가둔다. 위아래에 다른 색 띠가 생긴다. 바탕색은 끝까지 채운다.

## 코드

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

```css
.bottom-bar { padding: 12px 16px max(12px, env(safe-area-inset-bottom)); }
```
