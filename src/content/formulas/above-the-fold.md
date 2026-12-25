---
name: "첫 화면"
order: 2
topic: "시선"
equation: "보는 시간의 57%가 첫 화면 · 74%가 두 화면 안"
meaning: "사람들은 스크롤하지만, 시선은 여전히 위에 몰린다. 2018년 시선 추적에서 첫 화면이 보는 시간의 57%를 차지했다. 2010년의 80%보다 줄었어도 아래로 갈수록 급히 떨어지는 모양은 같다."
source: "Therese Fessenden, 「Scrolling and Attention」 (NN/g, 2018)"
refs: ["nngroup"]
web: "무엇을 하는 곳인지와 주 버튼은 첫 화면에. 첫 화면이 끝처럼 보이지 않게 다음 내용을 살짝 걸친다."
demo: false
examples:
  - kind: good
    cap: "첫 화면에 무엇인지, 왜 좋은지, 무엇을 누를지가 있다. 아래에 더 있다는 것도 살짝 보인다."
    html: |
      <div class="wn"><div class="hd"><span>빌려쓰는공구</span><small>로그인</small></div><div class="bd"><h5>드릴, 사지 말고 하루만 빌리세요</h5><p>동네 가게에서 받고 돌려줍니다. 하루 4,000원.</p><span class="b" style="align-self:flex-start">가까운 가게 찾기</span></div><div class="g3" style="padding:0 14px;height:34px;overflow:hidden"><i class="im"></i><i class="im"></i><i class="im"></i></div></div>
  - kind: bad
    cap: "큰 사진과 멋진 한 문장뿐. 무슨 서비스인지 알려면 내려야 하는데, 내릴 이유도 없다."
    html: |
      <div class="wn"><div class="hd"><span>빌려쓰는공구</span><small>로그인</small></div><div style="flex:1;display:grid;place-items:center;position:relative"><i class="im" style="position:absolute;inset:0;height:100%"></i><b style="position:relative;font-size:19px;color:#fff;text-shadow:0 1px 6px #000">당신의 하루를 새롭게</b></div></div>
---

## 왜 필요한가

사람들은 스크롤한다. 다만 **내릴 만하다고 느낄 때** 한다. 첫 화면은 모든 것을 넣는 자리가 아니라 "맞게 왔고, 더 볼 것이 있다"를 말하는 자리다.

## 이렇게 쓴다

- 제목은 분위기가 아니라 **무엇을 하는 곳인지**로 쓴다.
- 주 버튼 하나와 그것을 누를 이유 하나를 함께 둔다.
- 다음 구역의 머리가 **조금 보이게** 높이를 잡는다. 화면 높이에 딱 맞추면 끝난 것처럼 보인다.
- 노트북(높이 700px 안팎)과 휴대폰에서 실제로 무엇이 보이는지 확인한다.

## 흔한 실수

- 중요한 것을 전부 위에 욱여넣는다. 빽빽해서 아무것도 안 보인다.
- 돌아가는 배너를 둔다. 두 번째 장부터는 거의 보지 않는다.
- 쿠키 안내와 앱 설치 띠가 첫 화면의 절반을 가린다.
