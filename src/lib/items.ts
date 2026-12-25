// 항목: 공식 · 패턴 · 다크 패턴. 저마다 자기 주소(/items/<slug>/)를 갖고, 정확히 한 주제에 속한다.
import { getCollection, type CollectionEntry } from 'astro:content';
import { patternGroups } from './site';
import { topics, type Topic } from './topics';
import { href } from './url';

type Base = { id: string; ref: string; topic: Topic; name: string; en?: string; blurb: string; sub: string; url: string; source: string; refs: string[]; entry: CollectionEntry<'formulas' | 'patterns' | 'darkpatterns'> };
export type Item =
  | (Base & { kind: 'formula'; data: CollectionEntry<'formulas'>['data'] })
  | (Base & { kind: 'pattern'; data: CollectionEntry<'patterns'>['data']; level: number })
  | (Base & { kind: 'dark'; data: CollectionEntry<'darkpatterns'>['data'] });

export const itemPath = (id: string) => `items/${id}/`;
const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

let cache: Item[] | null = null;
export async function allItems(): Promise<Item[]> {
  if (cache) return cache;
  const [formulas, patterns, darks] = await Promise.all([getCollection('formulas'), getCollection('patterns'), getCollection('darkpatterns')]);
  const out: Item[] = [];
  const home = new Map<string, string>();
  const put = (it: Item) => {
    const at = home.get(it.id);
    if (at) throw new Error(`항목 "${it.id}"이 두 번 나옴: ${at}, ${it.topic.name}. 한 주제에만 두고, 파일 이름은 공식 · 패턴 · 다크 패턴을 통틀어 겹치지 않게 해 주세요(src/lib/topics.ts)`);
    home.set(it.id, it.topic.name);
    out.push(it);
  };
  for (const topic of topics) {
    const common = (id: string) => ({ id, topic, url: href(itemPath(id)) });
    // 묶음(topic) 순서대로, 하나씩 데려온 공식은 뒤에
    const rank = (f: (typeof formulas)[number]) => { const i = topic.formulaTopics?.indexOf(f.data.topic) ?? -1; return i < 0 ? 99 : i; };
    const F = formulas.filter((f) => rank(f) < 99 || topic.formulas?.includes(f.id)).sort((a, b) => rank(a) - rank(b) || byOrder(a, b));
    for (const id of topic.formulas ?? []) if (!formulas.some((f) => f.id === id)) throw new Error(`주제 ${topic.name}: 없는 공식 "${id}"`);
    const P = (topic.categories ?? []).flatMap((c) => {
      const g = patternGroups.find((x) => x.name === c);
      if (!g?.level) throw new Error(`주제 ${topic.name}: 없는 카테고리 "${c}"`);
      return patterns.filter((p) => p.data.category === c).map((p) => ({ p, level: p.data[g.level!] ?? 0 })).sort((a, b) => a.level - b.level);
    });
    for (const { p, level } of P) put({ ...common(p.id.split('/').pop()!), kind: 'pattern', ref: `patterns/${p.id}`, name: p.data.name, en: p.data.en, blurb: p.data.use_when, sub: p.data.category, source: p.data.source, refs: p.data.refs, entry: p, data: p.data, level });
    for (const f of F) put({ ...common(f.id), kind: 'formula', ref: `formulas/${f.id}`, name: f.data.name, blurb: f.data.meaning, sub: f.data.topic, source: f.data.source, refs: f.data.refs, entry: f, data: f.data });
    if (topic.dark) for (const d of [...darks].sort(byOrder)) put({ ...common(d.id), kind: 'dark', ref: `darkpatterns/${d.id}`, name: d.data.name, en: d.data.en, blurb: d.data.trick, sub: '다크 패턴', source: d.data.source, refs: d.data.refs, entry: d, data: d.data });
  }
  const lost = [...formulas, ...patterns, ...darks].map((x) => x.id.split('/').pop()!).filter((id) => !home.has(id));
  if (lost.length) throw new Error(`어느 주제에도 없는 항목: ${lost.join(', ')} — src/lib/topics.ts에 자리를 정해 주세요`);
  // 이름과 한 줄만 있는 항목은 도움이 안 된다. 예시 화면과 자세한 설명(본문)이 빠졌으면 빌드를 멈춘다
  const thin = out.filter((i) => !i.data.examples.length || (i.entry.body ?? '').trim().length < 200).map((i) => i.id);
  if (thin.length) throw new Error(`예시 화면(examples)이나 설명(본문)이 모자란 항목 ${thin.length}개: ${thin.join(', ')} — 쓰는 법은 CLAUDE.md의 "항목 쓰기"`);
  cache = out;
  return out;
}

