---
name: "아이콘 한 벌"
order: 2
topic: "아이콘과 이미지"
equation: "크기 · 획 굵기 · 자세함 · 시점을 모두 같게"
meaning: "아이콘은 하나하나보다 한 벌로 보인다. 획 굵기나 자세한 정도가 섞이면 남의 것을 가져다 붙인 듯하다. 옆에 놓인 글자의 굵기와도 맞춘다. 무게가 한쪽으로 쏠린 그림은 숫자가 아니라 눈으로 가운데를 맞춘다."
source: "Apple HIG Icons"
refs: ["apple-hig"]
web: "아이콘 세트는 하나만 고른다. 굵은 제목 옆에는 굵은 획, 본문 옆에는 보통 획. 크기를 억지로 키우면 획도 굵어지니 크기별로 그린 것을 쓴다."
demo: false
examples:
  - kind: good
    cap: "획 굵기, 크기, 끝 모양이 같다. 한 사람이 그린 한 벌로 보인다."
    html: |
      <div class="rw" style="justify-content:space-around;color:var(--ink)"><svg viewBox="0 0 24 24" style="width:38px" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11L12 4l8 7v9H4Z"/></svg><svg viewBox="0 0 24 24" style="width:38px" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg><svg viewBox="0 0 24 24" style="width:38px" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v12H4ZM4 7l8 6 8-6"/></svg><svg viewBox="0 0 24 24" style="width:38px" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1-5 15-5 16 0"/></svg></div>
  - kind: bad
    cap: "굵은 것, 가는 것, 면으로 채운 것, 크기가 다른 것이 섞였다."
    html: |
      <div class="rw" style="justify-content:space-around;color:var(--ink)"><svg viewBox="0 0 24 24" style="width:46px" fill="currentColor"><path d="M4 11L12 4l8 7v9H4Z"/></svg><svg viewBox="0 0 24 24" style="width:30px" fill="none" stroke="currentColor" stroke-width=".8"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg><svg viewBox="0 0 24 24" style="width:40px" fill="none" stroke="currentColor" stroke-width="3.2"><path d="M4 6h16v12H4ZM4 7l8 6 8-6"/></svg><span style="font-size:32px">🙂</span></div>
---

## 왜 필요한가

아이콘은 늘 여럿이 함께 놓인다. 하나가 굵으면 그것만 켜진 것처럼 보이고, 하나가 작으면 덜 중요해 보인다. 뜻하지 않은 차이가 뜻이 되어 버린다.

## 이렇게 쓴다

- **한 벌에서 고른다.** 모자라면 같은 규칙(격자, 획 굵기, 모서리)으로 그린다.
- 크기마다 획을 맞춘다. 24px에서 1.5–2px 획이 흔하다. 16px로 줄이면 획도 다시 본다.
- 면으로 채운 것과 선으로 그린 것을 섞는다면 **뜻을 준다.** 채움은 고른 상태, 선은 고르지 않은 상태처럼.
- 옆에 놓인 글자의 굵기와 견준다. 굵은 글자 옆의 가는 아이콘은 힘이 없다.

## 흔한 실수

- 이모지를 아이콘으로 쓴다. 기기마다 그림이 다르고 색을 바꿀 수 없다.
- 여러 무료 세트에서 하나씩 가져온다. 라이선스도 저마다 다르다.
