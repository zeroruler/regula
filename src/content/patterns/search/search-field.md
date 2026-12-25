---
name: "검색창"
en: "Search field"
category: "찾기와 거르기"
browse: 1
use_when: "찾을 것의 이름을 사용자가 이미 알 때. 항목이 많아 메뉴로 다 보여 줄 수 없는 사이트라면 모든 페이지의 같은 자리(대개 위쪽)에 둔다."
avoid_when: "항목이 몇 개뿐이라 한눈에 다 보일 때. 검색이 실제로는 일부만 뒤지는데 전체를 뒤지는 것처럼 보일 때(범위를 placeholder로 밝힌다)."
fits: "입력칸은 흔한 검색어가 다 보일 만큼 넓게"
confused_with: "돋보기 아이콘만: 사람들은 돋보기를 검색으로 알아보지만, 입력칸 없이 아이콘만 두면 검색을 찾기 어려워진다"
source: "Jakob Nielsen, 「Search: Visible and Simple」 (NN/g, 2001) · Katie Sherwin, 「The Magnifying-Glass Icon in Search Design」 (NN/g, 2014) · Apple HIG Search fields"
refs: ["nngroup", "apple-hig"]
mock: "<div class=\"srf\"><b style=\"width:44%\"></b><span>검색</span></div><div class=\"srl\"><i></i><b></b></div><div class=\"srl\"><i></i><b style=\"width:52%\"></b></div><div class=\"srl\"><i></i><b style=\"width:60%\"></b></div>"
examples:
  - kind: good
    cap: "넓은 칸, 무엇을 찾을 수 있는지 알려 주는 말, 지우는 버튼."
    html: |
      <div class="st"><div class="f"><i style="min-height:46px"><span>⌕　서울 근교 캠핑장|</span><span>✕</span></i></div><small>숙소 이름, 지역, 역 이름으로 찾아보세요</small></div>
  - kind: bad
    cap: "돋보기만 있고 칸은 네 글자 폭. 무엇을 뒤지는지도 모른다."
    html: |
      <div class="sb"><b>여행 가자</b><div class="f" style="width:78px"><i style="white-space:nowrap;overflow:hidden">교 캠핑장</i></div></div>
---

## 이렇게 쓴다

- 내용이 많고 **무엇을 찾는지 아는 사람**이 올 때. 가게, 도움말, 자료.
- 칸을 돋보기 뒤에 숨기지 않는다. 많이 쓰는 기능이면 늘 펼쳐 둔다.
- 폭은 흔한 검색어가 다 보일 만큼. 쓴 말이 잘리면 틀린 곳을 못 본다.
- 결과 화면에서도 **쓴 말을 칸에 남겨** 고쳐 찾게 한다.
- Enter와 버튼 둘 다로 찾는다.

## 결과가 더 중요하다

- 오타, 띄어쓰기, 비슷한 말까지 찾아 준다.
- 어디가 맞았는지 굵게 보이고, 몇 개인지 알린다.
- 사람들이 무엇을 찾다 실패했는지 모아 본다. 다음에 할 일이 거기 있다.

## 흔한 실수

- 일부만 뒤지면서 말하지 않는다. "주문 안에서 찾기"라고 쓴다.
- 자동 고침이 고유한 이름을 바꿔 버린다.

## 코드

```html
<form role="search" action="/search">
  <label class="sr-only" for="q">숙소 찾기</label>
  <input id="q" name="q" type="search" enterkeyhint="search" placeholder="지역, 숙소 이름">
  <button>찾기</button>
</form>
```
