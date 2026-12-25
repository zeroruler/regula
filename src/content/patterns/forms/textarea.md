---
name: "여러 줄 입력"
en: "Textarea"
category: "입력"
effort: 8
use_when: "문의 내용, 자기소개처럼 긴 글."
avoid_when: "한 줄이면 되는 답. 글자 수 제한이 있는데 남은 글자 수를 안 보여 줄 때 — 다 쓰고 나서 잘린다."
fits: "여러 줄 · 높이 = 예상 길이"
confused_with: "텍스트 입력: 줄바꿈이 필요하면 여러 줄. 제한이 있으면 남은 글자 수를 칸 아래에 늘 보여 준다"
source: "GOV.UK Design System Textarea · Character count"
refs: ["gov-uk"]
mock: "<b class=\"flab\"></b><div class=\"fld\" style=\"height:58px\"></div><span class=\"fcount\">120 / 500자</span>"
examples:
  - kind: good
    cap: "기대하는 길이만큼 칸을 키우고, 무엇을 쓰면 좋은지 예를 들었다. 남은 글자도 보인다."
    html: |
      <div class="f"><b>무엇이 불편했나요?</b><small>언제, 어떤 화면에서 그랬는지 적어 주시면 빨리 찾을 수 있어요.</small><i style="min-height:92px;align-items:flex-start">어제 저녁 결제 화면에서 버튼을 눌러도|</i><small style="text-align:right">479자 더 쓸 수 있어요</small></div>
  - kind: bad
    cap: "한 줄짜리 칸에 긴 글을 쓰라고 한다. 앞에 뭐라고 썼는지 볼 수 없다."
    html: |
      <div class="f"><b>문의 내용</b><i style="white-space:nowrap;overflow:hidden">서 버튼을 눌러도 아무 일이 없고 뒤로</i><em class="e">⚠ 500자를 넘었습니다</em></div>
---

## 이렇게 쓴다

- 칸의 높이로 기대하는 양을 알린다. 서너 줄이면 짧은 답, 여덟 줄이면 긴 이야기.
- 쓰는 만큼 칸이 늘어나게 하면 앞뒤를 다 볼 수 있다.
- 제한이 있다면 **남은 글자 수**를 보인다. 넘어도 막지 말고, 넘친 만큼 알려서 스스로 줄이게 한다.
- 긴 글은 중간에 저장해 둔다. 실수로 창을 닫아도 살아 있게.

## 흔한 실수

- 크기 조절을 막는다(`resize: none`). 필요한 사람의 길을 없앤다.
- "자유롭게 써 주세요"만 적는다. 빈 종이 앞에서 멈춘다. 물음을 하나 던져 준다.
- 붙여넣은 글을 말없이 잘라 버린다.

## 코드

```html
<label for="msg">무엇이 불편했나요?</label>
<textarea id="msg" rows="5" aria-describedby="left"></textarea>
<p id="left">500자까지 쓸 수 있어요</p>
```

```css
textarea { field-sizing: content; min-height: 5lh; max-height: 16lh; }
```
