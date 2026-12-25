---
name: "스큐어모피즘"
order: 60
topic: "비주얼 스타일"
equation: "실제 사물의 재질 + 빛 + 그림자 + 질감"
meaning: "가죽, 종이, 금속처럼 실제 물건을 흉내 냅니다. 무엇을 누르고 돌릴지 익숙해서 알기 쉽지만, 장식이 많고 금방 낡아 보여요. iOS 6까지의 Apple 앱이 대표적이고, 2013년 iOS 7에서 평면으로 바뀌었습니다."
note: "쓰기 좋은 곳: 실제 도구를 흉내 내는 앱(악기, 카메라 다이얼), 감성이 중요한 브랜드. AI에게: \"skeuomorphic, realistic textures, paper and leather, soft lighting\""
source: "Kate Moran, 「Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better for Users」 (NN/g, 2015)"
refs: ["nngroup"]
demo: true
examples:
  - kind: show
    cap: "종이의 결, 바느질 선, 눌린 글자. 수첩이라는 것을 설명하지 않아도 안다."
    html: |
      <div style="background:linear-gradient(#7a4a2a,#5d351c);border-radius:12px;padding:14px;box-shadow:inset 0 1px 0 #c99b73,0 8px 18px #0006"><div style="border:1.5px dashed #d9b48f;border-radius:8px;padding:10px"><div style="background:repeating-linear-gradient(#fdf8e6 0 25px,#cfd9e4 25px 26px);color:#33291c;padding:4px 14px 10px;border-radius:3px;box-shadow:inset 0 2px 6px #0003;line-height:26px"><b>장볼 것</b><br>두부 한 모<br>대파 한 단</div></div></div>
  - kind: bad
    cap: "재질만 흉내 냈다. 나사와 금속판이 많아 무엇이 눌리는지 오히려 헷갈린다."
    html: |
      <div style="background:repeating-linear-gradient(90deg,#9aa0a6 0 2px,#b9bec3 2px 4px);border-radius:8px;padding:18px;color:#222;box-shadow:inset 0 0 0 3px #6d7278" class="st"><div class="sb"><span>⊕</span><b style="text-shadow:0 1px 0 #fff">계정 관리</b><span>⊕</span></div><div style="background:linear-gradient(#ddd,#888);padding:10px;border-radius:4px;box-shadow:inset 0 1px 0 #fff">프로필</div><div style="background:linear-gradient(#ddd,#888);padding:10px;border-radius:4px;box-shadow:inset 0 1px 0 #fff">2026년 9월 가입</div></div>
---

## 언제 어울리나

낯선 기능을 이미 아는 물건에 빗댈 때 힘이 있다. 돌리는 손잡이, 넘기는 종이처럼 **조작 방법까지 닮은 것**이 좋은 쓰임이다. 악기, 필름 카메라, 수첩 앱에는 지금도 살아 있다.

## 만드는 법

- 빛의 방향을 하나로 정하고, 모든 면의 위쪽을 밝게 아래쪽을 어둡게 한다.
- 질감은 아주 옅게 깔고 글자 자리는 비운다.
- 만질 수 있는 것에만 두께를 준다. 두께가 곧 "눌러도 된다"는 신호다.

## 조심할 것

- 흉내 낸 물건을 모르는 세대에게는 뜻이 없다. 플로피 디스크 저장 아이콘이 그렇다.
- 다크 모드와 여러 화면 크기에서 그림을 새로 그려야 한다.
- 전부 다 할 필요는 없다. 버튼이 살짝 눌리는 느낌만 빌려 와도 된다.

## 코드

```css
.key { background: linear-gradient(#fff, #e3e3e3); border: 1px solid #b5b5b5; border-radius: 8px; box-shadow: 0 2px 0 #9a9a9a; }
.key:active { transform: translateY(2px); box-shadow: 0 0 0 #9a9a9a; }
```
