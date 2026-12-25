---
name: "유동 글자 크기"
order: 25
topic: "타이포그래피"
equation: "font-size: clamp(최소, 기울기, 최대)"
meaning: "화면 폭에 따라 글자 크기가 매끄럽게 커지되, 정한 최소와 최대를 넘지 않는다. 제목처럼 큰 글자에 맞는다. 본문은 폭에 따라 바꿀 까닭이 적다."
source: "MDN, 「clamp()」 · Adrian Bece, 「Modern Fluid Typography Using CSS Clamp」 (Smashing Magazine, 2022) · WCAG 2.2 1.4.4 Resize Text (AA)"
refs: ["wcag-22"]
web: "font-size: clamp(1.75rem, 1.2rem + 2.4vw, 3rem). 가운데 값에 vw만 쓰면 사용자가 확대해도 글자가 커지지 않으니 rem을 더하고, 200%까지 커지는지 확인한다."
demo: false
---
