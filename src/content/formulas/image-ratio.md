---
name: "이미지 자리 잡기"
order: 6
topic: "아이콘과 이미지"
equation: "<img width height> 또는 aspect-ratio → 받기 전에 자리부터"
meaning: "이미지의 비율을 미리 알려 주면 브라우저가 자리를 비워 두어, 사진이 도착해도 아래 글이 밀리지 않는다. 목록의 사진은 한 비율로 통일하면 격자가 가지런하다."
source: "web.dev, 「Optimize Cumulative Layout Shift」 · Una Kravets, 「The CSS aspect-ratio property」 (web.dev)"
refs: ["web-dev"]
web: "img { width: 100%; height: auto }와 함께 width · height 속성을 적는다. 비율이 제각각인 사진은 aspect-ratio: 4 / 3; object-fit: cover로 맞춘다."
demo: false
---
