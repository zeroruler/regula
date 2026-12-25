---
name: "토글 스위치"
en: "Switch"
category: "입력"
effort: 1
use_when: "누르는 즉시 적용되는 켜기/끄기 설정. 알림 받기, 다크 모드."
avoid_when: "저장 버튼을 눌러야 적용되는 폼 안. 그때는 체크박스 — 스위치는 이미 바뀌었다고 읽힌다."
fits: "켬/끔 둘"
confused_with: "체크박스: 체크박스는 고른 뒤 제출해야 반영, 스위치는 바로 반영"
source: "Nielsen Norman Group 「Toggle-Switch Guidelines」 · Apple HIG Toggles"
refs: ["nngroup", "apple-hig"]
mock: "<div class=\"frow\"><b></b><i class=\"sw on\"></i></div><div class=\"frow\"><b style=\"width:44%\"></b><i class=\"sw\"></i></div><div class=\"frow\"><b style=\"width:52%\"></b><i class=\"sw on\"></i></div>"
examples:
  - kind: good
    cap: "켜면 바로 바뀐다. 저장 버튼이 없고, 켜짐은 색과 자리로 함께 보인다."
    html: |
      <div class="st"><b>알림</b><div class="li"><span>새 댓글</span><span style="width:46px;height:26px;border-radius:99px;background:var(--ink);position:relative"><i style="position:absolute;right:3px;top:3px;width:20px;height:20px;border-radius:50%;background:var(--surface)"></i></span></div><div class="li"><span>주말 소식<br><small>토요일 아침에 한 번</small></span><span style="width:46px;height:26px;border-radius:99px;background:var(--ink-3);position:relative"><i style="position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:var(--surface)"></i></span></div></div>
  - kind: bad
    cap: "스위치인데 저장을 눌러야 적용된다. 켰다고 믿고 화면을 나가면 아무것도 바뀌지 않는다."
    html: |
      <div class="st"><b>알림</b><div class="li"><span>알림 끄지 않기</span><span style="width:46px;height:26px;border-radius:99px;background:var(--ink);position:relative"><i style="position:absolute;right:3px;top:3px;width:20px;height:20px;border-radius:50%;background:var(--surface)"></i></span></div><span class="b w">저장</span></div>
---

## 이렇게 쓴다

- **누르는 즉시 효과가 나는 설정**에만. 불을 켜는 스위치와 같다.
- 이름은 켰을 때 되는 일로 쓴다. "알림 받기"는 좋고, "알림 끄지 않기"는 머리를 두 번 굴리게 한다.
- 이름은 왼쪽, 스위치는 오른쪽 끝. 줄 전체를 눌러도 바뀌게 한다.
- 켜는 데 시간이 걸리면 먼저 옮겨 놓고, 실패하면 되돌리며 까닭을 말한다.

## 흔한 실수

- 켜짐과 꺼짐이 초록과 빨강뿐이다. 손잡이의 자리와 밝기 차이로도 보여야 한다.
- 안에 "ON / OFF"를 작게 적는데 지금 상태인지 누르면 될 일인지 헷갈린다.
- 약관 동의에 쓴다. 제출해야 뜻이 생기는 것은 체크박스다.

## 코드

```html
<button type="button" role="switch" aria-checked="true" aria-labelledby="n1"></button>
<span id="n1">새 댓글 알림</span>
```
