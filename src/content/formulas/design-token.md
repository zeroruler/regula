---
name: "디자인 토큰"
order: 23
topic: "색"
equation: "값 → 이름 → 쓰임의 이름  (#2563EB → blue-600 → action)"
meaning: "색 · 간격 · 서체 값에 이름을 붙인 것. 이름은 다른 이름을 가리킬 수 있어서, 화면에는 \"파랑 600\"이 아니라 \"누르는 것의 색\"을 쓴다. 다크 모드나 새 브랜드 색은 가리키는 곳만 바꾸면 된다."
source: "Design Tokens Community Group, 「Design Tokens Format Module 2025.10」 (초안) Alias · Apple HIG Color (생김새가 아니라 쓰임으로 이름 짓기)"
refs: ["apple-hig"]
web: ":root { --blue-600: #2563EB; --action: var(--blue-600) }. 부품에는 --action만 쓴다."
demo: false
examples:
  - kind: show
    cap: "값 → 이름 → 쓰임. 화면은 맨 오른쪽 이름만 안다."
    html: |
      <div style="overflow:auto"><table style="width:100%"><tbody><tr><th>값</th><th>이름</th><th>쓰임</th></tr><tr><td><i style="display:inline-block;width:12px;height:12px;background:#2563EB"></i> #2563EB</td><td>blue-600</td><td>action</td></tr><tr><td><i style="display:inline-block;width:12px;height:12px;background:#111827"></i> #111827</td><td>gray-900</td><td>text</td></tr><tr><td>16px</td><td>space-4</td><td>card-padding</td></tr></tbody></table></div>
  - kind: good
    cap: "쓰임의 이름만 갈아 끼우면 같은 카드가 두 브랜드가 된다. 화면 코드는 그대로다."
    html: |
      <div class="g2"><div style="background:#fff;color:#111827;border:1px solid #d5d9e0;padding:14px;border-radius:4px" class="st"><b>월간 이용권</b><span class="b" style="background:#2563EB;border:0;color:#fff">시작</span></div><div style="background:#FFF8EC;color:#3B2314;border:1px solid #ecd9b8;padding:14px;border-radius:16px" class="st"><b>월간 이용권</b><span class="b" style="background:#9A3B12;border:0;border-radius:99px;color:#fff">시작</span></div></div>
---

## 왜 필요한가

색을 `#2563EB`라고 화면마다 적어 두면, 바꿀 때 그 파랑이 버튼인지 그래프인지 하나씩 봐야 한다. 이름을 거치면 "누르는 것의 색"만 바꾸면 끝난다. 디자이너와 개발자가 같은 이름으로 말하게 되는 것도 크다.

## 이렇게 쓴다

- **두 층이면 충분하다.** 재료(`blue-600`)와 쓰임(`action`). 화면에서는 쓰임만 쓴다.
- 이름은 생김새가 아니라 하는 일로 짓는다. `light-gray`는 다크 모드에서 거짓말이 된다.
- 색만이 아니라 간격, 모서리, 글자 크기, 그림자, 움직이는 시간도 넣는다.
- 작은 프로젝트라면 열 개 남짓으로 시작하고, 세 번 되풀이된 값만 더한다.

## 흔한 실수

- 한 군데에서만 쓰는 값까지 이름을 붙인다. 이름이 수백 개면 아무도 찾지 않는다.
- 쓰임 이름을 두고도 재료 이름을 바로 가져다 쓴다. 다크 모드에서 그 자리만 안 바뀐다.

## 코드

```css
:root { --blue-600: #2563EB; --blue-300: #93B4FA; --action: var(--blue-600); }
[data-theme="dark"] { --action: var(--blue-300); }
.button { background: var(--action); }
```
