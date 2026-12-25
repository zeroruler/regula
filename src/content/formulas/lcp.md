---
name: "가장 큰 내용이 뜨는 때 (LCP)"
order: 1
topic: "속도"
equation: "LCP ≤ 2.5초 (방문 75%에서)"
meaning: "페이지를 연 뒤 화면에서 가장 큰 이미지나 글 덩어리가 그려지기까지의 시간. 사람이 \"떴다\"고 느끼는 때에 가깝다. 네 번 가운데 세 번은 2.5초 안에 들어와야 좋은 편이다."
source: "web.dev, 「Largest Contentful Paint (LCP)」 · 「Web Vitals」"
refs: ["web-dev"]
web: "첫 화면의 큰 이미지를 줄이고 미루지 않는다. 스피너를 보여 주는 시간도 LCP에 들어간다."
demo: false
examples:
  - kind: good
    cap: "1초 남짓에 주인공인 제목과 사진이 떴다. 나머지는 나중에 와도 된다."
    html: |
      <div class="g3" style="font-size:11px"><div class="st" style="gap:5px"><div class="wn" style="min-height:120px"></div><small>0.4초</small></div><div class="st" style="gap:5px"><div class="wn" style="min-height:120px"><div class="bd" style="padding:8px"><b>숲속 오두막</b><i class="im" style="height:52px"></i></div></div><small><b>1.3초</b></small></div><div class="st" style="gap:5px"><div class="wn" style="min-height:120px"><div class="bd" style="padding:8px"><b>숲속 오두막</b><i class="im" style="height:52px"></i><i class="bar"></i></div></div><small>2.1초</small></div></div>
  - kind: bad
    cap: "스크립트를 다 받은 뒤에야 사진을 찾기 시작한다. 4초 동안 빈틀만 본다."
    html: |
      <div class="g3" style="font-size:11px"><div class="st" style="gap:5px"><div class="wn" style="min-height:120px"></div><small>0.4초</small></div><div class="st" style="gap:5px"><div class="wn" style="min-height:120px"><div class="bd" style="padding:8px"><i class="bar"></i><i style="height:52px;background:var(--rule)"></i></div></div><small>2.1초</small></div><div class="st" style="gap:5px"><div class="wn" style="min-height:120px"><div class="bd" style="padding:8px"><b>숲속 오두막</b><i class="im" style="height:52px"></i></div></div><small class="e">4.6초</small></div></div>
---

## 왜 필요한가

"로딩 끝"은 사람이 느끼는 때와 다르다. 사람은 주인공이 보이면 떴다고 느낀다. 그래서 화면에서 가장 큰 덩어리가 그려진 순간을 잰다. 디자인에서 첫 화면에 무엇을 크게 두느냐가 곧 이 숫자를 정한다.

## 디자인에서 할 일

- 첫 화면의 주인공을 **하나로** 정한다. 큰 사진이라면 가볍게, 아니면 글자를 주인공으로.
- 배경 동영상, 돌아가는 배너는 첫 화면에서 뺀다.
- 서체가 늦어도 글은 먼저 보이게 한다.

## 만드는 쪽에서 할 일

- 주인공 이미지는 CSS 배경이 아니라 `<img>`로 HTML에 적는다. 브라우저가 빨리 찾는다.
- 미루기(`lazy`)를 붙이지 않고 `fetchpriority="high"`를 준다.
- 크기에 맞는 파일을, 가벼운 형식으로.
- 서버의 첫 답을 빠르게 한다. 이것이 늦으면 나머지도 다 늦다.

## 재는 법

개발자 도구의 Lighthouse로 어림하고, 실제 사용자 값은 PageSpeed Insights에서 본다. 내 컴퓨터와 인터넷은 대개 사용자보다 빠르다는 것을 잊지 않는다.
