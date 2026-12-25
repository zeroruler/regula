---
name: "파일 올리기"
en: "File upload"
category: "입력"
effort: 6
use_when: "서류나 사진처럼 이미 가진 파일을 받을 때. 끌어다 놓는 자리와 고르는 버튼을 함께 둔다. 받는 형식과 크기를 미리 적는다."
avoid_when: "파일이 꼭 필요하지 않을 때. 같은 파일을 두 번 올리게 할 때. 한 번 올린 것은 다시 고를 수 있게 한다."
fits: "형식 · 크기를 먼저 알리기"
confused_with: "파일 첨부: 둘 다 파일을 받지만, AI 화면의 첨부는 묻기 위한 근거이고 올리기는 제출할 자료다"
source: "GOV.UK Design System File upload · WCAG 2.2 2.5.7 Dragging Movements (AA)"
refs: ["gov-uk", "wcag-22"]
mock: "<div style=\"border:1.5px dashed var(--ink-3);height:84px;display:grid;place-items:center;align-content:center;gap:8px;background:var(--surface)\"><span style=\"color:var(--ink-3)\">여기에 끌어다 놓거나</span><span class=\"bm out\" style=\"position:static\">파일 고르기</span></div><span class=\"fcount\" style=\"text-align:left\">PDF · JPG, 10MB까지</span>"
examples:
  - kind: good
    cap: "받는 형식과 크기를 먼저 알리고, 올린 파일의 이름과 진행을 보인다. 하나씩 뺄 수 있다."
    html: |
      <div class="st"><div style="border:2px dashed var(--ink-3);padding:16px;text-align:center" class="st cr"><b>파일을 끌어다 놓거나</b><span class="b o">파일 고르기</span><small>PDF, JPG · 하나에 10MB까지</small></div><div class="li"><span>졸업증명서.pdf<br><small>1.2MB · 다 올렸어요</small></span><span>✕</span></div><div class="st" style="gap:4px"><small>통장사본.jpg · 64%</small><div class="bar" style="background:linear-gradient(90deg,var(--ink) 64%,var(--rule) 0)"></div></div></div>
  - kind: bad
    cap: "다 올리고 제출까지 한 뒤에야 \"용량 초과\". 무엇이 문제인지도 모른다."
    html: |
      <div class="st"><div class="f er"><b>첨부</b><i class="ph">선택된 파일 없음</i><em class="e">⚠ 업로드에 실패했습니다</em></div><span class="b w">제출</span></div>
---

## 이렇게 쓴다

- 조건은 고르기 **전에** 적는다. 형식, 크기, 몇 개까지.
- 고르자마자 검사해서 바로 말한다. "스캔.tiff는 받을 수 없어요. PDF나 JPG로 바꿔 주세요."
- 끌어다 놓기는 덤이다. 버튼이 언제나 있어야 휴대폰과 키보드로도 된다.
- 여러 개면 파일마다 진행과 실패를 따로 보이고, 실패한 것만 다시 올리게 한다.
- 휴대폰에서는 카메라로 바로 찍을 수 있게 한다.

## 흔한 실수

- 폼의 다른 칸이 틀렸다고 돌아왔더니 올린 파일이 사라졌다.
- 받을 수 있는 형식을 너무 좁게 잡는다. 요즘 휴대폰 사진은 HEIC로 저장되기도 한다.
- 꼭 필요하지 않은 서류를 받는다. 받지 않는 것이 가장 쉬운 화면이다.

## 코드

```html
<label for="doc">증명서 (PDF, JPG · 10MB까지)</label>
<input id="doc" type="file" accept=".pdf,image/jpeg" multiple>
```
