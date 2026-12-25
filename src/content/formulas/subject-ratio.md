---
name: "주제 비율"
order: 71
topic: "아이콘과 이미지"
equation: "주제 면적 ÷ 화면 면적 — 보일 환경으로 정한다"
meaning: "같은 대상도 화면의 5%면 주변 맥락이, 40%면 대상 자체가 읽힌다. 정답 숫자는 없고, 어디서 얼마나 크게 보일지가 기준이다. 세로로 든 휴대폰에서 볼 가로 이미지는 위아래 여백 때문에 작아지니 주제를 평소보다 키운다."
source: "에이핫, 『디자인 구구단』(길벗, 2024) 1단 비율 · pp.20–35"
refs: ["design-gugudan"]
web: "데스크톱용 가로 히어로 이미지를 모바일에 그대로 줄이면 주제가 점이 된다. <picture>로 모바일용은 주제를 크게 잘라 따로 낸다."
demo: false
examples:
  - kind: show
    cap: "같은 등산객. 작으면 산이 주인공, 크면 사람이 주인공이다."
    html: |
      <div class="g2"><div class="st" style="gap:6px"><svg viewBox="0 0 150 100"><rect width="150" height="100" fill="var(--rule)"/><path d="M0 84L48 26l30 32 26-20 46 46v16H0Z" fill="var(--ink-3)"/><circle cx="104" cy="70" r="2.6" fill="var(--ink)"/><path d="M100 82c0-12 8-12 8 0Z" fill="var(--ink)"/></svg><small>약 1% · 산의 크기</small></div><div class="st" style="gap:6px"><svg viewBox="0 0 150 100"><rect width="150" height="100" fill="var(--rule)"/><path d="M0 70l30-30 40 34 40-40 40 40v26H0Z" fill="var(--ink-3)"/><circle cx="78" cy="34" r="18" fill="var(--ink)"/><path d="M40 100c2-60 74-60 76 0Z" fill="var(--ink)"/></svg><small>약 40% · 사람의 표정</small></div></div>
  - kind: bad
    cap: "목록의 작은 사진에 풍경 전체를 넣었다. 무엇이 찍혔는지 알 수 없다."
    html: |
      <div class="li"><svg viewBox="0 0 150 100" style="width:62px"><rect width="150" height="100" fill="var(--rule)"/><path d="M0 84L48 26l30 32 26-20 46 46v16H0Z" fill="var(--ink-3)"/><circle cx="104" cy="70" r="2.6" fill="var(--ink)"/></svg><div><b>혼자 걷는 능선 길</b><br><small>박나무 · 6분</small></div></div>
---

## 왜 필요한가

사진을 고를 때는 큰 모니터에서 보지만, 쓰이는 자리는 휴대폰의 60px 칸일 때가 많다. 거기서는 주제가 점이 된다. 보일 크기를 먼저 알아야 얼마나 가까이 잘라야 할지 정해진다.

## 이렇게 쓴다

- **작은 칸(100px 아래):** 얼굴이나 물건 하나가 칸의 절반을 넘게.
- **카드:** 주제와 약간의 배경. 무엇인지와 어디인지를 함께.
- **첫 화면의 큰 사진:** 여백을 남겨 글을 놓을 자리를 만든다.
- 한 사진을 여러 자리에 쓰면 자리마다 다시 자른다.

## 흔한 실수

- 가운데를 기준으로 자동으로 자른다. 주제가 가장자리에 있으면 머리가 잘린다.
- 목록의 사진마다 주제의 크기가 다르다. 옷 하나는 전신, 하나는 단추만 보이면 견줄 수 없다.
