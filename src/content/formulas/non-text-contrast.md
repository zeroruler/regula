---
name: "컴포넌트 대비"
order: 89
topic: "사용성과 접근성"
equation: "입력칸 테두리 · 아이콘 · 체크박스 대 인접 색 ≥ 3 : 1"
meaning: "글자만이 아니라 알아봐야 하는 UI의 경계와 그래픽도 대비가 필요하다. 연회색 테두리 입력칸은 흰 배경에서 칸으로 보이지 않는다."
source: "WCAG 2.2 1.4.11 Non-text Contrast (AA)"
refs: ["wcag-22"]
web: "비활성 컴포넌트는 예외지만, 활성 상태의 입력칸 테두리 · 토글 · 차트 선은 계산 도구의 명도 대비로 3:1을 확인한다."
demo: false
examples:
  - kind: good
    cap: "칸의 테두리, 체크 표시, 아이콘이 바탕과 3 : 1을 넘는다. 어디에 쓰고 무엇이 켜졌는지 보인다."
    html: |
      <div style="background:#fff;color:#1a1a1a;padding:16px" class="st"><div class="f"><b>이메일</b><i style="border-color:#767676;background:#fff"></i></div><div class="rw"><i style="width:20px;height:20px;border:2px solid #1a1a1a;background:#1a1a1a;color:#fff;display:grid;place-items:center;font-style:normal;font-size:13px">✓</i>소식 받기</div></div>
  - kind: bad
    cap: "글자는 잘 보이지만 칸과 체크박스가 #E5E5E5(1.3 : 1)라 빈 땅처럼 보인다."
    html: |
      <div style="background:#fff;color:#1a1a1a;padding:16px" class="st"><div class="f"><b>이메일</b><i style="border-color:#e5e5e5;background:#fff"></i></div><div class="rw"><i style="width:20px;height:20px;border:2px solid #e5e5e5;color:#e5e5e5;display:grid;place-items:center;font-style:normal;font-size:13px">✓</i>소식 받기</div></div>
---

## 왜 필요한가

글자만 읽힌다고 쓸 수 있는 화면은 아니다. 어디를 눌러 글을 써야 하는지, 스위치가 켜졌는지, 그래프의 선이 어디로 가는지를 알려면 그 모양도 보여야 한다.

## 이렇게 쓴다

- **재야 할 것:** 입력칸의 경계, 체크박스와 라디오, 켜짐과 꺼짐, 뜻이 있는 아이콘, 그래프의 선과 조각, 포커스 표시.
- **재지 않아도 되는 것:** 장식 무늬, 못 누르는 상태, 옆에 같은 뜻의 글자가 있는 아이콘.
- 버튼에 글자가 있고 그 글자가 잘 읽히면, 버튼의 바탕색까지 3 : 1일 필요는 없다. 다만 버튼으로 보이는지는 따로 본다.

## 흔한 실수

- 시안을 밝은 고급 모니터에서만 본다. 노트북을 밖에 들고 나가 보면 연한 테두리부터 사라진다.
- 테두리 대신 아주 옅은 회색 면으로 칸을 만든다. 면도 바탕과의 대비를 재야 한다.
