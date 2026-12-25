---
name: "가능한 한 적게 디자인한다"
order: 36
topic: "좋은 디자인"
equation: "이 요소를 빼도 되는가?"
meaning: "덜, 그러나 더 낫게(Weniger, aber besser). 본질에 집중하고 군더더기를 짊어지지 않는다. 앞의 아홉 원칙을 한 줄로 줄이면 이것이다."
source: "Dieter Rams, 좋은 디자인 10원칙 · Vitsœ (질문은 Regula의 해석)"
refs: ["rams-good-design"]
demo: true
examples:
  - kind: good
    cap: "이름, 값, 버튼. 더 뺄 것이 없을 때까지 뺐다."
    html: |
      <div class="cd" style="padding:22px;gap:14px"><h5>하루 이용권</h5><b style="font-size:26px">5,000원</b><span class="b w">사기</span></div>
  - kind: bad
    cap: "별, 리본, 테두리, 아이콘, 느낌표. 하나씩은 까닭이 있었다."
    html: |
      <div class="cd" style="border:3px solid var(--ink);box-shadow:0 10px 22px #0005;border-radius:18px;background:var(--paper);gap:7px"><div class="sb"><span class="lb on">🔥 인기</span><span class="lb">추천</span></div><h5>⭐ 하루 이용권 ⭐</h5><small>★ 지금 바로 만나 보세요! ★</small><b style="font-size:22px;text-decoration:underline">💰 5,000원 💰</b><span class="b w">🛒 지금 바로 사기 👉</span><small>✓ 안전 ✓ 간편 ✓ 빠름</small></div>
---

## 화면에서는

더하는 데는 까닭이 필요 없지만 빼는 데는 용기가 필요하다. 그래서 순서를 바꾼다. **빼고 나서, 없으면 안 되는 것만 다시 넣는다.** 남은 것은 모두 자기 자리의 까닭을 안다.

## 빼 보는 순서

1. 장식 아이콘과 되풀이되는 말.
2. 테두리, 그림자, 바탕색 가운데 둘.
3. 없어도 뜻이 통하는 라벨과 설명.
4. 아무도 누르지 않는 버튼.
5. 화면 하나.

뺄 때마다 묻는다. "무엇을 모르게 됐나?" 없으면 그대로 두고, 있으면 되돌린다.

## 더 적게, 그러나 더 낫게

- 적은 것이 목적이 아니다. 라벨 없는 아이콘, 숨은 메뉴, 옅은 글씨는 줄인 것이 아니라 **떠넘긴 것**이다.
- 남은 것에 공을 들인다. 요소가 셋이면 간격 하나, 글자 하나가 다 보인다.
- 복잡한 일을 하는 도구는 많은 것이 있어도 된다. 하나하나가 쓰이기만 한다면.
