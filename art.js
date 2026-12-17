// 原創插圖：全部用沒有描邊的軟色塊畫成
const sheep = (x, y, s = 1, { flip = false, hat = '', awake = false } = {}) => `
<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><g class="sheep">
  <path d="M-13 14v13M-4 16v12M8 16v12M16 14v13" stroke="#6a5a92" stroke-width="5" stroke-linecap="round"/>
  <g fill="#fff"><circle cx="-18" cy="4" r="11"/><circle cx="-10" cy="-8" r="12"/><circle cx="5" cy="-11" r="13"/><circle cx="18" cy="-3" r="12"/><circle cx="14" cy="9" r="11"/><circle cx="-6" cy="10" r="13"/><circle cx="-27" cy="4" r="5"/></g>
  <ellipse cx="13" cy="-6" rx="6" ry="3.5" fill="#f29dba" transform="rotate(-25 13 -6)"/><ellipse cx="39" cy="-6" rx="6" ry="3.5" fill="#f29dba" transform="rotate(25 39 -6)"/>
  <ellipse cx="26" cy="0" rx="11.5" ry="12.5" fill="#ffe3d6"/>
  <g fill="#fff"><circle cx="19" cy="-11" r="6"/><circle cx="27" cy="-13" r="7"/><circle cx="34" cy="-10" r="5"/></g>
  ${awake ? '<g fill="#45366b"><circle cx="22" cy="0" r="1.8"/><circle cx="31" cy="0" r="1.8"/></g>' : '<path d="M19.5 0q2.5 2.5 5 0M28.5 0q2.5 2.5 5 0" fill="none" stroke="#45366b" stroke-width="1.7" stroke-linecap="round"/>'}
  <path d="M25 5q1.5 1.5 3 0" fill="none" stroke="#45366b" stroke-width="1.5" stroke-linecap="round"/>
  <g fill="#ffb0c8"><circle cx="18.5" cy="5" r="2.3"/><circle cx="34" cy="5" r="2.3"/></g>${hat}
</g></g>`;

const star = (x, y, r, c = '#fff3b8') => `<path transform="translate(${x} ${y}) scale(${r})" d="M0-1Q.15-.15 1 0 .15.15 0 1-.15.15-1 0-.15-.15 0-1z" fill="${c}"/>`;
const cloud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".85"><circle r="13"/><circle cx="15" cy="-6" r="16"/><circle cx="33" r="12"/><rect x="-4" y="0" width="38" height="12.5" rx="6"/></g>`;
const peak = (x, y, w, h, c) => `<path d="M${x - w} ${y}L${x - 9} ${y - h + 10}Q${x} ${y - h - 4} ${x + 9} ${y - h + 10}L${x + w} ${y}z" fill="${c}"/><path d="M${x - w * .36} ${y - h * .6}L${x - 9} ${y - h + 10}Q${x} ${y - h - 4} ${x + 9} ${y - h + 10}L${x + w * .36} ${y - h * .6}q-${w * .12} 10-${w * .24} 0-${w * .12} 12-${w * .24} 0-${w * .12} 9-${w * .24} 0z" fill="#fff"/>`;
const church = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 0v-26l26-20 26 20V0z" fill="#e9c9b1"/><path d="M-40-24L-8-50l32 26-5 6L-8-40l-27 22z" fill="#a38bc9"/><path d="M18 0v-38h22V0z" fill="#f3d8c4"/><path d="M14-36l15-18 15 18z" fill="#a38bc9"/><path d="M29-54v-13M24-62h10" stroke="#8069ad" stroke-width="3" stroke-linecap="round"/><path d="M-15 0v-15a7 7 0 0 1 14 0V0z" fill="#8069ad"/><circle cx="29" cy="-24" r="4.5" fill="#ffe59a"/></g>`;

