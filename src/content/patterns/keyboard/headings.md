---
name: "제목 구조"
en: "Heading structure"
category: "키보드와 구조"
shown: 3
use_when: "글이나 화면을 나누는 제목은 크게 쓴 글자가 아니라 제목 요소(h1–h6)로 표시하고, 단계에 맞게 쌓는다(h1 다음 h2, h2 다음 h2나 h3). 화면 낭독기는 제목과 그 단계를 알려 주고, 제목만 골라 옮겨 다닐 수 있다. 제목 글은 그 아래 내용을 말하게."
avoid_when: "글자 크기를 맞추려고 단계를 고르는 것(작게 보이고 싶어서 h4). 보이는 크기는 CSS로 따로 정한다. 제목이 아닌 강조 문장에 제목 요소를 쓰는 것도."
fits: "제목만 뽑아 늘어놓았을 때 목차로 읽히는지 본다"
confused_with: "굵은 글자: 굵게 쓴 줄은 눈에는 제목 같아도 보조 기술에는 그냥 문장이다"
source: "WCAG 2.2 1.3.1 Info and Relationships (A) · 2.4.6 Headings and Labels (AA) · Technique G141 · H42"
refs: ["wcag-22"]
mock: "<div class=\"kbh\"><b>h1</b><i style=\"width:62%\"></i></div><div class=\"kbh l2\"><b>h2</b><i style=\"width:46%\"></i></div><div class=\"kbh l3\"><b>h3</b><i style=\"width:38%\"></i></div><div class=\"kbh l3\"><b>h3</b><i style=\"width:30%\"></i></div><div class=\"kbh l2\"><b>h2</b><i style=\"width:52%\"></i></div>"
examples:
  - kind: good
    cap: "제목만 뽑아도 목차가 된다. 단계가 차례대로 내려간다."
    html: |
      <div class="st" style="gap:6px"><div class="rw"><span class="lb">h1</span><b style="font-size:18px">이사 준비</b></div><div class="rw" style="padding-left:18px"><span class="lb">h2</span><b>한 달 전</b></div><div class="rw" style="padding-left:36px"><span class="lb">h3</span><span>업체 고르기</span></div><div class="rw" style="padding-left:36px"><span class="lb">h3</span><span>버릴 것 정하기</span></div><div class="rw" style="padding-left:18px"><span class="lb">h2</span><b>전날</b></div></div>
  - kind: bad
    cap: "크기로 골랐다. h1이 셋이고 h2를 건너뛰었으며, 진짜 제목은 굵은 글씨일 뿐이다."
    html: |
      <div class="st" style="gap:6px"><div class="rw"><span class="lb">h1</span><b style="font-size:18px">구름이사</b></div><div class="rw"><span class="lb" style="border-color:var(--error);color:var(--error)">h4</span><b>이사 준비</b></div><div class="rw"><span class="lb" style="border-color:var(--error);color:var(--error)">없음</span><b>한 달 전</b></div><div class="rw"><span class="lb">h1</span><b style="font-size:18px">지금 전화하세요!</b></div></div>
---

## 왜 필요한가

화면 낭독기를 쓰는 사람은 글을 처음부터 듣지 않는다. 제목에서 제목으로 뛰며 원하는 곳을 찾는다. 눈으로 훑는 것과 똑같다. 제목이 가짜면 이 길이 막힌다. 검색 엔진과 목차 만들기도 같은 정보를 쓴다.

## 이렇게 쓴다

- 페이지마다 `h1` 하나. 그 페이지의 이름.
- 내려갈 때는 한 단계씩. h2 다음은 h3. 올라올 때는 건너뛰어도 된다.
- **단계는 뜻으로, 크기는 CSS로.** h3이 h2보다 커 보여도 된다.
- 카드 목록의 카드 제목에도 제목을 단다. 카드마다 뛸 수 있다.
- 다 만든 뒤 제목만 뽑아 읽어 본다. 이야기가 이어지면 됐다.

## 흔한 실수

- 강조하려고 문장을 h3으로 만든다.
- 로고가 모든 페이지에서 h1이다.
- 눈에 안 보이는 제목이 필요한데 빼먹는다. 검색 결과 목록 앞에 "찾은 결과" 같은 숨은 제목을 둘 수 있다.

## 코드

```html
<h1>이사 준비</h1>
<h2>한 달 전</h2>
<h3 class="small-title">업체 고르기</h3>
```
