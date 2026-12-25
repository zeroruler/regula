---
name: "파일 첨부"
en: "File attachment"
category: "AI 화면"
stage: 2
use_when: "문서, 이미지, 표를 근거로 묻고 싶을 때. 보내기 전에 어떤 형식 · 크기를 읽을 수 있는지 알린다."
avoid_when: "읽을 수 없는 파일을 받아 놓고 답에서야 \"못 읽었어요\" 할 때, 올린 파일이 어디에 쓰이는지 말하지 않을 때."
fits: "묻기 전이나 질문과 함께"
confused_with: "출처 표시: 첨부는 내가 준 근거, 출처 표시는 AI가 쓴 근거. 둘 다 열어 볼 수 있어야 한다"
source: "Amershi 외, 「Guidelines for Human-AI Interaction」 (CHI, 2019) G1 · G2 얼마나 잘 하는지 알린다 · GOV.UK Design System File upload"
refs: ["hax-guidelines", "gov-uk"]
mock: "<div class=\"afile\"><i></i><span>포트폴리오.pdf · 2.4MB</span></div><div class=\"ainput\"><b class=\"aclip\">＋</b>이 파일 요약해 줘</div>"
examples:
  - kind: good
    cap: "이름, 크기, 읽을 수 있는지까지 보내기 전에 안다."
    html: |
      <div class="st"><div class="cd" style="padding:12px"><div class="rw" style="flex-wrap:wrap;gap:8px"><span class="cd" style="flex-direction:row;padding:8px 10px;font-size:13px;align-items:center">📄 <span><b>계약서.pdf</b><br><small>12쪽 · 다 읽었어요</small></span> ✕</span><span class="cd" style="flex-direction:row;padding:8px 10px;font-size:13px;border-color:var(--error);align-items:center">📄 <span><b>도면.dwg</b><br><small class="e">읽을 수 없는 형식</small></span> ✕</span></div><div class="sb"><span>위약금 조항만 풀어 줘|</span><span class="b" style="padding:5px 12px">↑</span></div></div></div>
  - kind: bad
    cap: "올라간 것처럼 보였는데 답에서야 \"파일을 읽을 수 없습니다\". 어떤 파일인지도 모른다."
    html: |
      <div class="st"><div style="align-self:flex-end;background:var(--paper);padding:10px 14px;border-radius:12px">📎 1 · 위약금 조항만 풀어 줘</div><div style="padding:4px"><p>죄송하지만 파일을 읽을 수 없습니다.</p></div></div>
---

## 이렇게 쓴다

- 붙인 것마다 **작은 카드**로. 이름, 크기, 상태, 빼기 버튼.
- 고르자마자 확인해서 말한다. 읽을 수 없는 형식, 너무 큰 파일, 글자가 없는 스캔본.
- 끌어다 놓기, 붙여넣기, 버튼을 모두 받는다. 화면을 찍어 붙이는 사람이 많다.
- 길어서 일부만 읽었다면 그렇다고 알린다. "앞의 80쪽만 읽었어요".
- 파일이 어디에 쓰이고 얼마나 남는지 한 줄과 링크로 알린다.

## 흔한 실수

- 다 올라가기 전에 보내진다. 올리는 동안 보내기를 기다리게 하거나 끝나면 저절로 보낸다.
- 보낸 뒤 어떤 파일로 물었는지 대화에 남지 않는다.
- 민감한 서류를 아무 말 없이 받는다.
