---
name: "무한 스크롤"
en: "Infinite scroll"
category: "내비게이션"
scope: 1
use_when: "목적 없이 훑는 피드. 다음 묶음을 끝에 닿을 때마다 이어 붙여 흐름을 끊지 않는다."
avoid_when: "찾거나 비교하는 목록(검색 결과, 상품 목록), 바닥글에 중요한 링크가 있는 페이지 — 바닥에 영영 닿을 수 없다. 뒤로 왔을 때 보던 위치를 잃으면 안 된다."
fits: "목록 하나 안에서 · 훑어보기"
confused_with: "페이지네이션: 무한 스크롤은 흐름을, 페이지네이션은 위치(몇 쪽인지)와 돌아오는 길을 준다. 중간 길로 \"더 보기\" 버튼"
source: "Nielsen Norman Group 「Infinite Scrolling: When to Use It, When to Avoid It」"
refs: ["nngroup"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:80%\"></div><div class=\"ln\" style=\"width:65%\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div><i class=\"spinm\" style=\"width:18px;height:18px;left:calc(50% - 9px);bottom:8px;border-width:2px\"></i>"
examples:
  - kind: good
    cap: "사진을 훑어보는 화면. 다음 것이 미리 와 있고, 돌아오면 보던 자리다."
    html: |
      <div class="pn" style="height:260px"><div class="hd">둘러보기</div><div class="bd"><div class="g2" style="gap:6px"><i class="im"></i><i class="im"></i><i class="im"></i><i class="im"></i></div><small style="text-align:center">◌ 더 불러오는 중</small></div></div>
  - kind: bad
    cap: "회사 연락처가 바닥글에 있다. 닿으려 하면 새 글이 밀고 들어온다."
    html: |
      <div class="pn" style="height:260px"><div class="hd">쇼핑 · 냄비</div><div class="bd"><div class="li"><span>냄비 A</span><b>21,000</b></div><div class="li"><span>냄비 B</span><b>19,000</b></div><div class="li"><span>냄비 C</span><b>32,000</b></div><small style="text-align:center">◌ 1,204개 중 60개</small></div><div style="background:var(--ink);color:var(--paper);padding:4px 14px;font-size:12px;opacity:.5">고객센터 02-…</div></div>
---

## 맞는 곳, 안 맞는 곳

- **맞다:** 목적 없이 훑는 피드, 사진, 짧은 영상.
- **안 맞다:** 찾거나 견주는 목록. "아까 그 냄비"가 몇 번째였는지 알 수 없다. 이때는 페이지 번호나 "더 보기" 버튼.

## 이렇게 쓴다

- 끝에 닿기 전에 미리 받는다. 멈칫하는 순간이 없게.
- **뒤로 왔을 때 보던 자리**를 되살린다. 가장 많이 빠뜨리는 것이다.
- 몇 번 불러온 뒤에는 "더 보기" 버튼으로 바꾸는 절충이 좋다. 바닥글에도 닿고 스스로 멈출 수도 있다.
- 정말 끝났으면 끝이라고 말한다.
- 실패하면 그 자리에 "다시 시도"를 둔다.

## 흔한 실수

- 키보드로 넘기는 사람이 목록을 영영 빠져나가지 못한다.
- 수천 줄을 그대로 쌓아 화면이 느려진다. 안 보이는 줄은 그리지 않는다(`content-visibility: auto`).
