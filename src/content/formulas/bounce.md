---
name: "바운스"
order: 53
topic: "움직임"
equation: "스프링의 감쇠비 ζ ≈ 0.3 — 여러 번 넘쳤다 돌아옴"
meaning: "목표를 지나쳤다가 몇 번 출렁이며 멈춥니다. 눈길을 끌고 장난스러운 느낌을 주지만, 그만큼 시간이 길고 시선을 빼앗아요."
note: "UI에서: 성공 표시, 좋아요처럼 짧은 축하에만 드물게. 자주 보는 화면 전환에 쓰면 금방 지칩니다. 움직임 줄이기 설정이면 끈다."
source: "Apple HIG Motion · WCAG 2.2 2.3.3 Animation from Interactions (AAA)"
refs: ["apple-hig","wcag-22"]
demo: true
examples:
  - kind: good
    cap: "스탬프를 다 모은 순간 한 번. 축하할 일이라 시선을 빼앗아도 된다."
    html: |
      <div class="cr st"><div class="mv" style="font-size:44px;--t:scale(.3);--d:1100ms;--e:linear(0,.6 12%,1.25 24%,.88 38%,1.08 52%,.96 66%,1.02 82%,1)">🎉</div><b>스탬프 10개를 다 모았어요</b><span class="b">무료 커피 받기</span></div>
  - kind: bad
    cap: "메뉴를 열 때마다 출렁인다. 처음엔 귀엽고 열 번째에는 성가시다."
    html: |
      <div class="wn" style="min-height:190px"><div class="hd"><span>메일</span><span>⋯</span></div><div class="mv cd" style="position:absolute;right:10px;top:52px;width:130px;--t:translateY(-40px);--d:1300ms;--e:linear(0,.6 12%,1.25 24%,.8 38%,1.12 52%,.94 66%,1.03 82%,1)"><span>답장</span><span>전달</span><span>보관</span></div></div>
---

## 왜 필요한가

여러 번 튀는 움직임은 끝날 때까지 눈을 붙잡아 둔다. 그래서 정말로 봐 달라고 할 때만 값을 한다. 자주 하는 일에 붙이면 그때마다 1초씩 기다리게 하는 셈이다.

## 이렇게 쓴다

- 목표를 이뤘을 때, 게임과 아이 서비스, 아주 드물게 나오는 화면.
- 한 화면에 하나만, 작은 요소에만.
- 튀는 동안에도 버튼은 바로 눌리게 한다.
- 움직임 줄이기를 켠 사람에게는 그냥 나타나게 한다.

## 흔한 실수

- 오류 알림을 튀게 한다. 안 좋은 소식을 장난스럽게 전하는 꼴이다.
- "눌러 주세요"의 뜻으로 버튼을 계속 튀게 둔다. 5초 넘게 저절로 움직이는 것은 멈출 수 있어야 한다.
