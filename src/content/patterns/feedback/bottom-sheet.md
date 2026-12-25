---
name: "바텀시트"
en: "Bottom sheet"
category: "알림"
intrusiveness: 8
use_when: "지금 화면을 유지한 채 고를 선택지가 여러 개일 때."
avoid_when: "되돌릴 수 없는 결정의 최종 확인."
dismiss: "바깥 탭 · 아래로 쓸기"
actions: "여러 개"
confused_with: "모달: 시트는 고르기, 모달은 결정하기"
source: "인스타 릴스 '알림 9가지' · Material Design 3 Bottom sheets"
refs: ["material-design-3"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"dim\"></div><div class=\"sheet\"><span>공유하기</span><span>이름 바꾸기</span><span style=\"color:var(--error)\">삭제하기</span></div>"
examples:
  - kind: good
    cap: "지도를 보면서 고른다. 뒤가 보이고, 아래로 끌거나 바깥을 누르면 닫힌다."
    html: |
      <div class="pn" style="height:290px"><i class="im" style="height:100%;opacity:.7"></i><div class="sh"><i style="width:36px;height:4px;border-radius:9px;background:var(--ink-3);align-self:center"></i><b>가까운 약국 3곳</b><div class="li"><span>새봄약국</span><small>120m · 열림</small></div><div class="li"><span>온누리약국</span><small>300m · 열림</small></div></div></div>
  - kind: bad
    cap: "긴 가입 폼을 시트에 담았다. 스크롤하려다 시트가 닫혀 쓴 것이 사라진다."
    html: |
      <div class="pn" style="height:290px"><i class="im" style="height:60px"></i><div class="sh" style="top:24px;gap:8px"><i style="width:36px;height:4px;border-radius:9px;background:var(--ink-3);align-self:center"></i><b>회원 가입</b><div class="f"><small>이름</small><i>김하늘</i></div><div class="f"><small>이메일</small><i></i></div><div class="f"><small>주소</small><i></i></div><div class="f"><small>전화번호</small><i></i></div></div></div>
---

## 이렇게 쓴다

- 휴대폰에서 **지금 화면에 대한 짧은 선택**에. 공유, 정렬, 지도의 장소, 상품 옵션.
- 높이는 내용만큼, 처음에는 화면의 절반쯤. 더 있으면 끌어 올리게 한다.
- 닫는 길을 여럿 둔다. 아래로 끌기, 바깥 누르기, 뒤로 가기, **눈에 보이는 닫기 버튼**.
- 맨 위의 짧은 손잡이가 끌 수 있다는 단서다.
- 넓은 화면에서는 시트 대신 팝오버나 모달로 바꾼다.

## 흔한 실수

- 시트 위에 시트를 띄운다. 어디로 돌아가는지 모른다.
- 쓰던 것이 있는데 바깥을 눌렀다고 그냥 닫는다. 버릴지 묻거나 저장해 둔다.
- 아래 여백이 홈 표시줄에 가린다.

## 코드

```html
<dialog class="sheet" aria-labelledby="t"><h2 id="t">가까운 약국</h2>…<button>닫기</button></dialog>
```

```css
.sheet { margin: auto 0 0; width: 100%; max-width: none; max-height: 85dvh; border-radius: 16px 16px 0 0; padding-bottom: max(16px, env(safe-area-inset-bottom)); }
```
