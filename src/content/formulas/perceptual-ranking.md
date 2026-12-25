---
name: "눈이 잘 읽는 순서"
order: 1
topic: "그래프"
equation: "위치 > 길이 · 각도 > 넓이 > 부피 > 진하기"
meaning: "같은 값도 무엇으로 나타내느냐에 따라 읽는 정확도가 다르다. 같은 눈금 위의 위치를 가장 정확히 읽고, 넓이와 색의 진하기는 어느 쪽이 더 큰지만 겨우 안다. 꼭 견줘야 하는 값일수록 앞쪽을 쓴다."
source: "William Cleveland · Robert McGill, 「Graphical Perception」 (JASA 79, 1984) · Page Laubheimer, 「Dashboards: Making Charts and Graphs Easier to Understand」 (NN/g, 2017)"
refs: ["nngroup"]
note: "순위는 저자들이 세운 가설을 실험으로 확인해 간 것이다. 1984년 논문은 원문 전체를 보지 못하고 대학 강의 자료로 확인했다."
web: "값을 견주는 화면이면 도넛 대신 막대를 먼저 그려 본다. 색은 양이 아니라 종류를 나눌 때 쓴다."
demo: false
examples:
  - kind: show
    cap: "같은 두 값(100과 80)을 네 가지로 그렸다. 위로 갈수록 차이를 정확히 읽는다."
    html: |
      <div class="st" style="gap:12px;font-size:12.5px"><div class="rw"><span style="width:52px">위치</span><div style="position:relative;flex:1;height:14px;border-bottom:1px solid var(--ink-3)"><i style="position:absolute;left:78%;top:4px;width:9px;height:9px;border-radius:50%;background:var(--ink)"></i><i style="position:absolute;left:97%;top:4px;width:9px;height:9px;border-radius:50%;background:var(--ink)"></i></div></div><div class="rw"><span style="width:52px">길이</span><div class="st" style="flex:1;gap:3px"><i style="height:9px;background:var(--ink)"></i><i style="height:9px;width:80%;background:var(--ink)"></i></div></div><div class="rw"><span style="width:52px">넓이</span><i style="width:44px;height:44px;border-radius:50%;background:var(--ink)"></i><i style="width:39.4px;height:39.4px;border-radius:50%;background:var(--ink)"></i></div><div class="rw"><span style="width:52px">진하기</span><i style="width:60px;height:26px;background:color-mix(in srgb,var(--ink) 100%,var(--surface))"></i><i style="width:60px;height:26px;background:color-mix(in srgb,var(--ink) 80%,var(--surface))"></i></div></div>
  - kind: bad
    cap: "꼭 견줘야 할 값을 원의 크기로 그렸다. 두 배인지 세 배인지 말할 수 없다."
    html: |
      <div class="rw" style="justify-content:space-around;text-align:center;font-size:12.5px"><div class="st cr"><i style="width:84px;height:84px;border-radius:50%;background:var(--ink)"></i>서울</div><div class="st cr"><i style="width:62px;height:62px;border-radius:50%;background:var(--ink)"></i>부산</div><div class="st cr"><i style="width:54px;height:54px;border-radius:50%;background:var(--ink)"></i>대구</div></div>
---

## 왜 필요한가

그래프는 값을 모양으로 바꾸고, 보는 사람은 모양을 다시 값으로 바꾼다. 두 번째 과정에서 얼마나 틀리는지는 어떤 모양을 골랐는지에 달렸다. 정확히 읽어야 하는 값일수록 위쪽 방법을 쓴다.

## 이렇게 쓴다

- **가장 중요한 비교는 위치나 길이에.** 점, 막대, 선.
- 넓이와 진하기는 "대략 많다, 적다"면 되는 곳에. 지도 위의 원, 히트맵.
- 색상은 **종류를 나누는 데** 쓴다. 빨강이 파랑보다 많다는 뜻은 없다.
- 두 번째로 중요한 것을 아래쪽 방법에 맡긴다. 위치로 매출, 색으로 지점.

## 정확함이 다가 아니다

그림의 목적이 무늬를 찾는 것이면 히트맵이 막대 백 개보다 낫다. 무엇을 알아내게 하려는지 먼저 정한다.
