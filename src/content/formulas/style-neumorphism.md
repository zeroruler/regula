---
name: "뉴모피즘"
order: 63
topic: "비주얼 스타일"
equation: "배경과 같은 색의 면 + 밝은 그림자(왼쪽 위) + 어두운 그림자(오른쪽 아래)"
meaning: "면이 배경에서 부드럽게 솟거나 눌린 것처럼 보입니다. 2019년 말 Michal Malewicz의 글로 퍼졌어요. 테두리와 상태가 그림자 하나로만 구분돼서, 버튼이 눌렸는지 · 어디까지가 입력칸인지 잘 안 보입니다."
note: "주의: 버튼 · 입력칸에 쓰면 경계 대비 3:1(WCAG 1.4.11)을 넘기 어렵습니다. 장식 카드 정도로만. AI에게: \"neumorphism, soft UI, same-color background, dual soft shadows\""
source: "Michal Malewicz, 「Neumorphism in user interfaces」 (UX Collective, 2019) · WCAG 2.2 1.4.11 Non-text Contrast"
refs: ["wcag-22"]
demo: true
examples:
  - kind: show
    cap: "바탕과 같은 색의 면이 솟았다 눌렸다. 볼록과 오목이 켜짐과 꺼짐을 말한다."
    html: |
      <div style="background:#E4E8EE;color:#3a4452;padding:24px" class="st"><div style="border-radius:18px;padding:16px;box-shadow:-6px -6px 12px #fff,6px 6px 14px #b4bdc9" class="sb"><b>거실 조명</b><span style="width:52px;height:28px;border-radius:99px;box-shadow:inset -3px -3px 6px #fff,inset 3px 3px 7px #a9b3c0;position:relative"><i style="position:absolute;right:4px;top:4px;width:20px;height:20px;border-radius:50%;background:#E8590C"></i></span></div><small style="color:#4c5766">바탕색 하나, 그림자 둘</small></div>
  - kind: bad
    cap: "폼에 썼다. 칸도 버튼도 바탕과 같은 색이라 어디에 쓰고 무엇을 누를지 알 수 없다."
    html: |
      <div style="background:#E4E8EE;color:#a3adba;padding:24px" class="st"><div style="border-radius:14px;padding:12px;box-shadow:-4px -4px 8px #fff,4px 4px 8px #ccd4de">이메일</div><div style="border-radius:14px;padding:12px;box-shadow:-4px -4px 8px #fff,4px 4px 8px #ccd4de">비밀번호</div><div style="border-radius:14px;padding:12px;box-shadow:-4px -4px 8px #fff,4px 4px 8px #ccd4de;text-align:center">로그인</div></div>
---

## 언제 어울리나

버튼 몇 개뿐인 단순한 화면에서 빛난다. 음악 재생기, 조명 리모컨, 계산기, 시계. 정보가 많은 화면이나 폼에는 맞지 않는다.

## 만드는 법

- 바탕은 새하얗지도 어둡지도 않은 중간 밝기로. 밝은 그림자와 어두운 그림자가 모두 보여야 한다.
- 왼쪽 위에 밝은 그림자, 오른쪽 아래에 어두운 그림자. 안쪽(`inset`)으로 바꾸면 눌린 모양이 된다.
- 모서리는 넉넉히 둥글게.

## 조심할 것

- 경계의 대비가 거의 없다. **켜진 상태에는 색을**, 버튼에는 진한 글자나 아이콘을 꼭 더한다.
- 다크 모드에서는 밝은 그림자가 거의 안 보여 따로 만들어야 한다.
- 모두 볼록하면 무엇이 중요한지 알 수 없다. 만지는 것만 볼록하게.

## 코드

```css
.soft { background: #E4E8EE; border-radius: 18px; box-shadow: -6px -6px 12px #fff, 6px 6px 14px #b4bdc9; }
.soft[aria-pressed="true"] { box-shadow: inset -3px -3px 6px #fff, inset 3px 3px 7px #a9b3c0; color: #B8430A; }
```
