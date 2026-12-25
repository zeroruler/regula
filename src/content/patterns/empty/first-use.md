---
name: "첫 사용"
en: "First use"
category: "빈 상태"
block: 3
use_when: "아직 아무것도 만들거나 저장하지 않았을 때. 여기에 무엇이 모이는지와 첫 행동 하나를 보여 준다."
avoid_when: "설명만 길게 늘어놓을 때 — 버튼 하나가 문단보다 낫다. 같은 화면을 여러 번 볼 사람에게 매번 긴 안내."
fits: "아직 시작하지 않았을 때"
confused_with: "결과 없음: 첫 사용은 데이터가 없고, 결과 없음은 데이터는 있지만 조건에 맞는 게 없다"
source: "Nielsen Norman Group 「Designing Empty States in Complex Applications: 3 Guidelines」 (Kate Kaplan, 2021)"
refs: ["nngroup"]
mock: "<div class=\"emm\"><i class=\"emi\">☆</i><b>아직 저장한 글이 없어요</b><span>☆을 누르면 여기에 모여요</span><em class=\"bm fill\" style=\"position:static\">글 둘러보기</em></div>"
examples:
  - kind: good
    cap: "무엇을 하는 곳인지, 하면 무엇이 좋은지, 첫걸음 하나."
    html: |
      <div class="cr st"><i class="im" style="width:84px;height:56px"></i><h6>아직 적은 지출이 없어요</h6><p>하나만 적어 보면 한 달 흐름이 보여요.</p><span class="b">첫 지출 적기</span><u style="font-size:13px">예시로 둘러보기</u></div>
  - kind: bad
    cap: "빈 표만 덩그러니. 0원, 0건, 0%가 가득하고 시작하는 버튼은 구석에 있다."
    html: |
      <div class="st"><div class="sb"><b>지출</b><span style="font-size:11px">＋</span></div><table style="width:100%"><tbody><tr><th>날짜</th><th>내용</th><th>금액</th></tr><tr><td>-</td><td>-</td><td>0</td></tr></tbody></table><small>총 0건 · 평균 NaN원</small></div>
---

## 이렇게 쓴다

- 첫 화면은 비어 있을 때가 대부분의 첫인상이다. **채워진 화면보다 먼저** 만든다.
- 세 가지만. 여기에 무엇이 쌓이는지, 그러면 무엇이 좋은지, 첫 행동 하나.
- 예시 자료로 둘러보게 하면 이해가 빠르다. 지우기도 쉬워야 한다.
- 다른 곳에서 가져올 수 있다면 "가져오기"를 함께.
- 하나라도 생기면 이 안내는 바로 비켜난다.

## 흔한 실수

- 기능을 세 문단으로 설명한다. 읽지 않는다.
- 그림이 화면의 절반을 차지하고 버튼은 아래로 밀렸다.
- 초대받아 온 사람에게도 "첫 공간을 만들어 보세요"라고 한다. 이미 있는 것을 보여 준다.
