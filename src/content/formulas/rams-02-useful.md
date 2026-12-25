---
name: "쓸모 있게 한다"
order: 28
topic: "좋은 디자인"
equation: "이 화면의 주 목적이 가장 먼저 되는가?"
meaning: "물건은 쓰려고 사는 것이다. 쓰임을 흐리는 것은 무엇이든 덜어 내고, 주 기능이 제일 앞에 오게 한다."
source: "Dieter Rams, 좋은 디자인 10원칙 · Vitsœ (질문은 Regula의 해석)"
refs: ["rams-good-design"]
demo: true
examples:
  - kind: good
    cap: "버스 앱을 여는 까닭은 하나. 몇 분 뒤에 오나."
    html: |
      <div class="pn" style="height:230px;border-radius:12px"><div class="bd cr" style="justify-content:center;gap:4px"><small>집 앞 정류장 · 7016번</small><div style="font-size:60px;font-weight:700;line-height:1">4분</div><b>다음 버스는 13분 뒤</b></div></div>
  - kind: bad
    cap: "같은 앱인데 광고, 뉴스, 날씨를 지나야 버스가 나온다."
    html: |
      <div class="pn" style="height:230px;border-radius:12px"><div class="hd">버스플러스+</div><div class="bd" style="gap:7px"><div style="background:var(--mark);color:var(--mark-ink);padding:10px;font-size:12px">신규 가입 이벤트</div><i class="im" style="height:50px"></i><div class="g3" style="font-size:11px;text-align:center"><span class="lb">뉴스</span><span class="lb">날씨</span><span class="lb">운세</span></div><small>버스 도착 정보 ▾</small></div></div>
---

## 화면에서는

모든 화면에는 사람들이 그 화면을 연 까닭이 있다. 대개 하나다. 그 하나가 **가장 크고, 가장 위에, 가장 빨리** 되어야 한다. 나머지는 그것을 방해하지 않을 때만 자리가 있다.

## 물어볼 것

- 이 화면을 여는 까닭을 한 문장으로 쓸 수 있나?
- 그 일을 하는 데 몇 번 누르나? 줄일 수 있나?
- 새로 넣으려는 것은 그 일을 돕나, 막나?

## 해 보기

- 화면을 찍어 놓고 그 일에 쓰이는 것만 색칠한다. 칠한 넓이가 절반이 안 되면 덜어 낼 것이 있다.

## 흔한 실수

- 회사가 하고 싶은 말과 사용자가 하러 온 일을 바꿔 생각한다.
- 드물게 쓰는 기능을 지웠다가 꼭 필요한 사람을 잃는다. 지우기 전에 옮길 자리를 생각한다.