const MOTIF = {
  plane: `${cloud(52, 62)}${cloud(268, 48, .8)}<g transform="translate(176 84) rotate(-10)"><path d="M-58-4l-16-28h14l22 22z" fill="#f29dba"/><rect x="-66" y="-16" width="132" height="34" rx="17" fill="#fff"/><path d="M-4 8l-28 36h17L24 10z" fill="#f29dba"/><path d="M42-12h10q10 3 13 11H42z" fill="#8fd0dd"/><g fill="#a99be0"><circle cx="-34" cy="-3" r="4"/><circle cx="-18" cy="-3" r="4"/><circle cx="-2" cy="-3" r="4"/><circle cx="14" cy="-3" r="4"/><circle cx="28" cy="-3" r="4"/></g></g>`,
  city: `${cloud(60, 46, .8)}<g><rect x="86" y="84" width="44" height="80" rx="6" fill="#a99be0"/><rect x="134" y="56" width="50" height="108" rx="6" fill="#fff"/><rect x="188" y="96" width="60" height="68" rx="6" fill="#8fd0dd"/><path d="M182 98l36-26 36 26z" fill="#f29dba"/><g fill="#ffe59a"><rect x="96" y="96" width="9" height="12" rx="2"/><rect x="112" y="96" width="9" height="12" rx="2"/><rect x="96" y="118" width="9" height="12" rx="2"/><rect x="112" y="118" width="9" height="12" rx="2"/><rect x="145" y="70" width="10" height="12" rx="2"/><rect x="163" y="70" width="10" height="12" rx="2"/><rect x="145" y="92" width="10" height="12" rx="2"/><rect x="163" y="92" width="10" height="12" rx="2"/><rect x="145" y="114" width="10" height="12" rx="2"/><rect x="163" y="114" width="10" height="12" rx="2"/><circle cx="218" cy="114" r="8"/></g></g>`,
  garden: `${cloud(250, 44, .9)}${[[70, 1.2, '#f29dba'], [120, .85, '#ffd166'], [166, 1.35, '#a99be0'], [216, .95, '#f29dba']].map(([x, s, c]) => `<g transform="translate(${x} 164) scale(${s})"><path d="M0 0v-50M0-14q-15-2-17-15 15 0 17 15M0-20q15-2 17-15-15 0-17 15" stroke="#62b48a" stroke-width="5" fill="#62b48a" stroke-linecap="round"/><g fill="${c}"><circle cy="-66" r="9"/><circle cx="12" cy="-57" r="9"/><circle cx="8" cy="-43" r="9"/><circle cx="-8" cy="-43" r="9"/><circle cx="-12" cy="-57" r="9"/></g><circle cy="-53" r="7" fill="#fff6cf"/></g>`).join('')}`,
  rocks: `<circle cx="290" cy="46" r="20" fill="#fff6cf"/><g><path d="M60 166q-8-50 20-56 26-4 30 24l4 32z" fill="#cfc4e4"/><path d="M106 166q-6-96 34-100 38-2 38 50l6 50z" fill="#e6def2"/><path d="M178 166q-2-58 26-62 34-2 36 62z" fill="#bfb2dc"/><g fill="none" stroke="#45366b" stroke-width="2.5" stroke-linecap="round"><path d="M128 108q4 4 8 0M148 108q4 4 8 0M139 117q3 3 6 0"/></g><g fill="#ffb0c8"><circle cx="125" cy="116" r="4"/><circle cx="160" cy="116" r="4"/></g></g>`,
  church: `<circle cx="292" cy="44" r="19" fill="#ffe59a"/><circle cx="284" cy="38" r="17" fill="#b9b0ee"/>${star(50, 40, 9)}${star(104, 24, 6)}${star(170, 42, 10)}${star(226, 26, 7)}${star(78, 80, 5)}${star(252, 82, 6)}${star(330, 92, 7)}<path d="M0 124h360v50H0z" fill="#8fd0dd"/>${church(150, 160, 1.15)}`,
  mountain: `${cloud(48, 46, .8)}${peak(84, 170, 84, 88, '#a99be0')}${peak(236, 170, 92, 96, '#b8ace8')}${peak(160, 170, 100, 134, '#9484cf')}`,
  fjord: `<path d="M-10 170L40 50Q52 32 66 52L128 170z" fill="#7cbf9f"/><path d="M370 170L308 34Q294 14 280 38L212 170z" fill="#62b48a"/><path d="M286 60q-5 50 2 90" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 140h360v60H0z" fill="#8fd0dd"/><g transform="translate(160 140)"><path d="M-46 0h92l-12 22h-66z" fill="#fff"/><rect x="-28" y="-18" width="52" height="19" rx="5" fill="#f29dba"/><rect x="-12" y="-32" width="24" height="15" rx="4" fill="#a99be0"/><g fill="#fff6cf"><circle cx="-16" cy="-8" r="4"/><circle cx="-2" cy="-8" r="4"/><circle cx="12" cy="-8" r="4"/></g></g>`,
  jet: `${peak(70, 140, 86, 70, '#a99be0')}${peak(290, 140, 96, 88, '#b8ace8')}<path d="M0 130h360v70H0z" fill="#8fd0dd"/><g transform="translate(176 134) rotate(-7)"><path d="M-62-4H58Q44 24 18 24h-66q-12-8-14-28z" fill="#ef6f8f"/><path d="M8-4l12-19h8L22-4z" fill="#fff"/><g fill="#ffe3d6"><circle cx="-34" cy="-13" r="8"/><circle cx="-12" cy="-13" r="8"/></g><path d="M-42-15a8 8 0 0 1 16 0zM-20-15a8 8 0 0 1 16 0z" fill="#6a5a92"/></g><g fill="#fff"><circle cx="96" cy="144" r="13"/><circle cx="78" cy="150" r="10"/><circle cx="84" cy="132" r="8"/><circle cx="62" cy="140" r="6"/></g>`,
  tower: `${cloud(56, 56, .9)}${cloud(254, 40, .7)}<path d="M170 166l7-92h10l7 92z" fill="#fff"/><path d="M180 12h4v40h-4z" fill="#f29dba"/><path d="M160 60h44l-7 18h-30z" fill="#a99be0"/><rect x="166" y="48" width="32" height="13" rx="6" fill="#f29dba"/><rect x="94" y="106" width="42" height="60" rx="6" fill="#b8ace8"/><rect x="212" y="94" width="46" height="72" rx="6" fill="#ffd3df"/><rect x="138" y="124" width="26" height="42" rx="5" fill="#ffe59a"/>`,
  ferry: `${cloud(60, 44, .8)}<path d="M180 134q50-62 100-40 44 4 80 40z" fill="#7cbf9f"/><path d="M0 130h360v70H0z" fill="#8fd0dd"/><g transform="translate(142 138)"><path d="M-70-6H74Q66 22 50 22h-104q-14-10-16-28z" fill="#a99be0"/><rect x="-50" y="-28" width="96" height="23" rx="6" fill="#fff"/><rect x="-28" y="-46" width="54" height="19" rx="6" fill="#fff"/><rect x="-18" y="-62" width="15" height="18" rx="4" fill="#f29dba"/><g fill="#ffe59a"><circle cx="-36" cy="-16" r="5"/><circle cx="-19" cy="-16" r="5"/><circle cx="-2" cy="-16" r="5"/><circle cx="15" cy="-16" r="5"/><circle cx="32" cy="-16" r="5"/></g></g>`,
};

