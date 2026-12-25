---
name: "사진 위 글자"
order: 5
topic: "아이콘과 이미지"
equation: "글자 ÷ 가장 밝은 자리의 대비 ≥ 4.5 : 1 (큰 글자 3 : 1)"
meaning: "사진은 자리마다 밝기가 달라서, 한 곳에서 읽혀도 옆에서는 묻힌다. 사진 전체나 글자 뒤에 반투명한 어두운 막을 깔거나, 글자 자리를 흐리게 하거나, 글자 뒤에 단색 면을 둔다."
source: "Aurora Harley, 「Ensure High Contrast for Text Over Images」 (NN/g, 2015) · WCAG 2.2 1.4.3 Contrast (Minimum) (AA)"
refs: ["nngroup", "wcag-22"]
web: "사용자가 올린 사진처럼 무엇이 올지 모르면 막을 늘 깐다. 화면 폭이 바뀌면 글자 뒤의 자리도 바뀌니 좁은 폭에서도 잰다."
demo: false
examples:
  - kind: good
    cap: "글자가 놓이는 아래쪽만 어둡게 눌렀다. 사진은 살고 글자는 어디서나 읽힌다."
    html: |
      <div style="position:relative;height:170px;color:#fff"><div style="position:absolute;inset:0;background:linear-gradient(160deg,#dfe6e8 0 42%,#8fa3a0 42% 64%,#e8e2d2 64%)"></div><div style="position:absolute;inset:0;background:linear-gradient(transparent 20%,#000000d0)"></div><div style="position:absolute;left:16px;bottom:14px" class="st"><h5>안개 낀 호수 산책</h5><small style="color:#fff">4.2km · 쉬움</small></div></div>
  - kind: bad
    cap: "사진 위에 흰 글자를 바로 얹었다. 밝은 하늘과 모래 위에서 글자가 사라진다."
    html: |
      <div style="position:relative;height:170px;color:#fff"><div style="position:absolute;inset:0;background:linear-gradient(160deg,#dfe6e8 0 42%,#8fa3a0 42% 64%,#e8e2d2 64%)"></div><div style="position:absolute;left:16px;bottom:14px" class="st"><h5>안개 낀 호수 산책</h5><small style="color:#fff">4.2km · 쉬움</small></div></div>
---

## 왜 필요한가

단색 위의 글자는 한 번 재면 되지만 사진은 자리마다 밝기가 다르다. 지금 사진에서 읽혀도 내일 운영자가 다른 사진을 올리면 무너진다. 어떤 사진이 와도 버티는 장치가 필요하다.

## 이렇게 쓴다

- **아래만 어둡게:** 글자 쪽으로 갈수록 진해지는 막. 사진을 가장 덜 가린다.
- **전체를 어둡게:** 글이 길거나 가운데에 있을 때. 40–60% 검정.
- **글자 뒤에 상자:** 가장 확실하다. 자막이 이 방식이다.
- **글자를 사진 밖으로:** 자리가 있다면 가장 쉽고 안전하다.
- 가장 밝은 사진을 넣고 **글자 둘레의 가장 밝은 곳**에서 대비를 잰다.

## 흔한 실수

- 글자에 그림자만 준다. 밝고 복잡한 사진에서는 모자란다.
- 글자를 사진 파일 안에 그려 넣는다. 휴대폰에서 작아지고, 화면 낭독기가 읽지 못한다.
- 사진이 안 떴을 때를 잊는다. 흰 바탕에 흰 글자가 된다. 바탕색을 어둡게 깔아 둔다.

## 코드

```css
.hero { background: #22303a; position: relative; color: #fff; }
.hero::after { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 20%, rgb(0 0 0 / .8)); }
.hero > .text { position: relative; z-index: 1; }
```
