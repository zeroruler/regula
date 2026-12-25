---
name: "차례로 보여 주기"
order: 41
topic: "사용성과 접근성"
equation: "처음엔 중요한 몇 개 → 달라고 하면 나머지"
meaning: "자주 쓰는 몇 가지만 먼저 보이고, 드물게 쓰는 것은 요청할 때 연다. 처음 온 사람은 덜 헤매고, 익숙한 사람은 필요한 것을 찾을 수 있다. 숨기는 층은 하나까지가 좋다. 세 겹이 넘으면 사람들은 길을 잃는다."
source: "Jakob Nielsen, 「Progressive Disclosure」 (NN/g, 2006)"
refs: ["nngroup"]
web: "\"고급 설정\", \"자세히\"처럼 열면 무엇이 나올지 아는 이름을 붙인다. 무엇을 앞에 둘지는 실제로 자주 쓰는지로 정한다."
demo: false
examples:
  - kind: good
    cap: "대부분이 쓰는 셋만 보인다. 나머지가 어디 있는지도 분명하다."
    html: |
      <div class="st"><h6>인쇄</h6><div class="sb"><span>몇 장</span><b>1</b></div><div class="sb"><span>쪽</span><b>모두</b></div><div class="li"><b>▸ 종이 · 여백 · 양면</b><small>A4, 보통</small></div><span class="b w">인쇄</span></div>
  - kind: bad
    cap: "처음부터 다 펼쳤다. 한 장 뽑으려는 사람이 여백 단위를 읽고 있다."
    html: |
      <div class="st" style="font-size:11px;gap:5px"><b>인쇄</b><div class="g2" style="gap:5px"><span class="lb">매수 1</span><span class="lb">쪽 모두</span><span class="lb">용지 A4</span><span class="lb">방향 세로</span><span class="lb">위 여백 12.7mm</span><span class="lb">아래 여백 12.7mm</span><span class="lb">왼쪽 19.1mm</span><span class="lb">오른쪽 19.1mm</span><span class="lb">배율 100%</span><span class="lb">모아찍기 1</span><span class="lb">해상도 600dpi</span><span class="lb">색 프로필 자동</span></div><span class="b w" style="padding:5px">인쇄</span></div>
---

## 왜 필요한가

처음 온 사람에게는 적은 것이, 익숙한 사람에게는 많은 것이 필요하다. 둘을 한 화면에 담으려면 층을 나누는 수밖에 없다. 무엇을 앞에 둘지 고르는 것이 이 방법의 전부다.

## 이렇게 쓴다

- 앞에 둘 것은 짐작이 아니라 **쓰는 횟수**로 정한다. 기록이 없으면 물어본다.
- 여는 말에 무엇이 들었는지 쓴다. "고급 설정"보다 "종이 · 여백 · 양면".
- 접힌 채로도 지금 값을 보인다. 열 필요가 있는지 안다.
- 층은 둘까지. 셋째 층부터는 길을 잃는다.
- 연 사람은 다음에도 열려 있게 한다.

## 흔한 실수

- 꼭 알아야 할 것(추가 요금, 조건)을 접는다. 그것은 단순하게 하기가 아니라 숨기기다.
- 앞의 것과 뒤의 것이 서로 얽혀 있어 계속 오간다. 함께 정해야 하는 것은 함께 둔다.
