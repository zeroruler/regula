---
name: "다크 모드"
order: 21
topic: "색"
equation: "다크 ≠ 라이트의 반전 · 바탕은 어둡게, 글자는 밝게, 대비 ≥ 4.5 : 1"
meaning: "다크 화면의 색은 라이트 색을 뒤집은 값이 아니다. 바탕은 어둡게, 앞의 것은 밝게 새로 고른다. 대비는 두 모드에서 따로 잰다. Apple은 직접 고른 색이라면 7 : 1을 노려 보라고 한다."
source: "Apple HIG Dark Mode · WCAG 2.2 1.4.3 Contrast (Minimum) (AA)"
refs: ["apple-hig", "wcag-22"]
web: "prefers-color-scheme으로 기기 설정을 따른다. 흰 바탕의 이미지는 어두운 화면에서 번쩍이니 살짝 어둡게 한다."
demo: false
examples:
  - kind: good
    cap: "바탕은 아주 어두운 회색, 떠 있는 카드는 한 단계 밝게, 강조색은 채도를 낮춰 새로 골랐다."
    html: |
      <div style="background:#121417;color:#E8EAED;padding:16px;border-radius:6px" class="st"><div class="sb"><b>받은 편지</b><small style="color:#A9AFB7">3</small></div><div style="background:#1E2126;padding:12px;border-radius:6px"><b>면접 일정 안내</b><p style="color:#B4BAC2">12일 오후 2시로 잡혔어요.</p></div><span class="b" style="background:#8AB4F8;border-color:#8AB4F8;color:#10233F;align-self:flex-start">답장</span></div>
  - kind: bad
    cap: "라이트 화면을 그대로 뒤집었다. 새까만 바탕에 새하얀 글자가 번지고, 진한 파랑은 가라앉는다."
    html: |
      <div style="background:#000;color:#fff;padding:16px;border-radius:6px" class="st"><div class="sb"><b>받은 편지</b><small style="color:#444">3</small></div><div style="background:#000;border:1px solid #fff;padding:12px;border-radius:6px"><b>면접 일정 안내</b><p style="color:#555">12일 오후 2시로 잡혔어요.</p></div><span class="b" style="background:#0B2FA8;border-color:#0B2FA8;color:#000;align-self:flex-start">답장</span></div>
---

## 왜 필요한가

밝은 화면에서는 그림자가 층을 만들지만 어두운 화면에서는 그림자가 보이지 않는다. 진한 색은 가라앉고 옅은 회색 글자는 묻힌다. 같은 역할을 하는 색을 어두운 바탕에 맞춰 다시 고르는 일이라서, 뒤집기로는 풀리지 않는다.

## 이렇게 쓴다

- **층은 밝기로.** 바탕 → 카드 → 떠 있는 상자로 갈수록 조금씩 밝게 한다.
- **글자는 순백보다 살짝 낮게.** 오래 읽는 본문은 눈부심이 덜한 쪽이 편하다.
- **강조색은 밝고 덜 진하게.** 버튼의 글자색도 함께 바꾼다(밝은 버튼에는 어두운 글자).
- **사진과 로고를 확인한다.** 투명한 검은 로고는 사라진다. 흰 바탕 사진은 조금 어둡게 누른다.
- 처음에는 시스템 설정을 따르고, 바꿀 수 있는 스위치를 둔다.

## 흔한 실수

- 색을 화면마다 직접 적어 둔다. 이름 붙인 색(토큰)만 쓰면 값 한 벌만 더 만들면 된다.
- 입력칸, 스크롤바 같은 브라우저 부품이 하얗게 남는다. `color-scheme`을 알려 준다.

## 코드

```css
:root { color-scheme: light dark; --bg: #fff; --card: #fff; --text: #1a1a1a; --action: #1D4ED8; }
@media (prefers-color-scheme: dark) {
  :root { --bg: #121417; --card: #1E2126; --text: #E8EAED; --action: #8AB4F8; }
}
```
