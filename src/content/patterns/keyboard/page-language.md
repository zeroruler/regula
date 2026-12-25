---
name: "페이지 언어"
en: "Page language"
category: "키보드와 구조"
shown: 1
use_when: "모든 페이지에. 문서 맨 위 html 요소에 lang=\"ko\"처럼 주된 언어를 적고, 본문 속 다른 언어 문장 · 구절에는 그 부분에만 lang을 따로 단다. 화면 낭독기가 이 값으로 읽는 목소리와 발음을 고른다."
avoid_when: "고유명사 · 전문 용어 · 이미 우리말처럼 쓰는 낱말(와이파이, 앱)에까지 하나하나 다는 것. 기준도 이런 말은 따로 표시하지 않아도 된다고 둔다."
fits: "html의 lang 값과 본문 속 외국어 구절의 lang을 개발자 도구로 본다"
confused_with: "언어 바꾸기 메뉴: 메뉴는 사람이 고르는 것이고, lang은 지금 페이지가 어떤 말로 쓰였는지 기계에게 알리는 값이다"
source: "WCAG 2.2 3.1.1 Language of Page (A) · 3.1.2 Language of Parts (AA) · Understanding Language of Page"
refs: ["wcag-22"]
mock: "<div class=\"kbcode\">&lt;html <b>lang=\"ko\"</b>&gt;</div><div class=\"ln\"></div><div class=\"ln\" style=\"width:72%\"></div><div class=\"kbcode\">&lt;q <b>lang=\"en\"</b>&gt;Less is more&lt;/q&gt;</div><div class=\"ln\" style=\"width:84%\"></div>"
examples:
  - kind: good
    cap: "ko라고 알리면 한국어 목소리로 읽는다. 프랑스어 구절만 따로 표시했다."
    html: |
      <pre>&lt;html <b>lang="ko"</b>&gt;
      …
      &lt;p&gt;오늘의 문장은
      &lt;q <b>lang="fr"</b>&gt;C'est la vie&lt;/q&gt;
      &lt;/p&gt;</pre>
  - kind: bad
    cap: "한국어 페이지인데 en. 화면 낭독기가 한글을 영어 규칙으로 읽으려 한다."
    html: |
      <pre>&lt;html <b class="e">lang="en"</b>&gt;
      …
      &lt;p&gt;오늘의 문장은…&lt;/p&gt;
      🔊 "…?" (알아들을 수 없음)</pre>
---

## 왜 필요한가

눈으로 보면 한국어인 것이 뻔하지만 기계는 모른다. 화면 낭독기는 이 값으로 목소리와 발음을 고르고, 브라우저는 번역할지와 어떤 글꼴로 그릴지를 정한다. 같은 한자도 언어에 따라 모양이 다르게 그려진다.

## 이렇게 쓴다

- 모든 페이지의 `<html>`에 `lang="ko"`.
- 다른 언어의 **문장이나 구절**에는 그 자리에 `lang`을 단다.
- 이름, 상표, "와이파이"처럼 우리말로 굳은 말에는 필요 없다.
- 언어를 바꾸는 메뉴에서는 각 언어를 그 언어로 쓰고 `lang`을 단다. "日本語"에 `lang="ja"`.

## 흔한 실수

- 만들기 도구가 넣어 준 `lang="en"`을 그대로 둔다. 가장 흔하다.
- 나라 코드 `kr`을 쓴다. 한국어는 `ko`다.
- 화면에서 언어를 바꿨는데 `lang`은 그대로다.

## 코드

```html
<html lang="ko">
<a href="/ja/" lang="ja" hreflang="ja">日本語</a>
```
