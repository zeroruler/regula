---
name: "리퀴드 글래스"
order: 68
topic: "비주얼 스타일"
equation: "유리 + 가장자리의 빛 굴절 · 반사 + 아래 내용과 움직임에 따라 바뀌는 색"
meaning: "Apple이 2025년 6월 WWDC에서 발표하고 iOS 26 등에 넣은 재질. 글래스모피즘보다 더 나아가, 면 가장자리가 빛을 굴절시키고 아래 내용 · 손가락 움직임에 반응합니다."
note: "Apple의 안내: 리퀴드 글래스는 내용 위에 뜨는 컨트롤 · 내비게이션 층(탭 바, 사이드바)에 쓰고, 내용 층에는 쓰지 않는다. 직접 만든 컨트롤에는 아껴서. 밝은 배경 위 투명한 변형엔 35% 어두운 막을 고려. AI에게: \"Apple Liquid Glass, translucent refractive glass, specular highlights, floating controls over content\""
source: "Apple WWDC 2025 발표 (2025-06-09) · Apple HIG Materials"
refs: ["apple-hig"]
demo: true
examples:
  - kind: show
    cap: "내용 위에 떠 있는 조작 막대에만 유리를 썼다. 가장자리에 빛이 맺힌다. (CSS로 흉내 낸 것으로 실제 굴절은 없다)"
    html: |
      <div style="background:linear-gradient(120deg,#f6c48a,#e98f7a 40%,#6d86c9);padding:20px;min-height:190px;display:flex;flex-direction:column;justify-content:flex-end"><div style="background:#ffffff80;backdrop-filter:blur(16px) saturate(1.6);border-radius:99px;padding:12px 24px;color:#1a1a1a;box-shadow:inset 0 1px 1px #fff,inset 0 -1px 1px #ffffff80,inset 6px 0 10px -6px #fff,inset -6px 0 10px -6px #fff,0 10px 24px #0003;font-weight:600" class="sb"><span>⌂</span><span>◎</span><span>♫</span><span>☺</span></div></div>
  - kind: bad
    cap: "글과 카드까지 모두 유리로. 유리 위에 유리가 겹쳐 층이 사라지고 글이 흔들린다."
    html: |
      <div style="background:linear-gradient(120deg,#f6c48a,#e98f7a 40%,#6d86c9);padding:16px;color:#fff" class="st"><div style="background:#ffffff30;border-radius:20px;padding:14px;box-shadow:inset 0 1px 1px #fff" class="st"><b>여행 일기</b><div style="background:#ffffff30;border-radius:16px;padding:12px;box-shadow:inset 0 1px 1px #fff">바다가 보이는 방에서 하루를 보냈다. 저녁에는 시장에 갔다.</div><div style="background:#ffffff30;border-radius:99px;padding:8px 14px;box-shadow:inset 0 1px 1px #fff">이어 쓰기</div></div></div>
---

## 언제 어울리나

애플 기기의 앱을 만들 때 시스템 부품이 스스로 이 모습을 갖는다. 탭 바, 도구 막대, 조작판처럼 **내용 위에 떠 있는 조작 층**이 제자리다. 내용 자체에는 쓰지 않는다.

## 만드는 법

- 앱이라면 직접 그리지 말고 시스템 부품을 쓴다. 굴절과 색 바뀜이 저절로 따라온다.
- 웹에서는 반투명 + 흐림 + 안쪽의 밝은 테두리로 **비슷한 느낌**까지만 낼 수 있다.
- 유리는 한 겹만. 유리 위에 유리를 겹치지 않는다.

## 조심할 것

- 뒤의 내용이 움직이면 글자의 대비도 계속 바뀐다. 가장 나쁜 배경에서 확인한다.
- 투명도 줄이기와 대비 높이기를 켠 사람에게 어떻게 보이는지 본다.
- 웹 서비스가 운영체제의 겉모습을 따라가면 다음 판에서 낡아 보인다.
