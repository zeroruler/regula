---
name: "고쳐 묻기"
en: "Edit and resend"
category: "AI 화면"
stage: 9
use_when: "보낸 질문이 모자랐을 때 그 질문을 고쳐 다시 보낸다. 그 아래 대화는 새로 갈라진다."
avoid_when: "고치면 뒤 대화가 사라진다는 걸 말하지 않을 때, 고치기 전 질문으로 돌아갈 수 없을 때."
fits: "질문이 모자랐다는 걸 알았을 때"
confused_with: "다시 생성: 같은 질문엔 같은 오해가 반복된다. 원인이 질문이면 고쳐 묻기"
source: "Amershi 외, 「Guidelines for Human-AI Interaction」 (CHI, 2019) G9 쉽게 고치게"
refs: ["hax-guidelines"]
mock: "<div class=\"aub edit\">일정 짜 줘 → 2박 3일, 렌터카 없이</div><span class=\"aq\" style=\"position:absolute;right:14px;top:44px\">고치면 아래 대화는 새로 시작돼요</span><div class=\"ln\" style=\"margin-top:44px;width:70%\"></div><div class=\"ln\" style=\"width:50%\"></div>"
examples:
  - kind: good
    cap: "보낸 말을 그 자리에서 고친다. 뒤의 대화가 어떻게 되는지 미리 말한다."
    html: |
      <div class="st"><div class="cd" style="border:2px solid var(--ink)"><span>4인분 말고 <b>2인분</b>으로 김치찌개|</span><small>고치면 이 뒤의 대화는 새로 시작돼요. 앞의 것도 볼 수 있어요.</small><div class="rw" style="justify-content:flex-end"><span class="b t">취소</span><span class="b" style="padding:6px 14px">다시 보내기</span></div></div></div>
  - kind: bad
    cap: "오타 하나 때문에 처음부터 다시 쓴다. 고칠 길이 없어 \"아니 그게 아니라\"가 쌓인다."
    html: |
      <div class="st" style="gap:7px"><div style="align-self:flex-end;background:var(--paper);padding:8px 12px;border-radius:12px">김치찌개 4인분</div><div style="align-self:flex-end;background:var(--paper);padding:8px 12px;border-radius:12px">아니 2인분</div><div style="align-self:flex-end;background:var(--paper);padding:8px 12px;border-radius:12px">아까 그 김치찌개를 2인분으로 다시</div></div>
---

## 왜 필요한가

처음부터 딱 맞게 묻는 사람은 없다. 답을 보고 나서야 무엇이 빠졌는지 안다. 물음을 고칠 수 있으면 대화가 짧고 깨끗하게 남고, 엉뚱한 앞말이 다음 답을 흐리지 않는다.

## 이렇게 쓴다

- 마지막 말만이 아니라 앞의 말도 고칠 수 있게 한다.
- 고치면 뒤의 대화가 새 갈래로 바뀐다는 것을 **누르기 전에** 말한다.
- 앞 갈래를 지우지 않고 "1 / 2"로 오가게 한다.
- 붙였던 파일은 그대로 이어진다.
- 휴대폰에서는 길게 누르기만이 아니라 보이는 연필 버튼을 둔다.

## 흔한 실수

- 답을 쓰는 중에는 고칠 수 없는데 버튼이 그대로 있다. 멈추고 고치게 한다.
- 고친 표시가 없다. 여럿이 함께 보는 대화라면 "고침"을 적는다.
