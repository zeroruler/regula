---
name: "공유 요소 전환"
order: 58
topic: "움직임"
equation: "두 화면에 같은 요소 → 그 요소만 옛 자리에서 새 자리로"
meaning: "목록의 썸네일과 상세의 큰 사진처럼 두 화면에 같은 것이 있으면, 그것만 옮겨 가고 나머지는 바뀝니다. 화면이 바뀌어도 시선이 붙잡을 닻이 생겨요."
note: "UI에서: 썸네일 → 큰 사진, 목록 제목 → 상세 제목. 웹에서는 View Transitions API로 같은 이름(view-transition-name)을 붙여 만든다."
source: "W3C CSS View Transitions Module Level 1 · Android 공유 요소 전환"
refs: []
demo: true
examples:
  - kind: good
    cap: "앨범 표지만 자리를 옮긴다. 나머지가 바뀌어도 눈이 붙잡을 것이 있다."
    html: |
      <div class="wn" style="min-height:220px"><div class="bd cr" style="justify-content:center"><i class="im mv" style="width:110px;height:110px;--t:translate(-92px,-50px) scale(.38);--d:600ms;--e:cubic-bezier(.2,0,0,1)"></i><div class="mv st cr" style="gap:2px;--o:0;--d:300ms;--w:300ms"><b>밤의 라디오</b><small>모퉁이 밴드</small></div></div></div>
  - kind: bad
    cap: "표지, 제목, 버튼, 배경이 저마다 날아간다. 무엇을 따라가야 할지 모른다."
    html: |
      <div class="wn" style="min-height:220px"><div class="bd cr" style="justify-content:center"><i class="im mv" style="width:110px;height:110px;--t:translate(130px,-90px) rotate(60deg);--d:900ms"></i><b class="mv" style="--t:translate(-140px,60px);--d:900ms">밤의 라디오</b><small class="mv" style="--t:translate(140px,60px) scale(2);--d:900ms">모퉁이 밴드</small></div></div>
---

## 왜 필요한가

화면이 통째로 바뀌면 눈은 처음부터 다시 훑는다. 두 화면에 같은 것이 하나 있으면 그것을 따라가 바로 다음 자리에 도착한다. 확대 전환이 상자를 잇는다면 이것은 물건 하나를 옮긴다.

## 이렇게 쓴다

- 썸네일 → 큰 사진, 작은 재생기 → 큰 재생기, 목록의 얼굴 → 프로필.
- **하나, 많아야 둘.** 나머지는 조용히 흐리며 바꾼다.
- 두 화면에서 사진의 비율이 다르면 자르는 틀도 함께 움직인다.

## 흔한 실수

- 큰 사진을 아직 받지 못해 옮긴 뒤 깜빡인다. 작은 사진을 먼저 늘려 놓고 나중에 바꾼다.
- 표시 이름이 겹친다. 한 화면에 같은 이름은 하나만 있어야 한다.

## 코드

```js
thumb.style.viewTransitionName = 'cover';
document.startViewTransition(() => { showDetail(); detailImage.style.viewTransitionName = 'cover'; thumb.style.viewTransitionName = ''; });
```
