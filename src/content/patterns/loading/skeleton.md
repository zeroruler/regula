---
name: "스켈레톤"
en: "Skeleton screen"
category: "로딩"
wait: 5
use_when: "화면 전체나 목록을 처음 불러올 때, 2–10초쯤. 실제 레이아웃 모양의 회색 틀이 먼저 자리를 잡는다."
avoid_when: "실제 모양과 다른 틀(다 불러오면 화면이 튄다), 10초 넘게 걸리는 작업, 작은 부분 하나."
fits: "2–10초 · 화면 전체 첫 로드"
confused_with: "스피너: 스켈레톤은 내용이 들어설 자리를 미리 보여 줘서 레이아웃이 튀지 않는다. 반짝임 효과는 움직임 줄이기 설정을 따른다"
source: "Nielsen Norman Group 「Skeleton Screens 101」"
refs: ["nngroup"]
mock: "<div class=\"skm\"><i style=\"width:30%\"></i><i></i><i style=\"width:85%\"></i></div><div class=\"skm\" style=\"margin-top:12px\"><i style=\"width:30%\"></i><i></i><i style=\"width:70%\"></i></div>"
examples:
  - kind: good
    cap: "올 것과 똑같은 모양의 빈틀. 다 받아도 화면이 움직이지 않는다."
    html: |
      <div class="g2"><div class="cd"><i style="height:60px;background:var(--rule)"></i><i class="bar" style="width:80%"></i><i class="bar" style="width:45%"></i></div><div class="cd"><i class="im" style="height:60px"></i><b style="line-height:1">숲속 오두막</b><small style="line-height:1">평창 · 4인</small></div></div>
  - kind: bad
    cap: "틀은 세 줄짜리 목록인데 온 것은 큰 사진. 화면이 통째로 튄다."
    html: |
      <div class="g2" style="align-items:start"><div class="cd"><i class="bar"></i><i class="bar"></i><i class="bar"></i></div><div class="cd"><i class="im" style="height:110px"></i><b>숲속 오두막</b><span class="b">예약</span></div></div>
---

## 이렇게 쓴다

- **화면 전체나 큰 구역을 처음 불러올 때**, 대략 2–10초쯤 걸리는 일에.
- 진짜 배치를 따라 그린다. 사진 자리, 제목 자리, 줄 수.
- 바뀌지 않는 것(제목, 메뉴)은 처음부터 진짜로 보인다. 빈틀은 자료가 필요한 곳에만.
- 색은 바탕보다 조금 진한 회색 하나. 반짝이는 효과는 아주 느리고 옅게.
- 온 것부터 하나씩 채운다.

## 흔한 실수

- 0.3초면 끝나는 데 띄운다. 번쩍이기만 한다.
- 비었거나 실패했는데 계속 빈틀이다. 몇 초 뒤에는 그렇다고 말한다.
- 화면 낭독기가 빈 상자를 하나씩 읽는다. 숨기고 "불러오는 중" 한 번만 알린다.

## 코드

```html
<section aria-busy="true">
  <p role="status" class="sr-only">숙소를 불러오는 중</p>
  <div class="skel" aria-hidden="true"></div>
</section>
```
