---
name: "탭"
en: "Tabs"
category: "내비게이션"
scope: 2
use_when: "한 화면 안에서 같은 수준의 보기 몇 개를 오갈 때. 상세 정보 · 리뷰 · 문의."
avoid_when: "순서대로 거쳐야 하는 단계(그때는 단계 표시), 사람들이 내용을 나란히 비교해야 할 때 — 탭은 한 번에 하나만 보인다."
fits: "2–5개 · 라벨은 한두 단어"
confused_with: "하단 탭 바: 탭은 화면 안의 보기를 바꾸고, 하단 탭 바는 앱의 최상위 목적지를 바꾼다. 키보드에선 화살표로 탭 사이를 움직인다"
source: "W3C WAI-ARIA Authoring Practices 「Tabs Pattern」 · Material Design 3 Tabs"
refs: ["material-design-3"]
mock: "<div class=\"tabs\"><span class=\"on\">상세</span><span>리뷰</span><span>문의</span></div><div class=\"ln d\" style=\"margin-top:12px\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div>"
examples:
  - kind: good
    cap: "같은 상품에 대한 다른 면. 이름만 보고 어디에 무엇이 있는지 안다."
    html: |
      <div class="wn"><div class="bd" style="flex:none"><h6>접이식 의자</h6></div><div class="rw" style="gap:22px;padding:0 14px;border-bottom:1px solid var(--rule)"><b style="padding-bottom:9px;border-bottom:3px solid var(--ink)">설명</b><span style="padding-bottom:9px">크기</span><span style="padding-bottom:9px">후기 128</span></div><div class="bd"><p>한 손으로 접히고 3.2kg이라 가볍습니다.</p><i class="bar" style="width:70%"></i></div></div>
  - kind: bad
    cap: "견줘야 할 두 요금제를 탭으로 나눴다. 앞의 것을 외운 채 왔다 갔다 한다."
    html: |
      <div class="wn"><div class="rw" style="gap:22px;padding:12px 14px 0;border-bottom:1px solid var(--rule)"><b style="padding-bottom:9px;border-bottom:3px solid var(--ink)">기본</b><span style="padding-bottom:9px">가족</span></div><div class="bd"><div class="li"><span>요금</span><b>9,900원</b></div><div class="li"><span>인원</span><b>2명</b></div><div class="li"><span>저장 공간</span><b>50GB</b></div></div></div>
---

## 이렇게 쓴다

- **나란히 볼 필요가 없는** 서로 다른 내용에. 견줘야 하면 표로 펼친다.
- 이름은 한두 낱말. 두 줄이 되면 탭이 너무 많다는 뜻이다.
- 처음 탭에 가장 많이 찾는 것을 둔다. 나머지 탭은 훨씬 덜 열린다.
- 고른 탭은 굵기와 선으로, 아래 내용과 이어져 보이게.
- 좁은 화면에서 넘치면 옆으로 밀게 하되 마지막 탭이 잘려 보여야 더 있는 줄 안다.

## 흔한 실수

- 탭을 옮기면 쓰던 폼이 지워진다.
- 뒤로 가기를 누르면 앞 탭이 아니라 앞 페이지로 간다. 탭이 큰 내용이라면 주소를 나눠 준다.
- 탭 안에 탭을 넣는다.

## 코드

```html
<div role="tablist" aria-label="상품 정보">
  <button role="tab" id="t1" aria-controls="p1" aria-selected="true">설명</button>
  <button role="tab" id="t2" aria-controls="p2" aria-selected="false" tabindex="-1">크기</button>
</div>
<div role="tabpanel" id="p1" aria-labelledby="t1">…</div>
```
