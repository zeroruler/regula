---
name: "글래스모피즘"
order: 64
topic: "비주얼 스타일"
equation: "반투명 면 + 뒤 배경 흐림(backdrop-filter) + 얇고 밝은 테두리"
meaning: "뒤가 비치는 젖빛 유리 같은 면입니다. 층과 맥락은 잘 보이지만, 뒤에 무엇이 깔리느냐에 따라 글자 대비가 계속 바뀌어요."
note: "NN/g의 권고: 대비를 확인하고, 바쁜 배경일수록 흐림을 더 주고, 투명도 줄이기 설정을 존중하고, 아껴 쓴다. AI에게: \"glassmorphism, frosted glass panel, background blur, thin light border\""
source: "Megan Brown, 「Glassmorphism: Definition and Best Practices」 (NN/g, 2024) · W3C Filter Effects Module Level 2 (backdrop-filter)"
refs: ["nngroup"]
demo: true
examples:
  - kind: show
    cap: "뒤의 색이 흐리게 비친다. 글자 아래에 흰 막을 충분히 깔아 어디서나 읽힌다."
    html: |
      <div style="background:radial-gradient(circle at 20% 20%,#ff9f7a,transparent 45%),radial-gradient(circle at 80% 70%,#6aa8ff,transparent 50%),#dfe7f5;padding:26px"><div style="background:#ffffffb8;backdrop-filter:blur(14px);border:1px solid #ffffffd0;border-radius:16px;padding:16px;color:#1c2433;box-shadow:0 8px 24px #2030501f" class="st"><b>지금 재생</b><div class="sb"><span>새벽 산책</span><span>⏸</span></div><div style="height:4px;background:#1c243330;border-radius:9px"><i style="display:block;width:40%;height:4px;background:#1c2433;border-radius:9px"></i></div></div></div>
  - kind: bad
    cap: "막이 너무 옅다. 뒤의 무늬와 글자가 섞여 읽을 수 없다."
    html: |
      <div style="background:repeating-linear-gradient(45deg,#ff9f7a 0 16px,#fff 16px 32px,#6aa8ff 32px 48px);padding:26px"><div style="background:#ffffff1c;border:1px solid #ffffff70;border-radius:16px;padding:16px;color:#fff" class="st"><b>지금 재생</b><div class="sb"><span>새벽 산책</span><span>⏸</span></div></div></div>
---

## 언제 어울리나

사진, 지도, 영상 위에 **잠깐 떠 있는 것**에 맞다. 재생 막대, 지도 위의 검색창, 알림 센터. 뒤가 비쳐서 "아직 그 화면 위에 있다"는 느낌을 준다.

## 만드는 법

- 반투명 바탕 + 뒤 흐림 + 얇고 밝은 테두리 + 옅은 그림자, 네 겹이다.
- 뒤에 색이 있어야 유리로 보인다. 흰 바탕 위에서는 그냥 흰 상자다.
- 글자가 있는 유리는 불투명도를 70% 이상으로 올린다.

## 조심할 것

- **가장 밝은 배경과 가장 어두운 배경** 둘 다에서 글자 대비를 잰다.
- 흐림은 셈이 무겁다. 목록의 줄마다 쓰지 않고 한두 군데에만 쓴다.
- 투명도 줄이기를 켠 사람과 흐림을 모르는 브라우저를 위해 불투명한 바탕을 준비한다.

## 코드

```css
.glass { background: rgb(255 255 255 / .92); }
@supports (backdrop-filter: blur(1px)) {
  .glass { background: rgb(255 255 255 / .72); backdrop-filter: blur(14px); }
}
@media (prefers-reduced-transparency: reduce) { .glass { background: #fff; backdrop-filter: none; } }
```
