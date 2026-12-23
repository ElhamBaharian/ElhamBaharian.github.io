/* The CV as a path: the line draws itself while you scroll and lights each stop when it gets there. */
{
  const way = $('#way'), svg = $('#line'), base = svg.querySelector('.base'), ink = svg.querySelector('.ink'), dot = svg.querySelector('circle');
  let stops = [], total = 0, table = [], shown = 0, want = 0, moving = false;
  const opened = new Set();

  Site.onText((lang, d) => {
    const c = CV[lang];
    $('#pdf').href = LINKS.cv[lang];
    const job = (j, i) => `<li class="stop"><i class="pin"></i><div class="box">
      <p class="date big">${esc(j.date)}</p><h2>${esc(j.role)}<br>${esc(j.at)}</h2><p class="place">${esc(j.place)}</p>
      ${j.big ? `<p class="hit"><b class="big">${j.big}</b><span>${esc(j.bigText)}</span></p>` : ''}
      <ul>${j.list.map((x, n) => `<li${n > 1 && !opened.has(i) ? ' hidden' : ''}>${esc(x)}</li>`).join('')}</ul>
      ${j.list.length > 2 ? `<button type="button" class="go" data-job="${i}" aria-expanded="${opened.has(i)}">${opened.has(i) ? d.less : d.more}</button>` : ''}
      ${j.projects ? `<div class="mini"><p>${d.projects_here}</p>${PROJECTS.map(p => `<a href="${p.link}" style="--bg:${COLOURS[p.client][0]};--fg:${COLOURS[p.client][1]}">${esc(p.client)}</a>`).join('')}</div>` : ''}</div></li>`;
    const block = ([t, rows]) => `<li class="stop"><i class="pin"></i><div class="box"><h2>${esc(t)}</h2>${rows[0][0] ? `<dl>${rows.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : `<ul>${rows.map(r => `<li>${esc(r[1])}</li>`).join('')}</ul>`}</div></li>`;
    $('#stops').innerHTML = c.jobs.map(job).join('') + c.blocks.map(block).join('');
    stops = $$('.stop'); measure();
  });

  function measure() {
    const o = way.getBoundingClientRect(); if (!o.width) return;
    const pts = stops.map(s => { const r = s.querySelector('.pin').getBoundingClientRect(); return [r.left - o.left + r.width / 2, r.top - o.top + r.height / 2]; });
    const all = [[pts[0][0], 0], ...pts, [o.width / 2, o.height - 50]];
    if (innerWidth <= 760) all[all.length - 1][0] = pts[0][0];
    let path = `M${all[0]}`;
    for (let i = 1; i < all.length; i++) { const [x0, y0] = all[i - 1], [x1, y1] = all[i], m = (y1 - y0) / 2; path += `C${x0},${y0 + m} ${x1},${y1 - m} ${x1},${y1}`; }
    svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`); svg.style.height = o.height + 'px';
    base.setAttribute('d', path); ink.setAttribute('d', path);
    total = ink.getTotalLength(); ink.style.strokeDasharray = total;
    table = Array.from({ length: 161 }, (_, i) => { const p = ink.getPointAtLength(total * i / 160); return [p.y, p.x, total * i / 160]; });
    stops.forEach((s, i) => { s.y = pts[i][1]; });
    aim(); shown = want; paint();
  }
  // length of the line at a given height
  const at = y => { let i = table.findIndex(p => p[0] >= y); if (i < 0) return total; if (!i) return 0; const [y0, , l0] = table[i - 1], [y1, , l1] = table[i]; return l0 + (l1 - l0) * ((y - y0) / (y1 - y0 || 1)); };
  function aim() {
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    want = calm.matches || end ? way.offsetHeight : Math.max(0, Math.min(way.offsetHeight, innerHeight * .62 - way.getBoundingClientRect().top));
  }
  function paint() {
    const l = at(shown), p = ink.getPointAtLength(l);
    ink.style.strokeDashoffset = total - l; dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
    stops.forEach(s => s.classList.toggle('on', shown >= s.y - 4));
  }
  function run() { // the tip follows the scroll with a little delay
    aim(); shown += (want - shown) * (calm.matches ? 1 : .16);
    if (Math.abs(want - shown) < .5) shown = want;
    paint(); if (shown !== want) requestAnimationFrame(run); else moving = false;
  }
  const go = () => { if (!moving) { moving = true; requestAnimationFrame(run); } };
  addEventListener('scroll', go, { passive: true }); addEventListener('resize', measure); calm.addEventListener('change', go);
  $('#stops').addEventListener('click', e => {
    const b = e.target.closest('[data-job]'); if (!b) return;
    const i = +b.dataset.job, on = !opened.has(i); on ? opened.add(i) : opened.delete(i);
    b.previousElementSibling.querySelectorAll('li').forEach((l, n) => { l.hidden = !on && n > 1; });
    b.setAttribute('aria-expanded', on); b.textContent = Site.words()[on ? 'less' : 'more']; measure();
  });
  Site.start();
  if (document.fonts) document.fonts.ready.then(measure);
}
