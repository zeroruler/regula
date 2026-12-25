---
name: "간격의 위계"
order: 4.1
topic: "비율과 간격"
equation: "요소 안 < 묶음 안 < 묶음 사이 < 구역 사이"
meaning: "근접성을 한 번이 아니라 여러 층으로 쓴다. 제목과 설명 사이보다 카드끼리, 카드끼리보다 구역끼리를 한 단계 이상 더 벌려야 층이 읽힌다. 주위에 여백이 많은 요소일수록 더 중요해 보이므로, 큰 제목은 위아래를 넉넉히 비우고 하위 제목으로 갈수록 줄인다."
source: "IBM Carbon, Spacing 「Designing with space」(Creating relationships · Creating hierarchy) · Atlassian Design System, Spacing 「Group by proximity」 「Create order and hierarchy」 · 『Refactoring UI』 「Avoid ambiguous spacing」 p.83"
refs: ["ibm-carbon","refactoring-ui","laws-of-ux"]
note: "두 층의 간격이 같으면 묶음이 사라진다. 바탕 원리는 게슈탈트의 근접성이다."
web: "카드 안 제목–설명 8, 카드 안쪽 여백 16, 카드 사이 24–32, 구역 사이 64처럼 층마다 스케일에서 한 단계 이상 올린다. 선이나 상자 없이도 구역이 나뉜다."
demo: true
examples:
  - kind: good
    cap: "제목과 설명 4, 카드 안 12, 카드 사이 16, 구역 사이 32. 선이 없어도 층이 보인다."
    html: |
      <div class="st" style="gap:26px"><div class="st" style="gap:12px"><b style="font-size:16px">이번 주 수업</b><div class="g2"><div class="cd" style="padding:12px;gap:3px"><b>도자기</b><small>화 7시</small></div><div class="cd" style="padding:12px;gap:3px"><b>목공</b><small>목 7시</small></div></div></div><div class="st" style="gap:12px"><b style="font-size:16px">지난 수업</b><div class="cd" style="padding:12px;gap:3px"><b>가죽 지갑</b><small>10월 28일</small></div></div></div>
  - kind: bad
    cap: "어디나 14px. 제목이 위 카드의 것인지 아래 카드의 것인지 헷갈린다."
    html: |
      <div class="st" style="gap:14px"><b style="font-size:16px">이번 주 수업</b><div class="cd" style="padding:14px;gap:14px"><b>도자기</b><small>화 7시</small></div><b style="font-size:16px">지난 수업</b><div class="cd" style="padding:14px;gap:14px"><b>가죽 지갑</b><small>10월 28일</small></div></div>
---

## 왜 필요한가

간격은 "얼마나 가까운 사이인가"를 말한다. 모든 간격이 같으면 모두 똑같은 사이가 되어 구조가 사라진다. 이때 흔히 선이나 상자를 더하지만, 간격만 고쳐도 풀리는 일이 많다.

## 이렇게 쓴다

- 안에서 밖으로 갈수록 넓힌다. **요소 안 → 묶음 안 → 묶음 사이 → 구역 사이.**
- 한 층 올라갈 때 1.5배에서 2배쯤 벌린다.
- 소제목은 아래보다 위를 넓게 둔다. 제목이 뒤의 글에 붙어야 한다.
- 다 만든 뒤 눈을 가늘게 뜨고 본다. 덩어리가 몇 개로 보이는지 세어 본다.

## 흔한 실수

- 상자의 안쪽 여백보다 상자 사이가 좁다. 카드들이 한 덩어리로 붙는다.
- 휴대폰에서 모든 간격을 똑같이 줄인다. 큰 간격을 더 많이 줄이고, 작은 간격은 그대로 둔다.
