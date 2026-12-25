---
name: "뒤로 가기"
en: "Back navigation"
category: "내비게이션"
scope: 5
use_when: "목록 → 상세처럼 한 겹 들어간 화면에서 방금 있던 곳으로 돌아가게 할 때. 화면 왼쪽 위 버튼, 가장자리 스와이프, 시스템 뒤로 키가 모두 같은 곳으로 가야 한다."
avoid_when: "최상위 화면(돌아갈 곳이 없다), 뒤로 가면 입력이 사라질 때 — 저장하거나 묻는다. 웹에서 브라우저 뒤로 가기를 막지 않는다."
fits: "지나온 화면 한 겹씩"
confused_with: "브레드크럼: 뒤로 가기는 지나온 기록을, 브레드크럼은 구조상 위치를 따라 올라간다. 라벨에 돌아갈 화면 이름을 쓰면 더 분명하다"
source: "Apple HIG Navigation bars"
refs: ["apple-hig"]
mock: "<div class=\"backm\"><i>‹</i><span>주문 내역</span><b>주문 상세</b></div><div class=\"ln d\" style=\"margin-top:14px;width:48%\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:75%\"></div>"
examples:
  - kind: good
    cap: "목록에서 보던 자리로 돌아온다. 어디로 가는지 이름도 보인다."
    html: |
      <div class="pn" style="height:220px;border-radius:12px"><div class="hd"><span>‹ 숙소 목록</span></div><div class="bd"><i class="im"></i><h6>바닷가 민박</h6><small>강릉 · 7만 원</small></div></div>
  - kind: bad
    cap: "뒤로 갔더니 목록의 맨 위, 거른 조건도 사라졌다. 처음부터 다시 찾는다."
    html: |
      <div class="pn" style="height:220px;border-radius:12px"><div class="hd"><span>숙소 전체 2,481</span></div><div class="bd"><div class="rw"><span class="cp">지역</span><span class="cp">가격</span></div><i class="im"></i><small>(강릉, 10만 원 이하 → 지워짐)</small></div></div>
---

## 이렇게 쓴다

- 뒤로는 **방금 있던 곳, 방금 그 상태로**. 스크롤 자리, 거른 조건, 고른 탭까지.
- 화면 안의 뒤로 버튼, 가장자리를 미는 동작, 기기의 뒤로 키, 브라우저의 뒤로가 **모두 같은 곳**으로 가야 한다.
- 화면 안의 버튼에는 갈 곳의 이름을 쓰면 더 분명하다.
- 모달이나 시트가 열려 있으면 뒤로는 그것을 닫는다.
- 쓰던 것이 있으면 저장해 두거나 버릴지 묻는다.

## 흔한 실수

- 링크로 바로 들어온 사람은 뒤가 없다. 버튼이 앱을 닫아 버리지 않게 상위 화면으로 보낸다.
- 뒤로 가기를 막아 붙잡는다. 신뢰를 잃는 가장 빠른 길이다.
- 거르기를 한 번 바꿀 때마다 기록이 쌓여, 뒤로를 열 번 눌러야 나간다. 작은 변화는 `replaceState`로 덮는다.

## 코드

```js
// 거른 조건을 주소에 담아 두면 뒤로 와도, 새로 고쳐도 남는다
const url = new URL(location.href);
url.searchParams.set('area', '강릉');
history.replaceState(null, '', url);
```
