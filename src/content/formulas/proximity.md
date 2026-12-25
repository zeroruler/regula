---
name: "근접성"
order: 18
topic: "게슈탈트"
equation: "gap(묶음 안) < gap(묶음 사이)"
meaning: "가까이 있는 것은 한 묶음으로 읽힌다. 묶음 바깥 여백이 안쪽보다 눈에 띄게 커야 그룹이 보이고, 둘이 같으면 묶음이 사라진다."
source: "Max Wertheimer, 「Untersuchungen zur Lehre von der Gestalt II」, Psychologische Forschung 4 (1923)"
refs: ["laws-of-ux"]
demo: true
examples:
  - kind: good
    cap: "이름은 자기 칸 가까이, 다음 묶음과는 멀리. 선 없이도 짝이 보인다."
    html: |
      <div class="st" style="gap:22px"><div class="f" style="gap:4px"><b>받는 사람</b><i>김하늘</i></div><div class="f" style="gap:4px"><b>연락처</b><i>010-1234-5678</i></div></div>
  - kind: bad
    cap: "이름과 칸, 칸과 이름 사이가 똑같다. \"연락처\"가 위 칸의 것인지 아래 칸의 것인지 순간 헷갈린다."
    html: |
      <div class="st" style="gap:14px"><b>받는 사람</b><div class="f"><i>김하늘</i></div><b>연락처</b><div class="f"><i>010-1234-5678</i></div></div>
---

## 왜 필요한가

사람은 내용을 읽기 전에 덩어리부터 본다. 가까이 있는 것은 한 식구라고 여기고 그 뒤에 읽는다. 그래서 간격이 틀리면 글이 맞아도 잘못 읽는다.

## 이렇게 쓴다

- 안쪽 간격의 **두 배쯤**을 바깥에 준다. 8과 16, 12와 24.
- 라벨과 입력칸, 사진과 설명, 가격과 단위는 바짝 붙인다.
- 관계없는 버튼은 떼어 놓는다. "저장" 옆에 "탈퇴"를 두지 않는다.
- 상자나 선을 더하기 전에 간격부터 고쳐 본다.

## 흔한 실수

- 소제목이 앞 문단과 뒤 문단의 한가운데에 떠 있다. 뒤 문단에 붙인다.
- 오류 문구가 다음 칸에 더 가깝다. 틀린 칸 바로 아래에 붙인다.

## 코드

```css
.field { display: grid; gap: 6px; }    /* 라벨과 칸 */
.form { display: grid; gap: 24px; }    /* 칸과 칸 */
```
