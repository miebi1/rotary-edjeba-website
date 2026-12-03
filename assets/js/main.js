/* Rotary Club of Edjeba — site script
   Theme toggle, mobile menu, project filters, inquiry form.
   To make the inquiry form deliver straight to the club's inbox, set data-endpoint on
   <form id="join-form"> in get-involved.html (for example a Formspree form URL). */
{
  const ICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5V19"/>',
    drop: '<path d="M12 3c3.5 4.2 6 7.6 6 10.6a6 6 0 0 1-12 0C6 10.6 8.5 7.2 12 3z"/><path d="M9.3 14.2a2.8 2.8 0 0 0 2.7 2.8"/>',
    shield: '<path d="M12 3l7 3v5c0 5-3.2 8.5-7 10-3.8-1.5-7-5-7-10V6z"/><path d="M12 9v6M9 12h6"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    branch: '<path d="M5 19C10 14 14 10 19 5"/><path d="M9 15c-2.5 0-4-1-4.5-3 2-.5 3.8.3 4.5 3zM12.5 11.5c-.3-2.5.6-4.2 2.6-5-.2 2.1-1.1 3.9-2.6 5zM15.5 8.5c2.4.2 3.6 1.2 4 2.8-1.9.2-3.3-.6-4-2.8zM11 13c2.3-.3 3.9.4 4.6 2.2-2 .4-3.6-.3-4.6-2.2z"/>',
    desk: '<path d="M3 10h18M5 10v9M19 10v9M7 10V5h10v5M5 15h14"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.5 3.5 5.2"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8C10 5 6 5 6 7.5 6 8 9 8 12 8zm0 0c2-3 6-3 6-.5C18 8 15 8 12 8z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cup: '<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M12 3v2"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><rect x="9" y="2.5" width="6" height="3" rx="1"/><path d="M9 11h6M9 15h4"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/>',
    sprout: '<path d="M12 21v-9M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 14c0-3.5 2.5-5.5 6.5-5.5 0 3.5-2.5 5.5-6.5 5.5z"/>',
    school: '<path d="M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.4 4.2-7 8-7s7 2.6 8 7"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    chevl: '<path d="M15 5l-7 7 7 7"/>',
    chevr: '<path d="M9 5l7 7-7 7"/>',
    cake: '<path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M5 16c2 1.3 3.5 1.3 5 0s3.5-1.3 5 0 3.5 1.3 4 0M12 12V8M12 3.5c.9 1 1.2 1.9.9 2.6a1 1 0 0 1-1.8 0c-.3-.7 0-1.6.9-2.6z"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'
  };
  const sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">' +
    Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('') + '</svg>';
  document.body.insertAdjacentHTML('afterbegin', sprite);

  /* theme: light / dark, remembered per visitor */
  const root = document.documentElement;
  const mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  const current = () => root.dataset.theme || (mq && mq.matches ? 'dark' : 'light');
  const tbtn = document.getElementById('theme-btn');
  const syncLabel = () => {
    if (!tbtn) return;
    const dark = current() === 'dark';
    tbtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    tbtn.title = dark ? 'Light mode' : 'Dark mode';
  };
  if (tbtn) {
    tbtn.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('rce-theme', next); } catch (e) { /* storage unavailable */ }
      syncLabel();
    });
  }
  if (mq && mq.addEventListener) mq.addEventListener('change', syncLabel);
  syncLabel();

  /* mobile menu */
  const top = document.querySelector('.top');
  const mbtn = document.getElementById('menu-btn');
  if (top && mbtn) {
    mbtn.addEventListener('click', () => {
      const open = top.classList.toggle('open');
      mbtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && top.classList.contains('open')) {
        top.classList.remove('open');
        mbtn.setAttribute('aria-expanded', 'false');
        mbtn.focus();
      }
    });
  }

  /* project filters (projects.html) */
  const chips = [...document.querySelectorAll('.chip[data-f]')];
  const items = [...document.querySelectorAll('.proj[data-cat]')];
  const countEl = document.getElementById('f-count');
  if (chips.length && items.length) {
    chips.forEach(c => {
      const f = c.dataset.f;
      const n = f === 'all' ? items.length : items.filter(i => i.dataset.cat.split(' ').includes(f)).length;
      const s = document.createElement('small');
      s.textContent = String(n);
      c.appendChild(s);
    });
    const apply = f => {
      let shown = 0;
      chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.f === f)));
      items.forEach(i => {
        const show = f === 'all' || i.dataset.cat.split(' ').includes(f);
        i.hidden = !show;
        if (show) shown++;
      });
      if (countEl) countEl.textContent = `Showing ${shown} ${shown === 1 ? 'project' : 'projects'}`;
    };
    chips.forEach(c => c.addEventListener('click', () => {
      const f = c.dataset.f;
      apply(f);
      try {
        if (f === 'all') history.replaceState(null, '', location.pathname + location.search);
        else history.replaceState(null, '', '#' + f);
      } catch (e) { /* history not available */ }
    }));
    const fromHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (chips.some(c => c.dataset.f === h)) apply(h);
      else apply('all');
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  /* inquiry form (get-involved.html) */
  const form = document.getElementById('join-form');
  if (form) {
    const result = document.getElementById('form-result');
    const out = document.getElementById('form-text');
    const note = document.getElementById('form-note');
    const interest = document.getElementById('f-interest');
    document.querySelectorAll('[data-interest]').forEach(a => {
      a.addEventListener('click', () => { if (interest) interest.value = a.dataset.interest; });
    });
    const compose = d => {
      const lines = ['Hello Rotary Club of Edjeba,', '', `I'm interested in: ${d.interest}`, `Name: ${d.name}`, `Email: ${d.email}`];
      if (d.phone) lines.push(`Phone / WhatsApp: ${d.phone}`);
      if (d.profession) lines.push(`Profession: ${d.profession}`);
      if (d.message) lines.push('', d.message);
      return lines.join('\n');
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form));
      const endpoint = form.dataset.endpoint || '';
      if (endpoint) {
        try {
          const r = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
          if (r.ok) {
            note.textContent = 'Thank you. Your inquiry has reached the club and a member will be in touch.';
            out.closest('.field').hidden = true;
            result.hidden = false;
            form.reset();
            result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            return;
          }
        } catch (err) { /* fall back to copy-and-send */ }
      }
      out.value = compose(data);
      result.hidden = false;
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    const copyBtn = document.getElementById('copy-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const label = copyBtn.querySelector('span');
        try {
          await navigator.clipboard.writeText(out.value);
          label.textContent = 'Copied';
        } catch (e) {
          out.select();
          label.textContent = 'Press Ctrl/Cmd + C';
        }
        setTimeout(() => { label.textContent = 'Copy message'; }, 2500);
      });
    }
  }

  /* Birthday Champions (index.html, celebrations.html) */
  const CEL = window.RCE_CELEBRATIONS;
  const homeList = document.getElementById('bd-home');
  const pageList = document.getElementById('bd-list');
  if (CEL && (homeList || pageList)) {
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const monthNum = v => {
      const n = parseInt(v, 10);
      if (n >= 1 && n <= 12) return n;
      const t = String(v || '').trim().slice(0, 3).toLowerCase();
      const i = MONTHS.findIndex(m => m.slice(0, 3).toLowerCase() === t);
      return i >= 0 ? i + 1 : 0;
    };
    const clean = list => list.map(p => ({
      name: String(p.name || '').trim(),
      day: parseInt(p.day, 10),
      month: monthNum(p.month),
      role: String(p.role || '').trim(),
      photo: String(p.photo || '').trim(),
      sample: p.sample === true || String(p.sample).toLowerCase() === 'true'
    })).filter(p => p.name && p.day >= 1 && p.day <= 31 && p.month);
    const parseCSV = text => {
      const rows = []; let row = [], cell = '', q = false;
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (q) {
          if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c;
        } else if (c === '"') q = true;
        else if (c === ',') { row.push(cell); cell = ''; }
        else if (c === '\n' || c === '\r') {
          if (c === '\r' && text[i + 1] === '\n') i++;
          row.push(cell); rows.push(row); row = []; cell = '';
        } else cell += c;
      }
      if (cell || row.length) { row.push(cell); rows.push(row); }
      const head = (rows.shift() || []).map(h => h.trim().toLowerCase());
      return rows.filter(r => r.some(x => x.trim())).map(r => Object.fromEntries(head.map((h, i) => [h, r[i] || ''])));
    };
    const initials = n => n.replace(/^((rtn|pp|pdg|dr|engr|barr|mr|mrs|ms|chief|prof|sir|lady)\.?\s+)+/i, '')
      .split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
    const now = new Date();
    const tm = now.getMonth() + 1;
    const td = now.getDate();
    const medal = p => `<div class="medal">${p.photo ? `<img src="${esc(p.photo)}" alt="">` : `<span>${esc(initials(p.name))}</span>`}</div>`;
    const card = (p, live) => {
      const today = live && p.day === td;
      const past = live && p.day < td;
      const diff = p.day - td;
      const note = !live ? '' : today ? 'Celebrating today' : past ? 'Celebrated' : diff === 1 ? 'Tomorrow' : `In ${diff} days`;
      const mon = MONTHS[p.month - 1];
      return `<li class="bd${today ? ' is-today' : ''}${past ? ' is-past' : ''}">${medal(p)}` +
        `<div class="bd-txt"><b>${esc(p.name)}</b>${p.role ? `<span>${esc(p.role)}</span>` : ''}${note ? `<em>${note}</em>` : ''}</div>` +
        `<div class="cal" role="img" aria-label="${p.day} ${mon}"><span>${mon.slice(0, 3)}</span><b>${p.day}</b></div></li>`;
    };
    const joinNames = list => list.length < 2 ? (list[0] || '') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
    let people = [];
    let shown = tm;
    const byMonth = m => people.filter(p => p.month === m).sort((a, b) => a.day - b.day || a.name.localeCompare(b.name));
    const drawPage = () => {
      if (!pageList) return;
      const list = byMonth(shown);
      const live = shown === tm;
      document.getElementById('bd-month').textContent = MONTHS[shown - 1];
      const cnt = document.getElementById('bd-count');
      if (cnt) cnt.textContent = list.length ? `${list.length} ${list.length === 1 ? 'member celebrates' : 'members celebrate'} in ${MONTHS[shown - 1]}.` : `No birthdays listed for ${MONTHS[shown - 1]} yet.`;
      pageList.innerHTML = list.length ? list.map(p => card(p, live)).join('')
        : `<li class="bd-empty">No birthdays listed for ${MONTHS[shown - 1]} yet.</li>`;
    };
    const render = list => {
      people = list;
      const sample = people.some(p => p.sample);
      document.querySelectorAll('[data-bd-sample]').forEach(el => { el.hidden = !sample; });
      document.querySelectorAll('[data-bd-month]').forEach(el => { el.textContent = MONTHS[tm - 1]; });
      const todays = byMonth(tm).filter(p => p.day === td);
      if (homeList) {
        const list = byMonth(tm);
        const upcoming = list.filter(p => p.day >= td);
        const earlier = list.filter(p => p.day < td).reverse();
        const pick = upcoming.concat(earlier).slice(0, 3).sort((a, b) => a.day - b.day);
        homeList.innerHTML = pick.length ? pick.map(p => card(p, true)).join('')
          : `<li class="bd-empty">No birthdays listed for ${MONTHS[tm - 1]} yet. <a href="celebrations.html">See the full calendar</a></li>`;
        const lede = document.querySelector('[data-bd-lede]');
        if (lede && todays.length) lede.textContent = `Happy birthday today to ${joinNames(todays.map(p => p.name))}! Join us in celebrating our champions this month.`;
      }
      const banner = document.getElementById('bd-today');
      if (banner) {
        banner.hidden = !todays.length;
        if (todays.length) {
          banner.querySelector('[data-names]').textContent = joinNames(todays.map(p => p.name));
          banner.querySelector('[data-medals]').innerHTML = todays.slice(0, 3).map(medal).join('');
        }
      }
      drawPage();
    };
    const prev = document.getElementById('bd-prev');
    const next = document.getElementById('bd-next');
    if (prev) prev.addEventListener('click', () => { shown = shown === 1 ? 12 : shown - 1; drawPage(); });
    if (next) next.addEventListener('click', () => { shown = shown === 12 ? 1 : shown + 1; drawPage(); });
    const local = clean(CEL.people || []);
    if (CEL.SHEET_CSV) {
      fetch(CEL.SHEET_CSV)
        .then(r => (r.ok ? r.text() : Promise.reject(new Error('sheet'))))
        .then(t => { const list = clean(parseCSV(t)); render(list.length ? list : local); })
        .catch(() => render(local));
    } else {
      render(local);
    }
  }

  /* footer year */
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = String(new Date().getFullYear()); });
}
