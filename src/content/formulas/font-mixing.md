---
name: "서체 섞기"
order: 24
topic: "타이포그래피"
equation: "서체 수 ≤ 2 · 서체마다 역할 하나"
meaning: "서체를 섞는 것은 필수가 아니다. 한 서체의 크기와 굵기만으로도 충분히 나눌 수 있다. 섞는다면 서로 다르다는 것이 분명한 둘을 고르고, 제목과 본문처럼 맡은 일을 끝까지 바꾸지 않는다. 셋을 견디는 문서는 드물다."
source: "Matthew Butterick, 『Practical Typography』 「Mixing fonts」 · Apple HIG Typography"
refs: ["practical-typography", "apple-hig"]
web: "CSS 변수로 --display, --body처럼 역할에 서체를 묶어 두면 한 화면에 서체가 늘어나는 것을 막을 수 있다. 한 문단 안에서는 섞지 않는다."
demo: false
examples:
  - kind: good
    cap: "제목은 명조, 나머지는 모두 고딕. 둘의 차이가 분명하고 일이 겹치지 않는다."
    html: |
      <div class="st"><div style="font-family:var(--display);font-size:24px;font-weight:700;line-height:1.3">오래된 골목의 찻집</div><p>1978년에 문을 열어 지금도 같은 자리에서 차를 낸다. 창가 자리가 가장 먼저 찬다.</p><span class="b o" style="align-self:flex-start">가는 길</span></div>
  - kind: bad
    cap: "네 가지 서체가 섞였다. 역할이 아니라 기분으로 고른 것처럼 보인다."
    html: |
      <div class="st"><div style="font-family:cursive;font-size:24px;font-weight:700;line-height:1.3">오래된 골목의 찻집</div><p style="font-family:var(--display)">1978년에 문을 열어 지금도 같은 자리에서 차를 낸다.</p><p style="font-family:var(--mono)">창가 자리가 가장 먼저 찬다.</p><span class="b o" style="align-self:flex-start;font-family:fantasy">가는 길</span></div>
---

## 왜 필요한가

서체가 바뀌면 읽는 사람은 "여기서 무엇이 달라졌나"를 묻는다. 답이 있으면 도움이 되고, 없으면 잡음이다. 게다가 한글 서체는 글자 수가 많아 하나 더할 때마다 내려받을 양이 크게 는다.

## 이렇게 쓴다

- 먼저 **하나로** 해 본다. 크기와 굵기만으로 대개 풀린다.
- 더한다면 **제목용 하나**. 명조와 고딕처럼 뼈대가 다른 것을 고른다.
- 숫자와 코드에만 쓰는 고정폭 서체는 세 번째로 허용할 만하다. 자리가 분명해서다.
- 한글과 라틴을 섞을 때는 같은 크기에서 높이와 굵기가 비슷해 보이는지 나란히 놓고 본다.

## 흔한 실수

- 비슷한 고딕 둘을 섞는다. 다른 줄도 모르고 어딘가 어긋나 보인다.
- 손글씨 서체를 본문에 쓴다. 한 줄은 귀엽지만 한 화면은 읽기 힘들다.

## 코드

```css
:root {
  --title: "Hahmlet", serif;
  --body: "IBM Plex Sans KR", sans-serif;
}
h1, h2 { font-family: var(--title); }
body { font-family: var(--body); }
```
