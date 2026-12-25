---
name: "상태 알리기"
order: 43
topic: "사용성과 접근성"
equation: "화면만 바뀜 → role=\"status\" · 급하면 role=\"alert\""
meaning: "\"저장했어요\", \"결과 18개\"처럼 포커스를 옮기지 않고 나타나는 글은, 표시해 두지 않으면 화면 낭독기 사용자에게 없는 것과 같다. 알리되 하던 일을 끊지 않는다."
source: "WCAG 2.2 4.1.3 Status Messages (AA) · Understanding Status Messages"
refs: ["wcag-22"]
web: "토스트와 검색 결과 수를 담는 자리를 처음부터 role=\"status\"로 두고, 그 안의 글자만 바꾼다. 나중에 통째로 끼워 넣으면 읽히지 않을 수 있다."
demo: false
examples:
  - kind: good
    cap: "결과 수가 바뀌면 한 번 조용히 읽어 준다. 하던 일은 끊기지 않는다."
    html: |
      <div class="st"><div class="rw"><span class="cp on">✓ 주차 됨</span><span class="cp">24시간</span></div><b>약국 3곳</b><div class="cd" style="background:var(--paper);padding:10px 14px"><span>🔊 "약국 3곳"</span></div></div>
  - kind: bad
    cap: "화면에는 \"담았어요\"가 떴지만 아무 소리도 없다. 세 번 더 눌러 네 개를 담았다."
    html: |
      <div class="st"><span class="b">담기</span><div style="background:var(--ink);color:var(--paper);padding:10px 14px;border-radius:4px">장바구니에 담았어요</div><div class="cd" style="background:var(--paper);padding:10px 14px"><small>🔇 …</small></div></div>
---

## 왜 필요한가

화면 낭독기는 지금 있는 자리를 읽는다. 화면 아래에 토스트가 떠도, 위의 숫자가 바뀌어도 모른다. "여기가 바뀌면 읽어 달라"고 표시해 두면 포커스를 옮기지 않고도 전해진다.

## 이렇게 쓴다

- **보통 소식**은 `role="status"`. 하던 말을 마친 뒤 읽는다. 담았어요, 저장했어요, 결과 3곳.
- **급한 것**만 `role="alert"`. 바로 끼어든다. 보내지 못함, 곧 로그아웃됨.
- 빈 상자를 **처음부터** 두고 글만 넣는다. 상자째 새로 넣으면 안 읽는 경우가 있다.
- 글은 짧게. 무엇이 됐는지만.
- 계속 바뀌는 것(진행률)은 가끔만 알린다.

## 쓰지 않을 때

- 포커스를 옮기는 경우. 새 페이지, 모달, 오류 요약은 옮긴 자리에서 읽힌다.

## 흔한 실수

- 모두 `alert`로 한다. 쉴 새 없이 끼어들어 쓸 수가 없다.
- 채팅의 글자를 하나씩 읽는다.

## 코드

```html
<p role="status" id="say"></p>
<script>document.querySelector('#say').textContent = '약국 3곳';</script>
```
