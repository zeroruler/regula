---
name: "목차"
en: "Table of contents"
category: "내비게이션"
scope: 2
use_when: "한 페이지가 길고 원하는 부분만 읽으려는 사람이 많을 때. 소제목을 모아 맨 위나 옆에 두고, 지금 읽는 곳을 표시한다."
avoid_when: "짧은 페이지, 처음부터 순서대로 읽어야 하는 글."
fits: "소제목이 여럿인 긴 글"
confused_with: "사이드바: 목차는 이 페이지 안의 자리로, 사이드바는 다른 페이지로 간다"
source: "Huei-Hsin Wang · Maddie Brown, 「Table of Contents: The Ultimate Design Guide」 (NN/g, 2023)"
refs: ["nngroup"]
mock: "<div style=\"display:grid;grid-template-columns:1fr 34%;gap:14px\"><div><div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\"></div><div class=\"ln d\" style=\"margin-top:12px;width:40%\"></div><div class=\"ln\"></div><div class=\"ln\"></div></div><div style=\"border-left:1px solid var(--rule);display:grid;gap:8px;align-content:start\"><span style=\"padding-left:8px;color:var(--ink-3)\">배송</span><b style=\"padding-left:8px;box-shadow:inset 2px 0 var(--ink)\">환불</b><span style=\"padding-left:8px;color:var(--ink-3)\">교환</span></div></div>"
examples:
  - kind: good
    cap: "소제목이 그대로 목차가 된다. 지금 읽는 곳이 표시된다."
    html: |
      <div class="wn"><div style="display:grid;grid-template-columns:1fr 104px;gap:12px;padding:16px"><div class="st"><h6>환불은 언제까지</h6><i class="bar"></i><i class="bar"></i><i class="bar" style="width:70%"></i><h6>교환 방법</h6><i class="bar"></i></div><div class="st" style="gap:6px;font-size:12.5px;border-left:1px solid var(--rule);padding-left:12px"><small>이 페이지</small><span>배송</span><b style="border-left:3px solid var(--ink);margin-left:-13px;padding-left:10px">환불</b><span>교환</span><span>문의</span></div></div></div>
  - kind: bad
    cap: "목차와 소제목의 말이 다르다. 눌러 놓고도 맞게 왔는지 의심한다."
    html: |
      <div class="wn"><div style="display:grid;grid-template-columns:1fr 104px;gap:12px;padding:16px"><div class="st"><h6>환불은 언제까지</h6><i class="bar"></i><i class="bar"></i></div><div class="st" style="gap:6px;font-size:12.5px"><span>1.1 총칙</span><span>1.2 청약철회</span><span>1.2.1 기한</span><span>1.2.2 예외</span><span>1.3 기타</span></div></div></div>
---

## 이렇게 쓴다

- 소제목이 **셋 넘고 화면 몇 장이 되는 글**에. 도움말, 약관, 긴 설명서.
- 목차의 말은 소제목과 똑같이. 길면 소제목을 줄인다.
- 넓은 화면에서는 옆에서 따라오게, 좁은 화면에서는 글 앞에 접어 둔다.
- 따라온다면 **지금 있는 곳**을 표시한다.
- 두 단계까지만. 세 단계가 되면 목차가 본문만큼 길다.

## 흔한 실수

- 눌러서 갔더니 제목이 고정 헤더 뒤에 숨는다. `scroll-margin-top`으로 비켜 준다.
- 눌러도 주소가 안 바뀐다. 그 자리를 남에게 보낼 수 없다.
- "목차"라는 이름이 없다. 다른 페이지로 가는 메뉴로 오해한다.

## 코드

```css
h2 { scroll-margin-top: 80px; }
.toc { position: sticky; top: 96px; max-height: calc(100dvh - 120px); overflow: auto; }
```
