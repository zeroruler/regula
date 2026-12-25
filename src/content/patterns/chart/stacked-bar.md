---
name: "누적 막대"
en: "Stacked bar"
category: "그래프"
read: 6
use_when: "전체의 크기와 그 안의 몫을 여러 시점이나 여러 무리로 견줄 때."
avoid_when: "조각끼리 정확히 견줘야 할 때. 맨 아래 조각 말고는 시작하는 자리가 저마다 달라 길이를 재기 어렵다."
fits: "조각 2–4개(어림)"
confused_with: "막대 그래프: 조각끼리 견주려면 쌓지 말고 나란히 놓는다"
source: "Claus Wilke, 『Fundamentals of Data Visualization』 10장 「Visualizing proportions」"
refs: ["dataviz-wilke"]
mock: "<svg viewBox=\"0 0 200 104\" style=\"width:100%;height:104px;display:block\" fill=\"none\" stroke-linecap=\"square\"><path d=\"M12 8V92H192\" stroke=\"var(--ink-3)\"/><path d=\"M28 70h26v22h-26z\" fill=\"var(--ink)\"/><path d=\"M28 52h26v18h-26z\" fill=\"var(--ink-3)\"/><path d=\"M28 40h26v12h-26z\" fill=\"var(--rule)\"/><path d=\"M70 62h26v30h-26z\" fill=\"var(--ink)\"/><path d=\"M70 46h26v16h-26z\" fill=\"var(--ink-3)\"/><path d=\"M70 30h26v16h-26z\" fill=\"var(--rule)\"/><path d=\"M112 58h26v34h-26z\" fill=\"var(--ink)\"/><path d=\"M112 34h26v24h-26z\" fill=\"var(--ink-3)\"/><path d=\"M112 24h26v10h-26z\" fill=\"var(--rule)\"/><path d=\"M154 50h26v42h-26z\" fill=\"var(--ink)\"/><path d=\"M154 30h26v20h-26z\" fill=\"var(--ink-3)\"/><path d=\"M154 12h26v18h-26z\" fill=\"var(--rule)\"/></svg>"
examples:
  - kind: good
    cap: "전체의 크기와 맨 아래 몫을 본다. 조각은 셋, 이름을 바로 붙였다."
    html: |
      <div class="st"><b style="font-size:13.5px">손님은 늘었고, 예약 손님이 이끌었다</b><svg viewBox="0 0 280 132"><path d="M10 118H206" stroke="var(--ink-3)"/><g fill="var(--ink)"><rect x="24" y="86" width="38" height="32"/><rect x="88" y="66" width="38" height="52"/><rect x="152" y="40" width="38" height="78"/></g><g fill="var(--ink-3)"><rect x="24" y="62" width="38" height="24"/><rect x="88" y="42" width="38" height="24"/><rect x="152" y="16" width="38" height="24"/></g><g fill="var(--rule)"><rect x="24" y="52" width="38" height="10"/><rect x="88" y="31" width="38" height="11"/><rect x="152" y="6" width="38" height="10"/></g><g font-size="11.5" fill="currentColor"><text x="198" y="84" font-weight="700">예약</text><text x="198" y="32">그냥 옴</text><text x="198" y="14">단체</text><text x="34" y="130">9월</text><text x="96" y="130">10월</text><text x="160" y="130">11월</text></g></svg></div>
  - kind: bad
    cap: "여섯 조각. 가운데 조각이 늘었는지 줄었는지는 아무도 알 수 없다."
    html: |
      <svg viewBox="0 0 280 130"><path d="M10 118H270" stroke="var(--ink-3)"/><g><rect x="30" y="100" width="44" height="18" fill="#e8590c"/><rect x="30" y="86" width="44" height="14" fill="#2f9e44"/><rect x="30" y="70" width="44" height="16" fill="#1971c2"/><rect x="30" y="60" width="44" height="10" fill="#9c36b5"/><rect x="30" y="44" width="44" height="16" fill="#e8b10c"/><rect x="30" y="32" width="44" height="12" fill="#0c8599"/><rect x="118" y="106" width="44" height="12" fill="#e8590c"/><rect x="118" y="88" width="44" height="18" fill="#2f9e44"/><rect x="118" y="74" width="44" height="14" fill="#1971c2"/><rect x="118" y="58" width="44" height="16" fill="#9c36b5"/><rect x="118" y="46" width="44" height="12" fill="#e8b10c"/><rect x="118" y="26" width="44" height="20" fill="#0c8599"/><rect x="206" y="98" width="44" height="20" fill="#e8590c"/><rect x="206" y="88" width="44" height="10" fill="#2f9e44"/><rect x="206" y="70" width="44" height="18" fill="#1971c2"/><rect x="206" y="56" width="44" height="14" fill="#9c36b5"/><rect x="206" y="36" width="44" height="20" fill="#e8b10c"/><rect x="206" y="22" width="44" height="14" fill="#0c8599"/></g></svg>
---

## 이렇게 쓴다

- **전체의 크기와 그 안의 몫을 함께** 보일 때. 다만 조각을 정확히 견주기는 어렵다는 것을 안다.
- 가장 말하고 싶은 조각을 **맨 아래**에 둔다. 그것만 같은 선에서 시작한다.
- 조각은 넷까지. 나머지는 "그 밖에".
- 모든 막대에서 조각의 순서를 같게.
- 몫만 중요하면 길이를 100%로 맞춘다. 이때는 전체가 얼마인지 옆에 적는다.

## 다른 그림이 나을 때

- 조각끼리 견주는 것이 목적이면 나란히 놓은 막대나 작은 막대그래프 여럿.
- 때를 따라 변하는 것이 목적이면 선 그래프.

## 흔한 실수

- 겹칠 수 있는 것을 쌓는다. "메일을 쓰는 사람"과 "문자를 쓰는 사람"은 더하면 안 된다.
- 음수가 섞인 값을 쌓는다.
