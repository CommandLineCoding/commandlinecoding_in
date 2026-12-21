/**
 * Progressive enhancement for filter chips and the sort menu.
 * Every item is already in the HTML. This script only shows, hides and reorders them.
 */

type Group = HTMLElement;

function applyFilter(group: Group, key: string) {
  const items = [...group.querySelectorAll<HTMLElement>('[data-item]')];
  const limitToFeatured = group.hasAttribute('data-limit-featured') && key === 'all';
  let shown = 0;

  for (const item of items) {
    const tags = (item.dataset.tags ?? '').split(' ').filter(Boolean);
    const matches = key === 'all' || tags.includes(key);
    const visible = matches && (!limitToFeatured || item.hasAttribute('data-featured'));
    item.hidden = !visible;
    if (visible) shown += 1;
  }

  group.querySelector<HTMLElement>('[data-empty]')?.toggleAttribute('hidden', shown > 0);

  const status = group.querySelector<HTMLElement>('[data-status]');
  if (status) status.textContent = shown === 1 ? '1 item shown' : `${shown} items shown`;

  for (const chip of group.querySelectorAll<HTMLButtonElement>('[data-filter]')) {
    chip.setAttribute('aria-pressed', String(chip.dataset.filter === key));
  }
}

function applySort(group: Group, mode: string) {
  const list = group.querySelector<HTMLElement>('[data-sortable]');
  if (!list) return;
  const items = [...list.querySelectorAll<HTMLElement>(':scope > [data-item]')];
  const pinned = list.querySelector<HTMLElement>(':scope > [data-pin-last]');

  const num = (el: HTMLElement, name: string) => Number(el.dataset[name] ?? 0);
  items.sort((a, b) => {
    if (mode === 'newest') return num(b, 'since') - num(a, 'since') || num(b, 'prs') - num(a, 'prs');
    if (mode === 'name') return (a.dataset.name ?? '').localeCompare(b.dataset.name ?? '');
    return num(b, 'prs') - num(a, 'prs') || (a.dataset.name ?? '').localeCompare(b.dataset.name ?? '');
  });

  for (const item of items) list.append(item);
  if (pinned) list.append(pinned);
}

for (const group of document.querySelectorAll<Group>('[data-filter-group]')) {
  group.querySelector<HTMLElement>('[data-filter-bar]')?.removeAttribute('hidden');
  group.querySelector<HTMLElement>('[data-sort-wrap]')?.removeAttribute('hidden');

  group.addEventListener('click', (event) => {
    const chip = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-filter]');
    if (chip?.dataset.filter) applyFilter(group, chip.dataset.filter);
  });

  group.querySelector<HTMLSelectElement>('[data-sort]')?.addEventListener('change', (event) => {
    applySort(group, (event.target as HTMLSelectElement).value);
  });
}
