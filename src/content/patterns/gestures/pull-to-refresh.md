---
name: "당겨서 새로고침"
en: "Pull to refresh"
category: "제스처"
discover: 3
use_when: "최신 항목이 위에 쌓이는 목록(피드, 메일, 알림)의 맨 위에서 직접 새로 받고 싶을 때."
avoid_when: "목록이 아닌 화면, 알아서 새로 받는 화면, 웹 페이지 — 브라우저 자체의 당겨서 새로고침과 겹친다."
fits: "새로고침 버튼, 자동 갱신"
confused_with: "무한 스크롤: 당겨서 새로고침은 위쪽(새것)을, 무한 스크롤은 아래쪽(옛것)을 불러온다"
source: "Apple HIG Gestures · Material Design 3 Gestures · 처음 쓴 앱: Tweetie 2 (Loren Brichter, 2009)"
refs: ["apple-hig", "material-design-3"]
mock: "<i class=\"spinm\" style=\"width:16px;height:16px;left:calc(50% - 8px);top:10px;bottom:auto;border-width:2px\"></i><div style=\"margin-top:26px\"><div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div></div><i class=\"fing\" style=\"left:56%;top:58px\"></i><i class=\"gtrail v\" style=\"left:calc(56% + 8px);top:30px;height:28px\"></i>"
examples:
  - kind: good
    cap: "목록 맨 위에서 당기면 새 글을 받는다. 언제 받은 것인지도 보인다."
    html: |
      <div class="pn" style="height:230px;border-radius:12px"><div class="hd">동네 소식</div><div style="text-align:center;padding:14px 0;background:var(--paper)"><span>↻</span><br><small>놓으면 새로 받아요</small></div><div class="bd" style="background:var(--surface);gap:0"><div class="li"><span>주차장 공사 안내</span><small>2시간 전</small></div><div class="li"><span>헌책 장터</span><small>어제</small></div></div></div>
  - kind: bad
    cap: "쓰는 중인 폼에서 당겨진다. 새로 고침되어 쓴 것이 날아갔다."
    html: |
      <div class="pn" style="height:230px;border-radius:12px"><div class="hd">문의하기</div><div style="text-align:center;padding:8px 0"><span>↻</span></div><div class="bd"><div class="f"><b>제목</b><i></i></div><div class="f"><b>내용</b><i style="min-height:60px"></i></div></div></div>
---

## 이렇게 쓴다

- **때 순서로 쌓이는 목록**에서만. 메일, 소식, 알림.
- 어디까지 당겨야 하는지 보인다. 화살표가 돌거나 "놓으면 새로 받아요"로 바뀐다.
- 새것이 없으면 없다고 짧게 말한다.
- 버튼이나 저절로 받는 방법을 함께 둔다. 모르는 사람이 많다.

## 웹에서는

- 휴대폰 브라우저에는 이미 당겨서 새로 고침이 있다. 겹치면 페이지 전체가 새로 열린다.
- 직접 만들려면 브라우저의 것을 끄고(`overscroll-behavior-y: contain`), 그게 아니면 "새 글 3개" 버튼이 낫다.

## 흔한 실수

- 보던 자리를 잃는다. 새 글은 위에 붙이되 보던 줄은 그대로 있어야 한다.
- 지도, 채팅, 폼에 쓴다.
