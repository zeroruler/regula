---
name: "목적지를 말하는 링크"
order: 3
topic: "문구"
equation: "\"여기\" ✕ · \"더 보기\" ✕ → 가면 있는 것의 이름"
meaning: "사람들은 링크만 훑기도 하고, 화면 낭독기는 링크만 모아 읽어 주기도 한다. 그때 \"더 보기\" 열 개는 아무 뜻이 없다. 링크 글자만 떼어 놓아도 어디로 가는지 알 수 있어야 한다."
source: "Katie Sherwin, 「\"Learn More\" Links: You Can Do Better」 (NN/g, 2015) · Kate Moran, 「Better Link Labels: 4Ss for Encouraging Clicks」 (NN/g, 2019) · WCAG 2.2 2.4.4 Link Purpose (In Context) (A)"
refs: ["nngroup", "wcag-22"]
web: "\"환불 규정 보기\", \"요금제 비교하기\". 카드마다 \"더 보기\"가 필요하면 카드 제목을 링크로 만든다."
demo: false
examples:
  - kind: good
    cap: "링크만 읽어도 어디로 가는지 안다."
    html: |
      <div class="st"><p>처음이라면 <u style="color:var(--ink);font-weight:600">10분 만에 시작하는 법</u>을 읽어 보세요. 요금이 궁금하면 <u style="color:var(--ink);font-weight:600">요금표</u>에 있어요.</p><small>🔊 링크 목록: 10분 만에 시작하는 법 / 요금표</small></div>
  - kind: bad
    cap: "\"여기\", \"더 보기\", \"자세히\". 떼어 놓으면 아무 뜻이 없다."
    html: |
      <div class="st"><p>처음이라면 <u>여기</u>를 누르세요. 요금은 <u>여기</u>에 있어요.</p><div class="g2"><div class="cd" style="padding:10px"><b>봄 수업</b><u>더 보기</u></div><div class="cd" style="padding:10px"><b>여름 수업</b><u>더 보기</u></div></div><small>🔊 링크 목록: 여기 / 여기 / 더 보기 / 더 보기</small></div>
---

## 왜 필요한가

글을 훑는 눈은 색이 다른 링크에서 멈춘다. 그때 "여기"라고 적혀 있으면 앞뒤 문장을 다시 읽어야 한다. 화면 낭독기는 링크만 모아 듣는 기능이 있어서 더하다.

## 이렇게 쓴다

- **도착한 페이지의 제목**을 그대로 쓰면 거의 맞다. 눌렀을 때 맞게 왔다는 것도 안다.
- 문장을 먼저 쓰고 그 안에서 이름이 되는 말을 고른다. "요금표에 있어요"의 "요금표".
- 뜻이 앞에 오게. "자세히 보기: 환불"보다 "환불 자세히 보기".
- 파일이나 새 창은 미리 알린다. "신청서 (한글 파일, 40KB)".
- 카드의 "더 보기"는 카드 제목을 링크로 만들면 없어도 된다.

## 자리가 좁아 "더 보기"를 써야 한다면

- 화면 낭독기에만 들리는 글을 덧붙인다.

## 코드

```html
<a href="/class/spring">더 보기<span class="sr-only">: 봄 수업</span></a>
```

## 흔한 실수

- 주소를 그대로 붙인다. 읽어 주면 한참 걸린다.
- 서로 다른 곳으로 가는데 이름이 같거나, 같은 곳인데 이름이 다르다.
