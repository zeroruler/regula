---
name: "다 끝냄"
en: "All done"
category: "빈 상태"
block: 1
use_when: "할 일을 다 해서 비었을 때. 받은 편지함 0, 새 알림 없음. 잘했다는 것과 새 것이 오면 어디 뜨는지를 알린다."
avoid_when: "고장과 구분이 안 될 때. \"없음\" 한 단어만 두면 불러오지 못한 건지 정말 없는 건지 모른다."
fits: "할 일을 다 마쳤을 때"
confused_with: "첫 사용: 첫 사용은 아직 시작하지 않았고, 다 끝냄은 이미 다 했다"
source: "Nielsen Norman Group 「Designing Empty States in Complex Applications: 3 Guidelines」 (Kate Kaplan, 2021)"
refs: ["nngroup"]
mock: "<div class=\"emm\"><i class=\"emi\">✓</i><b>새 알림을 모두 확인했어요</b><span>새 알림이 오면 여기에 표시돼요</span></div>"
examples:
  - kind: good
    cap: "다 했다는 말이 분명하고, 다음에 할 만한 것 하나를 조용히 권한다."
    html: |
      <div class="cr st"><b style="font-size:28px">✓</b><h6>오늘 할 일을 다 했어요</h6><p>내일은 두 가지가 있어요.</p><u>내일 할 일 보기</u></div>
  - kind: bad
    cap: "\"데이터 없음\". 다 한 것인지 못 불러온 것인지 알 수 없다."
    html: |
      <div class="cr st"><small>데이터 없음</small></div>
---

## 이렇게 쓴다

- 비어 있는 것이 **좋은 소식**일 때. 할 일, 알림, 받은 편지, 검토할 것.
- 왜 비었는지를 사람의 말로. "새 알림이 없어요. 다 봤어요."
- 조금 기뻐해 주되 짧게. 날마다 보는 화면이라면 불꽃놀이는 금세 지겹다.
- 다음 할 일은 권하기만 한다. 끝낸 사람을 붙잡지 않는다.
- 지난 것을 볼 길을 남긴다. "끝낸 일 12개".

## 다른 빈 화면과 나누기

- **첫 사용:** 아직 시작 전. 시작하는 법을 알린다.
- **결과 없음:** 조건에 맞는 것이 없다. 조건을 바꾸게 한다.
- **오류:** 못 불러왔다. 다시 시도하게 한다.

같은 그림과 같은 말로 넷을 때우면 사용자가 무엇을 해야 할지 모른다.
