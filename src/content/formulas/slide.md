---
name: "슬라이드"
order: 56
topic: "움직임"
equation: "translate(가장자리 → 제자리) + ease-out"
meaning: "화면 가장자리에서 밀려 들어옵니다. 나온 방향이 곧 \"이것이 어디에 붙어 있는지\"를 말해요 — 아래에서 오면 시트, 옆에서 오면 다음 단계나 드로어."
note: "UI에서: 들어온 방향으로 나가게 한다. 앞으로 가는 단계는 오른쪽에서, 뒤로 가면 왼쪽으로 — 방향을 섞으면 길을 잃습니다."
source: "Material Design 3 Motion (easing · duration) (shared axis 전환) · Apple HIG Motion"
refs: ["material-design-3", "apple-hig"]
demo: true
examples:
  - kind: good
    cap: "다음 단계가 오른쪽에서 들어온다. 뒤로 가면 왼쪽에서 온다. 방향이 곧 지도다."
    html: |
      <div class="wn" style="min-height:170px"><div class="hd"><span>‹ 2 / 3</span></div><div class="bd mv" style="--t:translateX(100%);--d:450ms;--e:cubic-bezier(0,0,.2,1)"><h6>어디로 보낼까요?</h6><div class="f"><i class="ph">주소 찾기</i></div><span class="b w">다음</span></div></div>
  - kind: bad
    cap: "아래에서 온 시트가 옆으로 나간다. 어디로 사라졌는지 짐작할 수 없다."
    html: |
      <div class="wn" style="min-height:170px"><div class="hd">지도</div><div class="sh mv" style="--t:translateX(-105%);--d:500ms"><b>가까운 약국</b><small>옆에서 와서 아래에 붙음</small></div></div>
---

## 왜 필요한가

사람은 화면 밖에도 자리가 있다고 상상한다. 오른쪽에서 온 화면은 오른쪽에 있었던 것이고, 다시 그리로 돌아갈 것이다. 이 상상이 맞아떨어지면 길을 잃지 않는다.

## 이렇게 쓴다

- **옆:** 다음 단계, 목록에서 상세, 옆 메뉴.
- **아래:** 시트, 키보드, 잠깐 떠 있는 재생기.
- **위:** 짧은 알림.
- 온 길로 돌아간다. 오른쪽에서 왔으면 오른쪽으로 나간다.
- 화면 전체를 밀 때는 뒤의 화면도 조금(30%쯤) 함께 밀면 깊이가 생긴다.

## 흔한 실수

- `left`나 `margin`을 움직인다. 매 순간 배치를 다시 셈해 버벅인다. `transform`을 쓴다.
- 아랍어처럼 오른쪽에서 왼쪽으로 읽는 화면에서도 방향을 그대로 둔다.

## 코드

```css
.step-enter { animation: from-right 280ms cubic-bezier(0, 0, .2, 1); }
@keyframes from-right { from { transform: translateX(100%); } }
```
