---
name: "블러 업"
en: "Blur-up image"
category: "로딩"
wait: 4
use_when: "사진이 큰 피드·상세 화면. 아주 작은 흐린 미리보기를 먼저 깔고, 원본이 오면 바꿔 끼운다. 자리 크기는 처음부터 잡아 둔다."
avoid_when: "아이콘이나 작은 썸네일(그냥 빨리 불러온다), 흐린 미리보기만으로 내용을 잘못 읽을 수 있는 이미지(문서 스캔, 표)."
fits: "이미지 · 몇 초"
confused_with: "스켈레톤: 스켈레톤은 모양만, 블러 업은 색과 구도까지 미리 보여 준다. 둘 다 자리를 먼저 잡아 화면이 튀지 않게 한다"
source: "José M. Pérez 「How Medium does progressive image loading」 (2015) · web.dev 「Cumulative Layout Shift (CLS)」"
refs: []
mock: "<div class=\"blurm\"><i></i></div><div class=\"ln\" style=\"margin-top:10px\"></div><div class=\"ln\" style=\"width:60%\"></div>"
examples:
  - kind: good
    cap: "색과 덩어리가 먼저 보이고, 다 받으면 또렷해진다. 자리는 처음부터 같다."
    html: |
      <div class="g3"><div class="st" style="gap:5px"><i style="height:96px;background:color-mix(in srgb,var(--ink) 26%,var(--surface))"></i><small>평균색</small></div><div class="st" style="gap:5px"><i class="im" style="height:96px;filter:blur(9px);clip-path:inset(0)"></i><small>흐린 미리보기</small></div><div class="st" style="gap:5px"><i class="im" style="height:96px"></i><small>도착</small></div></div>
  - kind: bad
    cap: "영수증을 흐리게. 읽어야 하는 그림이라 흐린 것은 도움이 안 되고 고장처럼 보인다."
    html: |
      <div class="cd" style="filter:blur(3px);max-width:190px;margin:auto"><b>영수증</b><div class="sb"><span>우유</span><span>2,900</span></div><div class="sb"><span>달걀</span><span>7,800</span></div><div class="sb"><b>합계</b><b>10,700</b></div></div>
---

## 이렇게 쓴다

- **분위기가 중요한 큰 사진**에. 첫 화면, 갤러리, 음식, 여행.
- 폭 20–40px로 줄인 그림을 HTML에 함께 넣어 두면 요청 없이 바로 보인다. 몇백 바이트면 된다.
- 더 가볍게는 사진의 평균색 하나만 바탕에 깔아도 충분하다.
- 바뀔 때 200ms 안팎으로 부드럽게 겹친다.
- 비율은 처음부터 진짜와 같게.

## 쓰지 않을 곳

- 문서, 표, 지도처럼 **읽는 그림.**
- 작은 썸네일. 흐린 것을 볼 틈도 없이 끝난다.

## 흔한 실수

- 이미 받아 둔 사진도 다시 흐렸다 선명해진다. 저장된 것은 바로 보인다.
- 흐림 효과를 수십 장에 한꺼번에 건다. 느린 휴대폰이 버벅인다.

## 코드

```html
<div class="photo" style="background: #9aa3a0 url(data:image/webp;base64,…) center / cover">
  <img src="lake.avif" width="1600" height="900" alt="안개 낀 호수" loading="lazy">
</div>
```
