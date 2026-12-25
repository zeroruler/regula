---
name: "웹폰트 불러오기"
order: 27
topic: "타이포그래피"
equation: "WOFF2 + 쓰는 글자만(unicode-range) + font-display"
meaning: "서체 파일이 늦으면 글자가 안 보이거나, 다른 서체로 보이다가 바뀌며 화면이 밀린다. 가장 잘 줄어드는 WOFF2 형식을 쓰고, 필요한 글자 조각만 받게 나눈다. 한중일 서체는 글자 수가 많아 이 일이 특히 어렵다."
source: "web.dev, 「Best practices for fonts」"
refs: ["web-dev"]
web: "한글 서체는 조각으로 나눠 주는 배포판(dynamic subset)이나 Google Fonts를 쓴다. font-display: swap은 글자를 먼저 보여 주고, optional은 늦으면 바꾸지 않아 화면이 밀리지 않는다."
demo: false
---
