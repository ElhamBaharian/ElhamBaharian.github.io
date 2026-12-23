/* One drawing for each service, in a 400 x 500 frame. They are schematic: no client data in them. */
const ART = (() => {
  const T = '#9DB2FF', A = '#E3A93B', C = '#F6F0E2', D = '#0E1E52', W = '#2B4FC7', I = '#0B1844', L = '#D9DFF2';
  const r = (x, y, w, h, f, q = 8, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${o}/>`;
  const heat = (x, y, s) => `<circle cx="${x}" cy="${y}" r="${s}" fill="url(#heat)"/>`;
  const defs = `<defs><radialGradient id="heat"><stop offset="0" stop-color="#FF2A12" stop-opacity=".95"/><stop offset=".35" stop-color="#FF7A1A" stop-opacity=".75"/><stop offset=".68" stop-color="#FFD24A" stop-opacity=".45"/><stop offset="1" stop-color="#FFE9A0" stop-opacity="0"/></radialGradient>
    <radialGradient id="orb" cx=".38" cy=".3"><stop offset="0" stop-color="#F0E8FF"/><stop offset=".4" stop-color="#9A78F5"/><stop offset="1" stop-color="#2A1C8A"/></radialGradient></defs>`;
  const svg = (bg, body) => `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${defs}<rect width="400" height="500" fill="${bg}"/>${body}</svg>`;
  return {
    // research: a journey with notes and heat
    research: svg(A, `<path d="M60 96C200 60 340 120 300 210S70 270 96 360s180 60 260 90" fill="none" stroke="${W}" stroke-width="7" stroke-dasharray="2 16" stroke-linecap="round"/>` +
      `<g transform="rotate(-5 104 130)">${r(40, 62, 128, 156, C, 12)}${r(56, 80, 70, 12, D, 5)}${r(56, 104, 96, 8, L, 4)}${r(56, 120, 80, 8, L, 4)}${r(56, 172, 96, 28, W)}</g>` + heat(110, 190, 62) +
      `<g transform="rotate(4 290 230)">${r(226, 160, 134, 164, C, 12)}${r(242, 178, 102, 60, L, 8)}${r(242, 250, 80, 9, D, 4)}${r(242, 284, 102, 26, W)}</g>` + heat(320, 206, 50) +
      `<g transform="rotate(-3 120 360)">${r(52, 300, 138, 138, C, 12)}${r(68, 318, 106, 24, '#fff', 6, `stroke="${L}" stroke-width="3"`)}${r(68, 352, 106, 24, '#fff', 6, `stroke="${L}" stroke-width="3"`)}${r(68, 394, 106, 28, W)}</g>` +
      `<g transform="rotate(7 262 400)">${r(216, 366, 104, 84, T, 4)}${r(230, 384, 70, 8, D, 4)}${r(230, 402, 58, 8, D, 4)}${r(230, 420, 66, 8, D, 4)}</g>` + `<circle cx="196" cy="90" r="30" fill="none" stroke="${D}" stroke-width="10"/><path d="M218 112l34 34" stroke="${D}" stroke-width="13" stroke-linecap="round"/>`),
    // design: wireframe on one side, finished interface on the other
    design: svg(T, `<clipPath id="half"><path d="M60 50H262L138 450H60z"/></clipPath><clipPath id="half2"><path d="M262 50H340V450H138z"/></clipPath>` +
      `<g clip-path="url(#half2)">${r(60, 50, 280, 400, C, 20)}${r(82, 76, 236, 130, I, 14)}<circle cx="226" cy="140" r="40" fill="${A}"/>${r(82, 226, 236, 18, D)}${r(82, 256, 236, 9, L, 4)}${r(82, 274, 236, 9, L, 4)}${r(82, 306, 108, 60, A, 12)}${r(210, 306, 108, 60, '#DCE4FF', 12)}${r(82, 384, 236, 46, W, 23)}</g>` +
      `<g clip-path="url(#half)" fill="none" stroke="${D}" stroke-width="4"><rect x="60" y="50" width="280" height="400" rx="20" fill="#C4D0FF"/><rect x="82" y="76" width="236" height="130" rx="6"/><path d="M82 76l236 130M318 76L82 206M82 235h236M82 261h236M82 279h236"/><rect x="82" y="306" width="108" height="60" rx="6"/><rect x="210" y="306" width="108" height="60" rx="6"/><rect x="82" y="384" width="236" height="46" rx="6"/></g>` +
      `<path d="M262 40L135 460" stroke="${C}" stroke-width="6"/><circle cx="199" cy="250" r="20" fill="${C}"/><path d="M193 242l-8 8 8 8M205 242l8 8-8 8" fill="none" stroke="${D}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
    // A and B, one of them wins
    test: svg('#DCE4FF', `<g transform="rotate(-4 120 200)">${r(38, 74, 150, 226, '#FFFBF3', 18)}${r(56, 134, 114, 10, '#9AA6CC', 5)}${r(56, 154, 84, 10, '#9AA6CC', 5)}${r(56, 248, 52, 30, '#9AA6CC')}${r(116, 248, 52, 30, '#9AA6CC')}</g><g transform="rotate(4 280 190)">${r(212, 50, 156, 250, A, 18)}${r(230, 112, 120, 11, D, 5)}${r(230, 134, 88, 11, D, 5)}${r(230, 238, 120, 40, D, 20)}</g>` +
      `<text x="66" y="124" font-size="42" font-weight="700" fill="${D}" font-family="Instrument Sans,Arial">A</text><text x="238" y="100" font-size="46" font-weight="700" fill="${D}" font-family="Instrument Sans,Arial">B</text>` +
      `<path d="M40 456h320" stroke="${D}" stroke-width="5" stroke-linecap="round"/>${r(76, 396, 74, 58, '#9AA6CC', 6)}${r(250, 336, 74, 118, A, 6)}<path d="M112 372C160 350 200 338 246 318" fill="none" stroke="${W}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 14"/>`),
    // a guided conversation
    ai: svg(I, `<circle cx="200" cy="164" r="150" fill="#5B3FD0" opacity=".25"/><circle cx="200" cy="164" r="112" fill="#7A58EA" opacity=".3"/><circle cx="200" cy="164" r="78" fill="url(#orb)"/>` +
      `${r(130, 276, 222, 50, '#8C6CF0', 25)}${r(154, 296, 130, 10, C, 5)}${r(48, 340, 236, 66, '#2B2764', 22)}${r(72, 360, 176, 9, '#CFC6FF', 4)}${r(72, 378, 120, 9, '#CFC6FF', 4)}${r(48, 424, 90, 34, 'none', 17, `stroke="#A992F7" stroke-width="3"`)}${r(150, 424, 110, 34, 'none', 17, `stroke="#A992F7" stroke-width="3"`)}${r(272, 424, 80, 34, 'none', 17, `stroke="#A992F7" stroke-width="3"`)}`)
  };
})();
