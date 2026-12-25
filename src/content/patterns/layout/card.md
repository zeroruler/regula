---
name: "카드"
en: "Card"
category: "화면 구성"
hide: 3
use_when: "사진 · 제목 · 요약처럼 종류와 양이 다른 내용을 한 덩어리씩 둘러보게 할 때. 상품 둘러보기, 기사 모음, 대시보드 위젯."
avoid_when: "특정 항목 하나를 찾을 때, 여러 항목을 견줄 때 — 카드는 요소 자리가 제각각이라 눈이 오간다. 모든 것을 카드로 감싸면 상자만 남는다."
fits: "한 줄에 2–4장 · 카드 하나에 행동 1–2개"
confused_with: "목록: 카드는 둘러보기(browse), 목록은 찾기(search)와 견주기에 맞는다. 묶음만 필요하면 상자 대신 간격(근접성)으로"
source: "Page Laubheimer, 「Cards: UI-Component Definition」 (NN/g, 2016)"
refs: ["nngroup"]
mock: "<div class=\"lyc\"><span><i></i><b></b><s></s></span><span><i></i><b style=\"width:60%\"></b><s></s></span><span><i></i><b></b><s style=\"width:40%\"></s></span></div>"
examples:
  - kind: good
    cap: "사진, 제목, 가격이 늘 같은 자리. 보고 고르는 화면에 맞다."
    html: |
      <div class="g2"><div class="cd" style="padding:0;overflow:hidden"><i class="im"></i><div style="padding:0 12px 12px"><b>한옥 하룻밤</b><br><small>전주 · 2인</small><br><b>80,000원</b></div></div><div class="cd" style="padding:0;overflow:hidden"><i class="im"></i><div style="padding:0 12px 12px"><b>숲속 오두막</b><br><small>평창 · 4인</small><br><b>120,000원</b></div></div></div>
  - kind: bad
    cap: "견줘야 할 것을 카드로. 저장 공간이 어느 줄인지 카드마다 찾아야 한다."
    html: |
      <div class="g2" style="font-size:12.5px"><div class="cd"><b>기본</b><span>두 명이 쓰고 50GB까지, 한 달에 9,900원</span><span class="b w">고르기</span></div><div class="cd"><b>가족</b><span>한 달 14,900원</span><small>광고 없음</small><span>저장 200GB · 5명</span><span class="b w">고르기</span></div></div>
---

## 이렇게 쓴다

- **서로 다른 것을 훑으며 고를 때.** 숙소, 요리법, 영상, 글.
- 카드마다 같은 뼈대. 사진 비율, 제목 줄 수, 버튼 자리를 맞춘다.
- 카드 하나는 이야기 하나. 누르면 갈 곳도 하나.
- 제목이 길면 두 줄까지 보이고 줄인다. 카드의 높이가 고르다.
- 카드 전체를 누르게 하려면 제목만 링크로 두고 누르는 범위를 넓힌다. 통째로 링크로 감싸면 낭독기가 전부를 읽는다.

## 흔한 실수

- 글자만 있는 것까지 카드로 만든다. 목록이 더 많이, 더 빨리 보인다.
- 하나를 찾는 화면에 쓴다. 이름을 알고 찾을 때는 한 줄로 선 목록이 빠르다.
- 테두리, 그림자, 바탕색, 둥근 모서리를 다 준다.

## 코드

```css
.cards { display: grid; gap: 20px; grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr)); }
.card { position: relative; }
.card h3 a::after { content: ""; position: absolute; inset: 0; } /* 카드 전체가 눌린다 */
```
