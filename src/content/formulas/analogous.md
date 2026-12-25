---
name: "유사색"
order: 13
topic: "색"
equation: "h ∈ { h₁ − 30°, h₁, h₁ + 30° }"
meaning: "이웃한 색끼리 묶은 조합. 부드럽고 안정적이지만 강조가 약해서, 보통 하나를 주조색으로 두고 나머지를 보조로 쓴다."
source: "색상환 배색 관례 · Johannes Itten, 『The Art of Color』의 12색상환"
refs: []
demo: true
examples:
  - kind: good
    cap: "초록에서 청록까지 이웃한 색만 썼다. 차분하고, 진한 하나가 버튼을 맡는다."
    html: |
      <div style="background:#EAF4EC;color:#123524;padding:18px;border-radius:6px" class="st"><h5>오늘의 산책</h5><div class="g3" style="text-align:center;font-size:13px"><div style="background:#CFE8C9;padding:12px 4px;border-radius:4px"><b>4.2km</b><br>거리</div><div style="background:#BFE3D3;padding:12px 4px;border-radius:4px"><b>58분</b><br>시간</div><div style="background:#B5DEE0;padding:12px 4px;border-radius:4px"><b>6,120</b><br>걸음</div></div><span class="b" style="background:#14532D;border-color:#14532D;color:#fff;align-self:flex-start">기록 저장</span></div>
  - kind: bad
    cap: "이웃한 색끼리 밝기까지 같다. 버튼도 카드도 한 덩어리로 묻힌다."
    html: |
      <div style="background:#A8D5A2;color:#5FA777;padding:18px;border-radius:6px" class="st"><h5>오늘의 산책</h5><div class="g3" style="text-align:center;font-size:13px"><div style="background:#9ED1A9;padding:12px 4px"><b>4.2km</b><br>거리</div><div style="background:#9BD0B4;padding:12px 4px"><b>58분</b><br>시간</div><div style="background:#98CDBE;padding:12px 4px"><b>6,120</b><br>걸음</div></div><span class="b" style="background:#93C9A3;border-color:#93C9A3;color:#5FA777;align-self:flex-start">기록 저장</span></div>
---

## 왜 필요한가

나란한 색은 자연에서 흔히 함께 보이는 조합이라 거슬리지 않는다. 숲의 초록과 청록, 노을의 노랑과 주황이 그렇다. 대신 서로 닮아서, 색만으로는 무엇이 중요한지 말해 주지 못한다.

## 이렇게 쓴다

- **하나를 대장으로.** 가장 많이 쓸 색을 정하고 나머지 둘은 옅은 면에만 쓴다.
- **밝기를 벌린다.** 색상이 비슷하니 위계는 명도 차이로 만든다. 옅은 바탕, 중간 면, 아주 진한 글자와 버튼.
- **강조가 모자라면** 반대쪽 색을 한 점만 빌려 온다.

## 흔한 실수

- 그래프의 종류 구분에 쓴다. 선 세 개가 모두 초록 계열이면 범례와 짝을 맞출 수 없다.
- 성공을 뜻하는 초록과 브랜드의 초록이 겹친다. 상태색은 한 단계 다르게 하거나 아이콘을 붙인다.

## 코드

```css
:root { --h: 160; --a: oklch(0.92 0.05 calc(var(--h) - 30)); --b: oklch(0.92 0.05 var(--h)); --c: oklch(0.92 0.05 calc(var(--h) + 30)); --strong: oklch(0.38 0.09 var(--h)); }
```
