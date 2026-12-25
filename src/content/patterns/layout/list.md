---
name: "목록"
en: "List"
category: "화면 구성"
hide: 1
use_when: "같은 종류의 항목을 위에서 아래로 훑거나, 이름 · 날짜처럼 정해진 자리의 정보로 하나를 찾을 때. 메일함, 설정, 검색 결과."
avoid_when: "항목마다 사진이 주인공이라 그림을 보고 고를 때(카드), 여러 속성을 나란히 견줄 때(표)."
fits: "항목 수 제한 없음 · 한 줄에 정보 1–3개"
confused_with: "카드: 목록은 요소의 자리가 고정돼 훑기 쉽고, 카드는 자리가 들쭉날쭉해 둘러보기에 맞는다"
source: "Page Laubheimer, 「Cards: UI-Component Definition」 (NN/g, 2016) · Material Design 3 Lists"
refs: ["nngroup", "material-design-3"]
mock: "<div class=\"lyl\"><i></i><b></b><s></s></div><div class=\"lyl\"><i></i><b style=\"width:46%\"></b><s></s></div><div class=\"lyl\"><i></i><b style=\"width:58%\"></b><s></s></div><div class=\"lyl\"><i></i><b style=\"width:40%\"></b><s></s></div>"
examples:
  - kind: good
    cap: "줄마다 같은 자리에 같은 정보. 제목만 따라 내려가면 된다."
    html: |
      <div class="st" style="gap:0"><div class="li"><i class="av"></i><div><b>이수민</b><br><small>자료 잘 받았어요. 내일 뵐게요</small></div></div><div class="li"><i class="av"></i><div><b>동네 책방</b><br><small>주문하신 책이 들어왔습니다</small></div></div><div class="li"><i class="av"></i><div><b>치과</b><br><small>목요일 3시 예약 확인</small></div></div></div>
  - kind: bad
    cap: "줄마다 버튼 넷에 정보 여섯. 목록이 아니라 표를 접어 놓은 꼴이다."
    html: |
      <div class="st" style="gap:0;font-size:11.5px"><div class="li" style="flex-wrap:wrap"><b>이수민</b><span>친구 · 3단계 · 11.20 · 읽음 · 파일 2</span><span><u>답장</u> <u>전달</u> <u>보관</u> <u>삭제</u></span></div><div class="li" style="flex-wrap:wrap"><b>동네 책방</b><span>업체 · 1단계 · 11.19 · 안 읽음 · 파일 0</span><span><u>답장</u> <u>전달</u> <u>보관</u> <u>삭제</u></span></div></div>
---

## 이렇게 쓴다

- 글자가 주인공이고 **하나를 골라 들어가는 것**이 일일 때. 메일, 설정, 연락처, 주문 내역.
- 한 줄에 정보는 셋까지. 제목, 한 줄 설명, 오른쪽 끝에 때나 상태.
- 줄 전체가 눌리게 하고, 줄 안의 다른 버튼은 오른쪽에 하나만.
- 줄 높이는 한 줄이면 48px, 두 줄이면 64–72px 안팎.
- 길어지면 날짜나 가나다로 묶고 묶음 제목을 붙인다.

## 흔한 실수

- 줄마다 화살표를 단다. 모든 줄이 들어가는 것이라면 없어도 안다.
- 제목이 길어서 때가 밀려난다. 제목을 줄이고 때의 자리는 지킨다.
- 비었을 때를 만들지 않는다.

## 코드

```html
<ul class="list">
  <li><a href="/m/1"><strong>이수민</strong><span>자료 잘 받았어요</span><time>오후 2:10</time></a></li>
</ul>
```
