---
name: "캐러셀"
en: "Carousel"
category: "화면 구성"
hide: 5
use_when: "같은 자리에 비슷한 무게의 내용 몇 개를 돌려 가며 보여 줄 때 — 상품 사진 여러 장, 짧은 소개 단계."
avoid_when: "중요한 내용을 두 번째 장 뒤에 둘 때(대부분 첫 장만 본다), 자동으로 넘길 때. 홈 첫 화면의 큰 배너는 고정된 하나가 대개 낫다."
fits: "5장 이하 · 현재 위치 표시 · 다음 장이 살짝 보이게"
confused_with: "탭: 탭은 라벨로 무엇이 있는지 다 보여 주고, 캐러셀은 넘겨 보기 전엔 다음에 뭐가 있는지 모른다"
source: "Kara Pernice, 「Designing Effective Carousels」 (NN/g, 2013) · Jakob Nielsen, 「Auto-Forwarding Carousels and Accordions Annoy Users」 (NN/g, 2013) · W3C WAI-ARIA APG Carousel Pattern"
refs: ["nngroup"]
mock: "<div class=\"lyk\"><span class=\"on\"></span><span></span></div><div class=\"lyd\"><b></b><i></i><i></i><i></i></div>"
examples:
  - kind: good
    cap: "한 상품의 사진들. 다음 장이 걸쳐 보이고, 몇 장인지 알고, 손으로 넘긴다."
    html: |
      <div class="st"><div class="rw" style="overflow:hidden;gap:8px"><i class="im" style="flex:0 0 78%;height:130px"></i><i class="im" style="flex:0 0 78%;height:130px;opacity:.6"></i></div><div class="sb"><span class="b o" style="padding:5px 12px">‹</span><small>1 / 5</small><span class="b o" style="padding:5px 12px">›</span></div></div>
  - kind: bad
    cap: "첫 화면에서 3초마다 저절로 넘어간다. 읽는 중에 사라지고, 둘째 장부터는 거의 못 본다."
    html: |
      <div style="position:relative"><i class="im" style="height:170px"></i><b style="position:absolute;left:16px;top:52px;font-size:20px;color:var(--surface);text-shadow:0 1px 5px #000">겨울 세일이 시작…</b><div style="position:absolute;bottom:10px;left:0;right:0;text-align:center;letter-spacing:5px;color:var(--surface)">●○○○○○○</div></div>
---

## 쓰기 전에

여러 부서의 소식을 한자리에 넣으려고 쓰는 캐러셀은 대개 실패한다. 첫 장만 보고 지나가기 때문이다. **가장 중요한 하나를 고정**하고 나머지는 아래에 늘어놓는 편이 낫다.

## 이렇게 쓴다

- **같은 종류를 이어 보는 것**에 좋다. 상품 사진, 이어지는 그림, 비슷한 추천.
- 저절로 넘기지 않는다. 꼭 해야 한다면 멈춤 버튼을 둔다.
- 다음 장을 살짝 보이게 한다. 점보다 분명한 단서다.
- 이전 · 다음 버튼은 44px 이상. 밀기만으로 넘기게 하지 않는다.
- 끝에서 처음으로 되감기면 몇 장을 봤는지 잃는다. 끝에서는 멈춘다.

## 흔한 실수

- 사진 안에 글자를 그려 넣는다.
- 화면 밖의 장까지 Tab으로 들러진다.

## 코드

```css
.track { display: grid; grid-auto-flow: column; grid-auto-columns: 82%; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; }
.track > * { scroll-snap-align: start; }
```
