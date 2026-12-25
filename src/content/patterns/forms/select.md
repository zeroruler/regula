---
name: "드롭다운"
en: "Select"
category: "입력"
effort: 5
use_when: "선택지가 많고 공간이 좁을 때 하나 고르기."
avoid_when: "선택지가 몇 개뿐일 때(라디오가 한눈에 보인다), 생년월일처럼 이미 아는 값(직접 쓰는 게 빠르다). GOV.UK는 마지막 수단으로만 쓰라고 한다."
fits: "딱 1개 · 7개 이상(어림)"
confused_with: "자동완성 입력: 드롭다운은 목록을 훑어 찾고, 자동완성은 글자를 쳐서 좁힌다"
source: "GOV.UK Design System Select"
refs: ["gov-uk"]
mock: "<div class=\"fld\">서울특별시<span>▾</span></div><div class=\"fmenu\"><span>서울특별시</span><span>부산광역시</span><span>대구광역시</span></div>"
examples:
  - kind: good
    cap: "17개 시 · 도. 다 펼치면 너무 길고, 누구나 이름을 알아서 찾기 쉽다."
    html: |
      <div class="st"><div class="f"><b>사는 곳</b><i><span>전북특별자치도</span><span>▾</span></i></div><div class="cd" style="padding:6px 0;gap:0;box-shadow:0 8px 18px #0002"><span style="padding:6px 12px">전라남도</span><span style="padding:6px 12px;background:var(--paper);font-weight:600">✓ 전북특별자치도</span><span style="padding:6px 12px">제주특별자치도</span></div></div>
  - kind: bad
    cap: "태어난 해, 달, 날을 모두 드롭다운으로. 1987까지 내려가는 데 한참 걸린다."
    html: |
      <div class="f"><b>생년월일</b><div class="g3" style="gap:6px"><i class="cd" style="flex-direction:row;justify-content:space-between;padding:8px;font-style:normal">2026 ▾</i><i class="cd" style="flex-direction:row;justify-content:space-between;padding:8px;font-style:normal">1월 ▾</i><i class="cd" style="flex-direction:row;justify-content:space-between;padding:8px;font-style:normal">1일 ▾</i></div></div>
---

## 먼저 다른 것을 생각한다

드롭다운은 답을 숨기고, 누르고, 훑고, 다시 누르게 한다. 그래서 마지막 수단에 가깝다.

- 다섯 개 이하 → **라디오**.
- 이미 아는 값(생일, 나이) → **직접 쓰는 칸**.
- 수십 개가 넘는 것(나라, 학교) → **자동완성**.

## 그래도 쓴다면

- 순서는 사람이 찾는 방식대로. 이름이면 가나다, 크기면 작은 것부터.
- 첫 줄은 "고르세요"로 비워 둔다. 엉뚱한 값이 골라진 채 제출되는 일을 막는다.
- 브라우저의 기본 `<select>`를 쓴다. 휴대폰에서 큼직한 고르기 화면이 저절로 뜨고 키보드도 된다.

## 흔한 실수

- 고르면 바로 다른 페이지로 넘어간다. 키보드로 훑는 사람은 첫 항목에서 넘어가 버린다.
- 꾸미려고 처음부터 직접 만든다. 글자를 쳐서 찾기, 화살표, 화면 낭독기까지 다 만들어야 한다.

## 코드

```html
<label for="region">사는 곳</label>
<select id="region" name="region" autocomplete="address-level1">
  <option value="">고르세요</option>
  <option>강원특별자치도</option>
  <option>경기도</option>
</select>
```
