---
name: "Regula"
order: 4
kind: "디자인 시스템"
concept: "노란 자. 노란 면의 아래 끝이 눈금이고, 나머지는 흰 종이에 검은 글자. 색은 노랑 하나, 서체도 하나."
tokens_from: "src/styles/tokens.css"
preview: "/"
used_in: ["Regula (이 사이트)"]
signatures:
  - "노란 자 — 위쪽 띠와 홈의 노란 면, 그 아래 끝에 새긴 눈금. 패턴을 줄 세우는 눈금도 같은 자"
  - "노랑은 면으로만 — 지금 있는 곳 · 찾은 말 · 눈금. 글자를 노랗게 칠하지 않는다"
  - "서체 하나 — 원티드 산스를 굵기와 크기로만 나눠 제목부터 숫자까지"
avoid:
  - "카드·박스를 남발하는 레이아웃"
  - "노란색 글자 (흰 배경에서 안 읽힘)"
swatch: ["--paper", "--surface", "--ink", "--ink-2", "--rule", "--mark"]
roles:
  bg: "--paper"
  surface: "--surface"
  ink: "--ink"
  ink2: "--ink-2"
  ink3: "--ink-3"
  border: "--rule"
  card-border: "--rule"
  key: "--ink"
  on-key: "--paper"
  danger: "--error"
  radius: "8px"
  card-radius: "10px"
  font: "--body"
  display: "--display"
---

## 메모

- 서체: 원티드 산스 하나(코드만 시스템 모노). v0.9까지는 제목 함렛 / 본문 IBM Plex Sans KR / 라벨 · 수치 IBM Plex Mono였다.
- v1.0에서 새로 그렸다. v0.1 원본은 저장소의 regula.html에 남아 있다.
- 토큰은 src/styles/tokens.css가 원본이다. PLAN §5 표와 같이 고친다.
