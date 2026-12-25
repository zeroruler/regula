---
name: "질감 대비"
order: 81
topic: "조형"
equation: "배경 질감 : 주제 질감 ≈ 8 : 2 (5 : 5면 다툰다)"
meaning: "질감이 다른 두 면은 면적이 비슷하면 서로 경쟁한다. 한쪽을 넓게 깔아 배경으로 만들면 좁은 쪽이 주제로 선다. 반사율이 높고 디테일이 많은 질감일수록 눈을 먼저 끈다. 과하게 쓰면 지저분해진다."
source: "에이핫, 『디자인 구구단』(길벗, 2024) 5단 질감 · pp.100–111"
refs: ["design-gugudan"]
note: "쓰는 질감은 내용과 이어질 때 힘이 세다. 실사 수준의 디테일보다 목적에 맞는 정도를 고르는 판단이 중요하다."
web: "배경에 그레인·패턴을 깔면 글자와 카드 면은 매끈하게 둔다. 질감은 넓은 면 한 곳에만."
demo: false
examples:
  - kind: good
    cap: "넓은 면은 매끈하게, 사진 하나만 결이 있다. 눈이 곧장 사진으로 간다."
    html: |
      <div style="background:var(--paper);padding:18px;display:grid;grid-template-columns:2fr 1fr;gap:16px;align-items:center"><div class="st"><h5>손으로 짠 바구니</h5><p>왕골을 말려 사흘 동안 엮습니다.</p></div><i style="height:96px;background:repeating-linear-gradient(45deg,var(--ink) 0 3px,transparent 3px 7px),repeating-linear-gradient(-45deg,var(--ink-3) 0 3px,transparent 3px 7px)"></i></div>
  - kind: bad
    cap: "배경에도 무늬, 사진에도 무늬. 글자는 그 사이에 묻혔다."
    html: |
      <div style="background:repeating-linear-gradient(90deg,var(--rule) 0 4px,transparent 4px 9px),repeating-linear-gradient(0deg,var(--ink-3) 0 1px,transparent 1px 8px);padding:18px;display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:center"><div class="st"><h5>손으로 짠 바구니</h5><p>왕골을 말려 사흘 동안 엮습니다.</p></div><i style="height:110px;background:repeating-linear-gradient(45deg,var(--ink) 0 3px,transparent 3px 7px),repeating-linear-gradient(-45deg,var(--ink-3) 0 3px,transparent 3px 7px)"></i></div>
---

## 왜 필요한가

거친 것과 매끈한 것이 만나면 둘 다 또렷해진다. 하지만 거친 것 둘이 비슷한 넓이로 만나면 서로 주인공이 되려고 다툰다. 사진, 무늬, 빽빽한 글은 화면에서 모두 "거친 면"이다.

## 이렇게 쓴다

- 사진이 복잡하면 바탕은 단색, 사진이 단순하면 바탕에 옅은 결을 넣을 수 있다.
- 결은 **한 화면에 하나**만 주인공으로 둔다. 나머지는 대비를 아주 낮춘다.
- 글자 뒤에는 결을 깔지 않는다. 필요하면 글자 자리만 단색으로 덮는다.

## 흔한 실수

- 종이 질감이나 노이즈를 화면 전체에 진하게 깐다. 글자가 지저분해지고 파일도 무거워진다.
- 상품 사진마다 배경이 다르다. 목록에서는 배경을 하나로 통일해야 물건이 보인다.
