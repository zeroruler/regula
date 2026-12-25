---
name: "밀러의 법칙과 청크"
order: 10.1
topic: "사용성과 접근성"
equation: "기억 폭 ≈ 청크 몇 개 (밀러 7 ± 2 → 지금은 3–5)"
meaning: "한 번에 붙들고 있을 수 있는 것은 낱자 수가 아니라 묶음(청크) 수로 정해진다. 그래서 같은 정보도 의미 있는 덩어리로 묶으면 더 많이 기억한다. 밀러 자신은 7이라는 숫자가 우연일지 모른다고 했고, 이후 연구는 성인의 중심 기억 용량을 3–5개로 본다."
source: "George A. Miller, 「The Magical Number Seven, Plus or Minus Two」 (Psychological Review, 1956) · Nelson Cowan, 「The Magical Mystery Four」 (Current Directions in Psychological Science, 2010)"
refs: ["laws-of-ux"]
note: "\"메뉴는 7개까지\" 같은 제한의 근거로 쓰지 않는다. 메뉴는 기억하는 게 아니라 보고 고르는 것이다. 기억해야 하는 정보(인증번호, 계좌번호)를 묶는 데 쓴다."
web: "전화번호 010-1234-5678, 카드 번호 4자리씩처럼 입력칸 표시를 묶고, 다음 화면으로 넘어갈 때 앞 화면의 값을 외워 두게 하지 말고 화면에 다시 보여 준다."
demo: false
examples:
  - kind: good
    cap: "네 자리씩 끊었다. 옮겨 적거나 불러 줄 때 덩어리로 기억한다."
    html: |
      <div class="cr st"><small>입금할 계좌</small><div style="font-size:24px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:.02em">3333　0412　7788</div><span class="b o" style="padding:6px 14px">복사</span></div>
  - kind: bad
    cap: "열두 자리를 한 줄로. 두 번 보고도 한 자리를 빼먹는다."
    html: |
      <div class="cr st"><small>입금할 계좌</small><div style="font-size:24px;font-weight:700">333304127788</div></div>
---

## 왜 필요한가

한 번에 머리에 담아 두는 것은 몇 덩어리뿐이다. 하지만 덩어리의 크기는 정해져 있지 않다. 흩어진 글자 열두 개는 어려워도 네 글자 묶음 셋은 쉽다. 줄이기 전에 **묶는다.**

## 이렇게 쓴다

- 전화번호, 카드, 계좌, 인증번호는 서너 자리씩 끊어 보인다. 복사할 때는 붙여서.
- 긴 폼은 "받는 사람 / 받는 곳 / 결제"처럼 뜻으로 묶고 제목을 단다.
- 앞 화면에서 본 것을 외우게 하지 않는다. 필요한 값은 다음 화면에도 보인다.

## 잘못 쓰는 법

- **"메뉴는 일곱 개까지"의 근거로 쓴다.** 메뉴는 보면서 고르는 것이라 외울 필요가 없다. 7이라는 수도 지금은 더 적게 본다.
- 묶음의 이름 없이 줄만 띄운다. 뜻이 없으면 덩어리가 되지 않는다.

## 코드

```js
const show = (n) => n.replace(/(\d{4})(?=\d)/g, '$1 ');  // 3333 0412 7788
```
