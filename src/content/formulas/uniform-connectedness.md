---
name: "균일 연결성"
order: 23
topic: "게슈탈트"
equation: "선 · 면으로 이어진 것 → 하나의 단위 (근접성 · 유사성보다 먼저)"
meaning: "밝기 · 색 · 질감이 고른 하나의 닫힌 영역은 처음부터 한 단위로 보인다. 그래서 선으로 잇거나 같은 바탕에 붙여 놓으면, 멀리 떨어져 있거나 생김새가 달라도 하나로 읽힌다. Palmer와 Rock은 이것을 묶기 법칙의 하나가 아니라, 근접성 · 유사성이 작동하기 전에 시야를 단위로 나누는 첫 단계로 봤다."
source: "Stephen Palmer · Irvin Rock, 「Rethinking perceptual organization: The role of uniform connectedness」 (Psychonomic Bulletin & Review 1(1), 1994)"
refs: ["laws-of-ux"]
web: "단계 표시는 원과 원 사이를 선으로 이어 하나의 흐름으로 읽히게 하고, 붙어 있는 버튼 묶음(세그먼트 컨트롤)은 칸 사이를 띄우지 않고 한 테두리로 감싼다. 서로 관계없는 것은 선으로 잇지 않는다."
demo: false
examples:
  - kind: good
    cap: "단계끼리 선으로 이었다. 떨어져 있어도 하나의 길이다."
    html: |
      <div class="sb" style="position:relative;font-size:12.5px;text-align:center"><i style="position:absolute;left:24px;right:24px;top:14px;height:2px;background:var(--ink)"></i><div class="st cr" style="gap:6px;position:relative"><span class="b" style="width:30px;height:30px;border-radius:50%;padding:0">1</span>주소</div><div class="st cr" style="gap:6px;position:relative"><span class="b" style="width:30px;height:30px;border-radius:50%;padding:0">2</span>결제</div><div class="st cr" style="gap:6px;position:relative"><span class="b o" style="width:30px;height:30px;border-radius:50%;padding:0;background:var(--surface)">3</span>확인</div></div>
  - kind: bad
    cap: "선이 없으면 번호 붙은 버튼 셋이다. 차례인지 고르는 것인지 모른다."
    html: |
      <div class="sb" style="font-size:12.5px;text-align:center"><div class="st cr" style="gap:6px"><span class="b" style="width:30px;height:30px;border-radius:50%;padding:0">1</span>주소</div><div class="st cr" style="gap:6px"><span class="b" style="width:30px;height:30px;border-radius:50%;padding:0">2</span>결제</div><div class="st cr" style="gap:6px"><span class="b o" style="width:30px;height:30px;border-radius:50%;padding:0">3</span>확인</div></div>
---

## 왜 필요한가

이어진 것은 가깝거나 닮은 것보다 먼저 하나로 보인다. 색도 모양도 다른 둘을 실 하나로 묶으면 짝이 된다. 화면에서 "이것은 저것의 것"이라고 말하는 가장 직접적인 방법이다.

## 이렇게 쓴다

- **단계, 시간 순서, 댓글의 답글:** 가는 선으로 잇는다.
- **붙은 버튼 묶음:** 칸 사이를 띄우지 않고 한 테두리로 싼다. 서로 바꿔 고르는 것임을 알린다.
- **툴팁의 꼬리:** 상자와 가리키는 대상을 잇는다.
- **탭:** 고른 탭과 아래 내용의 바탕을 이어 붙인다.

## 흔한 실수

- 관계없는 것 사이에 장식 선을 긋는다. 뜻이 있다고 읽힌다.
- 고른 탭과 내용 사이에 선이 지나가 둘을 갈라놓는다.
