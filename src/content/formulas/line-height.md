---
name: "행간"
order: 7
topic: "타이포그래피"
equation: "본문 line-height ≈ 1.5"
meaning: "본문은 1.4–1.7, 큰 제목은 1.1–1.25로 좁힙니다. 글자가 클수록 행간 배수는 작아져요."
source: "WCAG 1.4.12 · Refactoring UI"
refs: ["refactoring-ui"]
demo: false
examples:
  - kind: good
    cap: "본문은 1.7, 제목은 1.25. 본문은 숨을 쉬고 제목은 한 덩어리로 뭉친다."
    html: |
      <div class="st"><div style="font-size:23px;font-weight:700;line-height:1.25">비 오는 날에도 빨래가 마르는 집</div><p style="line-height:1.7">창문을 조금 열고 선풍기를 돌리면 방 안에서도 반나절이면 마른다. 옷 사이는 주먹 하나만큼 띄운다.</p></div>
  - kind: bad
    cap: "본문은 1.15로 붙고, 제목은 1.9로 벌어졌다. 제목이 두 개의 문장처럼 보인다."
    html: |
      <div class="st"><div style="font-size:23px;font-weight:700;line-height:1.9">비 오는 날에도 빨래가 마르는 집</div><p style="line-height:1.15">창문을 조금 열고 선풍기를 돌리면 방 안에서도 반나절이면 마른다. 옷 사이는 주먹 하나만큼 띄운다. 두꺼운 옷은 뒤집어서 넌다.</p></div>
---

## 왜 필요한가

줄과 줄 사이의 흰 띠는 눈이 따라가는 길이다. 좁으면 위아래 줄이 섞이고, 너무 넓으면 줄끼리 남남이 된다. 한글은 받침까지 네모난 칸을 꽉 채워서 라틴 글자보다 조금 넉넉해야 비슷하게 편하다.

## 이렇게 쓴다

- **작은 글자일수록 넓게, 큰 글자일수록 좁게.** 14px 설명은 1.6, 16px 본문은 1.6–1.7, 32px 제목은 1.2–1.3.
- 줄이 길면 조금 더 넓힌다.
- 단위 없는 숫자로 적는다. 글자가 커져도 비율이 따라간다.
- 버튼, 배지처럼 한 줄짜리는 1.2–1.4로 낮춰야 위아래가 맞는다.

## 흔한 실수

- `line-height: 24px`처럼 고정한다. 사용자가 글자를 키우면 줄이 겹친다.
- 제목에도 본문의 값을 물려받게 둔다. 두 줄 제목이 흩어진다.

## 코드

```css
body { line-height: 1.65; }
h1, h2 { line-height: 1.25; }
.badge { line-height: 1.2; }
```
