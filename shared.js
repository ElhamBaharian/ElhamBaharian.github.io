/* Everything the pages share: language, day and night, menu, contact section, links to projects. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement, keep = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>', SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/></svg>';
const Site = {
  onMode() {},
  lang: 'en', jobs: [],
  words() { return { ...I18N[this.lang], ...MORE[this.lang] }; },
  onText(f) { this.jobs.push(f); },
  contact() {
    return `<div class="contact-t"><h2 data-t="ct_title"></h2>
      <a class="mail" href="mailto:${LINKS.email}">${LINKS.email}</a>
      <div class="cta"><button type="button" class="btn" id="copy" data-t="contact_copy"></button><a class="link" href="${LINKS.linkedin}" target="_blank" rel="noopener">LinkedIn</a></div>
      <p class="copyr" data-t="footer"></p></div>`;
  },
  apply() {
    const d = this.words();
    document.documentElement.lang = this.lang;
    $$('[data-t]').forEach(n => { n.textContent = d[n.dataset.t]; });
    $$('[data-h]').forEach(n => { n.innerHTML = d[n.dataset.h]; }); // our own texts, they carry <b>
    // both buttons show what you get when you press them
    const night = root.dataset.mode === 'night', l = $('#lang'), m = $('#mode');
    l.textContent = this.lang === 'en' ? 'IT' : 'EN'; l.setAttribute('aria-label', d.to_lang); l.lang = this.lang === 'en' ? 'it' : 'en';
    m.innerHTML = night ? SUN : MOON; m.setAttribute('aria-label', night ? d.to_day : d.to_night); m.title = m.getAttribute('aria-label');
    this.jobs.forEach(f => f(this.lang, d));
  },
  start() {
    try { if (localStorage.getItem('lang') === 'it') this.lang = 'it'; } catch {}
    const page = document.body.dataset.page;
    $('header.pill').innerHTML = `<a class="me" href="${page === 'home' ? '#top' : 'index.html'}">Elham.</a>
      <nav aria-label="Main"><a href="${page === 'home' ? '' : 'index.html'}#work" data-t="nav_work"></a><a href="cv.html" data-t="nav_cv"${page === 'cv' ? ' aria-current="page"' : ''}></a><a href="#contact" data-t="nav_contact"></a></nav>
      <button type="button" id="lang"></button><button type="button" id="mode"></button>`;
    const c = $('#contact'); c.innerHTML = this.contact();
    c.addEventListener('click', async e => {
      if (e.target.id !== 'copy') return;
      try { await navigator.clipboard.writeText(LINKS.email); e.target.textContent = this.words().copied; } catch { getSelection().selectAllChildren(c.querySelector('.mail')); }
    });
    $('#lang').addEventListener('click', () => { this.lang = this.lang === 'en' ? 'it' : 'en'; keep('lang', this.lang); this.apply(); });
    $('#mode').addEventListener('click', () => { root.dataset.mode = root.dataset.mode === 'night' ? 'day' : 'night'; keep('mode', root.dataset.mode); this.apply(); this.onMode(); });
    this.apply();
    if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
};
