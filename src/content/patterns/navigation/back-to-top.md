---
name: "맨 위로"
en: "Back to top"
category: "내비게이션"
scope: 1
use_when: "아주 긴 페이지에서 처음으로 돌아갈 때. 오른쪽 아래에 하나, \"맨 위로\"라는 글자와 함께 둔다."
avoid_when: "네 화면이 안 되는 페이지. 스스로 올라가는 편이 빠르다. 화살표만 두어 뜻을 짐작하게 할 때."
fits: "네 화면보다 긴 페이지"
confused_with: "목차: 맨 위로는 처음으로만 가고, 목차는 원하는 자리로 간다"
source: "Hoa Loranger, 「Back-to-Top Button Design Guidelines」 (NN/g, 2017)"
refs: ["nngroup"]
mock: "<div class=\"ln\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:80%\"></div><div class=\"ln\"></div><span class=\"bm out\" style=\"right:14px;bottom:12px;background:var(--surface)\">↑ 맨 위로</span>"
examples:
  - kind: good
    cap: "한참 내려간 뒤 위로 올라가려 할 때 나타난다. 글자가 있어 뜻이 분명하다."
    html: |
      <div class="wn"><div class="bd"><i class="bar"></i><i class="bar"></i><i class="bar" style="width:80%"></i><i class="bar"></i><i class="bar" style="width:60%"></i></div><span class="b o" style="position:absolute;right:14px;bottom:14px;background:var(--surface)">↑ 맨 위로</span></div>
  - kind: bad
    cap: "짧은 페이지에 처음부터 떠 있다. 상담 버튼과 겹쳐 글까지 가린다."
    html: |
      <div class="wn" style="min-height:180px"><div class="bd"><h6>오시는 길</h6><p>2번 출구에서 5분 걸으면 왼쪽에 있어요. 1층에 빵집이 있는 건물이에요. 주차는 뒤쪽에 하시면 됩니다.</p></div><span style="position:absolute;right:10px;bottom:62px;width:44px;height:44px;border-radius:50%;background:var(--ink);color:var(--paper);display:grid;place-items:center">⌃</span><span style="position:absolute;right:10px;bottom:10px;width:44px;height:44px;border-radius:50%;background:var(--ink-3);color:#fff;display:grid;place-items:center">💬</span></div>
---

## 이렇게 쓴다

- **네 화면이 넘게 긴 페이지**에만. 짧으면 손으로 올리는 편이 빠르다.
- 오른쪽 아래에 작게. 내용을 가리지 않는 자리에.
- 조금 내려간 뒤에 나타나게 하고, 위로 올리기 시작할 때 보이면 더 자연스럽다.
- "맨 위로"라고 쓴다. 화살표만으로는 뜻이 갈린다.
- 누르면 화면만이 아니라 **포커스도** 위로 옮긴다. 움직임 줄이기를 켰으면 바로 이동한다.

## 흔한 실수

- 누르지 않았는데 페이지가 저절로 위로 튄다.
- 목차나 고정 메뉴로 풀 일을 이 버튼으로 때운다. 다시 위로 가는 까닭이 메뉴 때문이라면 메뉴를 따라오게 한다.

## 코드

```html
<a class="to-top" href="#top">↑ 맨 위로</a>
```

```css
@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
```
