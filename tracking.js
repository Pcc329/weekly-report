/* Shared tracking parser and views. Plain script; also usable from Node. */
(function () {
  'use strict';
  const DAY = 86400000;
  function text(value) {
    return String(value || '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').trim();
  }
  function escape(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  }
  function taipeiDate(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit'}).formatToParts(date);
    const get = type => parts.find(p => p.type === type).value;
    return get('year') + '-' + get('month') + '-' + get('day');
  }
  function stamp(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
    const [y, m, d] = value.split('-').map(Number);
    const n = Date.UTC(y, m - 1, d);
    return new Date(n).toISOString().slice(0, 10) === value ? n : null;
  }
  function parse(markdown, today = new Date()) {
    const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
    const start = lines.findIndex(line => /^##\s+待追蹤事項\s*$/.test(line));
    const items = [];
    let skipped = 0, priority = '', stage = '', headers = null;
    const now = stamp(typeof today === 'string' ? today : taipeiDate(today));
    if (now === null) throw new Error('Invalid today');
    const monday = now - ((new Date(now).getUTCDay() + 6) % 7) * DAY;
    const cells = line => line.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map(s => text(s.replace(/\\\|/g, '|')));
    for (let i = start + 1; start >= 0 && i < lines.length; i++) {
      const line = lines[i];
      if (/^#{1,2}\s/.test(line)) break;
      const heading = line.match(/^###\s+(P[012])\b(.*)$/);
      if (heading) { priority = heading[1]; stage = text(heading[2]); headers = null; continue; }
      if (!/^\s*\|/.test(line)) { headers = null; continue; }
      const values = cells(line);
      if (i + 1 < lines.length && /^\s*\|/.test(lines[i + 1]) && cells(lines[i + 1]).every(s => /^:?-{3,}:?$/.test(s))) {
        headers = values.includes('項目') && values.includes('狀態') ? values : null;
        i++;
        continue;
      }
      if (!headers || values.length !== headers.length) { skipped++; continue; }
      const row = Object.fromEntries(headers.map((key, n) => [key, values[n]]));
      if (!row['項目']) { skipped++; continue; }
      if (/^~~(?:(?!~~).)+~~$/.test(row['項目'])) continue;
      const updated = row['更新日'] || row['預計時間'];
      const updatedStamp = stamp(updated);
      const days = updatedStamp === null ? null : (now - updatedStamp) / DAY;
      items.push({name: row['項目'], category: row['分類'] === '—' ? '' : row['分類'] || '',
        executor: row['執行人'] || '', waiting: row['等誰'] || row['決策人'] || '',
        updated: updatedStamp === null ? null : updated, status: row['狀態'], priority, stage,
        days, stale: days !== null && days >= 14, thisWeek: updatedStamp !== null && updatedStamp >= monday});
    }
    return {items, skipped};
  }
  function counts(items) {
    const p1 = items.filter(i => i.priority === 'P1');
    const active = items.filter(i => ['P0', 'P1'].includes(i.priority));
    return {p0: items.filter(i => i.priority === 'P0').length, p1: p1.length,
      p2: items.filter(i => i.priority === 'P2').length,
      decide: p1.filter(i => i.stage === '需要決策').length,
      close: p1.filter(i => i.stage === '可結案').length,
      stale: active.filter(i => i.stale).length, week: active.filter(i => i.thisWeek).length};
  }
  function matchesView(item, view) {
    if (view === 'all') return item.priority === 'P1';
    if (view === 'decide') return item.priority === 'P1' && item.stage === '需要決策';
    if (view === 'close') return item.priority === 'P1' && item.stage === '可結案';
    if (view === 'stale' || view === 'week') return ['P0', 'P1'].includes(item.priority) && (view === 'stale' ? item.stale : item.thisWeek);
    return true;
  }
  function renderItem(item, compact = false) {
    const e = escape;
    return '<article class="wr-item' + (compact ? ' wr-compact' : '') + '"><div><strong>' + e(item.name) + '</strong>' +
      (compact ? '' : '<div class="wr-meta">' + [item.category, item.executor, item.updated && item.updated.slice(5).replace('-', '/')].filter(Boolean).map(e).join(' · ') + '</div>' +
        '<div class="wr-badges">' + (item.waiting && item.waiting !== '—' ? '<span class="wr-wait">等 ' + e(item.waiting) + '</span>' : '') +
        (item.stale ? '<span class="wr-stale">' + item.days + ' 天沒更新</span>' : '') + '</div>') +
      '</div><div class="wr-status">' + e(item.status) + '</div></article>';
  }
  function renderFull(container, data, initialView = '') {
    const {items, skipped} = data, c = counts(items);
    let view = ['decide', 'stale', 'week', 'close'].includes(initialView) ? initialView : '', category = '', query = '';
    const p0 = items.filter(i => i.priority === 'P0');
    container.innerHTML = (p0.length ? '<section class="wr-urgent"><h3>P0 · 緊急 ' + p0.length + ' 筆</h3>' + p0.map(i => renderItem(i)).join('') + '</section>' : '') +
      '<div class="wr-views" role="group" aria-label="待追蹤檢視">' +
      [['all', '全部 P1', c.p1, c.p0 ? 'P0 ' + c.p0 + ' 筆' : 'P0 目前沒有'], ['decide', '需要決策', c.decide, '等待確認與拍板'], ['stale', '超過兩週沒更新', c.stale, 'P0＋P1'], ['week', '本週有動', c.week, 'P0＋P1']].map(([key,label,count,sub]) =>
        '<button type="button" class="wr-view" data-view="' + key + '" aria-pressed="false"><span>' + label + '</span><strong>' + count + '</strong><small>' + sub + '</small></button>').join('') + '</div>' +
      '<label class="wr-search-label" for="tracking-search">搜尋待追蹤事項</label><input id="tracking-search" type="search" placeholder="搜尋項目、狀態、執行人、等誰、分類">' +
      '<div class="wr-categories" role="group" aria-label="依分類篩選"></div><div class="wr-results" aria-live="polite"></div>' +
      (skipped ? '<p class="wr-meta">有 ' + skipped + ' 筆格式無法辨識</p>' : '');
    const result = container.querySelector('.wr-results'), filters = container.querySelector('.wr-categories');
    const openState = new Map();
    function apply() {
      const searching = query.trim().toLocaleLowerCase();
      const base = items.filter(i => matchesView(i, view) && (!searching || [i.name,i.status,i.executor,i.waiting,i.category].some(v => v.toLocaleLowerCase().includes(searching))));
      const cats = [...new Set(items.map(i => i.category).filter(Boolean))];
      filters.replaceChildren();
      [['', '全部'], ...cats.map(cat => [cat, cat])].forEach(([key, label]) => {
        const button = document.createElement('button'); button.type = 'button';
        button.textContent = label + ' ' + base.filter(i => !key || i.category === key).length;
        button.setAttribute('aria-pressed', String(category === key));
        button.addEventListener('click', () => { category = key; apply(); }); filters.append(button);
      });
      container.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(view === b.dataset.view)));
      const filtered = base.filter(i => !category || i.category === category), active = Boolean(view || searching || category);
      const groups = [['P0', '', 'P0'], ['P1', '需要決策', 'P1 需要決策'], ['P1', '進行中', 'P1 進行中'], ['P1', '可結案', 'P1 可結案'], ['P1', '', 'P1'], ['P2', null, 'P2']];
      result.replaceChildren();
      groups.forEach(([priority, stage, label]) => {
        let entries = filtered.filter(i => i.priority === priority && (stage === null || i.stage === stage || (stage === '' && priority === 'P1' && !['需要決策','進行中','可結案'].includes(i.stage))));
        if (!entries.length) return;
        if (stage === '進行中') entries = entries.slice().sort((a,b) => (b.updated || '').localeCompare(a.updated || ''));
        const group = document.createElement('details'); group.className = 'wr-group'; group.dataset.group = label;
        group.open = active || (openState.has(label) ? openState.get(label) : priority === 'P0' || priority === 'P1' && stage !== '可結案');
        group.innerHTML = '<summary>' + label + '<span>' + entries.length + ' 項</span></summary>' + entries.map(i => renderItem(i, priority === 'P2')).join('') +
          (stage === '可結案' ? '<p class="wr-note">週五確認後移到 <code>status/待追蹤事項_已完成.md</code>；長期提醒改放行事曆。</p>' : '');
        group.addEventListener('toggle', () => { if (!active) openState.set(label, group.open); }); result.append(group);
      });
      if (!filtered.length) result.innerHTML = '<p class="wr-note">沒有符合的項目，試試清除搜尋或改選「全部」</p>';
    }
    container.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => {
      view = view === button.dataset.view ? '' : button.dataset.view;
      const url = new URL(location.href); if (view) url.searchParams.set('view', view); else url.searchParams.delete('view');
      history.replaceState(null, '', url); apply();
    }));
    container.querySelector('input').addEventListener('input', event => { query = event.target.value; apply(); });
    apply();
  }
  function renderSummary(container, {items, skipped}) {
    const c = counts(items), waiting = new Map();
    items.filter(i => i.priority === 'P1' && i.stage === '需要決策' && i.waiting && i.waiting !== '—').forEach(i => waiting.set(i.waiting, (waiting.get(i.waiting) || 0) + 1));
    const waitingText = [...waiting].map(([who,n]) => who + ' ' + n).join(' · ');
    const week = items.filter(i => ['P0','P1'].includes(i.priority) && i.thisWeek).sort((a,b) => b.updated.localeCompare(a.updated)).slice(0,5);
    container.innerHTML = '<div class="wr-summary-grid">' + [['decide','需要決策',c.decide, waitingText ? '等' + waitingText : '目前沒有等待決策'],['stale','超過兩週沒更新',c.stale,'P0＋P1'],['close','可結案',c.close,'週五確認後歸檔']].map(([view,label,n,sub]) =>
      '<a class="wr-view" href="statusUpdate.html?view=' + view + '"><span>' + label + '</span><strong>' + n + '</strong><small>' + escape(sub) + '</small></a>').join('') + '</div>' +
      '<p class="wr-meta">' + (c.p0 ? 'P0 ' + c.p0 + ' 項' : 'P0 目前沒有') + ' · P1 ' + c.p1 + ' 項 · P2 ' + c.p2 + ' 項 · 想法池見 <a href="reader.html?file=ideas.md">ideas.md</a></p>' +
      '<h3 class="wr-week-title">本週有動</h3><ul class="wr-week">' + week.map(i => '<li><time>' + i.updated.slice(5).replace('-', '/') + '</time><strong>' + escape(i.name) + '</strong><span>' + escape(i.status) + '</span></li>').join('') + '</ul>' +
      (!week.length ? '<p class="wr-meta">本週尚無更新。</p>' : '') + (skipped ? '<p class="wr-meta">有 ' + skipped + ' 筆格式無法辨識</p>' : '');
  }
  function stripTracking(markdown) {
    return markdown.replace(/^##\s+待追蹤事項[^\n]*\r?\n[\s\S]*?(?=^# |$(?![\s\S]))/m, '');
  }
  function normalizeHtmlBlocks(markdown) {
    return markdown.replace(/(<\/(?:details|summary)>[ \t]*)(\r?\n)(?![ \t]*(?:\r?\n|$))/gi, '$1$2$2');
  }
  function reorder(markdown) {
    const sections = markdown.split(/(?=^# )/m).filter(Boolean);
    return sections.some(s => /^# \d{4}-\d{2}-\d{2}/.test(s)) ? sections.reverse().map(s => s.trimEnd()).join('\n\n') : markdown;
  }
  function wrapDays(container, today = taipeiDate()) {
    let content = null;
    Array.from(container.children).forEach(node => {
      if (node.tagName === 'H1' && /^\d{4}-\d{2}-\d{2}/.test(node.textContent)) {
        const card = document.createElement('section'); card.className = 'wr-day';
        const date = document.createElement('div'); date.className = 'wr-day-date';
        container.insertBefore(card, node); card.append(date); date.append(node);
        if (node.textContent.slice(0,10) === today) { const tag = document.createElement('span'); tag.className = 'wr-today'; tag.textContent = '今天'; date.append(tag); }
        content = document.createElement('div'); content.className = 'wr-day-content'; card.append(content);
      } else if (content) content.append(node);
    });
  }
  const api = {parse, counts, renderFull, renderSummary, taipeiDate, stripTracking, normalizeHtmlBlocks, reorder, wrapDays};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.WRTracking = api;
})();
