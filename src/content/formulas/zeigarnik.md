---
name: "자이가르닉 효과"
order: 48
topic: "심리와 편향"
equation: "끝내지 않은 일 → 다시 이어 하고 싶어진다"
meaning: "중단된 일은 다시 붙잡고 싶어집니다. \"프로필 80% 완성\" 같은 진행 표시가 이어 하게 만드는 이유예요. 원래 주장인 \"끝내지 않은 일을 더 잘 기억한다\"는 2025년 메타분석에서 확인되지 않았고, 다시 이어 하려는 경향(오브시안키나 효과)만 꾸준히 나타났습니다."
note: "UI에서: 긴 입력은 진행 표시와 이어 하기를 준다. 끝나지 않는 체크리스트로 계속 붙잡으면 끝없는 권유가 됩니다."
source: "Bluma Zeigarnik (1927) · Maria Ovsiankina (1928) · Ghibellini & Meier, 메타분석 (Humanities and Social Sciences Communications, 2025)"
refs: ["laws-of-ux"]
demo: false
examples:
  - kind: good
    cap: "어디까지 했는지 기억해 두었다. 이어 하기 한 번이면 된다."
    html: |
      <div class="cd"><div class="sb"><b>지원서 쓰기</b><small>4칸 중 3칸</small></div><div class="bar" style="background:linear-gradient(90deg,var(--ink) 75%,var(--rule) 0)"></div><p>자기소개만 남았어요. 쓴 것은 저장돼 있어요.</p><span class="b" style="align-self:flex-start">이어 쓰기</span></div>
  - kind: bad
    cap: "끝이 없는 목록. 하나를 채우면 새 칸이 생겨 영영 100%가 되지 않는다."
    html: |
      <div class="cd"><div class="sb"><b>프로필 완성도</b><b class="e">87%</b></div><div class="bar" style="background:linear-gradient(90deg,var(--error) 87%,var(--rule) 0)"></div><small>☐ 친구 10명 초대하면 +3%<br>☐ 알림 켜면 +2%<br>☐ 카드 등록하면 +5%</small></div>
---

## 왜 그런가

하다 만 일은 자꾸 마음에 걸린다. 처음 주장처럼 "더 잘 기억한다"는 것은 뒤의 연구에서 확인되지 않았지만, **다시 이어 하려는 마음**은 꾸준히 나타난다. 화면은 그 마음이 이어질 자리만 마련해 주면 된다.

## 이렇게 쓴다

- 긴 일은 저절로 저장하고, 다시 왔을 때 **바로 그 자리**에서 시작하게 한다.
- 남은 것이 무엇인지 이름으로 말한다. "75%"보다 "자기소개만 남았어요".
- 이미 한 것을 채워서 보여 준다.
- 끝이 있어야 한다. 다 했으면 막대를 치운다.

## 멈출 곳

- 사용자에게 필요 없는 일(친구 초대, 알림 켜기)을 "미완성"으로 만들어 붙잡는 것.
- 그만두기를 고른 사람에게 계속 남은 칸을 보이는 것. "더 안 할래요"를 둔다.
