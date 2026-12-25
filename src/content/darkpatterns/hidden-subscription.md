---
name: "몰래 자동 결제"
en: "Hidden subscription (Forced continuity)"
order: 8
trick: "무료 체험이 끝나면 알리지 않고 유료로 넘긴다. 자동 결제 사실은 작은 글씨로만 적어 둔다."
honest: "체험을 시작할 때 끝나는 날과 금액을 크게, 끝나기 전에 미리 알린다. 해지는 체험 중에도 한 번에."
bias: ["default-effect"]
source: "Harry Brignull, deceptive.design 「Hidden subscription」 (옛 이름 Forced continuity) · FTC 「Bringing Dark Patterns to Light」 (2022)"
refs: ["deceptive-design"]
mock: "<div class=\"dk\"><b>7일 무료 체험</b><span class=\"dk-big\" style=\"font-size:15px\">무료 6일 남음</span><span class=\"dk-bar\"><i style=\"width:85%\"></i></span><span class=\"dk-faint\">이후 월 9,900원 자동 결제</span></div>"
fix: "<div class=\"dk\"><b>7일 무료 체험</b><span class=\"dk-row\"><i>11월 8일부터</i><i>월 9,900원</i></span><span class=\"dk-bar\"><i style=\"width:85%\"></i></span><span class=\"dk-note\">끝나기 3일 전에 알려 드려요</span></div>"
examples:
  - kind: bad
    cap: "무료라고 크게, 다음 달부터 돈이 나간다는 말은 깨알로."
    html: |
      <div class="cd cr"><h5>7일 무료로 시작하세요!</h5><div class="f" style="width:100%"><i class="ph">카드 번호</i></div><span class="b w">무료로 시작</span><small style="font-size:8.5px">체험 종료 시 월 14,900원이 자동으로 결제되며 해지 전까지 갱신됩니다</small></div>
  - kind: good
    cap: "언제, 얼마가 나가는지 버튼 바로 위에 있다. 미리 알려 준다고도 했다."
    html: |
      <div class="cd"><h5>7일 써 보기</h5><div class="li"><span>오늘</span><b>0원</b></div><div class="li"><span>1월 1일</span><small>끝난다고 메일로 알림</small></div><div class="li"><span>1월 3일부터</span><b>한 달 14,900원</b></div><span class="b w">써 보기 시작</span><small>그 전에 언제든 한 번에 그만둘 수 있어요</small></div>
---

## 왜 통하나

시작할 때는 무료만 보이고, 7일 뒤에는 잊는다. 카드가 이미 등록되어 있으니 아무것도 하지 않으면 돈이 나간다. 잊어버리는 것을 셈에 넣은 구조다.

## 우리 화면 점검

- 시작 화면을 3초 보여 주고 묻는다. **"언제부터 얼마가 나가나요?"** 답하지 못하면 고친다.
- 끝나기 전에 알리나? 알림에 해지로 바로 가는 길이 있나?
- 오래 쓰지 않은 사람에게서도 계속 받고 있지 않나?

## 이렇게 바꾼다

- 날짜와 금액을 버튼 가까이, 본문 크기로.
- 카드 없이 체험하게 하는 방법도 생각해 본다. 정말 좋으면 돌아온다.
- 끝나기 며칠 전에 알리고, 결제한 뒤에도 영수증을 보낸다.
- 몇 달 쓰지 않으면 먼저 알려 준다. 기억에 남는 서비스가 된다.
