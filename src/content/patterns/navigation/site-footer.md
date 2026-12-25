---
name: "푸터"
en: "Footer"
category: "내비게이션"
scope: 8
use_when: "모든 페이지의 끝에. 연락처, 회사 정보, 약관처럼 사람들이 맨 아래에서 찾는 것과, 다 읽은 사람이 다음에 갈 곳을 둔다."
avoid_when: "무한 스크롤과 함께 쓸 때. 끝에 닿을 수 없어 영영 볼 수 없다. 중요한 것을 여기에만 숨길 때."
fits: "모든 페이지"
confused_with: "사이드바: 사이드바는 늘 옆에 있고, 푸터는 다 읽은 뒤에 만난다"
source: "Therese Fessenden, 「Footers 101: Design Patterns and When to Use Each」 (NN/g, 2019)"
refs: ["nngroup"]
mock: "<div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div><div style=\"position:absolute;left:0;right:0;bottom:0;height:66px;background:var(--ink);color:var(--paper);padding:10px 14px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;font-size:10px;align-content:start\"><b>도움말</b><b>회사</b><b>약관</b><span style=\"opacity:.7\">문의하기</span><span style=\"opacity:.7\">채용</span><span style=\"opacity:.7\">개인정보</span></div>"
examples:
  - kind: good
    cap: "찾다 못 찾은 사람이 오는 곳. 연락처와 자주 찾는 것이 묶여 있다."
    html: |
      <div class="wn" style="min-height:0"><div class="bd"><i class="bar"></i><i class="bar" style="width:60%"></i></div><div style="background:var(--ink);color:var(--paper);padding:18px 16px;font-size:13px" class="st"><div class="g2"><div class="st" style="gap:4px"><b>도움</b><span>배송 조회</span><span>환불</span><span>자주 묻는 것</span></div><div class="st" style="gap:4px"><b>문의</b><span>02-123-4567</span><span>평일 10–18시</span></div></div><span style="opacity:.75;font-size:12px">이용약관 · <b>개인정보처리방침</b></span></div></div>
  - kind: bad
    cap: "회색 깨알 글씨 한 덩어리. 전화번호가 있기는 한데 찾을 수 없다."
    html: |
      <div class="wn" style="min-height:0"><div class="bd"><i class="bar"></i></div><div style="background:var(--rule);color:var(--ink-3);padding:14px;font-size:9.5px;line-height:1.5">(주)우리가게 대표이사 홍길동 사업자등록번호 000-00-00000 통신판매업신고 제0000-서울-0000호 주소 서울시 마포구 어울림로 12 전화 02-123-4567 팩스 02-123-4568 이메일 help@example.com 이용약관 개인정보처리방침 이메일무단수집거부 Copyright 2026 All rights reserved.</div></div>
---

## 이렇게 쓴다

- 사람들은 **연락처, 회사 정보, 약관, 채용**을 바닥에서 찾는다. 그 기대를 지킨다.
- 두세 묶음으로 나누고 제목을 단다.
- 위 메뉴를 그대로 되풀이하기보다, 많이 찾는데 메뉴에 없는 것을 넣는다.
- 글을 다 읽은 사람에게 다음 갈 곳을 하나 권해도 좋다.
- 글자는 본문보다 조금 작게, 대비는 4.5 : 1 이상.

## 흔한 실수

- 무한 스크롤과 함께 둬서 영영 닿지 못한다.
- 해지, 고객센터처럼 중요한 것을 바닥에만 숨긴다.
- 휴대폰에서 다섯 묶음이 다 펼쳐져 화면 세 장이 된다. 접거나 줄인다.

사업자 정보처럼 법으로 꼭 적어야 하는 것이 있다. 무엇인지는 업종에 따라 다르니 따로 확인한다.
