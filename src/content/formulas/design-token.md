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
---
