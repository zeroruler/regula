---
name: "최근 검색어"
en: "Recent searches"
category: "찾기와 거르기"
browse: 2
use_when: "같은 것을 다시 찾는 일이 잦을 때. 검색창을 눌렀지만 아직 아무것도 치지 않은 순간에 보여 준다."
avoid_when: "여럿이 같이 쓰는 기기이거나 검색어가 민감할 수 있을 때. 지울 방법(하나씩 ×, 모두 지우기) 없이 쌓아 두지 않는다."
fits: "몇 개만, 최근 순"
confused_with: "검색 제안: 최근 검색어는 사용자가 전에 친 말이고, 검색 제안은 지금 치는 글자에 맞춰 시스템이 내놓는 말이다"
source: "Apple HIG Search fields (검색을 시작하기 전에 최근 검색어를 보여 줄 수 있다)"
refs: ["apple-hig"]
mock: "<div class=\"srf on\"><b style=\"width:0\"></b><span>검색</span></div><div class=\"srh\"><i></i><b style=\"width:40%\"></b><s>×</s></div><div class=\"srh\"><i></i><b style=\"width:56%\"></b><s>×</s></div><div class=\"srh\"><i></i><b style=\"width:32%\"></b><s>×</s></div>"
examples:
  - kind: good
    cap: "칸을 누르면 어제 찾던 것이 있다. 하나씩도, 한꺼번에도 지울 수 있다."
    html: |
      <div class="st"><div class="f"><i style="border-color:var(--ink)">⌕　|</i></div><div class="cd" style="gap:0;padding:8px 12px"><div class="sb"><small>최근에 찾은 말</small><u style="font-size:12.5px">모두 지우기</u></div><div class="li"><span>강릉 민박</span><span>✕</span></div><div class="li"><span>10만 원 이하</span><span>✕</span></div></div></div>
  - kind: bad
    cap: "함께 쓰는 태블릿에 앞사람이 찾은 병 이름이 남아 있다. 지울 수도 없다."
    html: |
      <div class="st"><small>병원 접수 태블릿</small><div class="f"><i style="border-color:var(--ink)">⌕　|</i></div><div class="cd" style="gap:0;padding:8px 12px"><div class="li"><span>탈모 진료</span></div><div class="li"><span>우울증 약</span></div></div></div>
---

## 이렇게 쓴다

- 같은 것을 **되풀이해 찾는** 서비스에. 지도, 쇼핑, 배달, 사전.
- 칸을 누른 순간, 아직 아무것도 쓰지 않았을 때 보인다.
- 다섯 개 안팎, 최근 것이 위로. 같은 말을 또 찾으면 위로 올라올 뿐 늘지 않는다.
- 거른 조건까지 함께 기억하면 더 쓸모 있다.
- 지우기는 하나씩과 모두, 둘 다.

## 조심할 것

- 병, 돈, 사람 이름처럼 **남이 보면 곤란한 것**은 기본으로 남기지 않는다.
- 어디에 저장되는지 정한다. 이 기기에만인지, 다른 기기에서도 보이는지 설정에서 알리고 끌 수 있게.
- 함께 쓰는 기기에서는 끈다.

## 흔한 실수

- 인기 검색어와 섞어 놓는다. 내가 찾은 것인지 남이 찾은 것인지 헷갈린다. 제목을 달아 나눈다.
