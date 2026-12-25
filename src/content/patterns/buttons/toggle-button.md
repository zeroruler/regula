---
name: "토글 버튼"
en: "Toggle button"
category: "버튼"
emphasis: 3
use_when: "같은 버튼으로 켜고 끌 때. 음소거, 굵게, 찜하기. 눌린 상태를 모양으로 보이고 aria-pressed로도 알린다."
avoid_when: "켜고 끌 때마다 버튼 이름까지 바꿀 때. \"음소거\"가 켜졌는지 \"음소거 해제\"가 켜졌는지 헷갈린다. 이름이나 상태 하나만 바꾼다."
per_view: "묶음마다 자유롭게"
confused_with: "토글 스위치: 스위치는 설정을 켜고 끄고, 토글 버튼은 지금 보는 것에 바로 하는 행동이다"
source: "W3C WAI-ARIA Authoring Practices 「Button Pattern」 (aria-pressed)"
refs: ["aria-apg"]
mock: "<div style=\"display:flex;gap:6px;margin-bottom:14px;font-size:13px\"><b style=\"width:28px;height:28px;display:grid;place-items:center;background:var(--ink);color:var(--paper)\">가</b><i style=\"width:28px;height:28px;display:grid;place-items:center;border:1px solid var(--rule)\">가</i><u style=\"width:28px;height:28px;display:grid;place-items:center;border:1px solid var(--rule)\">가</u></div><b style=\"font-size:13px\">굵게 켜진 글자</b>"
examples:
  - kind: good
    cap: "이름은 그대로, 눌린 모습만 바뀐다. 지금 음소거가 켜져 있다."
    html: |
      <div class="cr st"><b>회의 중 · 12:04</b><div class="rw"><span class="b">🔇 음소거</span><span class="b o">카메라</span><span class="b o">화면 나누기</span></div><small>채워진 것이 켜짐</small></div>
  - kind: bad
    cap: "켜질 때 이름까지 바뀐다. \"소리 켜기\"가 지금 상태인지, 누르면 될 일인지 알 수 없다."
    html: |
      <div class="cr st"><b>회의 중 · 12:04</b><div class="rw"><span class="b">🔈 소리 켜기</span><span class="b o">카메라 끄기</span></div><small>지금 소리가 켜진 걸까, 꺼진 걸까</small></div>
---

## 이렇게 쓴다

- 굵게, 음소거, 즐겨찾기처럼 **켰다 껐다 하는 도구**에 쓴다. 설정 화면의 켜고 끄기는 스위치가 낫다.
- 바꾸는 것은 둘 중 하나다.
  - 이름을 고정하고 **눌린 상태**를 보인다. "음소거" + 채움.
  - 상태 표시 없이 **이름을 다음 행동**으로 바꾼다. "음소거" ↔ "음소거 해제".
- 켜짐은 색만이 아니라 채움이나 아이콘 모양으로도 보인다.
- 누르는 즉시 적용된다.

## 흔한 실수

- 두 방법을 섞는다. 화면 낭독기는 "음소거 해제, 눌림"이라고 읽는다. 무슨 뜻인지 알 수 없다.
- 하나만 고를 수 있는 묶음을 토글 버튼으로 만든다. 그때는 세그먼트 컨트롤이나 라디오다.

## 코드

```html
<button type="button" aria-pressed="true">음소거</button>
```

```css
[aria-pressed="true"] { background: var(--text); color: var(--bg); }
```
