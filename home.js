{
  let open = 0;
  Site.onText((lang, d) => {
    // the headline is one sentence, split where the original highlights its last word
    const h = document.createElement('div'); h.innerHTML = d.hero_title;
    $('#title').textContent = h.textContent; $('#w1').textContent = h.firstChild.textContent.trim(); $('#w2').textContent = h.lastElementChild.textContent;
    const strip = BRANDS.map(b => `<span>${b}</span>`).join('');
    $('#brands').innerHTML = strip + strip.replaceAll('<span', '<span aria-hidden="true"').repeat(3);
    $('#services').innerHTML = SERVICES.map((s, i) => { const p = PROJECTS.find(p => p.client === s.see); return `
      <details name="services"${i === open ? ' open' : ''}><summary>${esc(s[lang][0])}</summary>
        <div class="svc"><div class="art">${ART[s.art].replace(/(id="|url\(#)(\w+)/g, `$1$2${i}`)}</div><div><ul>${s[lang][1].map(x => `<li>${esc(x)}</li>`).join('')}</ul><a class="link" href="${p.link}">${d.see} ${esc(p.client)}</a></div></div></details>`; }).join('');
    $$('#services details').forEach((n, i) => n.addEventListener('toggle', () => { if (n.open) open = i; }));
    $('#stack').innerHTML = PROJECTS.map((p, i) => { const [bg, fg] = COLOURS[p.client], x = p[lang]; return `
      <a class="proj" href="${p.link}" style="--i:${i};--bg:${bg};--fg:${fg}">
        <div class="proj-t"><p class="client">${esc(p.client)}</p><h3>${esc(x.title)}</h3><p class="tags">${x.tags.map(t => `<span>${esc(t)}</span>`).join('')}</p><span class="go">${d.view}</span>
          <p class="proj-r"><b class="big">${esc(x.metric)}</b><span>${esc(x.mlabel)}</span></p></div>
        <div class="pic"><img src="${p.img}" alt="" loading="lazy"></div></a>`; }).join('');
    $('#impact').innerHTML = `<h2>${d.imp_title}</h2>` + STATS.map(([n, k]) => `<div><b class="big">${n}</b><span>${esc(d[k])}</span></div>`).join('');
    $('#steps').innerHTML = [1, 2, 3, 4].map(i => `<li><b class="big">0${i}</b><h3>${esc(d[`proc_${i}_t`])}</h3><p>${esc(d[`proc_${i}_d`])}</p></li>`).join('');
    $('#card').setAttribute('aria-label', d.card);
    Card.ask();
  });

  /* The portrait card. At night it starts with the red light photo, by day with the smiling one, and turns to the other while you scroll.
     Changing the mode turns it too, and so does a click. */
  const card = $('#card'), turn = card.firstElementChild, A = $('#slotA'), B = $('#slotB');
  let extra = root.dataset.mode === 'night' ? 0 : 180, target = extra, turnId = 0, k = 0, tilt = { x: 0, y: 0 }, queued = false;
  const Card = { ask() { if (!queued) { queued = true; requestAnimationFrame(frame); } } };
  function half() {
    const from = extra, to = target += 180, t0 = performance.now(), id = ++turnId;
    const go = t => { const p = calm.matches ? 1 : Math.min(1, Math.max(0, t - t0) / 650); extra = from + (to - from) * (1 - (1 - p) ** 3); frame(); if (p < 1 && id === turnId) requestAnimationFrame(go); };
    requestAnimationFrame(go);
  }
  function frame() {
    queued = false;
    const a = A.getBoundingClientRect(), b = B.getBoundingClientRect(), y = scrollY;
    const start = innerHeight * .08, end = Math.max(start + 200, y + B.parentElement.getBoundingClientRect().top - innerHeight * .2);
    k = Math.min(1, Math.max(0, (y - start) / (end - start))); if (calm.matches) k = k < .5 ? 0 : 1;
    const e = k * k * (3 - 2 * k), mix = (m, n) => m + (n - m) * e, w = mix(a.width, b.width);
    card.style.width = w + 'px'; card.style.height = w * 1.25 + 'px';
    card.style.transform = `translate(${mix(a.left, b.left)}px,${mix(a.top, b.top) + y}px)`;
    const free = calm.matches ? 0 : 1 - Math.sin(k * Math.PI); // the pointer tilts the card only while it rests
    turn.style.transform = `rotateX(${tilt.x * free}deg) rotateY(${e * 180 + extra + tilt.y * free}deg)`;
    const ps = $$('.proj'); // covered projects step back a little
    ps.forEach((p, i) => { const n = ps[i + 1]; if (!n || calm.matches) return; const d = n.getBoundingClientRect().top - (84 + (i + 1) * 12), c = Math.min(1, Math.max(0, 1 - d / (innerHeight * .8))); p.style.transform = `scale(${1 - c * .04})`; });
  }
  card.addEventListener('click', half); Site.onMode = half;
  addEventListener('scroll', Card.ask, { passive: true }); addEventListener('resize', Card.ask); calm.addEventListener('change', Card.ask);
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tilt = { x: (.5 - e.clientY / innerHeight) * 14, y: (e.clientX / innerWidth - .5) * 26 }; Card.ask(); });
  Site.start();
  frame();
  new ResizeObserver(Card.ask).observe(document.body);
  if (document.fonts) document.fonts.ready.then(Card.ask);
}
