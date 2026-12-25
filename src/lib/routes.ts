// 옛 주소(v0.9까지) → 새 주소. src/pages/[...old].astro가 이 표로 넘겨 주는 페이지를 만든다.
// 항목까지 가리키던 주소(#f-contrast, #p-toast, #d-roach-motel)는 그 항목 페이지로, 나머지 #은 그대로 붙여 넘긴다.
// v1.0에서 다른 항목으로 합치거나 뺀 항목. 가까운 곳으로 넘긴다
export const merged: Record<string, string> = {
  'streaming-text': 'items/streaming-response/', 'aerial-perspective': 'items/cast-shadow/', 'scale-by-comparison': 'items/size-hierarchy/',
  'implied-motion': 'items/rhythm/', 'ratio-proportion-scale': 'items/image-ratio/',
};

export const moved: Record<string, string> = {
  'principles/': '', 'principles/spacing/': 'topics/space/', 'principles/typography/': 'topics/type/', 'principles/color/': 'topics/color/',
  'principles/gestalt/': 'topics/form/', 'principles/composition/': 'topics/form/', 'principles/grid/': 'topics/space/', 'principles/usability/': 'topics/access/',
  'principles/psychology/': 'topics/bias/', 'principles/motion/': 'topics/motion/', 'principles/styles/': 'topics/style/', 'principles/rams/': 'topics/good/',
  'patterns/': '', 'patterns/feedback/': 'topics/notice/', 'patterns/buttons/': 'topics/button/', 'patterns/forms/': 'topics/input/',
  'patterns/navigation/': 'topics/nav/', 'patterns/states/': 'topics/wait/', 'patterns/gestures/': 'topics/gesture/', 'patterns/layout/': 'topics/list/',
  'patterns/search/': 'topics/find/', 'patterns/keyboard/': 'topics/access/', 'patterns/ai/': 'topics/ai/', 'patterns/dark/': 'topics/bias/', 'patterns/writing/': 'topics/words/',
  'colors/': 'topics/color/', 'references/': 'library/', 'design-md/': 'library/?kind=site', 'templates/': 'screens/',
  'search/': '', 'sitemap/': '',
};
