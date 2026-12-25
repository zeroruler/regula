---
name: "페이드"
order: 55
topic: "움직임"
equation: "opacity 0 → 1, 약 150–200ms"
meaning: "자리에서 움직이지 않고 투명도만 바뀝니다. 어디서 왔는지 말하지 않는 가장 조용한 전환이라, 공간 관계가 없는 것에 맞아요."
note: "UI에서: 툴팁, 토스트, 같은 자리에서 내용만 바뀔 때. 두 화면을 겹쳐 페이드하면 잠깐 둘 다 흐릿하게 보이니 나가는 쪽을 먼저 빼고(fade through) 들어오게."
source: "Material Design 3 Motion (easing · duration) (fade · fade through 전환)"
refs: ["material-design-3"]
demo: true
examples:
  - kind: good
    cap: "저장 표시가 제자리에서 조용히 나타난다. 어디서 왔는지 말할 필요가 없는 소식이다."
    html: |
      <div class="st"><div class="f"><b>한 줄 소개</b><i>천천히 걷는 사람</i></div><small class="mv" style="--o:0;--d:400ms">✓ 저장했어요</small></div>
  - kind: bad
    cap: "다음 단계로 넘어가는데 페이드만. 앞으로 갔는지 뒤로 갔는지 알 수 없다."
    html: |
      <div class="wn mv" style="min-height:170px;--o:0;--d:900ms"><div class="hd">2 / 3</div><div class="bd"><h6>어디로 보낼까요?</h6><div class="f"><i class="ph">주소 찾기</i></div></div></div>
---

## 왜 필요한가

움직임은 관계를 설명한다. 설명할 관계가 없는데 움직이면 거짓말이 된다. 페이드는 "여기 있던 것이 바뀌었다"만 말하는, 가장 말수가 적은 전환이다.

## 이렇게 쓴다

- 툴팁, 저장 표시, 탭 내용이 바뀔 때, 이미지가 다 받아졌을 때.
- 나타날 때 150–200ms, 사라질 때 100–150ms.
- 살짝 크기를 바꾸면(0.96 → 1) 덜 밋밋하다. 메뉴나 모달에 흔하다.
- 움직임 줄이기를 켠 사람에게 큰 이동 대신 줄 수 있는 좋은 대안이다.

## 흔한 실수

- 두 화면을 동시에 흐리게 겹친다. 중간에 글자가 두 겹으로 보인다. 앞의 것을 먼저 빼고 뒤의 것을 넣는다.
- 투명도 0으로 숨긴 버튼이 여전히 눌리고 Tab으로 들러진다. 다 사라지면 `visibility: hidden`까지 준다.

## 코드

```css
.tip { opacity: 0; visibility: hidden; transition: opacity 150ms, visibility 150ms; }
.tip.open { opacity: 1; visibility: visible; }
```
