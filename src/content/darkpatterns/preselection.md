---
name: "미리 체크된 동의"
en: "Preselection"
order: 2
trick: "선택 항목(마케팅 수신, 제3자 제공)에 미리 체크해 둔다. 사람들은 기본값을 바꾸지 않으니 동의한 줄도 모르고 넘어간다."
honest: "선택 항목은 비워 두고, 필수와 선택을 나눠 보여 준다. \"전체 동의\"를 두더라도 선택 항목이 무엇인지 펼쳐 보이게."
bias: ["default-effect"]
source: "Harry Brignull, deceptive.design 「Preselection」 · 유럽사법재판소 Planet49 판결 (C-673/17, 2019): 미리 체크된 상자는 유효한 동의가 아니다"
refs: ["deceptive-design"]
mock: "<div class=\"dk\"><b>가입 약관</b><span class=\"dk-ck on\">서비스 이용약관 (필수)</span><span class=\"dk-ck on\">마케팅 정보 수신 (선택)</span><span class=\"dk-ck on\">제3자 광고 제공 (선택)</span></div>"
fix: "<div class=\"dk\"><b>가입 약관</b><span class=\"dk-ck\">서비스 이용약관 (필수)</span><span class=\"dk-ck\">마케팅 정보 수신 (선택)</span><span class=\"dk-ck\">제3자 광고 제공 (선택)</span></div>"
examples:
  - kind: bad
    cap: "\"모두 동의\"가 처음부터 켜져 있다. 광고 문자까지 동의한 줄 모른다."
    html: |
      <div class="st"><h6>가입하기</h6><div class="f"><b>이메일</b><i>haneul@mail.com</i></div><div class="rw" style="font-size:12px"><i style="width:18px;height:18px;background:var(--ink);color:var(--paper);display:grid;place-items:center;font-style:normal">✓</i>이용약관, 광고 수신, 제휴사 제공에 모두 동의</div><span class="b w">가입</span></div>
  - kind: good
    cap: "꼭 필요한 것과 골라도 되는 것을 나눴고, 고르는 것은 비어 있다."
    html: |
      <div class="st"><h6>가입하기</h6><div class="rw"><i style="width:18px;height:18px;border:2px solid var(--ink-3)"></i><span>이용약관 <small>필수</small></span></div><div style="border-top:1px solid var(--rule);padding-top:10px" class="st"><small>골라도 되고 안 골라도 돼요</small><div class="rw"><i style="width:18px;height:18px;border:2px solid var(--ink-3)"></i><span>할인 소식 메일 받기</span></div></div><span class="b w">가입</span></div>
---

## 왜 통하나

사람들은 미리 골라진 것을 잘 바꾸지 않는다. 읽지 않고 넘어간 것이 동의로 기록된다. 기본값 효과를 사용자에게 불리하게 쓴 것이다.

## 우리 화면 점검

- 처음 열었을 때 켜져 있는 체크박스를 모두 적는다. 하나씩 묻는다. **이것이 켜진 채 넘어간 사람이 나중에 알면 화를 낼까?**
- "모두 동의"를 눌렀을 때 선택 항목이 함께 켜지는 것이 눈에 보이나?
- 끄면 못 쓰는 것처럼 겁주지 않나?

## 이렇게 바꾼다

- 필수와 선택을 자리와 제목으로 나눈다.
- 선택 항목마다 무엇을 얼마나 받는지 쓴다. "한 달에 두 번쯤".
- 나중에 바꾸는 곳을 알린다.

동의율은 떨어지지만 남은 사람은 정말 받고 싶은 사람이다. 열어 보는 비율과 수신 거부를 함께 본다.
