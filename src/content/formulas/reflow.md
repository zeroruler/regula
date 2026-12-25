---
name: "리플로"
order: 91
topic: "사용성과 접근성"
equation: "폭 320 CSS px에서 가로 스크롤 없이 (1280px 화면을 400% 확대한 폭 · 가로로 흐르는 글은 높이 256px)"
meaning: "화면을 크게 확대해 보는 사람은 좁은 폭으로 보는 셈이다. 이 폭에서 글을 읽으려고 좌우로 오가야 하면 안 된다. 지도 · 표 · 수식처럼 2차원 배치가 뜻인 것만 예외."
source: "WCAG 2.2 1.4.10 Reflow (AA)"
refs: ["wcag-22"]
web: "Regula의 규칙(모바일 400px에서 가로 스크롤 없음, 표 · 수식만 자체 가로 스크롤)이 이 기준의 연장이다."
demo: false
examples:
  - kind: good
    cap: "400%로 확대하니 한 단으로 접혔다. 위아래로만 움직이면 다 읽는다."
    html: |
      <div class="pn" style="height:240px;border-radius:4px"><div class="hd" style="font-size:19px">주민센터</div><div class="bd"><div style="font-size:19px;font-weight:700;line-height:1.35">전입신고는 이사한 날부터 14일 안에</div><p style="font-size:17px">신분증을 가져오세요.</p></div></div>
  - kind: bad
    cap: "폭이 고정된 페이지. 문장마다 좌우로 밀어야 끝을 읽을 수 있다."
    html: |
      <div class="pn" style="height:240px;border-radius:4px"><div class="hd" style="font-size:19px;white-space:nowrap">주민센터　　　민원　　　안내</div><div class="bd"><div style="font-size:19px;font-weight:700;white-space:nowrap">전입신고는 이사한 날부터 14일 안에 해 주세요</div><p style="font-size:17px;white-space:nowrap">신분증을 가져오세요. 가족이 대신 올 때는</p></div><div style="height:9px;background:var(--rule)"><i style="display:block;height:9px;width:38%;background:var(--ink-3)"></i></div></div>
---

## 왜 필요한가

눈이 나쁜 사람은 휴대폰이 아니라 컴퓨터에서 화면을 크게 확대해 쓴다. 1280px 화면을 400%로 키우면 폭은 320px이 된다. 휴대폰용으로 접히는 배치를 만들어 두었다면 이미 거의 다 된 셈이다.

## 이렇게 쓴다

- 폭을 고정하지 않는다. `width` 대신 `max-width`를 쓴다.
- 긴 주소, 영어 낱말, 코드가 칸을 밀지 않게 끊어 준다.
- 표, 지도, 코드처럼 **두 방향이 꼭 필요한 것**만 그 상자 안에서 스크롤하게 한다.
- 확대하면 위에 붙은 헤더가 화면을 다 가릴 수 있다. 낮은 화면에서는 고정을 푼다.

## 흔한 실수

- `body`에 `overflow-x: hidden`을 걸어 넘침을 감춘다. 스크롤이 사라질 뿐 내용은 잘린다.
- 확대를 막는다. `user-scalable=no`는 필요한 사람의 길을 끊는다.

## 코드

```css
img, video, svg { max-width: 100%; height: auto; }
.table-wrap { overflow-x: auto; }
@media (max-height: 480px) { .header { position: static; } }
```
