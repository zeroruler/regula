---
name: "제이콥의 법칙"
order: 10.2
topic: "사용성과 접근성"
equation: "익숙한 방식 = 다른 사이트에서 이미 배운 방식"
meaning: "사용자는 대부분의 시간을 다른 사이트에서 보낸다. 그래서 내 사이트도 이미 아는 사이트들처럼 동작하기를 기대한다. 로고를 누르면 홈, 오른쪽 위 장바구니, 밑줄 친 파란 글자는 링크 — 이런 관례를 바꾸면 사용자는 기능 대신 사용법을 새로 배워야 한다."
source: "Jakob Nielsen, 「The End of Web Design」 (Alertbox, 2000-07-22) · 「Jakob's Law of Internet User Experience」 (NN/g 영상, 2017-08-18)"
refs: ["laws-of-ux","nngroup"]
note: "관례를 벗어날 때는 얻는 것이 배우는 수고보다 확실히 클 때만. 큰 개편은 한동안 예전 화면으로 돌아갈 길을 남겨 둔다(Laws of UX의 예)."
web: "검색은 돋보기 아이콘과 입력칸, 닫기는 오른쪽 위 ×, 주 버튼은 폼 아래처럼 흔한 자리에 둔다. UI 패턴 페이지의 \"헷갈리는 것\"이 곧 관례의 경계다."
demo: false
examples:
  - kind: good
    cap: "로고는 왼쪽, 찾기와 장바구니는 오른쪽. 배우지 않고도 쓴다."
    html: |
      <div class="wn"><div class="hd"><b>구름상점</b><span class="rw"><span>⌕</span><span>장바구니 2</span></span></div><div class="bd"><div class="g3"><i class="im"></i><i class="im"></i><i class="im"></i></div></div></div>
  - kind: bad
    cap: "장바구니를 \"나의 숲\", 찾기를 \"탐험\"이라 불렀다. 새롭지만 살 수가 없다."
    html: |
      <div class="wn"><div class="bd" style="flex:none"><div class="sb"><span>탐험</span><span>◉</span><span>나의 숲</span></div></div><div class="bd"><i class="im"></i></div><div class="hd" style="border-top:1px solid var(--rule);justify-content:center">구름상점</div></div>
---

## 왜 필요한가

사용자는 우리 화면을 하루에 몇 분, 다른 화면을 몇 시간 본다. 거기서 배운 것이 기준이 된다. 익숙한 방식을 따르면 설명할 것이 없어지고, 어기면 그만큼을 새로 가르쳐야 한다.

## 이렇게 쓴다

- 같은 종류의 서비스 다섯 곳을 나란히 놓고 **되풀이되는 것**을 찾는다. 그것이 약속이다.
- 자리, 이름, 아이콘, 몸짓에서는 약속을 지킨다.
- 새로움은 내용과 표정에서 낸다. 사진, 말투, 색, 서체.
- 익숙한 화면을 크게 바꿀 때는 한동안 옛 방식으로 돌아갈 길을 둔다.

## 어겨도 될 때

- 약속보다 **분명히 더 낫고**, 자주 쓰여서 배울 값어치가 있을 때.
- 바꿨다면 처음 쓰는 사람에게 시켜 본다. 만든 사람은 이미 배웠다.

## 흔한 실수

- 큰 회사가 그렇게 하니 옳다고 여긴다. 쓰는 사람과 상황이 다르면 약속도 다르다.
- 따라 하다가 이름과 생김새까지 베낀다.
