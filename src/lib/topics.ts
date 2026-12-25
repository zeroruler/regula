import { href } from './url';

// 사이트의 뼈대: 주제. 자료의 종류(공식 · 패턴 · 규칙 · 실습)가 아니라 주제로 묶는다.
// 모든 공식 · 패턴 · 다크 패턴은 정확히 한 주제에 속한다. 빠지거나 두 곳에 들어가면 빌드가 멈춘다(src/lib/items.ts).
// - formulaTopics: 그 topic의 공식을 모두 / formulas: 공식을 하나씩(사용성과 접근성은 여러 주제로 나뉜다)
// - categories: 그 카테고리의 패턴을 모두(patternGroups의 name) / dark: 다크 패턴 전부
// - rules: src/lib/rules.ts의 규칙 표 key
// - leads: 주제 이름 아래 설명. sub가 있으면 그 묶음(공식 topic · 카테고리) 제목 아래에 놓는다. HTML, 링크는 {base}로 시작
// - demos: 실습의 이름과 설명. 실습 자체는 src/topics/<id>.astro에서 <Demo id="…">로 감싼다(둘이 다르면 빌드가 멈춘다)
export const topicGroups = [
  { id: 'look', name: '보이는 것', q: '값을 얼마로 정하지?' },
  { id: 'parts', name: '화면 부품', q: '무엇을 써야 하지?' },
  { id: 'people', name: '쓰는 사람', q: '왜 그래야 하지?' },
] as const;

export type Topic = {
  id: string; group: (typeof topicGroups)[number]['id']; name: string; line: string;
  formulaTopics?: string[]; formulas?: string[]; categories?: string[]; dark?: boolean; rules?: string[];
  leads?: { sub?: string; html: string }[];
  demos?: { id: string; name: string; text: string; items?: string[] }[]; // items: 이 실습을 함께 보일 항목
};

