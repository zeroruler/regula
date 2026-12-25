---
name: "3D 아이콘"
order: 67
topic: "비주얼 스타일"
equation: "부피 있는 덩어리 + 위에서 오는 빛 + 부드러운 그림자 + 광택"
meaning: "아이콘을 사진처럼 입체로 그립니다. 눈에 잘 띄고 친근하지만, 작게 줄이면 뭉개지고 이미지 파일이 무거워요."
note: "쓰기 좋은 곳: 마케팅 화면, 빈 상태 · 온보딩의 큰 그림. 내비게이션 · 버튼 아이콘은 단순한 선 아이콘이 낫다. AI에게: \"3D icon, soft render, studio lighting, subtle gloss, front view\""
source: "인스타 릴스 @uxwoodytips (2026-11-01 출처 기록)"
refs: []
demo: true
examples:
  - kind: show
    cap: "큰 자리에 하나. 위에서 오는 빛과 바닥 그림자가 부피를 만든다."
    html: |
      <div style="background:#EEF1F8;color:#1d2740;padding:22px" class="cr st"><svg viewBox="0 0 120 100" style="width:130px"><defs><radialGradient id="i3a" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#ffd9a8"/><stop offset=".55" stop-color="#ff9f43"/><stop offset="1" stop-color="#c8631a"/></radialGradient></defs><ellipse cx="60" cy="92" rx="34" ry="6" fill="#1d274030"/><path d="M60 8c18 0 28 14 28 32v18l8 12H24l8-12V40C32 22 42 8 60 8Z" fill="url(#i3a)"/><ellipse cx="48" cy="30" rx="7" ry="13" fill="#ffffff90"/><circle cx="60" cy="78" r="9" fill="#b8560f"/></svg><b>알림을 켜 둘까요?</b><span class="b">켜기</span></div>
  - kind: bad
    cap: "메뉴의 20px 아이콘까지 3D로. 뭉개져서 무엇인지 알 수 없다."
    html: |
      <div class="st"><div class="li"><svg viewBox="0 0 120 100" style="width:20px"><path d="M60 8c18 0 28 14 28 32v18l8 12H24l8-12V40C32 22 42 8 60 8Z" fill="#ff9f43"/><ellipse cx="48" cy="30" rx="7" ry="13" fill="#ffffff90"/><circle cx="60" cy="78" r="9" fill="#b8560f"/></svg><span style="margin:0">알림</span></div><div class="li"><span style="width:18px;height:18px;border-radius:6px;background:radial-gradient(circle at 30% 25%,#cfe0ff,#4a6fd0 60%,#2a4590)"></span><span style="margin:0">화면</span></div><div class="li"><span style="width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#d8ffe6,#38b26a 60%,#1b6d3d)"></span><span style="margin:0">저장 공간</span></div></div>
---

## 언제 어울리나

첫 소개, 빈 화면, 축하, 상품 카테고리처럼 **크게 하나를 보일 때**. 딱딱한 금융이나 공공 서비스에 온기를 더하는 데도 자주 쓴다.

## 만드는 법

- 한 벌의 빛과 각도를 맞춘다. 하나는 왼쪽, 하나는 오른쪽에서 빛이 오면 합성처럼 보인다.
- 바닥 그림자를 옅게 깔아 떠 있지 않게 한다.
- 64px보다 큰 자리에만 쓰고, 작은 자리에는 같은 모양의 선 아이콘을 함께 만든다.

## 조심할 것

- 사진처럼 다뤄야 한다. WebP나 AVIF로 두 배 크기까지 준비하고 용량을 살핀다.
- 다크 모드에서 그림자와 투명한 가장자리를 확인한다.
- 유행을 많이 탄다. 로고나 핵심 메뉴에는 쓰지 않는다.