const dayArt = (d) => `<svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<rect width="360" height="200" fill="${d.sky}"/>${MOTIF[d.art]}
<path d="M0 166q80-16 180-4t180-8v46H0z" fill="#b4e2bd"/><path d="M0 184q110-14 210-4t150-4v24H0z" fill="#98d3a8"/>
${sheep(300, 158, .95, { flip: true, awake: true })}</svg>`;

// 照片下緣的草地和羊
const photoGrass = `<svg viewBox="0 0 360 64" aria-hidden="true"><path d="M0 48q80-16 180-4t180-8v28H0z" fill="#b4e2bd"/><path d="M0 56q110-12 210-3t150-4v15H0z" fill="#98d3a8"/>${sheep(312, 30, .8, { flip: true, awake: true })}</svg>`;

// 草地上的羊：第一隻一直都在，其他每顆心一隻
const SPOTS = [[560, 440, 1.5], [390, 468, 1.1], [735, 455, 1.15], [290, 432, .85], [850, 424, .9], [655, 490, 1], [470, 408, .75], [930, 468, 1.05], [200, 476, .95]];
// 手機只看得到畫面中間，羊要站近一點
const PHONE_SPOTS = [[560, 436, 1.2], [425, 452, .85], [702, 448, .9], [630, 466, .7], [492, 470, .7], [400, 404, .5], [722, 400, .5], [555, 398, .45], [752, 418, .5]];
const meadow = (n, fresh, phone) => `<svg viewBox="0 0 1120 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<circle cx="730" cy="92" r="46" fill="#ffe59a"/><circle cx="712" cy="78" r="41" fill="#cfc6f5"/>
${[[90, 80, 9], [230, 150, 7], [330, 60, 10], [470, 40, 7], [620, 130, 8], [860, 60, 9], [960, 160, 7], [1040, 70, 11]].map((a) => star(...a, '#fffbe0')).join('')}
${peak(190, 380, 210, 170, '#b5a8e8')}${peak(920, 380, 220, 190, '#b5a8e8')}${peak(760, 380, 150, 120, '#c1b6ee')}${peak(400, 380, 170, 130, '#c1b6ee')}
<path d="M0 342h1120v80H0z" fill="#9fdbe6"/>
<path d="M0 392q200-44 480-12t640-14v154H0z" fill="#b4e2bd"/>${church(480, 385, .95)}
<path d="M0 452q260-38 560-10t560-12v90H0z" fill="#98d3a8"/>
${(phone ? PHONE_SPOTS : SPOTS).slice(0, n + 1).map((p, i) => [...p, i]).sort((a, b) => a[1] - b[1]).map(([x, y, s, i]) => `<g class="${fresh && i === n ? 'hop' : ''}">${sheep(x, y, s, { flip: i % 2 === 1 })}</g>`).join('')}
<g fill="#6a5a92" font-weight="900"><text x="625" y="400" font-size="24">z</text><text x="645" y="376" font-size="32">z</text><text x="668" y="346" font-size="42">z</text></g></svg>`;