export const topics: Topic[] = [
  {
    id: 'color', group: 'look', name: '색', line: '어떤 색을 고르느냐보다 얼마나, 무엇 위에 쓰느냐',
    formulaTopics: ['색'], formulas: ['non-text-contrast', 'use-of-color'],
    leads: [{ html: '색 하나를 잘 고르는 것보다, 어떤 색과 어떤 면적으로 어떤 바탕 위에 놓이는지가 더 중요합니다. 색상환으로 고르고, 면적을 나눠 보고, 바탕을 바꿔 봅니다.' }],
    demos: [
      { id: 'wheel', name: '색상환에서 각도로 고르기', text: '보색 · 유사색 · 삼각 · 분할 보색은 기준 색에서 몇 도 떨어진 색을 쓰는지의 규칙입니다. 이 색상환은 화면용 OKLCH 기준이라, 물감(RYB) 기준인 Itten의 12색상환과는 보색 짝이 조금 다를 수 있어요.', items: ['complementary', 'analogous', 'triadic', 'split-complementary', 'oklch'] },
      { id: 'area', name: '60-30-10과 동시 대비', text: '색상환 실습에서 고른 색으로 면적을 나눠 봅니다. 배색은 어떤 색을 쓰는지보다 각각 얼마나 쓰는지에서 성패가 갈려요. 실제 UI 시스템은 더 극단적이어서, Cordovan은 화면의 95%를 뉴트럴로 두고 키 컬러를 한 군데에만 씁니다.', items: ['60-30-10', 'simultaneous-contrast', 'saturation-contrast'] },
      { id: 'contrast', name: '명도 대비 재기', text: '글자색과 바탕색을 넣으면 WCAG 대비와 통과 여부가 나옵니다.', items: ['contrast', 'non-text-contrast'] },
    ],
  },
  {
    id: 'type', group: 'look', name: '글자', line: '크기, 행간, 줄 길이는 한 묶음',
    formulaTopics: ['타이포그래피'], rules: ['typography'],
    leads: [{ html: '글자는 읽히려고 있습니다. 서체를 고르는 일과 크기 · 행간 · 줄 길이를 정하는 일은 따로가 아니에요. 같은 문단을 바꿔 보고, Regula의 디자인 시스템 네 개에 쓴 서체를 견본으로 봅니다.' }],
    demos: [
      { id: 'paragraph', name: '크기, 행간, 줄 길이', text: 'Regula 양식에 쓴 한글 서체로 같은 문단을 바꿔 봅니다. 같은 16px이라도 서체마다 크거나 작게 보여요. 이 값들을 한 화면에 모은 것이 <a href="{base}screens/article/">글 본문 화면</a>입니다.', items: ['line-length', 'line-height', 'paragraph-spacing', 'left-align'] },
      { id: 'numbers', name: '숫자는 자리를 맞춘다', text: '', items: ['tabular-nums'] },
      { id: 'type-scale', name: '타입 스케일 만들기', text: '기본 크기와 비율을 넣으면 단계가 나옵니다.', items: ['type-scale', 'type-hierarchy'] },
    ],
  },
  {
    id: 'space', group: 'look', name: '간격과 그리드', line: '값을 고르는 일이 아니라 단계를 고르는 일',
    formulaTopics: ['비율과 간격', '그리드'], formulas: ['reflow'],
    leads: [
      { sub: '비율과 간격', html: '13px과 14px 중 무엇이 맞는지는 답이 없습니다. 미리 정한 단계 안에서 고르고, 더 먼 관계일수록 한 단계 이상 더 벌리면 됩니다. 간격 값은 IBM Carbon · Atlassian · U.S. Web Design System의 공개 문서에서 확인했어요.' },
      { sub: '그리드', html: '그리드는 요소의 폭과 위치를 정하는 눈금입니다. 열 수, 열 사이의 거터, 바깥 마진 세 값을 정하고, 화면 너비가 바뀌는 지점(브레이크포인트)에서 이 값을 바꿉니다. 블록은 그 눈금 위에서만 움직여요.' },
    ],
    demos: [
      { id: 'card-gaps', name: '같은 카드, 간격만 다르게', text: '카드 하나에도 간격이 네 개 들어갑니다. 값이 저마다 비슷하거나 모두 같으면 무엇이 무엇에 붙었는지 흐려지고, 층마다 스케일에서 한 단계 이상 벌리면 묶음이 저절로 보여요.', items: ['spacing-hierarchy', 'component-layout-spacing', '8pt-grid'] },
      { id: 'vertical-rhythm', name: '행간을 박자로 삼기', text: '긴 글에서는 본문 한 줄의 높이가 가장 자연스러운 단위입니다. 문단 사이와 제목 높이를 그 배수로 맞추면 글줄이 같은 가로줄 위에 놓여요.', items: ['vertical-rhythm'] },
      { id: 'golden', name: '황금비 떼어내기', text: '유명한 비율 넷을 같은 방법으로 잘라 봅니다. 떼어내고도 처음과 같은 비율이 남는 것은 황금비뿐이에요. 다만 웹 화면의 간격과 크기는 대부분 스케일로 정하고, 황금비는 열을 나눌 때 고를 수 있는 비율 하나로 둡니다.', items: ['golden-ratio'] },
      { id: 'breakpoints', name: '화면이 좁아지면 열을 줄인다', text: '열 수를 그대로 두고 화면만 좁히면 열이 손가락보다 가늘어집니다. 그래서 구간마다 열 수와 마진을 바꿔요. 여기서는 Material 3의 창 크기 구간(600 · 840)을 경계로 4 · 8 · 12열을 씁니다.', items: ['breakpoints', 'column-width'] },
      { id: 'columns', name: '12로 나누고, 거터로 가른다', text: '12열은 반, 삼분, 사분 배치가 모두 열 경계에 맞는 가장 작은 수입니다. 거터는 열 사이를 가르는 여백이라, 글줄 사이보다 좁으면 단이 갈리지 않아요.', items: ['twelve-column', 'gutter'] },
      { id: 'spacing-scale', name: '간격 스케일 만들기', text: '기본 단위를 넣으면 배수로 단계가 나옵니다.', items: ['spacing-scale'] },
    ],
  },
  {
    id: 'form', group: 'look', name: '형태와 배치', line: '눈은 묶어서 보고, 무거운 것부터 본다',
    formulaTopics: ['게슈탈트', '시선', '조형'],
    leads: [
      { sub: '게슈탈트', html: '사람은 요소를 하나씩 세지 않고 묶음과 형태로 먼저 읽습니다. 1920년대 Wertheimer가 정리한 근접성 · 유사성 · 연속성 · 폐합에, 1992년 Palmer가 공통 영역을, 1994년 Palmer와 Rock이 균일 연결성을 더했어요. 여백을 얼마나 둘지, 상자를 칠지 말지 정할 때의 기준입니다.' },
      { sub: '시선', html: '화면에 놓인 자리가 읽히는 순서를 바꿉니다. 사람들이 실제로 어디를 보는지 잰 결과와, 눈이 따라갈 선을 만드는 법이에요.' },
      { sub: '조형', html: '크기, 여백, 무게, 결, 형태, 반복. 화면 위 요소의 생김새로 시선의 순서를 정하는 원리입니다. 에이핫의 <a href="{base}references/design-gugudan/">『디자인 구구단』</a>에서 웹 화면에 쓸 수 있는 것을 골라 공식으로 옮겼어요. 책은 그래픽과 사진 중심이라 항목마다 "웹에서" 한 줄을 붙였고, 이 줄은 책의 내용이 아니라 Regula가 붙인 적용 예입니다.' },
    ],
    demos: [
      { id: 'grouping', name: '무엇이 한 묶음으로 보이는가', text: '간격, 생김새, 테두리. 세 가지 모두 묶음을 만듭니다. 서로 부딪치면 대개 테두리가 가장 세고, 그다음이 간격이에요. 그래서 상자는 간격으로 안 될 때만 꺼냅니다.', items: ['proximity', 'similarity', 'common-region'] },
      { id: 'joining', name: '끊긴 곳은 눈이 잇는다', text: '선이 가려지거나 윤곽이 끊겨도 가장 단순한 형태로 이어 봅니다. 덕분에 덜 그려도 되지만, 정렬이 어긋나면 그만큼 쉽게 들킵니다.', items: ['continuity', 'closure'] },
      { id: 'weight', name: '크기만이 무게는 아니다', text: '시선은 무거운 것에서 가벼운 것으로 흐릅니다. 크기, 색, 결을 따로 바꿔 보면 서로 상쇄되기도 하고 겹쳐 쌓이기도 해요.', items: ['visual-weight', 'size-hierarchy'] },
      { id: 'rhythm', name: '반복 속의 한 가지 변화', text: '같은 것을 되풀이하면 질서가 생기고, 그 안에서 속성 하나만 규칙적으로 바꾸면 흐름이 생깁니다. 여럿을 동시에 바꾸면 반복이 사라져요.', items: ['rhythm'] },
    ],
  },
  {
    id: 'image', group: 'look', name: '아이콘과 이미지', line: '알려 주는 것이 없으면 뺀다',
    formulaTopics: ['아이콘과 이미지'],
    leads: [{ html: '그림은 글자보다 먼저 눈에 띄지만, 뜻이 없으면 건너뛰고 무거우면 화면을 늦춥니다. 앞쪽은 무엇을 고를지, 뒤쪽은 어떻게 가볍고 흔들림 없이 띄울지입니다. 화면 낭독기에 읽히는 글은 <a href="{base}items/text-alternative/">대체 텍스트</a>에 있어요.' }],
  },
  {
    id: 'motion', group: 'look', name: '움직임', line: '부드럽게 말고, 이름으로',
    formulaTopics: ['움직임'], formulas: ['reduced-motion'], rules: ['motion'],
    leads: [{ html: '"부드럽게 해 주세요"는 사람마다 다르게 들립니다. 움직임에는 이름과 숫자가 있어요. 곡선(이즈 아웃), 시간(250ms), 전환의 종류(확대 전환). AI나 개발자에게 넘길 때는 "카드 확대 전환, 300ms, ease-in-out"처럼 이름과 값을 같이 적으세요. 아래 실습은 움직임 줄이기 설정을 켜 두면 움직이지 않고 결과만 보여 줍니다.' }],
    demos: [
      { id: 'curves', name: '같은 거리, 다른 속도', text: '곡선을 바꾸고 시간을 늘려 재생해 보세요. 아래 줄의 점들은 같은 시간 간격마다 찍은 위치라, 점이 몰린 곳이 느린 구간입니다.', items: ['ease-in', 'ease-out', 'spring', 'bounce'] },
      { id: 'transitions', name: '새 화면은 어디서 왔나', text: '같은 목록 → 상세를 다섯 가지 전환으로 열어 봅니다. 전환마다 두 화면의 관계를 다르게 말해요.', items: ['fade', 'slide', 'container-transform', 'shared-element'] },
    ],
  },
  {
    id: 'style', group: 'look', name: '스타일', line: '"예쁘게" 말고, 이름과 재료로',
    formulaTopics: ['비주얼 스타일'], rules: ['styles'],
    leads: [{ html: 'AI나 동료에게 "예쁘게 해 주세요"라고 하면 저마다 다른 걸 떠올립니다. 스타일에는 이름이 있고, 이름마다 정해진 재료가 있어요. 그림자가 몇 겹인지, 테두리가 있는지, 뒤가 비치는지. 대략 나온 순서대로 놓았습니다. 실물을 흉내 내다(스큐어모피즘) 걷어 내고(플랫) 깊이를 다시 들이는(머티리얼 이후) 흐름이에요.' }],
    demos: [
      { id: 'same-card', name: '같은 카드, 재료만 바꾸기', text: '같은 메모 카드를 9가지 스타일로 바꿔 보세요. 아래에는 그 스타일을 AI에게 요청할 때 쓰는 영어 표현이 나옵니다.', items: ['style-skeuomorphism', 'style-flat', 'style-material', 'style-neumorphism', 'style-glassmorphism', 'style-claymorphism', 'style-neobrutalism', 'style-3d-icon', 'style-liquid-glass'] },
    ],
  },
  {
    id: 'button', group: 'parts', name: '버튼', line: '무거운 버튼은 한 영역에 하나',
    categories: ['버튼'], formulas: ['touch-target'], rules: ['buttons'],
    leads: [{ html: '같은 영역의 버튼들은 생김새의 무게로 무엇이 주 행동인지 알려 줍니다. 무게를 정하는 법(위계)과, 누르기 전 · 누르는 중 · 누를 수 없을 때 어떻게 보여야 하는지(상태)를 직접 바꿔 봅니다.' }],
    demos: [
      { id: 'hierarchy', name: '주 행동 하나, 나머지는 가볍게', text: 'Material 3는 버튼을 강조 정도로, GOV.UK는 기본 · 보조 · 경고로 나눕니다. 이름은 달라도 규칙은 같아요. 한 영역에서 가장 무거운 버튼은 하나뿐입니다.', items: ['filled-button', 'outlined-button', 'text-button'] },
      { id: 'states', name: '누르기 전, 누르는 중, 누를 수 없을 때', text: '버튼은 정지 화면이 아니라 반응입니다. 상태마다 바뀌는 것은 하나씩만. 명도, 링, 진행 표시.', items: ['loading-button'] },
      { id: 'menu-icons', name: '메뉴 아이콘의 별명', text: '줄 셋은 햄버거, 세로 점 셋은 케밥, 가로 점 셋은 미트볼. 모양을 음식에 빗댄 비공식 별명이라 글마다 조금씩 다르게 부릅니다. 회의나 AI 요청에서 모양을 정확히 짚을 때 쓰고, 화면에는 별명이 아니라 그 버튼이 하는 일을 접근성 이름(aria-label)으로 붙이세요. 같은 모양이라도 앱마다 여는 것이 달라서, 아이콘만으로는 뜻이 전해지지 않을 수 있어요.', items: ['icon-button'] },
      { id: 'target', name: '보이는 크기와 눌리는 크기', text: '피츠의 법칙대로 작고 먼 목표는 누르기 어렵습니다. 아이콘은 작아도 되지만, 눌리는 영역은 기준만큼 확보하거나 이웃과 충분히 떨어뜨려야 해요.', items: ['touch-target', 'fitts-law'] },
    ],
  },
  {
    id: 'input', group: 'parts', name: '입력', line: '고를 수 있으면 고르게 하고, 라벨은 끝까지 보이게',
    categories: ['입력'], formulas: ['postels-law'], rules: ['forms'],
    leads: [{ html: '폼은 대화입니다. 무엇을 묻는지 계속 보여 주고(라벨), 답이 틀렸으면 알맞은 때에 어떻게 고칠지 말해 줘야(검증) 합니다.' }],
    demos: [
      { id: 'labels', name: '라벨은 위, 왼쪽, 안쪽', text: '라벨을 어디에 두느냐에 따라 눈이 움직이는 길과, 쓰는 동안 질문이 남아 있는지가 갈립니다. 진짜 입력칸이니 직접 써 보세요.', items: ['text-input'] },
      { id: 'validation', name: '언제 틀렸다고 말하나', text: '같은 이메일 칸을 세 시점으로 바꿔 써 보세요. 일부러 틀리게 쓰다가 고쳐 보면 차이가 보입니다.', items: ['inline-error'] },
      { id: 'lenient', name: '받을 때는 너그럽게', text: '포스텔의 법칙은 원래 인터넷 통신 규약의 원칙이지만, 폼에서는 "사람이 쓰는 형식을 시스템이 맞춰 준다"는 뜻이 됩니다. 같은 전화번호를 두 방식으로 받아 보세요.', items: ['postels-law'] },
    ],
  },
  {
    id: 'notice', group: 'parts', name: '알림', line: '이 메시지가 흐름을 끊을 자격이 있나',
    categories: ['알림'],
    leads: [{ html: '알림은 사용자가 하던 일에 끼어듭니다. 얼마나 끼어들지는 메시지의 무게에 맞춰야 해요. 화면 구석에서 지나가는 것부터 모든 걸 멈추게 하는 것까지, 방해 정도 순으로 놓았습니다.' }],
  },
  {
    id: 'nav', group: 'parts', name: '내비게이션', line: '보이는 길이 쓰이는 길',
    categories: ['내비게이션'], rules: ['navigation'],
    leads: [{ html: '내비게이션은 지금 어디 있는지, 어디로 갈 수 있는지를 알려 줍니다. 목적지를 늘 보이게 둘지 메뉴 속에 숨길지, 화면이 넓어지면 어디로 옮길지를 직접 눌러 보고 늘려 봅니다.' }],
    demos: [
      { id: 'hidden-menu', name: '숨기면 한 번 더 누른다', text: '같은 다섯 목적지를 하단 탭 바와 햄버거 메뉴로 각각 둡니다. 몇 번씩 목표를 찾아가 보면 평균 횟수가 쌓여요.', items: ['tab-bar', 'drawer'] },
      { id: 'by-width', name: '화면이 넓어지면 옆으로 옮긴다', text: '그리드 실습과 같은 경계(600 · 840)에서 내비게이션의 모양이 바뀝니다. 목적지는 그대로, 놓이는 자리만 달라져요.', items: ['sidebar'] },
    ],
  },
  {
    id: 'list', group: 'parts', name: '목록 · 표 · 카드', line: '찾을 땐 목록, 견줄 땐 표, 둘러볼 땐 카드',
    categories: ['화면 구성'], rules: ['layout'],
    leads: [{ html: '같은 내용도 목록에 담으면 훑게 되고, 표에 담으면 견주게 되고, 카드에 담으면 둘러보게 됩니다. 접어 두면 화면은 깔끔해지지만 그만큼 덜 보여요. 사용자가 그 화면에서 하려는 일부터 정하고 그릇을 고릅니다. 모달 · 바텀시트는 <a href="{base}topics/notice/">알림</a>, 탭 · 드로어는 <a href="{base}topics/nav/">내비게이션</a>에 있어요.' }],
    demos: [
      { id: 'containers', name: '찾기, 견주기, 둘러보기', text: '할 일을 고르고 보여 주는 방식을 바꿔 보세요. 같은 여섯 상품인데 할 일마다 맞는 그릇이 다릅니다.', items: ['list', 'data-table', 'card'] },
    ],
  },
  {
    id: 'find', group: 'parts', name: '찾기와 거르기', line: '이름을 알면 검색, 모르면 필터',
    categories: ['찾기와 거르기'], rules: ['search'],
    leads: [{ html: '찾을 것의 이름을 아는 사람에게는 검색창 하나면 되지만, 아직 무엇을 원하는지 모르는 사람은 조건을 걸어 가며 무엇이 있는지부터 알아 갑니다. 같은 상품 목록에도 두 길을 다 열어 두고, 어느 쪽이든 지금 몇 개가 남았는지 보여 주세요.' }],
    demos: [
      { id: 'filtering', name: '조건 셋을 거는 동안 몇 번 기다리나', text: '적용 방식과 응답 속도를 바꾼 뒤 색 · 크기 · 배송 조건을 셋쯤 걸어 보세요. 같은 결과에 닿기까지 화면이 몇 번 바뀌고 얼마나 기다리는지가 달라집니다.', items: ['faceted-filters', 'filter-chips', 'applied-filters'] },
    ],
  },
  {
    id: 'wait', group: 'parts', name: '로딩과 빈 상태', line: '걸리는 시간이 표시를 고른다',
    categories: ['로딩', '빈 상태'], formulaTopics: ['속도'], formulas: ['response-time'], rules: ['states'],
    leads: [{ html: '화면이 기다리는 중이거나 보여 줄 것이 없을 때, 사람들은 고장 났는지부터 의심합니다. 기다림은 시간에 맞는 표시로, 빈 화면은 이유와 다음 행동으로 채웁니다.' }],
    demos: [
      { id: 'waiting', name: '걸리는 시간에 맞는 표시', text: '시간을 정하고 표시를 골라 직접 불러와 보세요. 0.3초에 스피너를 띄우면 번쩍이고, 20초에 스피너만 돌리면 멈춘 것 같습니다.', items: ['spinner', 'skeleton', 'progress-bar', 'response-time'] },
      { id: 'indicators', name: '인디케이터 이름 9가지', text: '로딩 막대처럼 보이는 것 9가지에도 각자 이름이 있습니다. 이름을 알면 회의나 AI 요청에서 정확히 짚을 수 있어요. 그리고 기다림을 말하는 것은 절반쯤이고, 나머지는 지금 위치 · 값 · 손짓을 말합니다. 무엇을 말하느냐에 따라 화면 낭독기에 알리는 방법(마크업)도 갈려요.', items: ['stepper', 'progress-ring'] },
      { id: 'empty', name: '왜 비었고, 이제 뭘 하나', text: '같은 "없음"이라도 다 끝낸 것, 아직 시작 안 한 것, 찾는 게 없는 것, 불러오지 못한 것은 전혀 다른 말을 해야 합니다.', items: ['all-done', 'first-use', 'no-results', 'error-state'] },
    ],
  },
  {
    id: 'gesture', group: 'parts', name: '제스처', line: '숨은 손짓은 지름길로만',
    categories: ['제스처'], formulas: ['dragging-alternative'], rules: ['gestures'],
    leads: [{ html: '제스처는 아는 사람에게는 빠르고, 모르는 사람에게는 없는 기능입니다. 화면에 보이지 않으니 누군가는 끝내 찾지 못해요. 그래서 제스처마다 같은 일을 하는 보이는 길을 같이 적었습니다.' }],
    demos: [
      { id: 'row-actions', name: '같은 삭제, 세 가지 길', text: '목록 항목을 밀어서, 길게 눌러서, ⋯ 버튼으로 지워 보세요. 그다음 ⋯ 버튼을 숨기면 어떤 사람이 막히는지 봅니다.', items: ['swipe-to-delete', 'long-press'] },
    ],
  },
  {
    id: 'chart', group: 'parts', name: '그래프', line: '견줄 값일수록 위치와 길이로',
    categories: ['그래프'], formulaTopics: ['그래프'],
    leads: [{ html: '그래프는 꾸밈이 아니라 견주는 도구입니다. 무엇을 견주려는지부터 정하면 종류가 따라와요. 값을 하나씩 읽어야 하면 그래프 대신 <a href="{base}items/data-table/">표</a>를 씁니다.' }],
    demos: [
      { id: 'same-data', name: '같은 숫자, 다른 그림', text: '다섯 값을 막대, 원, 진하기로 바꿔 그려 봅니다. 가장 큰 것과 두 번째를 얼마나 빨리 짚을 수 있는지 견줘 보세요. 막대에서는 축을 0이 아닌 곳에서 시작해 볼 수도 있습니다.', items: ['bar-chart', 'pie-chart', 'heatmap', 'zero-baseline', 'perceptual-ranking'] },
    ],
  },
  {
    id: 'ai', group: 'parts', name: 'AI 화면', line: '기다림을 보여 주고, 근거를 열어 준다',
    categories: ['AI 화면'], rules: ['ai'],
    leads: [{ html: 'AI의 답은 늦게 오고, 가끔 틀립니다. 그래서 AI 화면의 요소는 대부분 두 가지 일을 해요. 기다리는 동안 무슨 일이 일어나는지 보여 주고, 받은 답을 확인하고 고칠 길을 줍니다. 특정 서비스의 화면이 아니라 흔히 쓰이는 요소를 흑백으로 다시 그렸습니다.' }],
    demos: [
      { id: 'chat', name: '같은 답을 다르게 받기', text: '질문을 하나 골라 답을 받아 보세요. 그다음 생각 중 표시, 단계, 스트리밍을 끄고 같은 질문을 다시 보내면 같은 6초가 얼마나 길어지는지 느껴집니다. 답과 출처는 Regula 안의 페이지로 지은 예시예요.', items: ['streaming-response', 'thinking-indicator', 'agent-steps', 'citations'] },
    ],
  },
  {
    id: 'mind', group: 'people', name: '기억과 판단', line: '덜 외우게, 덜 고르게',
    formulas: ['fitts-law', 'hicks-law', 'millers-law', 'jakobs-law', 'teslers-law', 'cognitive-load', 'mental-model', 'active-user', 'recognition-recall', 'progressive-disclosure', 'usability-heuristics'],
    leads: [{ html: '사람이 한 번에 기억하고, 고르고, 익히는 데에는 한계가 있습니다. <a href="{base}references/laws-of-ux/">Laws of UX</a>가 모은 법칙을 원문으로 확인해 옮겼어요. 기다림의 한계는 <a href="{base}items/response-time/">응답 시간 한계</a>에, 형식을 너그럽게 받는 법은 <a href="{base}items/postels-law/">포스텔의 법칙</a>에 있습니다.' }],
  },
  {
    id: 'bias', group: 'people', name: '심리와 다크 패턴', line: '설득은 정보를 주고, 속임은 정보를 숨긴다',
    formulaTopics: ['심리와 편향'], dark: true, rules: ['dark'],
    leads: [
      { sub: '심리와 편향', html: '숫자는 같아도 보여 주는 순서와 말에 따라 다르게 고릅니다. 이 편향들은 화면을 이해하기 쉽게 만드는 데도, 속이는 데도 쓰여요. 항목마다 덧붙인 말이 정직하게 쓰는 선입니다. 심리학 실험 결과는 조건에 따라 크기가 다르고 일부는 재현이 엇갈려, 출처에 연도를 남겨 두었습니다.' },
      { sub: '다크 패턴', html: '사용자를 속여 원하지 않는 결정을 하게 만드는 화면입니다. 쓰는 법이 아니라 알아보고 피하는 법을 모았어요. 이름은 Harry Brignull의 분류(deceptive.design)를 따랐고, 옛 이름이 더 알려진 것은 괄호에 같이 적었습니다. 예시 화면과 금액은 Regula가 지은 것입니다.' },
    ],
    demos: [
      { id: 'framing-lab', name: '같은 사실, 다른 말', text: '상품도 가격도 만족률도 그대로 두고, 보여 주는 방식만 바꿔 봅니다. 어느 쪽이 더 끌리는지, 그리고 어디서부터 속임이 되는지 보세요. (앵커링 · 프레이밍 · 손실 회피)', items: ['anchoring', 'framing', 'loss-aversion'] },
      { id: 'choices', name: '많을수록 못 고른다', text: '요금제 수를 늘려 보세요. 견줄 것이 늘수록 결정에 드는 정보량이 늘고, 추천 하나가 그 짐을 덜어 줍니다. 그만큼 추천은 책임이 커요. (선택 과부하 · 기본값 효과)', items: ['choice-overload', 'default-effect', 'hicks-law'] },
      { id: 'coupons', name: '가까워 보이면 서두른다', text: '2006년 카페 쿠폰 실험을 그대로 옮겼습니다. 사야 할 잔 수는 같고, 출발선만 달라요. 한 잔씩 사면서 두 쿠폰이 얼마나 차 보이는지 견줘 보세요. (목표 경사)', items: ['goal-gradient'] },
      { id: 'dark-checkout', name: '결제 화면 하나에 여섯 가지 속임', text: '흔한 결제 화면에 속임 여섯 가지가 켜져 있습니다. 하나씩 꺼 보면서 보이는 가격과 실제로 내는 돈, 모르고 하게 되는 동의가 어떻게 달라지는지 보세요.', items: ['hidden-costs', 'sneaking', 'preselection', 'fake-urgency', 'hidden-subscription', 'confirmshaming'] },
    ],
  },
  {
    id: 'access', group: 'people', name: '접근성', line: '마우스 없이, 보지 않고도 쓰게',
    categories: ['키보드와 구조'], formulas: ['focus-visible', 'focus-not-obscured', 'focus-order', 'text-alternative', 'status-message'], rules: ['keyboard'],
    leads: [{ html: '손이 떨리는 사람, 키보드로만 움직이는 사람, 화면을 크게 키워 보는 사람, 화면 낭독기로 듣는 사람도 같은 화면을 씁니다. 여기 장치들은 대부분 눈에 잘 안 보여서, 빠뜨려도 마우스로 확인할 때는 티가 나지 않아요. 기준은 <a href="{base}references/wcag-22/">WCAG 2.2</a>의 성공 기준 번호와 수준(A · AA · AAA)으로 적었고, 보통 AA까지를 목표로 삼습니다. 모달 자체를 언제 쓸지는 <a href="{base}items/modal/">모달</a>에 있어요.' }],
    demos: [
      { id: 'tab-count', name: '본문 첫 버튼까지 몇 번 누르나', text: '건너뛰기 링크와 서식 도구의 이동 방식을 바꿔 보세요. 같은 페이지인데 "주문하기"까지 눌러야 하는 키의 수가 13번에서 3번까지 달라집니다.', items: ['skip-link', 'arrow-keys'] },
      { id: 'focus', name: '포커스는 키보드 사용자의 커서다', text: '포커스 표시는 지금 어디에 있는지, 포커스 순서는 다음에 어디로 갈지를 알려 줍니다. 둘 중 하나만 무너져도 폼 하나를 채우기가 어려워져요.', items: ['focus-visible', 'focus-order'] },
    ],
  },
  {
    id: 'words', group: 'people', name: '문구', line: '확인 말고 동사, 판정 말고 안내',
    formulaTopics: ['문구'], rules: ['writing'],
    leads: [{ html: '컴포넌트를 잘 골라도 그 안의 말이 막혀 있으면 사람은 멈춥니다. 오류 문구는 다음에 할 일을, 버튼 문구는 누르면 일어날 일을 말하게 고쳐 봅니다. 예시 문장은 Regula가 지은 것이에요.' }],
    demos: [
      { id: 'error-copy', name: '오류 문구를 사람의 말로', text: '상황을 하나 고르고 기준을 하나씩 켜 보세요. 네 가지를 다 켜면 같은 오류가 막다른 길이 아니라 안내가 됩니다.', items: ['error-text'] },
      { id: 'button-copy', name: '버튼 문구는 동사로', text: '확인 다이얼로그는 대개 버튼만 읽힙니다. 버튼 문구를 바꿔 가며 본문 없이도 결과를 알 수 있는지 보세요.', items: ['button-verb'] },
    ],
  },
  {
    id: 'good', group: 'people', name: '좋은 디자인', line: '덜, 그러나 더 낫게',
    formulaTopics: ['좋은 디자인'],
    leads: [{ html: 'Dieter Rams가 Braun에서 일하며 1970년대 후반부터 정리한 좋은 디자인의 10원칙입니다. 숫자로 잴 수는 없어서, 원칙마다 화면을 앞에 두고 물을 수 있는 질문 하나로 바꿨어요. 질문은 원문이 아니라 Regula의 해석입니다.' }],
    demos: [
      { id: 'less', name: '장식을 빼도 남는 것', text: '열 번째 원칙이 나머지를 묶습니다. 카드 하나에 흔히 붙는 장식 여덟 가지를 켜고 끄며, 무엇이 위계를 실제로 만들고 있었는지 확인해 봅니다.', items: ['rams-10-less', 'rams-05-unobtrusive'] },
      { id: 'checklist', name: '지금 만드는 화면에 물어보기', text: '화면 하나를 정해 두고 질문마다 "예"라고 답할 수 있으면 체크합니다. 체크는 이 브라우저에만 남아요.' },
    ],
  },
];

export const topicById = (id: string) => {
  const t = topics.find((x) => x.id === id);
  if (!t) throw new Error(`없는 주제: ${id}`);
  return t;
};
// 규칙 표가 놓인 곳. 디자인 파일 만들기의 표만 도구 페이지에 있다.
export function rulePlace(key: string): { name: string; path: string } {
  if (key === 'builder') return { name: '디자인 파일 만들기', path: 'builder/' };
  const t = topics.find((x) => x.rules?.includes(key));
  if (!t) throw new Error(`규칙 표 "${key}"가 어느 주제에도 없음 — src/lib/topics.ts의 rules에 넣어 주세요`);
  return { name: t.name, path: `topics/${t.id}/` };
}

export const demoOf = (id: string) => {
  const d = topics.flatMap((t) => t.demos ?? []).find((x) => x.id === id);
  if (!d) throw new Error(`없는 실습: ${id} — src/lib/topics.ts의 demos에 이름과 설명을 적어 주세요`);
  return d;
};
// 설명 글의 {base}를 실제 주소로
export const withBase = (html: string) => html.replaceAll('{base}', href());
