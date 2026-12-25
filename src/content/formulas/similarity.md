---
name: "유사성"
order: 19
topic: "게슈탈트"
equation: "같은 명도 · 모양 · 크기 → 같은 묶음"
meaning: "간격이 같아도 생김새가 닮은 것끼리 묶여 보인다. 같은 역할은 같은 모양으로, 다른 역할은 분명히 다르게 만든다."
source: "Max Wertheimer, 「Untersuchungen zur Lehre von der Gestalt II」, Psychologische Forschung 4 (1923)"
refs: ["laws-of-ux"]
demo: true
examples:
  - kind: good
    cap: "누를 수 있는 것은 모두 같은 모양이다. 하나만 눌러 보면 나머지도 안다."
    html: |
      <div class="st"><div class="li"><span>베란다 텃밭</span><span class="b o" style="padding:5px 12px">참여</span></div><div class="li"><span>동네 책 모임</span><span class="b o" style="padding:5px 12px">참여</span></div><div class="li"><span>아침 달리기</span><span class="b o" style="padding:5px 12px">참여</span></div></div>
  - kind: bad
    cap: "같은 일을 하는 버튼이 줄마다 다르게 생겼다. 다른 일을 하는 줄로 읽힌다."
    html: |
      <div class="st"><div class="li"><span>베란다 텃밭</span><span class="b" style="padding:5px 12px">참여</span></div><div class="li"><span>동네 책 모임</span><u>참여</u></div><div class="li"><span>아침 달리기</span><span class="cp">참여</span></div></div>
---

## 왜 필요한가

닮은 것은 같은 일을 할 것이라고 기대한다. 이 기대 덕분에 사람들은 화면마다 새로 배우지 않는다. 거꾸로, 다른 일을 하는데 닮았거나 같은 일을 하는데 다르면 그때마다 한 번씩 속는다.

## 이렇게 쓴다

- **같은 역할 = 같은 모양**을 부품 단위로 정한다. 주 버튼, 보조 버튼, 링크, 태그.
- **다른 역할은 확실히 다르게.** 누르는 칩과 읽기만 하는 태그가 비슷하면 안 된다.
- 색, 모양, 크기, 굵기 가운데 색이 가장 빨리 읽힌다. 하지만 색만으로 나누지는 않는다.
- 떨어져 있는 것도 닮게 만들면 이어진다. 그래프의 선과 그 설명 글자를 같은 색으로 하는 식이다.

## 흔한 실수

- 강조하려고 제목에 밑줄을 긋는다. 링크로 보인다.
- 카드가 어떤 것은 눌리고 어떤 것은 안 눌리는데 똑같이 생겼다.
