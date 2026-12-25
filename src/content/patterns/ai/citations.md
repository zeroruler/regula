---
name: "출처 표시"
en: "Citations"
category: "AI 화면"
stage: 6
use_when: "사실, 숫자, 인용이 들어간 답. 문장 옆 번호를 누르면 그 문장을 뒷받침하는 원문으로 간다."
avoid_when: "출처가 그 문장을 실제로 뒷받침하지 않을 때, 열어 볼 수 없는 출처, 답 끝에 링크만 몰아 둘 때."
fits: "답 안, 근거가 필요한 문장마다"
confused_with: "파일 첨부: 출처는 AI가 쓴 근거. 사용자가 확인할 수 있어야 믿을지 말지 정할 수 있다"
source: "Amershi 외, 「Guidelines for Human-AI Interaction」 (CHI, 2019) G11 왜 그렇게 했는지 알린다 · G2 얼마나 잘 하는지 알린다"
refs: ["hax-guidelines"]
mock: "<div class=\"aans\">본문 글자는 배경과 4.5:1 이상<sup>1</sup>, 큰 글자는 3:1<sup>1</sup>.</div><div class=\"asrc\"><b>1</b>WCAG 2.2 · 1.4.3</div>"
examples:
  - kind: good
    cap: "문장마다 근거가 붙어 있고, 누르면 원문의 그 대목이 보인다."
    html: |
      <div class="st"><p style="color:var(--ink)">전입신고는 이사한 날부터 14일 안에 해야 해요.<span class="lb" style="margin-left:4px">1</span> 온라인으로도 됩니다.<span class="lb" style="margin-left:4px">2</span></p><div class="cd" style="padding:12px;font-size:13px;box-shadow:0 6px 16px #0002"><b>1 · 주민등록법 제16조</b><p>"…신거주지에 전입한 날부터 <mark style="background:var(--mark);color:var(--mark-ink)">14일 이내</mark>에…"</p><u>원문 열기</u></div></div>
  - kind: bad
    cap: "답 끝에 주소만 다섯 개. 어느 문장의 근거인지, 정말 그 말이 있는지 모른다."
    html: |
      <div class="st"><p style="color:var(--ink)">전입신고는 14일 안에 해야 하고 온라인으로도 되며 늦으면 과태료가 있습니다.</p><small style="font-size:10.5px;word-break:break-all">참고: https://www.example.com/a?id=1203, https://example.org/blog/77, https://example.net/, ...</small></div>
---

## 왜 필요한가

그럴듯한 답과 맞는 답은 겉으로 구별되지 않는다. 확인할 길이 문장 바로 곁에 있어야 사람이 판단할 수 있다. 출처는 장식이 아니라 확인하는 도구다.

## 이렇게 쓴다

- **숫자, 날짜, 법, 건강처럼 틀리면 안 되는 문장**마다 붙인다.
- 누르면 원문의 이름과 **해당 대목**을 먼저 보여 준다. 다른 페이지로 바로 보내지 않는다.
- 출처의 종류를 알린다. 공식 문서인지, 개인 글인지, 언제 것인지.
- 근거를 찾지 못한 문장은 그렇다고 표시한다.

## 흔한 실수

- 출처는 있는데 그 말이 거기에 없다. 붙이기 전에 대목이 실제로 있는지 확인하는 단계를 둔다.
- 번호가 너무 작아 눌리지 않는다.
- 로그인해야 열리는 문서를 남에게 근거로 보인다.
