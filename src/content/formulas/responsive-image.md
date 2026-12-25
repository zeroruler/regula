---
name: "반응형 이미지"
order: 8
topic: "아이콘과 이미지"
equation: "srcset + sizes → 크기만 다르게 · <picture> → 다르게 자른 그림"
meaning: "휴대폰에 데스크톱용 큰 사진을 보내면 데이터만 버리고, 작은 사진을 크게 늘리면 흐려진다. 같은 그림을 여러 크기로 주고 브라우저가 고르게 한다. 좁은 화면에서 주제가 너무 작아지면 아예 다르게 자른 그림을 준다."
source: "MDN, 「Using responsive images in HTML」"
refs: []
web: "<img srcset=\"s.jpg 480w, l.jpg 1200w\" sizes=\"(max-width: 600px) 100vw, 50vw\">. 고해상도 화면은 더 큰 것을 알아서 받는다."
demo: false
---
