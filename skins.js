/* Us Two — themes. Each theme sets colours, a display font, a header picture and a page texture. */
window.US_SKINS = (() => {
  const svg = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const noise = (op, col) => `<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${col} 0 0 0 0 ${col} 0 0 0 0 ${col} 0 0 0 ${op} 0'/></filter><rect width='180' height='180' filter='url(#n)'/></svg>`;

  const grunge = `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .22 0'/></filter><rect width='260' height='140' filter='url(#n)'/><g stroke='#fff' stroke-opacity='.10' stroke-linecap='round'><path d='M8 22l70 9M130 104l96-15M44 128l34-46M196 12l44 34M90 60l20 3' stroke-width='1.2'/></g><g fill='#c94f3d' fill-opacity='.35'><circle cx='214' cy='92' r='3.5'/><circle cx='222' cy='99' r='1.6'/><circle cx='62' cy='44' r='2.2'/></g><path d='M150 30l40 6-3 10-40-6z' fill='#d8b24a' fill-opacity='.18'/></svg>`;

  const ball = `<svg xmlns='http://www.w3.org/2000/svg' width='420' height='200' viewBox='0 0 420 200'><g fill='none' stroke='#e8692c' stroke-opacity='.35' stroke-width='3'><circle cx='110' cy='100' r='58'/><path d='M0 100h300M240 0v200M240 28a72 72 0 0 1 0 144'/></g><g transform='translate(345 100)'><circle r='62' fill='#e8692c'/><g fill='none' stroke='#2a1a0e' stroke-width='3.5'><circle r='62'/><path d='M-62 0h124M0-62v124M-44-44q24 44 0 88M44-44q-24 44 0 88'/></g><ellipse cx='-22' cy='-28' rx='20' ry='9' fill='#fff' opacity='.25' transform='rotate(-25 -22 -28)'/></g></svg>`;

  const anime = (() => {
    const petal = `<path id='p' d='M0-9C5-9 7-3 0 5C-7-3-5-9 0-9Z' fill='#ffb3d1'/>`;
    const flower = `<g id='f'><use href='#p'/><use href='#p' transform='rotate(72)'/><use href='#p' transform='rotate(144)'/><use href='#p' transform='rotate(216)'/><use href='#p' transform='rotate(288)'/><circle r='2.6' fill='#ff4f9a'/></g>`;
    const star = `<path id='s' d='M0-9L2.2-2.2 9 0 2.2 2.2 0 9-2.2 2.2-9 0-2.2-2.2Z' fill='#ffd23f'/>`;
    return `<svg xmlns='http://www.w3.org/2000/svg' width='320' height='160'><defs>${petal}${flower}${star}</defs><g stroke='#fff' stroke-opacity='.14' stroke-width='2'><path d='M0 150L120 0M60 160L200 0M190 160L320 0M250 160L330 60'/></g><use href='#f' x='40' y='42'/><use href='#f' x='210' y='112'/><use href='#p' x='132' y='30' transform='rotate(40 132 30)'/><use href='#p' x='286' y='48' transform='rotate(-30 286 48)'/><use href='#p' x='92' y='128' transform='rotate(70 92 128)'/><use href='#s' x='112' y='84'/><use href='#s' x='270' y='18'/><circle cx='172' cy='60' r='2' fill='#fff'/><circle cx='20' cy='110' r='1.6' fill='#fff'/></svg>`;
  })();

  const vinyl = (() => {
    const h = [18, 34, 52, 30, 64, 44, 80, 58, 36, 70, 50, 26, 60, 40, 22, 46, 30, 14];
    const bars = h.map((v, i) => `<rect x='${i * 12}' y='${100 - v / 2}' width='7' height='${v}' rx='3.5'/>`).join('');
    return `<svg xmlns='http://www.w3.org/2000/svg' width='440' height='200'><g fill='#e6a723' opacity='.55'>${bars}</g><g transform='translate(250 112)'><circle r='62' fill='#000' opacity='.9'/><circle r='20' fill='#3c8c4a'/></g><g transform='translate(350 100)'><circle r='88' fill='#050302'/><g fill='none' stroke='#2a2a2a' stroke-width='1.6'><circle r='80'/><circle r='71'/><circle r='62'/><circle r='53'/><circle r='44'/></g><circle r='30' fill='#e6a723'/><circle r='24' fill='#e05a2b'/><circle r='4' fill='#0f0905'/><path d='M-62-50a80 80 0 0 1 46-28' stroke='#fff' stroke-opacity='.3' stroke-width='4' fill='none' stroke-linecap='round'/></g></svg>`;
  })();

  const rock = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='150'><defs><path id='b' d='M4 0L-12 30H0L-8 60L18 22H6L14 0Z' fill='#e10600'/><path id='k' d='M0-14C10-14 14-8 12 0C10 8 4 14 0 18C-4 14-10 8-12 0C-14-8-10-14 0-14Z' fill='#fff' fill-opacity='.14'/><path id='s' d='M0-7L2-2 7-2 3 1 5 7 0 3-5 7-3 1-7-2-2-2Z' fill='#f5d000' fill-opacity='.7'/></defs><use href='#b' x='60' y='30'/><use href='#b' x='230' y='70' transform='rotate(12 230 70)'/><use href='#k' x='150' y='40' transform='rotate(20 150 40)'/><use href='#k' x='20' y='118'/><use href='#k' x='280' y='20' transform='rotate(-25 280 20)'/><use href='#s' x='120' y='110'/><use href='#s' x='190' y='20'/><g stroke='#fff' stroke-opacity='.08' stroke-width='2'><path d='M0 140h300M0 146h300'/></g></svg>`;

  const paint = (() => {
    const blob = `<path id='b' d='M0-20C12-22 22-10 18 2C26 8 14 22 2 18C-8 26-22 14-18 2C-26-6-12-20 0-20Z'/>`;
    return `<svg xmlns='http://www.w3.org/2000/svg' width='320' height='160'><defs>${blob}</defs><use href='#b' x='60' y='50' fill='#2a52be'/><circle cx='92' cy='34' r='4' fill='#2a52be'/><circle cx='30' cy='78' r='3' fill='#2a52be'/><use href='#b' x='200' y='110' fill='#f2c12e' transform='rotate(40 200 110) scale(1.1)'/><circle cx='236' cy='92' r='5' fill='#f2c12e'/><use href='#b' x='270' y='34' fill='#d7263d' transform='scale(.7) translate(115 15)'/><circle cx='300' cy='60' r='3' fill='#d7263d'/><use href='#b' x='130' y='130' fill='#2bb673' transform='scale(.55) translate(105 105)'/><circle cx='150' cy='112' r='2.5' fill='#2bb673'/><path d='M100 10q30 10 50 0' stroke='#fff' stroke-opacity='.5' stroke-width='6' fill='none' stroke-linecap='round'/></svg>`;
  })();

  const S = {
    classic: { name: 'Classic', sw: ['#7a1240', '#fff4f6', '#ff7a9a'] },
    grunge: {
      name: 'Dark grunge', dark: true, font: 'Special+Elite', fd: "'Special Elite',ui-monospace,monospace",
      sw: ['#0d0c0b', '#151311', '#c94f3d'], deco: grunge, decoFit: 'repeat',
      v: { bg: '#151311', ink: '#e9e3d8', mute: '#a39a8c', card: '#1f1c19', line: '#3b352e', berry: '#0d0c0b', pri: '#c94f3d', onpri: '#fff', sun: '#d8b24a', blush: '#26221e', paper: '#221f1b', subc: '#cfc6b8' },
      body: `${svg(noise(.07, 1))}, #151311`
    },
    basketball: {
      name: 'Basketball', font: 'Bebas+Neue', fd: "'Bebas Neue',Impact,sans-serif",
      sw: ['#1f2a44', '#f6e3c4', '#e8692c'], deco: ball, decoFit: 'right',
      v: { bg: '#f6e3c4', ink: '#2a1a0e', mute: '#7a5a3e', card: '#fff8ec', line: '#e3c79c', berry: '#1f2a44', pri: '#e8692c', onpri: '#fff', sun: '#ffb21e', blush: '#fbd9b5', paper: '#fff8ec', subc: '#f6c9a6' },
      body: 'repeating-linear-gradient(90deg,transparent 0 118px,rgba(120,70,20,.09) 118px 120px),repeating-linear-gradient(0deg,transparent 0 22px,rgba(120,70,20,.035) 22px 23px),#f6e3c4'
    },
    anime: {
      name: 'Anime', font: 'Mochiy+Pop+One', fd: "'Mochiy Pop One',system-ui,sans-serif",
      sw: ['#2b59c3', '#fff3f8', '#ff4f9a'], deco: anime, decoFit: 'repeat',
      v: { bg: '#fff3f8', ink: '#2d1b3d', mute: '#86627f', card: '#fff', line: '#ffd1e6', berry: '#2b59c3', pri: '#ff4f9a', onpri: '#fff', sun: '#ffd23f', blush: '#ffe3f0', paper: '#fffafc', subc: '#cfe0ff' },
      body: 'radial-gradient(#ffd1e6 1.2px,transparent 1.6px) 0 0/22px 22px,#fff3f8'
    },
    blackmusic: {
      name: 'Black Music', dark: true, font: 'Abril+Fatface', fd: "'Abril Fatface',Georgia,serif",
      sw: ['#0f0905', '#1b120c', '#e6a723'], deco: vinyl, decoFit: 'right',
      v: { bg: '#1b120c', ink: '#f7e9d4', mute: '#c9a982', card: '#261a11', line: '#4a3320', berry: '#0f0905', pri: '#e6a723', onpri: '#1b120c', sun: '#e05a2b', blush: '#2f2014', paper: '#2a1d13', subc: '#e8c98f' },
      body: 'radial-gradient(circle at 100% 0,rgba(230,167,35,.10),transparent 40%),#1b120c'
    },
    rock: {
      name: 'Rock', dark: true, font: 'Metal+Mania&family=Oswald:wght@500;700', fd: "'Oswald',Impact,sans-serif", fh: "'Metal Mania','Oswald',Impact,sans-serif",
      sw: ['#000', '#0d0d0d', '#e10600'], deco: rock, decoFit: 'repeat',
      v: { bg: '#0d0d0d', ink: '#f2f2f2', mute: '#a8a8a8', card: '#181818', line: '#333', berry: '#000', pri: '#e10600', onpri: '#fff', sun: '#f5d000', blush: '#1f1212', paper: '#171717', subc: '#ff8a80' },
      body: `${svg(noise(.05, 1))}, #0d0d0d`
    },
    artist: {
      name: 'Artist', font: 'Permanent+Marker', fd: "'Permanent Marker',cursive",
      sw: ['#23201c', '#f5f0e6', '#2a52be'], deco: paint, decoFit: 'repeat',
      v: { bg: '#f5f0e6', ink: '#1f1d1a', mute: '#6f675c', card: '#fffdf8', line: '#e3dccd', berry: '#23201c', pri: '#2a52be', onpri: '#fff', sun: '#f2c12e', blush: '#e8eefc', paper: '#fffdf8', subc: '#f2c12e' },
      body: 'repeating-linear-gradient(0deg,rgba(0,0,0,.025) 0 1px,transparent 1px 4px),repeating-linear-gradient(90deg,rgba(0,0,0,.02) 0 1px,transparent 1px 4px),#f5f0e6'
    }
  };
  for (const k in S) if (S[k].deco) S[k].decoUrl = svg(S[k].deco);

  const KEYS = ['bg', 'ink', 'mute', 'card', 'line', 'berry', 'pri', 'onpri', 'sun', 'blush', 'paper', 'subc'];
  const PROPS = [...KEYS.map(k => '--' + k), '--fd', '--fh', '--topbg', '--bodybg'];
  function apply(key) {
    const t = S[key] || S.classic, r = document.documentElement.style;
    PROPS.forEach(p => r.removeProperty(p));
    document.documentElement.dataset.skin = S[key] ? key : 'classic';
    if (t.v) {
      KEYS.forEach(k => t.v[k] && r.setProperty('--' + k, t.v[k]));
      r.setProperty('--fd', t.fd); if (t.fh) r.setProperty('--fh', t.fh);
      r.setProperty('--bodybg', t.body || t.v.bg);
      r.setProperty('--topbg', t.decoFit === 'right'
        ? `${t.decoUrl} right -20px center/auto 125% no-repeat, ${t.v.berry}`
        : `${t.decoUrl} 0 0/auto 100% repeat-x, ${t.v.berry}`);
      r.setProperty('color-scheme', t.dark ? 'dark' : 'light');
    } else r.removeProperty('color-scheme');
    if (t.font && !document.getElementById('font-' + key)) {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.id = 'font-' + key;
      l.href = `https://fonts.googleapis.com/css2?family=${t.font}&display=swap`; document.head.append(l);
    }
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t.sw[0];
    try { localStorage.setItem('ut-skin', key) } catch (_) {}
  }
  let saved = 'classic'; try { saved = localStorage.getItem('ut-skin') || 'classic' } catch (_) {}
  apply(saved);
  return { list: S, apply, current: () => document.documentElement.dataset.skin || 'classic' };
})();
