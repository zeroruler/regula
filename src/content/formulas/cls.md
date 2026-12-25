---
name: "화면 밀림 (CLS)"
order: 3
topic: "속도"
equation: "CLS ≤ 0.1"
meaning: "읽거나 누르려는 순간 화면이 저절로 밀린 정도. 늦게 온 이미지, 광고, 배너, 바뀐 서체가 아래 내용을 밀어낸다. 누르려던 자리에 다른 버튼이 오면 실수로 이어진다."
source: "web.dev, 「Web Vitals」 · 「Optimize Cumulative Layout Shift」"
refs: ["web-dev"]
web: "이미지와 영상에 비율을 적고, 나중에 뜨는 배너는 자리를 미리 비우거나 내용 위에 겹친다. 스켈레톤은 실제와 같은 크기로."
demo: false
examples:
  - kind: good
    cap: "광고와 사진의 자리가 처음부터 비워져 있다. 읽던 줄이 그대로 있다."
    html: |
      <div class="g2"><div class="cd"><small>먼저</small><div style="height:40px;border:1.5px dashed var(--ink-3);display:grid;place-items:center"><small>자리</small></div><b>환불 신청</b><span class="b">신청하기</span></div><div class="cd"><small>나중</small><i class="im" style="height:40px"></i><b>환불 신청</b><span class="b">신청하기</span></div></div>
  - kind: bad
    cap: "누르려는 순간 배너가 끼어들어 아래로 밀렸다. 엉뚱한 것을 눌렀다."
    html: |
      <div class="g2" style="align-items:start"><div class="cd"><small>먼저</small><b>환불 신청</b><span class="b">신청하기</span></div><div class="cd"><small>나중</small><div style="background:var(--mark);color:var(--mark-ink);padding:10px;font-size:12.5px">오늘만 반값!</div><b>환불 신청</b><span class="b">신청하기 ↓</span></div></div>
---

## 왜 필요한가

읽던 줄이 달아나거나 누르려던 버튼이 바뀌는 것만큼 화나는 일도 드물다. 만드는 사람은 빠른 인터넷에서 보기 때문에 잘 모른다. 느린 인터넷을 흉내 내면 바로 보인다.

## 디자인에서 할 일

- 늦게 올 수 있는 것의 **자리를 시안에 그려 둔다.** 사진, 광고, 추천, 후기 수.
- 쿠키 안내와 알림 띠는 밀어내지 말고 위에 겹친다.
- 새 글이 왔을 때 위에 끼워 넣지 말고 "새 글 3개" 버튼을 띄운다.
- 오류 문구가 들어갈 한 줄을 미리 비워 둔다.

## 만드는 쪽에서 할 일

- 이미지와 iframe에 폭과 높이.
- 대신할 서체의 크기를 비슷하게 맞춘다.
- 움직임은 `top`, `height`가 아니라 `transform`으로.

사용자가 누른 결과로 바로 바뀌는 것은 괜찮다. 문제는 **저절로** 밀리는 것이다.

## 코드

```css
.ad { min-height: 250px; }
.photo { aspect-ratio: 4 / 3; }
```
