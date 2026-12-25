---
name: "아코디언"
en: "Accordion"
category: "화면 구성"
hide: 6
use_when: "긴 내용을 제목만 보이게 접어 두고, 사용자가 그중 한두 개만 열어 볼 때. 자주 묻는 질문, 모바일의 긴 설명, 설정의 고급 항목."
avoid_when: "대부분의 사람이 거의 모든 칸을 열어야 할 때 — 그냥 펼쳐 두는 게 낫다. 칸 안에 또 칸을 넣는 것, 인쇄해야 하는 문서."
fits: "제목 3–10개 · 한 번에 하나 또는 몇 개만 열림"
confused_with: "탭: 탭은 한 번에 하나만 보이고 나란히 놓인 같은 종류의 보기, 아코디언은 여러 칸을 위아래로 동시에 열 수 있다. 열고 닫는 버튼에는 aria-expanded"
source: "Huei-Hsin Wang, 「Accordions on Desktop: When and How to Use」 (NN/g, 2023) · W3C WAI-ARIA APG Accordion Pattern"
refs: ["nngroup"]
mock: "<div class=\"lya\"><span><b></b><i>+</i></span><span class=\"on\"><b></b><i>−</i></span><div class=\"ln\" style=\"width:80%;margin:6px 8px\"></div><div class=\"ln\" style=\"width:60%;margin:0 8px 6px\"></div><span><b style=\"width:44%\"></b><i>+</i></span></div>"
examples:
  - kind: good
    cap: "묻는 말이 그대로 제목이다. 필요한 하나만 연다."
    html: |
      <div class="st" style="gap:0"><div class="li"><b>배송은 며칠 걸리나요?</b><span>－</span></div><p style="padding:10px 0">평일 오후 2시 전에 주문하면 다음 날 도착해요.</p><div class="li"><b>포장을 뜯어도 바꿀 수 있나요?</b><span>＋</span></div><div class="li"><b>해외로도 보내나요?</b><span>＋</span></div></div>
  - kind: bad
    cap: "꼭 봐야 할 값과 조건을 접었다. 하나를 열면 앞의 것이 닫혀 견줄 수도 없다."
    html: |
      <div class="st" style="gap:0"><div class="li"><b>요금</b><span>▾</span></div><div class="li"><b>주의 사항</b><span>▾</span></div><div class="li"><b>상세 내용</b><span>▾</span></div><div class="li"><b>기타</b><span>▾</span></div></div>
---

## 접기 전에

접는 것은 자리를 아끼는 대신 **보이지 않게** 만드는 일이다. 대부분이 열어 볼 내용이라면 그냥 펼친다. 스크롤은 누르기보다 쉽다.

## 이렇게 쓴다

- 사람마다 필요한 칸이 다르고, 한두 개만 볼 때. 자주 묻는 것, 고급 설정, 좁은 화면의 긴 도움말.
- 제목만 읽어도 안에 무엇이 있는지 알게 쓴다.
- **여럿을 함께 열 수 있게** 한다. 하나를 열 때 다른 것이 저절로 닫히면 읽던 자리가 튄다.
- 줄 전체가 눌리고, 열림과 닫힘을 아이콘 모양으로 보인다.

## 흔한 실수

- 닫힌 내용이 페이지에서 찾기(Ctrl+F)에 안 걸린다. 브라우저의 `<details>`는 찾으면 열어 주는 경우가 많다.
- 아코디언 안에 아코디언.
- 틀린 칸이 닫힌 칸 안에 있다. 오류가 있으면 열어 둔다.

## 코드

```html
<details>
  <summary>배송은 며칠 걸리나요?</summary>
  <p>평일 오후 2시 전에 주문하면 다음 날 도착해요.</p>
</details>
```
