---
name: "환경을 생각한다"
order: 35
topic: "좋은 디자인"
equation: "불필요한 무게와 움직임을 줄였는가?"
meaning: "자원을 아끼고, 만들고 쓰는 동안 생기는 공해를 줄인다. 화면에서는 페이지 무게, 쓸데없는 요청과 애니메이션이 그 자원이다."
source: "Dieter Rams, 좋은 디자인 10원칙 · Vitsœ (질문은 Regula의 해석)"
refs: ["rams-good-design"]
demo: true
examples:
  - kind: good
    cap: "가벼운 페이지. 옛 휴대폰과 느린 인터넷에서도 금방 뜬다."
    html: |
      <div class="cd"><div class="sb"><b>동네 소식</b><b>0.3MB</b></div><div class="bar" style="background:linear-gradient(90deg,var(--ink) 5%,var(--rule) 0)"></div><small>글, 작은 그림 두 장, 서체 하나</small></div>
  - kind: bad
    cap: "같은 소식인데 배경 영상이 저절로 돈다. 전화 데이터와 배터리가 함께 닳는다."
    html: |
      <div class="cd"><div class="sb"><b>동네 소식</b><b class="e">14MB</b></div><div class="bar" style="background:var(--error)"></div><small>▶ 배경 영상 9MB, 서체 여섯 굵기, 추적 스크립트 23개</small></div>
---

## 화면에서는

화면도 자원을 쓴다. 서버와 통신망, 휴대폰 배터리, 그리고 쓰는 사람의 데이터 요금. 한 번에는 작아도 백만 번 열리면 크다. 다행히 **가벼운 것은 빠르기까지 하다.** 환경과 사용자의 이익이 같은 방향이다.

## 물어볼 것

- 이 페이지는 몇 MB인가? 아는 사람이 있나?
- 저절로 재생되는 것이 꼭 필요한가?
- 5년 된 휴대폰에서도 되나? 새 기기를 사게 만들지 않나?

## 이렇게 한다

- 그림을 알맞은 크기와 형식으로. 대개 여기서 가장 많이 준다.
- 영상은 누를 때 튼다.
- 쓰지 않는 스크립트와 서체 굵기를 뺀다.
- 화면 밖의 것은 다가갈 때 받는다.
- 페이지 무게의 한계를 정해 두고 넘으면 하나를 뺀다.

## 눈에 보이지 않는 공해

- 필요 없는 알림과 메일, 끝없는 스크롤은 사람의 시간을 쓴다. 이것도 줄일 자원이다.
