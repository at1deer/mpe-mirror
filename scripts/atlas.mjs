// Shared public directory. No remote fonts, analytics, or live API dependency.
const e = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const repeat = (n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const mark = '<svg viewBox="0 0 46 56" width="30" height="36" aria-hidden="true"><path fill="#eec643" d="M23 0 43 28 23 56 3 28Z"/></svg>';
const mirror = 'https://mirror.modalpathethics.com', relay = 'https://relay.modalpathethics.com';
export function sky(r) {
  const tone=r?'#88e8c7':'#efd083',warm=r?'#ffcf7b':'#9ec8ea';
  let seed=81;
  const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
  const ticks=repeat(120,i=>`<path transform="rotate(${i*3})" d="M0 -165v${i%5?3:9}"/>`);
  const tile=`<path id="petal" d="M0 0 42 -58 0 -116 -42 -58Z" fill="url(#foil)" stroke="${tone}" stroke-width="1.3"/>`;
  const flower=repeat(5,i=>`<use href="#petal" transform="rotate(${i*72})"/>`);
  const orbit=repeat(24,i=>`<ellipse rx="${88+i*2}" ry="${144-i*3}" transform="rotate(${i*7.5})" opacity=".35"/>`);
  const waves=repeat(27,i=>`<path opacity="${(.12+i/85).toFixed(2)}" d="M-5 ${235+i*3} C180 ${75+i*8},325 ${430-i*9},535 205 S860 ${58+i*9},1110 ${214+i*4}"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 410" fill="none">
  <defs><radialGradient id="void"><stop stop-color="${r?'#144f48':'#694521'}"/><stop offset=".54" stop-color="${r?'#0b2528':'#242134'}"/><stop offset="1" stop-color="#060708"/></radialGradient>
  <linearGradient id="foil" x2=".7" y2="1"><stop stop-color="${tone}" stop-opacity=".75"/><stop offset=".62" stop-color="${tone}" stop-opacity=".02"/><stop offset="1" stop-color="${warm}" stop-opacity=".65"/></linearGradient>
  ${tile}
  <g id="rosette"><g stroke="${tone}" stroke-width=".75">${ticks}<circle r="161" opacity=".45"/><circle r="150"/><circle r="117" opacity=".7"/><g class="spin">${orbit}</g></g><g class="back">${flower}</g><g transform="rotate(36) scale(.618)">${flower}</g><circle r="21" fill="#080a0c" stroke="${warm}"/><path fill="${warm}" d="M0 -16 11 0 0 16 -11 0Z"/></g></defs>
  <style>@media(prefers-reduced-motion:no-preference){.spin{animation:turn 96s linear infinite}.back{animation:turn 72s linear infinite reverse}.beam{stroke-dasharray:2 38;animation:drift 7s linear infinite}}@keyframes turn{to{transform:rotate(360deg)}}@keyframes drift{to{stroke-dashoffset:-240}}</style>
  <path fill="url(#void)" d="M0 0H1100V410H0Z"/>
  ${repeat(420,()=>`<circle cx="${(rand()*1100).toFixed(1)}" cy="${(rand()*410).toFixed(1)}" r="${(.25+rand()**4*1.5).toFixed(2)}" fill="${rand()>.5?tone:warm}" opacity="${(.16+rand()*.8).toFixed(2)}"/>`)}
  <g stroke="${tone}" stroke-width=".65">${waves}</g>
  <path d="M0 205H1100" stroke="${warm}" opacity=".48"/>
  ${r?'<use href="#rosette" transform="translate(347 205) scale(.92)"/><use href="#rosette" transform="translate(753 205) scale(-.92 .92)"/>':'<use href="#rosette" transform="translate(550 205) scale(1.12)"/>'}
  <g stroke="${warm}">${r?'<path class="beam" d="M370 205H730" stroke-linecap="round" stroke-width="5"/><path d="M550 175 572 205 550 235 528 205Z" fill="#102927"/><path d="M550 190 561 205 550 220 539 205Z" fill="#fdcd7a"/>':repeat(2,i=>`<g transform="translate(${i?257:843} 205)"><circle r="26" fill="#070709"/><circle r="36" stroke-dasharray="1 5"/><path fill="${tone}" d="M0 -21 15 0 0 21 -15 0Z"/></g>`)}</g></svg>`;
}
export function home(items,stamp,books=null){
 const r=!!books,name=r?'Relay':'Mirror';
 const keys=items.map(a=>a.tags).flat();
 const tags=[...new Set(keys)].sort((a,b)=>a.localeCompare(b));
 const date=stamp.slice(0,16).replace('T',' · ')+' UTC';
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${name} — Modal Path Ethics</title>
 <meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,noarchive">
 <link rel="canonical" href="https://modalpathethics.com/"><link rel="icon" href="/tile.svg"><link rel="stylesheet" href="/atlas.css">
 <script src="/atlas.js" defer></script></head><body class="${r?'relay':'mirror'}">
 <header><a class="brand" href="https://modalpathethics.com/">${mark}Modal Path Ethics</a>
 <nav><a href="${mirror}" ${r?'':'aria-current="page"'}>Mirror</a><a href="${relay}" ${r?'aria-current="page"':''}>Relay</a><a href="/llms.txt">Agents ↗︎</a></nav></header>
 <main><section class="plate"><div class="intro"><small>${r?'II &nbsp; / &nbsp; Recovery library':'I &nbsp; / &nbsp; Published archive'}</small><h1>${name}</h1>
 <p>${r?'Books, papers and a second copy of the published articles. The texts stay here if the main site goes down.':'Read the published work in plain HTML or Markdown. Search by title, subject or series.'}</p>
 <time datetime="${stamp}">${date}</time></div><img alt="" src="/${r?'relay':'mirror'}.svg" width="1100" height="410"></section>
 <div class="strip"><a href="#articles">${items.length} articles ↓</a>${r?`<a href="#books">${books.length} PDFs ↓</a>`:`<a href="${relay}/#books">Books ↗︎</a>`}<a href="/articles/index.json">JSON index</a><a href="/articles/index.md">Markdown index</a><a href="/articles/all-articles.md">Full corpus</a><a href="/manifest.json">Manifest</a>${r?'':'<a href="/rss.xml">RSS</a>'}</div>
 ${r?`<section id="books"><div class="line"><h2>Books &amp; papers</h2><a href="/library/index.json">PDF index ↗︎</a></div>
 <p class="note">The text files are searchable extracts. Check equations, figures and page numbers against the PDFs.</p>
 <div class="shelf">${books.map((b,i)=>`<article><div class="spine" aria-hidden="true"><svg viewBox="-32 -48 64 96"><g stroke="currentColor" fill="none" stroke-width=".8">${repeat(5+i%5,j=>`<path transform="rotate(${j*180/(5+i%5)+i*9})" d="M0 -28 18 0 0 28 -18 0Z"/>`)}</g></svg></div><div><small>${String(i+1).padStart(2,'0')} / ${b.pages} pp.</small><h3>${e(b.title)}</h3><a href="/library/${b.id}.pdf">PDF · ${(b.bytes/1e6).toFixed(1)} MB</a> &nbsp; <a href="/library/${b.id}.txt">Text</a>${b.note?'<p class="note">Reduced image resolution</p>':''}</div></article>`).join('')}</div></section>`:''}
 <section id="articles"><div class="line"><h2>Article index</h2><output aria-live="polite">${items.length} entries</output></div>
 <div class="controls" hidden><input type="search" placeholder="Search articles…" aria-label="Search titles, tags and summaries"><select aria-label="Filter by tag"><option value="">All subjects</option>${tags.map((t,i)=>`<option value="${i}">${e(t)}</option>`).join('')}</select><button type="button">Reset</button></div>
 <div id="entries">${items.map(a=>`<div class="entry" data-tags="${a.tags.map(t=>tags.indexOf(t)).join(',')}" data-excerpt="${e(a.excerpt)}"><time>${a.published_at.slice(0,10)}</time><a href="/articles/${a.slug}.${r?'md':'html'}">${e(a.title)}</a><a class="format" href="${r?e(a.canonical_url):'/articles/'+a.slug+'.md'}">${r?'Original ↗︎':'MD ↓'}</a></div>`).join('')}</div>
 <p id="empty" hidden>No matches. Try a different subject or a shorter phrase.</p></section>
 <footer><a href="#">Back to top ↑</a> &nbsp; · &nbsp; <a href="https://modalpathethics.com/">Modal Path Ethics</a><p>Published work only. ${r?'This is a dated copy. Confirm current status on the mirror when available. The private exchange runs separately.':'See the <a href="/meta/provenance.json">source record</a> for this edition.'}</p></footer></main></body></html>`;
}
