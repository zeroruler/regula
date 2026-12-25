---
name: "모달"
en: "Modal dialog"
category: "알림"
intrusiveness: 9
use_when: "되돌릴 수 없는 행동 직전, 꼭 답을 받아야 할 때."
avoid_when: "단순 안내. 사용자는 모달을 읽지 않고 닫는 습관이 있어요."
dismiss: "버튼을 눌러야만"
actions: "2개 (취소/확인)"
confused_with: "바텀시트: 시트는 고르기, 모달은 결정하기"
source: "인스타 릴스 '알림 9가지' · Material Design 3 Dialogs"
refs: ["material-design-3"]
mock: "<div class=\"ln d\"></div><div class=\"ln\"></div><div class=\"dim\"></div><div class=\"box\" style=\"left:14%;right:14%;top:20px\"><b style=\"font-size:11px\">지원서를 제출할까요?</b><span style=\"color:var(--ink-3);font-size:9.5px\">제출하면 고칠 수 없어요</span><div class=\"btns\"><span>취소</span><span>제출</span></div></div>"
examples:
  - kind: good
    cap: "여기서 답해야만 다음으로 갈 수 있는 물음 하나. 버튼이 답을 그대로 말한다."
    html: |
      <div class="wn"><div class="hd">글쓰기</div><div class="bd"><i class="bar"></i><i class="bar"></i><i class="bar" style="width:50%"></i></div><div class="ov"><div class="dg"><h6>쓰던 글을 저장할까요?</h6><p>저장하지 않으면 사라져요.</p><div class="rw" style="justify-content:flex-end;flex-wrap:wrap"><span class="b t">저장 안 함</span><span class="b">저장하고 나가기</span></div></div></div></div>
  - kind: bad
    cap: "들어오자마자 소식지 권유. 읽으러 온 글을 막고 닫기 버튼은 깨알만 하다."
    html: |
      <div class="wn"><div class="hd">감자 보관법</div><div class="ov"><div class="dg" style="text-align:center"><small style="text-align:right;font-size:8px;line-height:1">✕</small><h5>잠깐만요!</h5><p>소식지를 받아 보세요</p><div class="f"><i class="ph">이메일</i></div><span class="b w">구독하기</span></div></div></div>
---

## 쓰기 전에

모달은 하던 일을 멈추게 한다. 그럴 만한 일인지 먼저 묻는다. 되돌릴 수 있게 하거나, 그 자리에 펼치거나, 새 화면으로 가는 방법이 있다면 그쪽이 낫다.

## 이렇게 쓴다

- 제목은 물음이나 할 일로, 버튼은 그 답으로. "예 / 아니요"는 쓰지 않는다.
- 내용은 한 화면에. 스크롤이 길면 모달에 담을 양이 아니다.
- 열면 포커스가 안으로, 닫으면 열었던 버튼으로 돌아간다. 뒤는 눌리지 않는다.
- Esc와 닫기 버튼으로 닫힌다. 바깥을 눌러 닫는 것은 잃을 것이 없을 때만.

## 흔한 실수

- 모달에서 또 모달을 띄운다.
- 단순한 완료 소식을 "확인" 모달로 알린다. 토스트면 된다.
- 뒤의 페이지가 함께 스크롤된다.

## 코드

```html
<dialog id="leave" aria-labelledby="lt">
  <h2 id="lt">쓰던 글을 저장할까요?</h2>
  <button value="discard">저장 안 함</button> <button value="save">저장하고 나가기</button>
</dialog>
<script>leave.showModal(); /* 포커스 가두기와 Esc가 저절로 된다 */</script>
```
