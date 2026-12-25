---
name: "검색 제안"
en: "Search suggestions · Autocomplete"
category: "찾기와 거르기"
browse: 3
use_when: "검색어를 끝까지 치기 전에 맞는 말로 이끌 수 있을 때. 철자가 어렵거나 이름이 긴 상품, 정해진 범위(카테고리) 안에서 찾을 때."
avoid_when: "제안이 결과로 이어지지 않을 때(눌렀는데 결과가 없으면 안 된다). 목록이 길어 입력칸을 가릴 만큼일 때."
fits: "제안 몇 줄 · 범위나 썸네일은 필요할 때만"
confused_with: "콤보박스(입력): 콤보박스는 정해진 값 중 하나를 고르는 입력칸이고, 검색 제안은 고르지 않고 그냥 쳐도 된다"
source: "Kate Moran, 「Site Search Suggestions」 (NN/g, 2018) · Apple HIG Search fields · W3C WAI-ARIA APG Combobox"
refs: ["nngroup", "apple-hig"]
mock: "<div class=\"srf on\"><b style=\"width:22%\"></b><span>검색</span></div><div class=\"srs\"><b class=\"q\"></b><b style=\"width:30%\"></b></div><div class=\"srs\"><b style=\"width:18%\"></b><b class=\"q\"></b><b style=\"width:12%\"></b></div><div class=\"srs\"><b class=\"q\"></b><b style=\"width:44%\"></b></div>"
examples:
  - kind: good
    cap: "두 글자에 다음 낱말이 따라온다. 어디에서 찾은 것인지도 보인다."
    html: |
      <div class="st"><div class="f"><i style="border-color:var(--ink)">⌕　냄비|</i></div><div class="cd" style="gap:0;padding:4px 12px"><div class="li"><span>냄비 <b>받침</b></span></div><div class="li"><span>냄비 <b>뚜껑 26cm</b></span></div><div class="li"><span>냄비 <small>부엌용품에서</small></span><small>84개</small></div></div></div>
  - kind: bad
    cap: "제안을 눌렀더니 결과가 없다. 화면 끝까지 늘어져 키보드에 가린 것도 있다."
    html: |
      <div class="st"><div class="f"><i>⌕　냄비 뚜껑 분홍</i></div><div class="cd cr"><b>결과가 없습니다</b><small>(방금 제안에 있던 말인데…)</small></div></div>
---

## 이렇게 쓴다

- 쓴 부분이 아니라 **이어질 부분**을 굵게 한다. 달라지는 것이 눈에 띈다.
- 열 줄을 넘기지 않는다. 휴대폰에서는 키보드 위로 네댓 줄만 보인다.
- 눌러서 나올 결과가 있는 것만 제안한다.
- 낱말, 분류, 상품 바로 가기를 섞는다면 묶음 제목으로 나눈다.
- 화살표로 고르고 Enter로 찾는다. 고르면 칸에 그 말이 채워진다.

## 흔한 실수

- 누르면 칸만 채우고 찾지는 않는다. 바로 찾아 준다.
- 제안이 늦게 와서 누르려던 순간 줄이 바뀐다. 목록의 높이를 갑자기 바꾸지 않는다.
- 사람들이 많이 친 말을 거르지 않고 보여 준다. 비방이나 개인 정보가 섞일 수 있다.

## 코드

```js
let last;
input.addEventListener('input', () => {
  clearTimeout(last);
  last = setTimeout(async () => {
    const word = input.value.trim();
    const list = await suggest(word);
    if (word === input.value.trim()) show(list); // 늦게 온 옛 답은 버린다
  }, 200);
});
```
