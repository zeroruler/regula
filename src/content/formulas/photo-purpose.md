---
name: "꾸밈 사진과 정보 사진"
order: 4
topic: "아이콘과 이미지"
equation: "꾸밈용 사진 → 건너뜀 · 실제 사람 · 제품 → 자세히 봄"
meaning: "사람들은 분위기만 내는 큰 사진을 그냥 지나치고, 진짜 제품과 진짜 사람 사진은 꼼꼼히 본다. 사진을 넣기 전에 이 사진이 무엇을 알려 주는지 묻는다."
source: "Jakob Nielsen, 「Photos as Web Content」 (NN/g, 2010)"
refs: ["nngroup"]
web: "악수하는 모델 사진 대신 실제 화면, 실제 제품, 실제로 일하는 사람을 싣는다. 알려 주는 것이 없으면 뺀다."
demo: false
examples:
  - kind: good
    cap: "실제 방 사진. 창의 방향, 침대 크기, 벽의 상태를 알 수 있다."
    html: |
      <div class="st"><svg viewBox="0 0 320 130"><rect width="320" height="130" fill="var(--paper)"/><rect y="98" width="320" height="32" fill="var(--rule)"/><rect x="30" y="18" width="70" height="52" fill="var(--surface)" stroke="currentColor"/><path d="M65 18v52M30 44h70" stroke="currentColor"/><rect x="140" y="66" width="130" height="36" fill="var(--ink-3)"/><rect x="140" y="52" width="38" height="18" fill="var(--surface)" stroke="currentColor"/><rect x="284" y="40" width="26" height="62" fill="var(--ink-2)"/></svg><div class="sb"><b>남향 원룸 · 23㎡</b><small>실제 방 사진 8장</small></div></div>
  - kind: bad
    cap: "어디서나 쓸 수 있는 웃는 사람 사진. 방에 대해 알려 주는 것이 없다."
    html: |
      <div class="st"><svg viewBox="0 0 320 130"><rect width="320" height="130" fill="var(--rule)"/><circle cx="120" cy="52" r="22" fill="var(--ink-3)"/><path d="M80 130c4-50 76-50 80 0Z" fill="var(--ink-3)"/><circle cx="206" cy="56" r="20" fill="var(--ink-2)"/><path d="M170 130c4-46 68-46 72 0Z" fill="var(--ink-2)"/><path d="M112 58q8 8 16 0M199 62q7 7 14 0" stroke="var(--surface)" stroke-width="2.5" fill="none"/></svg><div class="sb"><b>남향 원룸 · 23㎡</b><small>행복한 새 출발</small></div></div>
---

## 왜 필요한가

사람들은 도움이 되는 사진과 자리만 채운 사진을 금세 가려낸다. 도움이 되는 사진은 글보다 오래 보고, 자리만 채운 사진은 광고처럼 건너뛴다. 건너뛸 사진이라면 내려받는 시간과 자리만 쓴 것이다.

## 이렇게 쓴다

- 넣기 전에 묻는다. **"이 사진을 빼면 무엇을 모르게 되나?"**
- 상품은 크기를 짐작할 것(손, 책상)과 함께, 뒤와 안쪽까지 보인다.
- 사람은 실제로 일하는 사람, 이름과 맡은 일을 함께 적는다.
- 분위기가 정말 중요하면 한 장만 크게 쓰고 나머지는 정보에 쓴다.

## 흔한 실수

- 모든 글 위에 비슷한 풍경 사진을 붙인다. 목록에서 글을 구별하는 데 도움이 안 된다.
- 연출한 사진을 실제인 것처럼 쓴다. 받아 본 물건과 다르면 믿음을 잃는다.
