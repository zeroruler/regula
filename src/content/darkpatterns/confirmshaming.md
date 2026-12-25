---
name: "죄책감 버튼"
en: "Confirmshaming"
order: 4
trick: "거절 버튼에 자기 비하 문구를 단다. \"아니요, 합격 안 해도 괜찮아요\"처럼 거절하는 사람을 부끄럽게 만든다."
honest: "거절도 평범한 말로. \"괜찮아요\", \"다음에\". 두 버튼이 같은 사실을 말하게 한다."
bias: ["loss-aversion", "framing"]
source: "Harry Brignull, deceptive.design 「Confirmshaming」"
refs: ["deceptive-design"]
mock: "<div class=\"dk dk-c\"><b>면접 꿀팁 쿠폰 받을래요?</b><span class=\"dk-b1\">쿠폰 받기</span><span class=\"dk-faint\">아니요, 합격 안 해도 괜찮아요</span></div>"
fix: "<div class=\"dk dk-c\"><b>면접 꿀팁 쿠폰 받을래요?</b><span class=\"dk-b1\">쿠폰 받기</span><span class=\"dk-tx\">괜찮아요</span></div>"
examples:
  - kind: bad
    cap: "거절하려면 스스로를 깎아내리는 말을 눌러야 한다."
    html: |
      <div class="cd cr"><h6>건강 소식지를 받아 볼까요?</h6><span class="b w">네, 건강해질래요</span><u style="font-size:12px;color:var(--ink-3)">아니요, 저는 건강에 관심이 없어요</u></div>
  - kind: good
    cap: "받는다, 안 받는다. 사실만 말한다."
    html: |
      <div class="cd cr"><h6>건강 소식지를 받아 볼까요?</h6><p>한 달에 두 번, 동네 의사가 써요.</p><div class="rw"><span class="b">받을게요</span><span class="b o">괜찮아요</span></div></div>
---

## 왜 통하나

누구나 자기를 괜찮은 사람으로 여기고 싶다. "저는 돈을 아낄 줄 몰라요"를 누르려면 그 마음과 부딪힌다. 그래서 원하지 않는 것을 받는다. 대신 그 서비스를 볼 때마다 조금 불쾌해진다.

## 우리 화면 점검

- 거절 버튼만 떼어 **소리 내어 읽어 본다.** 친구에게 할 수 있는 말인가?
- 거절의 말에 "나는 ~하지 않는 사람"이 들어 있나?
- 두 버튼의 글자 크기와 색이 견줄 만한가?

## 이렇게 바꾼다

- 두 버튼이 **같은 질문의 두 답**이 되게 한다. "받을게요 / 괜찮아요".
- 설득은 위의 글에서 한다. 무엇이 좋은지 한 줄. 거절 버튼에서 하지 않는다.
- 거절한 사람을 기억하고 다시 묻지 않는다.

재치 있는 말투도 좋지만, 재치의 대상이 사용자여서는 안 된다.
