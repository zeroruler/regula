---
name: "선택적 주의 · 배너 맹시"
order: 53
topic: "심리와 편향"
equation: "광고처럼 보이거나 광고 자리에 있으면 → 건너뜀"
meaning: "사람은 하던 일과 관계없어 보이는 것을 걸러 낸다. 웹에서는 광고처럼 생겼거나, 광고 가까이 있거나, 흔히 광고가 놓이는 자리(맨 위 띠, 오른쪽 칸)에 있는 것을 보지 않고 지나친다. NN/g는 1997년 사용성 테스트에서 처음 기록한 뒤 2007년, 2018년 시선 추적에서도 같은 행동을 확인했다."
source: "Kara Pernice, 「Banner Blindness Revisited: Users Dodge Ads on Mobile and Desktop」 (NN/g, 2018-04-22)"
refs: ["laws-of-ux","nngroup"]
note: "눈에 띄게 하려고 중요한 안내를 화려한 띠로 만들면 오히려 광고로 읽혀 건너뛰어진다. 폰 레스토프 효과가 거꾸로 작동하는 경우다."
web: "공지는 본문 흐름 안에 본문과 같은 글꼴로 두고, 움직이는 띠 배너나 광고 크기의 상자에 넣지 않는다."
demo: false
examples:
  - kind: good
    cap: "공지를 본문 흐름 안에, 본문과 같은 모양으로. 읽으러 온 눈에 걸린다."
    html: |
      <div class="wn"><div class="hd">예약하기</div><div class="bd"><p style="color:var(--ink)"><b>12월 6일은 쉬어요.</b> 다른 날을 골라 주세요.</p><div class="f"><b>날짜</b><i>고르기 ▾</i></div></div></div>
  - kind: bad
    cap: "휴무 안내를 화려한 띠로 만들었다. 광고인 줄 알고 아무도 읽지 않는다."
    html: |
      <div class="wn"><div style="background:linear-gradient(90deg,#ff6b6b,#ffd43b,#4dabf7);padding:16px;text-align:center;font-weight:800;color:#111">★☆ 12월 6일 휴무 안내 ☆★</div><div class="hd">예약하기</div><div class="bd"><div class="f"><b>날짜</b><i>고르기 ▾</i></div></div></div>
---

## 왜 그런가

무언가를 찾는 눈은 관계없어 보이는 것을 지운다. 그러지 않으면 아무 일도 할 수 없다. 웹을 오래 쓴 사람은 광고가 어디에 어떤 모양으로 있는지 배웠고, 그 자리와 모양을 **보지도 않고** 지나친다.

## 광고로 보이는 것들

- 맨 위의 띠, 오른쪽 칸, 네모난 그림 안의 글, 움직이는 것, 본문과 다른 서체와 색.

## 이렇게 쓴다

- 중요한 것은 **일하는 길 위에** 둔다. 날짜를 고르는 칸 바로 위처럼.
- 본문과 같은 서체, 같은 폭으로. 굵기로만 살짝 다르게.
- 그림 속에 글을 넣지 않는다.
- 옆 칸에는 놓쳐도 되는 것만.

## 확인하는 법

- 일을 시켜 놓고 끝난 뒤 "쉬는 날이 언제였나요?"라고 물어본다. 모르면 안 보인 것이다.

## 광고라면

- 광고는 광고라고 표시한다. 본문처럼 꾸며 속이면 다음부터 본문도 믿지 않는다.
