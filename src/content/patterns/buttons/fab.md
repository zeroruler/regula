---
name: "플로팅 액션 버튼"
en: "FAB"
category: "버튼"
emphasis: 9
use_when: "앱 화면 전체를 대표하는 행동 하나. 새 글 쓰기, 새 메시지."
avoid_when: "대표 행동이 없거나 화면마다 바뀔 때, 데스크톱 폼. 스크롤해도 떠 있어서 내용을 가린다."
per_view: "화면당 1개"
confused_with: "채운 버튼: 채운 버튼은 내용 흐름 안에, FAB는 화면 위에 떠서 늘 보인다"
source: "Material Design 3 FAB"
refs: ["material-design-3"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:80%\"></div><div class=\"ln\"></div><div class=\"ln\" style=\"width:55%\"></div><span class=\"bm fabm\">＋</span>"
examples:
  - kind: good
    cap: "메모 앱에서 할 일은 늘 \"새 메모\". 엄지가 닿는 자리에 늘 떠 있다."
    html: |
      <div class="pn" style="height:280px"><div class="hd">메모</div><div class="bd"><div class="cd" style="padding:10px"><b>치과 물어볼 것</b></div><div class="cd" style="padding:10px"><b>엄마 생신 선물</b></div></div><span style="position:absolute;right:14px;bottom:16px;width:52px;height:52px;border-radius:50%;background:var(--ink);color:var(--paper);display:grid;place-items:center;font-size:24px;box-shadow:0 6px 14px #0005">＋</span></div>
  - kind: bad
    cap: "읽는 화면에 공유 버튼이 떠 있다. 자주 쓰지도 않는데 글을 가린다."
    html: |
      <div class="pn" style="height:280px"><div class="hd">뉴스</div><div class="bd" style="font-size:13px"><b>내일 아침 기온 뚝</b><p>내일은 오늘보다 8도쯤 낮겠습니다. 출근길에는 겉옷을 챙기는 것이 좋겠습니다. 바람이 강해 체감 온도는 더 낮고 낮에도 10도를 넘지 못하겠습니다. 모레부터는 차츰 풀립니다.</p></div><span style="position:absolute;right:14px;bottom:44px;width:60px;height:60px;border-radius:50%;background:var(--ink);color:var(--paper);display:grid;place-items:center;font-size:22px">⤴</span></div>
---

## 이렇게 쓴다

- 그 앱을 여는 까닭이 **만들기 하나**일 때 쓴다. 새 메모, 새 메일, 글쓰기.
- 오른쪽 아래, 하단 탭 바보다 위에. 목록 끝에 그만큼 여백을 더해 마지막 줄이 가려지지 않게 한다.
- ＋만으로 모자라면 글자를 붙인 넓은 모양을 쓴다. "＋ 새 메일". 내리면 줄어들고 멈추면 펴진다.
- 화면이 바뀌면 하는 일도 그 화면에 맞거나, 아니면 사라져야 한다.

## 흔한 실수

- 눌렀더니 작은 버튼 다섯 개가 펼쳐진다. 대표 행동이 없다는 뜻이다.
- 넓은 데스크톱 화면의 구석에 둔다. 마우스가 갈 일이 없는 자리다. 목록 위의 일반 버튼이 낫다.
- 상담 창, 맨 위로 버튼과 겹쳐 셋이 쌓인다.

## 코드

```css
.fab { position: fixed; right: 16px; bottom: max(16px, env(safe-area-inset-bottom)); width: 56px; height: 56px; border-radius: 16px; }
.list { padding-bottom: 88px; }
```
