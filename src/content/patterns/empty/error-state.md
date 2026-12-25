---
name: "오류 상태"
en: "Error state"
category: "빈 상태"
block: 9
use_when: "불러오지 못했을 때, 오프라인일 때. 무슨 일이 생겼는지 쉬운 말로, 할 수 있는 일(다시 시도)과 함께."
avoid_when: "오류 코드만 보여 줄 때, 사용자를 탓하는 말투. 이미 불러온 내용을 지우고 빈 오류 화면으로 바꿀 때."
fits: "불러오지 못했을 때"
confused_with: "결과 없음: \"없어요\"와 \"불러오지 못했어요\"를 섞으면 사람들은 데이터가 사라졌다고 믿는다"
source: "Nielsen Norman Group 「Designing Empty States in Complex Applications: 3 Guidelines」 (Kate Kaplan, 2021) · WCAG 2.2 4.1.3 Status Messages"
refs: ["nngroup"]
mock: "<div class=\"emm\"><i class=\"emi\">!</i><b>목록을 불러오지 못했어요</b><span>연결을 확인한 뒤 다시 시도해 주세요</span><em class=\"bm fill\" style=\"position:static\">다시 시도</em></div>"
examples:
  - kind: good
    cap: "무슨 일인지, 내 것은 무사한지, 무엇을 하면 되는지. 이미 본 것은 그대로 있다."
    html: |
      <div class="wn"><div class="hd">내 글</div><div class="bd"><div style="border:1.5px solid var(--error);padding:12px;background:var(--surface)" class="st"><b>새 글을 불러오지 못했어요</b><p>인터넷이 끊긴 것 같아요. 쓰던 글은 기기에 저장돼 있어요.</p><span class="b o" style="align-self:flex-start">다시 시도</span></div><div class="li"><span>어제 쓴 글</span><small>저장됨</small></div></div></div>
  - kind: bad
    cap: "코드와 영어. 읽던 화면까지 지워졌다. 내 잘못인지도 모른다."
    html: |
      <div class="wn"><div class="bd cr" style="justify-content:center"><b>Error 500</b><small>Internal Server Error (0x80070057)</small><span class="b">확인</span></div></div>
---

## 이렇게 쓴다

- 세 문장이면 된다. **무슨 일인지 → 괜찮은지 → 무엇을 할지.**
- 우리 잘못이면 우리 잘못이라고 한다. 사용자를 탓하지 않는다.
- 실패한 **그 부분만** 오류로 바꾼다. 나머지는 계속 쓰게.
- "다시 시도"를 두고, 되풀이되면 다른 길(나중에, 문의)을 알린다.
- 오류 번호는 문의할 때 쓸 수 있게 작게, 복사되게.

## 까닭에 따라 다르게

- **인터넷 끊김:** 기기에 저장했다고 안심시키고, 이어지면 저절로 다시 한다.
- **권한 없음:** 누구에게 부탁하면 되는지.
- **없는 페이지:** 주소를 확인하게 하고 찾기와 첫 화면을 준다.
- **우리 고장:** 언제쯤 되는지 알면 적는다.

## 흔한 실수

- 귀여운 그림과 농담으로 넘긴다. 급한 사람에게는 약 올리는 말이다.
- 저절로 끝없이 다시 시도해 서버를 더 힘들게 한다. 점점 늦춰 가며 몇 번만.