export const itemsOf = async (topicId: string) => (await allItems()).filter((i) => i.topic.id === topicId);
export async function item(id: string) {
  const it = (await allItems()).find((x) => x.id === id);
  if (!it) throw new Error(`없는 항목: ${id}`);
  return it;
}

// ── 연결 ──────────────────────────────────────────────
// 헷갈리는 짝: "이름: 차이" 꼴이고 그 이름의 패턴이 있으면 나란히 놓을 수 있다
export async function rivalOf(it: Item) {
  if (it.kind !== 'pattern') return null;
  const m = it.data.confused_with.match(/^\s*(.+?)\s*(?:\([^)]*\))?\s*:\s*([\s\S]+)$/);
  const all = (await allItems()).filter((x) => x.kind === 'pattern' && x.id !== it.id && x.name === m?.[1]);
  // 이름이 같은 패턴이 둘이면(내비게이션의 탭 · 제스처의 탭) 같은 카테고리 것
  const other = all.find((x) => x.sub === it.sub) ?? all[0];
  return { other: other as Extract<Item, { kind: 'pattern' }> | undefined, text: other ? m![2] : it.data.confused_with };
}

// 이어서 볼 것: 적어 둔 관계(다크 패턴의 bias)를 먼저, 그다음 글에 이름이 나온 항목. 양쪽으로 잇는다.
let web: Map<string, Set<string>> | null = null;
export async function relatedTo(id: string, max = 12) {
  const items = await allItems();
  if (!web) {
    const m = (web = new Map(items.map((i) => [i.id, new Set<string>()])));
    const join = (a: string, b: string) => { if (a !== b && m.has(a) && m.has(b)) { m.get(a)!.add(b); m.get(b)!.add(a); } };
    for (const i of items) if (i.kind === 'dark') for (const b of i.data.bias) join(i.id, b);
    // 두 글자 이름(탭 · 표 · 정렬)은 다른 뜻으로도 쓰여 글에서 찾지 않는다
    const named = items.filter((i) => i.name.length >= 3);
    const text = (i: Item) => (i.kind === 'formula' ? [i.data.meaning, i.data.web, i.data.note] : i.kind === 'pattern' ? [i.data.use_when, i.data.avoid_when, i.data.confused_with] : [i.data.trick, i.data.honest]).filter(Boolean).join(' ');
    for (const a of items) { const t = text(a); for (const b of named) if (t.includes(b.name)) join(a.id, b.id); }
  }
  return [...web.get(id)!].map((x) => items.find((i) => i.id === x)!).slice(0, max);
}

// 화면(페이지 양식) ↔ 항목. 화면의 uses에 적은 항목만 잇는다.
export async function screens() {
  const all = (await getCollection('templates', (t) => t.data.kind === '페이지 양식')).sort(byOrder);
  const ids = new Set((await allItems()).map((i) => i.id));
  for (const s of all) for (const u of s.data.uses) if (!ids.has(u)) throw new Error(`화면 ${s.id}: uses에 없는 항목 "${u}"`);
  return all;
}

// ── 기록(notes)의 about ────────────────────────────────
export type Linked = { ref: string; name: string; url: string };
let refs: Map<string, Linked> | null = null;
export async function resolve(ref: string): Promise<Linked> {
  if (!refs) {
    const [references, fonts] = await Promise.all([getCollection('references'), getCollection('fonts')]);
    refs = new Map((await allItems()).map((i) => [i.ref, { ref: i.ref, name: i.name, url: i.url }]));
    for (const r of references) refs.set(`references/${r.id}`, { ref: `references/${r.id}`, name: r.data.title, url: href(`references/${r.id}/`) });
    for (const f of fonts) refs.set(`fonts/${f.id}`, { ref: `fonts/${f.id}`, name: f.data.name, url: href(`topics/type/#font-${f.id}`) });
  }
  const it = refs.get(ref);
  if (!it) throw new Error(`출처 기록: 없는 항목 "${ref}" — formulas/<id>, patterns/<카테고리>/<id> 같은 꼴인지 확인하세요(src/lib/items.ts)`);
  return it;
}

let notesCache: CollectionEntry<'notes'>[] | null = null;
export async function allNotes() {
  notesCache ??= (await getCollection('notes')).sort((a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));
  return notesCache;
}
// 이 항목을 가리키는 기록 (최신 순)
export async function notesFor(ref: string) {
  return (await allNotes()).filter((n) => n.data.about.includes(ref));
}
