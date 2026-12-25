---
name: "클레이모피즘"
order: 65
topic: "비주얼 스타일"
equation: "크게 둥근 덩어리 + 안쪽 그림자 두 겹 + 부드러운 바깥 그림자"
meaning: "말랑한 점토를 부풀린 것 같은 입체감. 친근하고 장난스러워서 아이 · 취미 서비스에 어울리지만, 정보가 많은 화면에서는 덩어리마다 무거워 보입니다."
note: "쓰기 좋은 곳: 일러스트, 온보딩, 빈 상태. AI에게: \"claymorphism, soft 3D clay, inflated rounded shapes, inner shadows, pastel\""
source: "인스타 릴스 @uxwoodytips (2026-11-01 출처 기록) · 이름을 널리 알린 글: Michał Malewicz 「Claymorphism in User Interfaces」 (Hype4 Academy) — Smashing Magazine(Adrian Bece, 2022)은 그가 지었다고 쓰지만 원문은 지었다고 말하지 않아 처음 쓴 사람은 확정 못 함"
refs: []
demo: true
examples:
  - kind: show
    cap: "부풀린 점토 같은 덩어리. 큰 버튼 몇 개뿐인 아이 화면에 어울린다."
    html: |
      <div style="background:#FDE8D7;color:#4a2c1a;padding:24px" class="cr st"><b style="font-size:18px">오늘은 뭐 하고 놀까?</b><div class="g2" style="width:100%;gap:16px"><div style="background:#FFB38A;border-radius:28px;padding:22px 8px;box-shadow:inset -6px -8px 12px #d97c4a88,inset 6px 8px 12px #ffffff90,0 12px 20px #c9774955;text-align:center"><b>그림</b></div><div style="background:#9ED8C0;border-radius:28px;padding:22px 8px;box-shadow:inset -6px -8px 12px #5da48788,inset 6px 8px 12px #ffffff90,0 12px 20px #5da48755;text-align:center"><b>노래</b></div></div></div>
  - kind: bad
    cap: "표와 숫자까지 점토로. 덩어리마다 무거워서 정작 숫자가 눈에 안 들어온다."
    html: |
      <div style="background:#E6E4FB;color:#4a4370;padding:18px;font-size:12.5px;text-align:center" class="g3"><div style="background:#C9C3FF;border-radius:20px;padding:16px 2px;box-shadow:inset -5px -6px 10px #8d84d888,inset 5px 6px 10px #ffffff90,0 10px 16px #8d84d855">매출<br>1,204</div><div style="background:#C9C3FF;border-radius:20px;padding:16px 2px;box-shadow:inset -5px -6px 10px #8d84d888,inset 5px 6px 10px #ffffff90,0 10px 16px #8d84d855">환불<br>12</div><div style="background:#C9C3FF;border-radius:20px;padding:16px 2px;box-shadow:inset -5px -6px 10px #8d84d888,inset 5px 6px 10px #ffffff90,0 10px 16px #8d84d855">재고<br>381</div><div style="background:#C9C3FF;border-radius:20px;padding:16px 2px;box-shadow:inset -5px -6px 10px #8d84d888,inset 5px 6px 10px #ffffff90,0 10px 16px #8d84d855">방문<br>9,820</div><div style="background:#C9C3FF;border-radius:20px;padding:16px 2px;box-shadow:inset -5px -6px 10px #8d84d888,inset 5px 6px 10px #ffffff90,0 10px 16px #8d84d855">가입<br>87</div><div style="background:#C9C3FF;border-radius:20px;padding:16px 2px;box-shadow:inset -5px -6px 10px #8d84d888,inset 5px 6px 10px #ffffff90,0 10px 16px #8d84d855">문의<br>5</div></div>
---

## 언제 어울리나

아이용 앱, 취미 서비스, 앱 소개 페이지처럼 **놀이의 기분**이 필요한 곳. 3D 그림과 함께 쓰면 잘 붙는다.

## 만드는 법

- 모서리는 아주 둥글게, 안쪽 그림자를 두 겹(밝은 쪽 · 어두운 쪽) 넣는다.
- 그림자는 검정 대신 면의 색을 어둡게 한 것으로. 그래야 말랑해 보인다.
- 색은 밝고 부드러운 것으로 두세 개.

## 조심할 것

- 덩어리마다 자리를 많이 차지한다. 한 화면에 서너 개까지.
- 밝은 파스텔 위의 흰 글자는 거의 읽히지 않는다. 같은 계열의 아주 어두운 색을 쓴다.
- 은행이나 병원처럼 믿음이 먼저인 곳에서는 가벼워 보일 수 있다.

## 코드

```css
.clay { background: #FFB38A; border-radius: 28px; box-shadow: inset -6px -8px 12px rgb(217 124 74 / .5), inset 6px 8px 12px rgb(255 255 255 / .6), 0 12px 20px rgb(201 119 73 / .35); }
```
