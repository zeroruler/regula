---
name: "아이콘에는 글자를"
order: 1
topic: "아이콘과 이미지"
equation: "아이콘 + 글자 > 아이콘만"
meaning: "누구나 같은 뜻으로 아는 아이콘은 집, 인쇄, 돋보기 정도로 드물다. 나머지는 앱마다 뜻이 달라서 글자가 없으면 짐작해야 한다. 알아볼 수 없는 아이콘은 없는 기능과 같다."
source: "Aurora Harley, 「Icon Usability」 (NN/g, 2014)"
refs: ["nngroup"]
web: "하단 탭 바, 툴바의 낯선 기능에는 글자를 늘 보이게 둔다. 자리가 없어 아이콘만 둘 때는 aria-label과 툴팁을 붙인다."
demo: false
examples:
  - kind: good
    cap: "아이콘마다 글자가 있다. 짐작하지 않고 누른다."
    html: |
      <div class="pn" style="height:210px;border-radius:12px"><div class="bd"><h6>동네 소식</h6><i class="bar"></i><i class="bar" style="width:70%"></i></div><div class="nv"><span class="on">⌂<br>홈</span><span>◎<br>모임</span><span>♡<br>관심</span><span>☰<br>내 정보</span></div></div>
  - kind: bad
    cap: "아이콘만. 동그라미는 모임일까, 찍기일까, 녹화일까."
    html: |
      <div class="pn" style="height:210px;border-radius:12px"><div class="bd"><h6>동네 소식</h6><i class="bar"></i><i class="bar" style="width:70%"></i></div><div class="nv" style="font-size:19px"><span class="on">⌂</span><span>◎</span><span>♡</span><span>☰</span></div></div>
---

## 왜 필요한가

만드는 사람에게 분명한 아이콘은 이미 뜻을 알고 보기 때문이다. 처음 온 사람은 하트가 좋아요인지, 찜인지, 응원인지 모른다. 글자 하나면 끝날 일을 눌러 보고 되돌아오게 할 이유가 없다.

## 이렇게 쓴다

- 주 메뉴와 하단 탭에는 **언제나 글자**를 둔다.
- 글자 없이 써도 되는 것은 몇 안 된다. 검색(돋보기), 닫기(×), 재생, 되풀이해 쓰는 전문 도구의 도구 막대.
- 자리가 정말 없으면 아이콘을 빼고 글자만 남기는 쪽을 먼저 생각한다.
- 글자를 못 넣었다면 마우스와 키보드 포커스에서 툴팁을, 화면 낭독기에는 이름을 준다.

## 흔한 실수

- 툴팁이 있으니 괜찮다고 여긴다. 휴대폰에는 마우스를 올리는 동작이 없다.
- 같은 아이콘을 다른 뜻으로 쓴다. 톱니바퀴가 여기서는 설정, 저기서는 필터.

## 코드

```html
<button type="button" aria-label="검색"><svg aria-hidden="true">…</svg></button>
```
