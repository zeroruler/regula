---
name: "낙관적 업데이트"
en: "Optimistic UI"
category: "로딩"
wait: 1
use_when: "좋아요, 저장, 체크처럼 거의 늘 성공하는 작은 행동. 서버 응답을 기다리지 않고 화면부터 바꾼다."
avoid_when: "실패가 잦거나 실패하면 손해가 큰 행동(결제, 송금). 실패하면 되돌리고 그 사실을 알려야 한다."
fits: "결과를 바로 보여 줄 수 있을 때 · 0.1초 안의 반응"
confused_with: "스피너: 스피너는 기다림을 보여 주고, 낙관적 업데이트는 기다림을 숨긴다"
source: "Jakob Nielsen, 『Usability Engineering』 (1993) 응답 시간 한계 0.1초"
refs: []
mock: "<div class=\"frow\"><b></b><i class=\"heart on\">♥</i></div><div class=\"frow\"><b style=\"width:44%\"></b><i class=\"heart\">♡</i></div><div class=\"frow\"><b style=\"width:52%\"></b><i class=\"heart\">♡</i></div>"
examples:
  - kind: good
    cap: "누르는 순간 하트가 찬다. 저장은 뒤에서 하고, 실패하면 되돌리며 알린다."
    html: |
      <div class="st"><div class="cd"><div class="sb"><b>골목길 사진전</b><span style="color:var(--error);font-size:20px">♥ <small>129</small></span></div><small>누르자마자 바뀜</small></div><div class="cd"><div class="sb"><b>골목길 사진전</b><span style="font-size:20px">♡ <small>128</small></span></div><small class="e">⚠ 연결이 끊겨 담지 못했어요. <u>다시</u></small></div></div>
  - kind: bad
    cap: "송금을 먼저 \"보냈어요\"라고 했다. 실패하면 이미 화면을 나간 뒤다."
    html: |
      <div class="cr st"><b style="font-size:30px">✓</b><b>500,000원을 보냈어요</b><small>(실제로는 아직 보내는 중)</small></div>
---

## 이렇게 쓴다

- **거의 실패하지 않고, 되돌려도 괜찮은 일**에. 좋아요, 담기, 읽음 표시, 순서 바꾸기, 내가 쓴 댓글.
- 순서는 셋이다. 화면을 먼저 바꾼다 → 서버에 알린다 → 틀렸으면 되돌리고 **말한다**.
- 되돌릴 수 있게 바꾸기 전의 값을 들고 있는다.
- 아직 확정되지 않은 것은 살짝 흐리게 하거나 "보내는 중"을 작게 붙인다.

## 쓰지 않을 곳

- 돈, 예약, 삭제, 제출처럼 **됐는지가 중요한 일.**
- 서버가 답을 정하는 일. 선착순, 재고, 추첨.

## 흔한 실수

- 말없이 되돌린다. 분명히 눌렀는데 어느새 풀려 있다.
- 빠르게 여러 번 누르면 답이 엇갈려 마지막 상태가 뒤집힌다. 마지막 것만 남긴다.

## 코드

```js
async function like(post) {
  const before = { on: post.on, count: post.count };
  render(post, { on: !before.on, count: before.count + (before.on ? -1 : 1) });
  try { await api.like(post.id, !before.on); }
  catch { render(post, before); say('담지 못했어요. 다시 눌러 주세요.'); }
}
```
