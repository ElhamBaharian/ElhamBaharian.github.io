/* A case study: swaps the language of the text and shows the other three projects at the end. */
{
  const me = PROJECTS.findIndex(p => p.client === document.body.dataset.client), nodes = $$('[data-i18n]');
  const en = Object.fromEntries(nodes.map(n => [n.dataset.i18n, n.innerHTML]));
  Site.onText((lang, d) => {
    nodes.forEach(n => { const t = lang === 'it' ? CASE_IT[n.dataset.i18n] : en[n.dataset.i18n]; if (t != null) n.innerHTML = t; });
    const m = PROJECTS[me]; $('#metric').innerHTML = `<span>${esc(m[lang].mlabel)}</span><b class="big">${esc(m[lang].metric)}</b>`;
    // the next project comes first, so you can walk through all four
    $('#others').innerHTML = [1, 2, 3].map(i => PROJECTS[(me + i) % PROJECTS.length]).map(p => `
      <a class="other" href="${p.link}" style="--bg:${COLOURS[p.client][0]};--fg:${COLOURS[p.client][1]}"><span class="pic"><img src="${p.img}" alt="" loading="lazy"></span>
        <span class="t"><span class="client">${esc(p.client)}</span><b class="big">${esc(p[lang].title)}</b><span class="go">${d.view}</span></span></a>`).join('');
  });
  Site.start();
}
