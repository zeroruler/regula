---
name: "뜻이 있는 색"
order: 20
topic: "색"
equation: "색 하나 = 뜻 하나"
meaning: "같은 색이 화면마다 다른 뜻이면 사용자는 색을 믿지 않게 된다. 누를 수 있다는 뜻으로 쓴 색을 누를 수 없는 글자에도 쓰면 헷갈린다. 위험 · 성공 · 주의 같은 상태색은 그 뜻에만 쓴다."
source: "Apple HIG Color"
refs: ["apple-hig"]
web: "브랜드 색이 빨강이면 오류 색과 겹친다. 주 버튼은 다른 색으로 빼거나, 오류에 아이콘과 문장을 함께 둔다."
demo: false
examples:
  - kind: good
    cap: "파랑은 누르는 것, 빨강은 지우는 것, 초록은 끝난 것. 화면이 바뀌어도 뜻이 그대로다."
    html: |
      <div class="st"><div class="li"><span>이력서.pdf</span><span style="color:#1F7A4D;font-weight:600">✓ 올렸어요</span></div><div class="li"><span>포트폴리오.pdf</span><span style="color:#1D4ED8;text-decoration:underline">바꾸기</span></div><div class="rw" style="justify-content:flex-end"><span class="b o" style="border-color:#C2382D;color:#C2382D">지원 취소</span><span class="b" style="background:#1D4ED8;border-color:#1D4ED8;color:#fff">제출하기</span></div></div>
  - kind: bad
    cap: "제출 버튼이 빨강이고, 그냥 글자도 파랑이다. 무엇이 위험하고 무엇이 눌리는지 믿을 수 없다."
    html: |
      <div class="st"><div class="li"><span style="color:#1D4ED8">이력서.pdf</span><span style="color:#C2382D;font-weight:600">올렸어요</span></div><div class="li"><span style="color:#1D4ED8">포트폴리오.pdf</span><span style="color:#1F7A4D">바꾸기</span></div><div class="rw" style="justify-content:flex-end"><span class="b" style="background:#1F7A4D;border-color:#1F7A4D;color:#fff">지원 취소</span><span class="b" style="background:#C2382D;border-color:#C2382D;color:#fff">제출하기</span></div></div>
---

## 왜 필요한가

사람들은 몇 번 눌러 보고 "이 색은 눌리는 색"이라고 배운다. 한 번이라도 어긋나면 그 뒤로는 색을 믿지 않고 하나하나 읽어야 한다. 색의 뜻은 예쁜 정도보다 한결같은 정도로 정해진다.

## 이렇게 쓴다

- 먼저 **일의 목록**을 적는다. 누르는 것, 위험, 성공, 주의, 알림. 그다음 일마다 색을 하나씩 준다.
- 코드에는 색 이름이 아니라 일의 이름을 쓴다. `blue`가 아니라 `action`, `red`가 아니라 `danger`.
- 상태색에는 늘 글자나 아이콘을 붙인다. 색은 빨리 알아보게 돕는 역할이다.
- 브랜드 색이 빨강이면 위험색과 겹친다. 위험은 아이콘과 문구를 더하거나 다른 톤의 빨강으로 나눈다.

## 흔한 실수

- 문화에 따라 뜻이 다른 것을 잊는다. 한국 증권 화면은 오름이 빨강, 미국은 초록이다.
- 할인 배지, 새 글 표시, 오류를 모두 같은 빨강으로 칠한다.

## 코드

```css
:root { --action: #1D4ED8; --danger: #C2382D; --success: #1F7A4D; --warning: #8A5A00; }
```
