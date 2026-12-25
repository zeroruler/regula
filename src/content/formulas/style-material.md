---
name: "머티리얼"
order: 62
topic: "비주얼 스타일"
equation: "종이 같은 면 + 높이(elevation)만큼의 그림자 + 의미 있는 움직임"
meaning: "2014년 Google이 발표한 디자인 언어. 면마다 높이가 있고, 높을수록 그림자가 커집니다. 깊이로 위계를 말하는 플랫 2.0의 한 갈래예요."
note: "쓰기 좋은 곳: 안드로이드 앱, 정보가 많은 도구. AI에게: \"Material Design 3, layered surfaces, elevation shadows, rounded containers\""
source: "Material Design (Google, 2014) · Material Design 3"
refs: ["material-design-3"]
demo: true
examples:
  - kind: show
    cap: "종이 카드들이 다른 높이에 놓였다. 떠 있는 둥근 버튼이 가장 높아 그림자가 가장 크다."
    html: |
      <div style="background:#F3EFF7;color:#1D1B20;padding:16px;position:relative;min-height:200px" class="st"><b style="font-size:17px">메모</b><div style="background:#fff;border-radius:12px;padding:14px;box-shadow:0 1px 3px #0004"><b>치과</b><br><small style="color:#49454f">화요일 3시</small></div><div style="background:#fff;border-radius:12px;padding:14px;box-shadow:0 1px 3px #0004"><b>세탁소 찾기</b></div><span style="position:absolute;right:14px;bottom:14px;width:52px;height:52px;border-radius:16px;background:#D9C8F5;box-shadow:0 5px 12px #0005;display:grid;place-items:center;font-size:24px">＋</span></div>
  - kind: bad
    cap: "모든 카드가 가장 높이 떠 있다. 높이가 뜻을 잃고 화면이 무겁다."
    html: |
      <div style="background:#F3EFF7;color:#1D1B20;padding:18px" class="st"><div style="background:#fff;border-radius:12px;padding:14px;box-shadow:0 14px 28px #0007"><b>메모</b></div><div style="background:#fff;border-radius:12px;padding:14px;box-shadow:0 14px 28px #0007"><b>치과</b></div><div style="background:#fff;border-radius:12px;padding:14px;box-shadow:0 14px 28px #0007"><b>세탁소 찾기</b></div></div>
---

## 언제 어울리나

안드로이드 앱, 부품이 많은 업무용 도구, 여러 사람이 함께 만드는 서비스에 맞다. 부품과 상태, 움직임까지 규칙이 정해져 있어서 처음부터 정할 것이 적다.

## 만드는 법

- **높이가 곧 중요도와 순서다.** 바닥 → 카드 → 메뉴 → 떠 있는 버튼 → 대화상자.
- 최근 판(Material 3)은 그림자보다 **면의 색 차이**로 층을 많이 나타낸다.
- 누르면 그 자리에서 물결이 퍼진다. 어디를 눌렀는지 알려 주는 반응이다.
- 색은 대표색 하나에서 여러 역할의 색을 뽑아 쓴다.

## 조심할 것

- 아이폰에서 그대로 쓰면 남의 집 가구 같다. 뒤로 가기, 스위치, 날짜 고르기는 그 기기의 방식을 따른다.
- 기본값 그대로 쓰면 다른 앱과 구별되지 않는다. 색, 모서리, 서체라도 바꾼다.
