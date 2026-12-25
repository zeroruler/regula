---
name: "팝오버"
en: "Popover"
category: "화면 구성"
hide: 7
use_when: "누른 요소 바로 곁에 짧은 내용이나 몇 가지 선택지를 띄울 때. 필터 옵션, 공유 메뉴, 날짜 고르기. 바깥을 누르거나 Esc로 닫힌다."
avoid_when: "읽고 입력할 게 많을 때(사이드 시트나 새 화면), 꼭 응답해야 할 때(모달). 팝오버 안에서 또 팝오버를 여는 것."
fits: "선택지 몇 개 · 짧은 폼 하나"
confused_with: "툴팁: 툴팁은 가리키면 뜨는 설명뿐이고 안을 누를 수 없다. 팝오버는 눌러서 열고 안에서 조작한다. 모달과 달리 뒤 화면을 막지 않는다"
source: "MDN 「popover HTML global attribute」 (auto 팝오버는 바깥 누르기 · Esc로 닫힘) · Apple HIG Popovers"
refs: ["apple-hig"]
mock: "<div class=\"ln d\" style=\"width:40%\"></div><div class=\"ln\"></div><span class=\"lyp-b\">필터 ▾</span><div class=\"lyp\"><span></span><span class=\"on\"></span><span></span></div>"
examples:
  - kind: good
    cap: "누른 자리 곁에서 짧게 고르고 끝난다. 뒤의 목록이 그대로 보인다."
    html: |
      <div style="position:relative;padding-bottom:104px"><div class="li"><span>가을 소풍.jpg</span><span class="b o" style="padding:4px 12px">⋯</span></div><div class="cd" style="position:absolute;right:0;top:52px;width:150px;box-shadow:0 8px 20px #0003;gap:9px"><span>이름 바꾸기</span><span>옮기기</span><span style="color:var(--error);border-top:1px solid var(--rule);padding-top:9px">지우기</span></div></div>
  - kind: bad
    cap: "폼 전체를 욱여넣었다. 바깥을 잘못 누르면 쓴 것이 사라진다."
    html: |
      <div style="position:relative;padding-bottom:30px"><div class="li"><span>가을 소풍.jpg</span><span class="b o" style="padding:4px 12px">⋯</span></div><div class="cd" style="box-shadow:0 8px 20px #0003;margin-left:40px;gap:6px;font-size:12px"><b>공유 설정</b><div class="f"><i>받는 사람</i></div><div class="f"><i>메시지</i></div><div class="f"><i>만료일</i></div><span class="b w" style="padding:5px">보내기</span></div></div>
---

## 이렇게 쓴다

- **누른 것에 딸린 짧은 선택**에. 더 보기 메뉴, 색 고르기, 담당자 바꾸기.
- 연 버튼 바로 곁에 뜬다. 자리가 없으면 반대쪽으로 뒤집힌다.
- 바깥을 누르거나 Esc, 고르고 나면 닫힌다. 포커스는 연 버튼으로 돌아온다.
- 위험한 것은 맨 아래에 선으로 갈라 둔다.
- 휴대폰에서 자리가 좁으면 바텀시트로 바꾼다.

## 툴팁과 어떻게 다른가

툴팁은 올리면 뜨고 읽기만 한다. 팝오버는 **눌러서 열고** 안에서 누를 수 있다.

## 흔한 실수

- 상자 가장자리에서 잘린다. 담는 상자에 `overflow: hidden`이 있으면 그렇다. 브라우저의 `popover`를 쓰면 맨 위 층에 뜬다.
- 팝오버 안에서 또 팝오버를 연다.

## 코드

```html
<button type="button" popovertarget="more">⋯</button>
<div id="more" popover>
  <button type="button">이름 바꾸기</button>
  <button type="button">지우기</button>
</div>
```
