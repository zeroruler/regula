// 여러 조각을 한 번에 하나씩 보이는 단추 줄. <div data-tabs> 안의 [data-tab="<id>"] 단추가 같은 id의 조각을 연다.
// 스크립트가 없으면 조각이 모두 펼쳐져 있다. 주소의 #이 숨은 조각(또는 그 안)을 가리키면 그 조각을 연다.
export function startTabs(root: HTMLElement) {
  const btns = [...root.querySelectorAll<HTMLElement>('button[data-tab]')];
  const panes = btns.map((b) => document.getElementById(b.dataset.tab!)!);
  const show = (i: number) => {
    btns.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    panes.forEach((p, n) => (p.hidden = n !== i));
  };
  const follow = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const i = panes.findIndex((p) => p.id === id || (id && p.querySelector(`#${CSS.escape(id)}`)));
    if (i >= 0) { show(i); document.getElementById(id)!.scrollIntoView(); }
    return i >= 0;
  };
  root.classList.add('is-tabbed');
  btns.forEach((b, i) => b.addEventListener('click', () => { show(i); history.replaceState(null, '', `#${panes[i].id}`); }));
  if (!follow()) show(0);
  addEventListener('hashchange', follow);
}
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach(startTabs);
