---
name: "브레드크럼"
en: "Breadcrumbs"
category: "내비게이션"
scope: 4
use_when: "단계가 세 겹 이상인 사이트에서 지금 위치와 상위로 올라가는 길을 보여 줄 때."
avoid_when: "구조가 한두 겹인 사이트, 주 내비게이션 대신 쓸 때. 지나온 기록이 아니라 위치를 보여 준다."
fits: "상위 단계 전부 · 한 줄"
confused_with: "뒤로 가기: 뒤로 가기는 지나온 기록, 브레드크럼은 사이트 구조상의 위치. 마지막(현재 페이지)은 링크가 아니라 aria-current로 표시"
source: "Nielsen Norman Group 「Breadcrumbs: 11 Design Guidelines for Desktop and Mobile」 · W3C WAI-ARIA Authoring Practices 「Breadcrumb Pattern」"
refs: ["nngroup"]
mock: "<div class=\"crumbs\"><u>홈</u><i>›</i><u>UI 패턴</u><i>›</i><b>내비게이션</b></div><div class=\"ln d\" style=\"margin-top:14px;width:48%;height:9px\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:75%\"></div>"
examples:
  - kind: good
    cap: "검색으로 바로 들어온 사람도 여기가 어디인지, 위에 무엇이 있는지 안다."
    html: |
      <div class="st"><small><u>홈</u> › <u>부엌</u> › <u>냄비</u> › 무쇠 냄비 20cm</small><h5>무쇠 냄비 20cm</h5><p>4인 가족 국 끓이기에 알맞아요.</p></div>
  - kind: bad
    cap: "두 겹뿐인 사이트에 큼직하게. 메뉴와 제목을 되풀이할 뿐이다."
    html: |
      <div class="st"><div class="rw" style="font-size:17px;font-weight:600"><span>🏠 홈</span><span>➤</span><span>소개</span></div><h5>소개</h5><p>동네 책방입니다.</p></div>
---

## 이렇게 쓴다

- **세 겹이 넘는 구조**에. 쇼핑몰, 도움말, 공공 누리집.
- 제목 바로 위에 작게. 화면의 주인공이 아니다.
- 지나온 길이 아니라 **구조에서의 자리**를 보인다. 어떻게 들어왔든 같다.
- 마지막은 지금 페이지라 링크로 만들지 않는다.
- 휴대폰에서는 바로 위 단계 하나만 "‹ 냄비"처럼 보여도 된다.

## 흔한 실수

- 이것이 있으니 메뉴는 없어도 된다고 여긴다. 거드는 역할이다.
- 여러 분류에 든 상품인데 볼 때마다 길이 바뀐다. 대표 분류 하나를 정한다.
- 이름이 길어 두 줄이 된다. 중간을 줄이고 처음과 끝은 남긴다.

## 코드

```html
<nav aria-label="현재 위치">
  <ol><li><a href="/">홈</a></li><li><a href="/kitchen/">부엌</a></li><li aria-current="page">무쇠 냄비 20cm</li></ol>
</nav>
```
