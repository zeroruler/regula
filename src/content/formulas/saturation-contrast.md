---
name: "채도 대비"
order: 22
topic: "색"
equation: "무채색 여럿 + 고채도 하나 → 그 하나가 주제"
meaning: "명도 대비처럼 채도 차이가 클수록 대비가 세다. 요소가 많은 화면에서 주제 하나만 채도를 올리면 쉽게 강조된다. 대비가 너무 세면 균형이 깨지니 크기·위치와 함께 조절한다."
source: "에이핫, 『디자인 구구단』(길벗, 2024) 4단 색의 속성 · pp.80–91"
refs: ["design-gugudan"]
note: "색을 볼 때 무슨 색인지보다 얼마나 밝고(명도) 얼마나 선명한지(채도)로 나눠 보면 쓰기 쉬워진다."
web: "무채색 UI에서 주 버튼과 현재 위치 표시만 브랜드 색으로 칠한다. 색이 여기저기 쓰이면 주 행동이 묻힌다."
demo: false
examples:
  - kind: good
    cap: "사진과 글은 모두 무채색, 오늘 날짜 하나만 색이 있다. 찾을 필요가 없다."
    html: |
      <div class="st"><b>11월</b><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;font-size:13px;color:#777"><span>9</span><span>10</span><span>11</span><span style="background:#E8590C;color:#1b1b1b;font-weight:700;border-radius:99px">12</span><span>13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span><span>21</span><span>22</span></div></div>
  - kind: bad
    cap: "날마다 다른 원색. 오늘이 어디인지 색으로는 알 수 없다."
    html: |
      <div class="st"><b style="color:#D6336C">11월</b><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center;font-size:13px;color:#111;font-weight:700"><span style="background:#FFD43B">9</span><span style="background:#69DB7C">10</span><span style="background:#4DABF7">11</span><span style="background:#FF922B">12</span><span style="background:#DA77F2">13</span><span style="background:#FF8787">14</span><span style="background:#3BC9DB">15</span><span style="background:#A9E34B">16</span><span style="background:#F783AC">17</span><span style="background:#FFD43B">18</span><span style="background:#4DABF7">19</span><span style="background:#69DB7C">20</span><span style="background:#FF922B">21</span><span style="background:#DA77F2">22</span></div></div>
---

## 왜 필요한가

조용한 방에서는 작은 소리도 들린다. 색도 그렇다. 둘레가 회색에 가까울수록 한 점의 진한 색이 크게 들린다. 크기를 키우거나 굵게 하지 않아도 강조가 된다.

## 이렇게 쓴다

- 넓은 면, 아이콘, 구분선은 채도를 낮춘다. 완전한 회색이 아니어도 된다.
- 진한 색은 **지금 할 일** 또는 **지금 상태**에만 준다.
- 그래프에서 말하려는 선 하나만 색을 주고 나머지는 회색으로 두면 제목 없이도 요점이 보인다.

## 흔한 실수

- 강조가 약하다고 채도를 더 올린다. 먼저 옆의 색을 낮춰 본다.
- 색을 구분하기 어려운 사람에게 채도 차이는 약하게 보인다. 밝기 차이도 함께 준다.
