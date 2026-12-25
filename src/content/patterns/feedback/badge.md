---
name: "뱃지"
en: "Badge"
category: "알림"
intrusiveness: 1
use_when: "새 항목이 있다는 사실만 표시. 사용자가 스스로 확인하러 옴."
avoid_when: "급한 내용. 아무도 안 누를 수 있어요."
dismiss: "확인하면 사라짐"
actions: "없음"
confused_with: "툴팁: 툴팁은 설명, 뱃지는 상태"
source: "인스타 릴스 '알림 9가지' · Material Design 3 Badges"
refs: ["material-design-3"]
mock: "<div class=\"icon\" style=\"left:40%;top:38%\"></div><div class=\"dot\" style=\"left:calc(40% + 16px);top:calc(38% - 6px)\">3</div><div class=\"icon\" style=\"left:60%;top:38%\"></div><div class=\"dot\" style=\"left:calc(60% + 19px);top:calc(38% - 3px);min-width:7px;height:7px;padding:0\"></div>"
examples:
  - kind: good
    cap: "답장이 필요한 것에만 숫자를 달았다. 들어가면 사라진다."
    html: |
      <div class="pn" style="height:236px;border-radius:12px"><div class="bd"><h6>쪽지</h6><div class="li"><i class="av"></i><b>반장</b><span class="lb on" style="border-radius:99px">2</span></div><div class="li"><i class="av"></i><span>독서 모임</span><small>어제</small></div></div><div class="nv"><span>홈</span><span class="on">쪽지 <i style="color:var(--error);font-style:normal">●</i></span><span>나</span></div></div>
  - kind: bad
    cap: "어디에나 빨간 숫자. 99+가 된 뒤로는 아무도 보지 않는다."
    html: |
      <div class="pn" style="height:236px;border-radius:12px"><div class="bd"><div class="li"><b>공지</b><span class="lb" style="background:var(--error);color:#fff;border:0;border-radius:99px">99+</span></div><div class="li"><b>이벤트</b><span class="lb" style="background:var(--error);color:#fff;border:0;border-radius:99px">12</span></div><div class="li"><b>설정</b><span class="lb" style="background:var(--error);color:#fff;border:0;border-radius:99px">N</span></div></div><div class="nv"><span>홈 <b style="color:var(--error)">9</b></span><span>쪽지 <b style="color:var(--error)">99+</b></span><span>나 <b style="color:var(--error)">3</b></span></div></div>
---

## 이렇게 쓴다

- **숫자**는 몇 개인지가 중요할 때(안 읽은 쪽지), **점**은 있다는 것만 알리면 될 때(새 기능).
- 보고 나면 사라져야 한다. 어떻게 하면 사라지는지 사용자가 짐작할 수 있어야 한다.
- 99를 넘으면 "99+"로 줄인다.
- 아이콘의 오른쪽 위 모서리에 살짝 걸친다. 아이콘 모양을 가리지 않는 크기로.
- 화면 낭독기에는 "쪽지, 안 읽음 2개"처럼 이름에 넣어 읽힌다.

## 흔한 실수

- 광고와 이벤트에 단다. 진짜 알림까지 믿지 않게 된다.
- 들어가도 안 지워진다. 어디에 새것이 있는지 찾아 헤맨다.
- 빨간 점 하나로 급한 일을 알린다. 급하면 배너나 알림으로.

## 코드

```html
<a href="/messages">쪽지 <span class="badge" aria-hidden="true">2</span><span class="sr-only">안 읽음 2개</span></a>
```
