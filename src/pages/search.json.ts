// 찾기 색인. 찾기 창과 홈의 색인 거르기가 함께 쓴다(src/lib/find.ts). 가져온 원문은 전체가 아니라 제목 · 설명 · 소제목 · 기준 문장만.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import type { Entry } from '../lib/find';
import { allItems, screens } from '../lib/items';
import { rulePlace, topics } from '../lib/topics';
import { ruleId, ruleTables } from '../lib/rules';
import { loadDesignMd } from '../lib/designmd';
import { wcagAnchor } from '../lib/cite';
import { href } from '../lib/url';
import wcag from '../imported/w3c/wcag22.json';
import govuk from '../imported/govuk/pages.json';
import carbon from '../imported/docs/carbon.json';
import primer from '../imported/docs/primer.json';

const hay = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(' ');
const plain = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/&[a-z]+;|&#\d+;/gi, ' ').replace(/\s+/g, ' ').trim();
const headings = (html: string) => [...html.matchAll(/<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/g)].map((m) => plain(m[1]));

export const GET: APIRoute = async () => {
  const [refs, templates, palettes, fonts, combos, notes] = await Promise.all([
    getCollection('references'), getCollection('templates', (t) => t.data.kind === '디자인 시스템'), getCollection('palettes'), getCollection('fonts'), getCollection('combos'), getCollection('notes'),
  ]);
  const out: Entry[] = [
    ...topics.map((t) => ({ g: '주제', n: t.name, d: t.line, h: href(`topics/${t.id}/`), t: hay(...(t.demos ?? []).map((d) => d.name)) })),
    ...(await allItems()).map((i) => ({
      g: '항목', n: i.name, e: hay(i.en, i.kind === 'formula' ? i.data.equation : '', i.sub, i.topic.name), d: i.blurb, h: i.url, tag: i.topic.name, id: i.id,
      t: hay(i.source, ...(i.kind === 'pattern' ? [i.data.avoid_when, i.data.confused_with, i.data.fits] : i.kind === 'formula' ? [i.data.web, i.data.note] : [i.data.honest])),
    })),
    ...(await screens()).map((s) => ({ g: '화면', n: s.data.name, d: s.data.concept, h: href(`screens/${s.id}/`), t: hay(...s.data.rules.map((r) => r.text)) })),
    ...topics.flatMap((t) => (t.demos ?? []).map((d) => ({ g: '실습', n: d.name, d: t.name, h: href(`topics/${t.id}/#demo-${d.id}`), tag: t.name }))),
    { g: '도구', n: '디자인 파일 만들기', e: 'DESIGN.md tokens.json builder', d: '서체 · 모서리 · 효과 · 색 · 간격 · 움직임을 골라 DESIGN.md로 내려받기', h: href('builder/'), t: '에이전트 다운로드 zip 미리보기 border-radius 그림자 스타일 프리셋' },
    { g: '도구', n: '타입 스케일', d: '기본 크기와 비율로 글자 크기 단계 만들기', h: href('tools/#tool-type') },
    { g: '도구', n: '명도 대비', d: '글자색과 바탕색의 WCAG 대비 재기', h: href('tools/#tool-contrast') },
    { g: '도구', n: '간격 스케일', d: '기본 단위로 간격 단계 만들기', h: href('tools/#tool-space') },
    { g: '도구', n: '색상환 배색', d: '색상환에서 각도로 색 고르기', h: href('tools/#tool-wheel') },
    ...ruleTables.flatMap((r) => { const at = rulePlace(r.key); return r.rules.map((x, i) => ({ g: '규칙', n: x.rule, d: x.src, h: href(`${at.path}#${ruleId(r.key, i)}`), tag: at.name })); }),
    ...refs.map((r) => ({ g: '자료', n: r.data.title, e: r.data.author, d: r.data.summary, h: href(`references/${r.id}/`), tag: r.data.group })),
    ...templates.map((t) => ({ g: '자료', n: t.data.name, d: t.data.concept, h: href(`systems/${t.id}/`), tag: '디자인 시스템', t: hay(...t.data.signatures) })),
    ...fonts.map((f) => ({ g: '자료', n: f.data.name, e: f.data.family, d: f.data.traits, h: href(`topics/type/#font-${f.id}`), tag: '서체', t: hay(f.data.kind, f.data.maker, '서체 폰트') })),
    ...palettes.map((p) => ({ g: '자료', n: p.data.name, d: p.data.summary, h: href(`palettes/${p.id}/`), tag: '색 견본', t: hay('팔레트 컬러', p.data.maker, p.data.license) })),
    ...loadDesignMd().map((s) => ({ g: '자료', n: s.name, d: s.blurb, h: href(`design-md/${s.slug}/`), tag: 'DESIGN.md', t: hay(s.category, ...s.fonts) })),
    ...combos.map((c) => ({ g: '색 조합', n: c.data.name, d: hay([...c.data.mood, ...c.data.use].join(' · '), c.data.note), h: href(`topics/color/#combo-${c.id}`), tag: c.data.group ?? 'Regula 양식', t: hay('배색 팔레트', ...c.data.light.map((x) => x.hex)) })),
    ...wcag.principles.flatMap((p) => p.guidelines.flatMap((g) => g.criteria.map((c) => ({
      g: '원문', n: `${c.num} ${c.handle}`, d: `${c.level || '삭제됨'} · ${g.num} ${g.handle}`, h: href(`references/wcag-22/#${wcagAnchor(c.num)}`), tag: 'WCAG 2.2', t: plain(c.html).slice(0, 400),
    })))),
    ...govuk.pages.map((p) => ({ g: '원문', n: p.title, d: p.description, h: href(`references/gov-uk/#${p.id}`), tag: 'GOV.UK', t: hay(...p.aliases.filter((a) => !a.includes(':')), ...headings(p.html)) })),
    ...[{ doc: carbon, ref: 'ibm-carbon' }, { doc: primer, ref: 'github-primer' }].flatMap(({ doc, ref }) => doc.pages.map((p) => ({ g: '원문', n: p.title, d: p.description, h: href(`references/${ref}/#${p.id}`), tag: doc.cite, t: hay(...headings(p.html)) }))),
    ...notes.map((n) => ({ g: '출처 기록', n: n.data.title, d: hay(n.data.date, n.data.seen_at), h: href(`notes/#n-${n.id}`), tag: n.data.kind, t: (n.body ?? '').slice(0, 300) })),
  ];
  return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
