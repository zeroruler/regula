---
name: "동시 대비"
order: 17
topic: "색"
equation: "보이는 색 = 실제 색 − 주변 색의 영향"
meaning: "같은 색도 어두운 바탕 위에서는 밝게, 밝은 바탕 위에서는 어둡게 보인다. 팔레트는 따로 떼어 보지 말고 실제로 놓일 바탕 위에서 고른다."
source: "Josef Albers, 『Interaction of Color』 (1963)"
refs: ["interaction-of-color"]
demo: true
examples:
  - kind: show
    cap: "가운데 네모는 셋 다 같은 회색(#8A8A8A)이다. 어두운 바탕에서는 밝게, 밝은 바탕에서는 어둡게 보인다."
    html: |
      <div class="g3" style="gap:0"><div style="background:#1b1b1b;padding:34px 0;display:grid;place-items:center"><i style="width:42px;height:42px;background:#8a8a8a"></i></div><div style="background:#8f8f8f;padding:34px 0;display:grid;place-items:center"><i style="width:42px;height:42px;background:#8a8a8a"></i></div><div style="background:#f3f3f3;padding:34px 0;display:grid;place-items:center"><i style="width:42px;height:42px;background:#8a8a8a"></i></div></div>
  - kind: good
    cap: "다크 화면에서는 테두리와 아이콘의 회색을 따로 골랐다. 두 화면에서 비슷한 세기로 보인다."
    html: |
      <div class="g2" style="gap:0"><div style="background:#fff;color:#1a1a1a;padding:16px" class="st"><b>알림</b><span style="border:1px solid #D0D0D0;padding:8px;font-size:13px;color:#5c5c5c">새 댓글 2개</span></div><div style="background:#16181b;color:#eee;padding:16px" class="st"><b>알림</b><span style="border:1px solid #3a3d42;padding:8px;font-size:13px;color:#b0b4ba">새 댓글 2개</span></div></div>
---

## 왜 필요한가

눈은 색을 하나씩 재지 않고 주변과 견줘서 본다. 그래서 색 견본에서 마음에 든 회색이 실제 화면에 놓으면 푸르거나 칙칙해 보인다. 색이 이상해 보일 때 그 색이 아니라 옆의 색이 원인일 때가 많다.

## 이렇게 쓴다

- 색은 **실제로 놓일 바탕 위에서** 고른다. 견본만 늘어놓고 정하지 않는다.
- 회색에도 주조색을 아주 조금 섞으면 따로 놀지 않는다. 파란 화면의 순수 회색은 누르스름해 보일 수 있다.
- 같은 아이콘을 밝은 카드와 어두운 헤더에 모두 쓴다면, 값을 둘로 나눠 눈에 같아 보이게 맞춘다.

## 흔한 실수

- 라이트 모드의 구분선 색을 다크 모드에 그대로 옮긴다. 어두운 바탕에서는 선이 형광등처럼 튄다.
- 사진 위에 놓인 버튼 색을 흰 바탕에서 정한다.
