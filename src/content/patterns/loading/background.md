---
name: "백그라운드 작업"
en: "Background task"
category: "로딩"
wait: 9
use_when: "몇 분 넘게 걸리는 작업. 사용자를 붙잡지 않고 다른 일을 하게 두었다가, 끝나면 알린다."
avoid_when: "결과가 있어야 다음 단계로 갈 수 있는 작업. 끝났다는 알림을 놓칠 수 있는 곳(알림 권한 없음)."
fits: "몇 분 이상 · 기다릴 필요 없는 작업"
confused_with: "진행 막대: 진행 막대는 지켜보며 기다리게 하고, 백그라운드 작업은 떠나도 되게 한다. 끝나면 토스트나 알림으로"
source: "Nielsen Norman Group 「Progress Indicators Make a Slow System Less Insufferable」"
refs: ["nngroup"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:70%\"></div><div class=\"tag\" style=\"left:12px;right:12px;bottom:12px;border-radius:6px\">영상을 내보내는 중 · 끝나면 알려 드려요</div>"
examples:
  - kind: good
    cap: "시켜 놓고 다른 일을 한다. 어디서 확인하는지, 끝나면 어떻게 알리는지 말해 준다."
    html: |
      <div class="wn"><div class="hd"><span>영상 목록</span><small>◌ 1개 만드는 중</small></div><div class="bd"><div class="li"><span>봄 운동회.mp4<br><small>변환하는 중 · 6분쯤</small></span></div><div class="li"><span>졸업식.mp4</span><small>3:20</small></div></div><div class="ts"><span>창을 닫아도 계속돼요. 끝나면 메일로 알릴게요.</span></div></div>
  - kind: bad
    cap: "10분 걸리는 일에 \"창을 닫지 마세요\". 사람을 화면 앞에 묶어 둔다."
    html: |
      <div class="wn"><div class="ov"><div class="dg cr"><b>변환 중입니다</b><p>창을 닫거나 새로고침하지 마십시오</p><small>◌</small></div></div></div>
---

## 이렇게 쓴다

- **몇 분이 넘고, 결과를 바로 쓰지 않아도 되는 일**에. 영상 변환, 큰 파일 내보내기, 보고서 만들기.
- 시작했을 때 세 가지를 말한다. 창을 닫아도 되는지, 얼마나 걸리는지, 끝나면 어디서 아는지.
- 진행 중인 일을 모아 보는 자리를 하나 둔다. 헤더의 작은 표시나 목록의 줄.
- 끝난 소식은 결과로 바로 가는 링크와 함께.
- 멈추기를 둔다.

## 흔한 실수

- 알림이 꺼져 있는 사람은 끝난 줄 모른다. 다시 들어왔을 때 화면 안에서도 알린다.
- 실패한 일이 목록에서 조용히 사라진다. 까닭과 "다시 하기"를 남긴다.
- 같은 일을 두 번 시킨 것을 모른다. 이미 하는 중이면 알려 준다.
