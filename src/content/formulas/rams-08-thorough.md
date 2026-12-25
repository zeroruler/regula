---
name: "마지막 세부까지 철저하다"
order: 34
topic: "좋은 디자인"
equation: "빈 상태 · 오류 · 긴 글까지 정했는가?"
meaning: "아무것도 우연에 맡기지 않는다. 세부까지 신경 쓰는 것이 쓰는 사람에 대한 존중이다. 화면에서는 기본 상태 밖의 경우들이 그 세부다."
source: "Dieter Rams, 좋은 디자인 10원칙 · Vitsœ (질문은 Regula의 해석)"
refs: ["rams-good-design"]
demo: true
examples:
  - kind: good
    cap: "긴 이름, 빈 값, 큰 수까지 정했다. 어떤 자료가 와도 모양이 지켜진다."
    html: |
      <div class="st" style="gap:0"><div class="li"><i class="av"></i><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;margin:0">알렉산드라 콘스탄티노폴루스 김</span><small>1.2만</small></div><div class="li"><i class="av" style="display:grid;place-items:center;font-size:13px">이</i><span style="flex:1;margin:0">이수민</span><small>0</small></div><div class="li"><i class="av"></i><span style="flex:1;margin:0;color:var(--ink-3)">떠난 사람</span><small>–</small></div></div>
  - kind: bad
    cap: "시안의 \"홍길동\"만 생각했다. 진짜 자료가 들어오자 무너진다."
    html: |
      <div class="st" style="gap:0"><div class="li"><i class="av"></i><span style="width:86px;margin:0;word-break:break-all">알렉산드라 콘스탄티노폴루스 김</span><small>12481개의 글</small></div><div class="li"><span style="width:34px;height:34px;border:1px solid var(--error);font-size:10px;display:grid;place-items:center">✕</span><span style="margin:0">null</span><small>undefined개의 글</small></div></div>
---

## 화면에서는

사용자가 처음 만나는 것은 완벽한 시안이 아니라 비어 있거나, 늦거나, 틀린 화면이다. 세부는 장식이 아니라 **기본이 아닌 모든 경우**다.

## 빠뜨리기 쉬운 것들

- 비었을 때, 하나일 때, 천 개일 때.
- 불러오는 중, 실패, 인터넷 끊김, 권한 없음.
- 아주 긴 이름, 한 글자 이름, 다른 나라 글자, 이모지.
- 0, 음수, 아주 큰 수, 오늘 · 어제 · 작년.
- 글자를 두 배로 키웠을 때, 320px 폭, 다크 모드, 키보드만으로.
- 올리고, 누르고, 고르고, 못 누르는 상태.

## 이렇게 한다

- 화면마다 이 목록을 표로 만들어 하나씩 지운다. 부품 단위로 해 두면 화면마다 되풀이하지 않는다.
- 시안에 진짜 자료를 넣는다. 가장 긴 것과 가장 짧은 것을.

## 흔한 실수

- 개발자가 알아서 하겠거니 한다. 정하지 않은 경우는 만든 사람의 짐작대로 나온다.
