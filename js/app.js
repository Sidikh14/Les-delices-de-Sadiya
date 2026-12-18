(() => {
'use strict';
const $ = (k, r) => /^[#.]|\s|\[/.test(k) || r ? (r || document).querySelector(k) : document.getElementById(k);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const fmt = n => new Intl.NumberFormat(LOCALE, { style: 'currency', currency: CURRENCY }).format(n);
const fmt0 = n => new Intl.NumberFormat(LOCALE, { style: 'currency', currency: CURRENCY, maximumFractionDigits: 0 }).format(n);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ic = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const waL = t => 'https://wa.me/' + PH + '?text=' + encodeURIComponent(t);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const qty = D.map(() => 0);

/* ---------- Hero, liens WhatsApp, pied de page ---------- */
$('minp').textContent = fmt(Math.min(...D.map(d => d[2])));
$('hwa').href = waL('Bonjour Les Délices de SADIYA, je souhaite passer une commande.');
$('fwa').href = waL('Bonjour Les Délices de SADIYA, j’ai une question.');
$('yr').textContent = new Date().getFullYear();

/* ---------- Carte : filtres + plats ---------- */
const cats = ['Tous', ...CATS.filter(c => D.some(d => d[5] === c))];
$('filters').innerHTML = cats.map((c, i) => `<button type="button" class="chip${i ? '' : ' on'}" data-c="${esc(c)}" aria-pressed="${!i}">${esc(c)}</button>`).join('');
$('menu').innerHTML = D.map((d, i) => `
<article class="dish" data-c="${esc(d[5])}" data-i="${i}">
 <div class="dish-img"><img src="${d[3]}" width="640" height="640" alt="${esc(d[0] + ' : ' + d[1].replace(/\.$/, '').toLowerCase())}" loading="lazy" decoding="async"></div>
 <div class="dish-b">
  <div class="dish-t"><h3>${esc(d[0])}</h3><span class="price">${fmt(d[2])}</span></div>
  <p>${esc(d[1])}</p>
  <div class="dish-a">
   <button type="button" class="addbtn" data-i="${i}" data-d="1">${ic('plus')}Ajouter</button>
   <div class="step" hidden><button type="button" data-i="${i}" data-d="-1" aria-label="Retirer un ${esc(d[0])}">${ic('minus')}</button><b>0</b><button type="button" data-i="${i}" data-d="1" aria-label="Ajouter un ${esc(d[0])}">${ic('plus')}</button></div>
  </div>
 </div>
</article>`).join('');

let ft = 0;
$('filters').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  $$('#filters .chip').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  const g = $('menu'), c = b.dataset.c;
  g.classList.add('out'); clearTimeout(ft);
  ft = setTimeout(() => {
    $$('.dish', g).forEach(el => { el.hidden = !(c === 'Tous' || el.dataset.c === c); });
    g.classList.remove('out');
  }, calm ? 0 : 180);
});

/* ---------- Panier (logique conservée) ---------- */
const mode = () => document.querySelector('input[name="md"]:checked').value;
function ui() {
  try { localStorage.setItem('sadiya-cart', JSON.stringify({ q: qty, f: [$('nm').value, mode(), $('ad').value, $('nt').value] })); } catch (e) {}
  let tot = 0, n = 0, h = '', msg = '';
  D.forEach((d, i) => {
    if (!qty[i]) return;
    const l = qty[i] * d[2]; tot += l; n += qty[i];
    h += `<div class="ln"><img src="${d[3]}" alt="" width="64" height="64"><div class="ln-i"><span class="lt">${esc(d[0])}</span><span class="lu">${fmt(d[2])}</span>
      <span class="lq"><button type="button" data-i="${i}" data-d="-1" aria-label="Retirer un ${esc(d[0])}">${ic('minus')}</button><b>${qty[i]}</b><button type="button" data-i="${i}" data-d="1" aria-label="Ajouter un ${esc(d[0])}">${ic('plus')}</button></span></div>
      <div class="ln-r"><span class="lp">${fmt(l)}</span><button type="button" class="rm" data-i="${i}" data-d="-99" aria-label="Supprimer ${esc(d[0])}">${ic('trash')}</button></div></div>`;
    msg += `- ${qty[i]} × ${d[0]} (${fmt(l)})\n`;
  });
  $('lines').innerHTML = h || `<div class="empty"><p>Votre panier est vide.</p><a class="btn btn-line" href="#carte" data-close>Découvrir la carte</a></div>`;
  $('total').textContent = fmt(tot);
  $('cc').textContent = n; $('cc').hidden = !n;
  $('cbn').textContent = n; $('cbt').textContent = fmt(tot);
  $('cartbar').hidden = !n || dr.classList.contains('on');
  document.body.classList.toggle('has-cart', !!n);
  $('cartpill').setAttribute('aria-label', n ? `Ouvrir le panier (${n} plat${n > 1 ? 's' : ''})` : 'Ouvrir le panier');
  $('clr').hidden = !n;
  $('dform').hidden = !n;
  $('adw').hidden = mode() !== 'Livraison';
  $$('.dish').forEach(el => {
    const i = +el.dataset.i, q = qty[i];
    $('.addbtn', el).hidden = q > 0; $('.step', el).hidden = !q; $('.step b', el).textContent = q;
  });
  const wa = $('wa'), liv = mode() === 'Livraison', needAd = liv && !$('ad').value.trim();
  if (!n || needAd) {
    wa.classList.add('off'); wa.setAttribute('aria-disabled', 'true'); wa.href = '#carte';
    $('hint').textContent = !n ? 'Ajoutez au moins un plat pour activer l’envoi.' : 'Indiquez votre adresse ou zone pour la livraison.';
    $('hint').style.display = 'block';
    return;
  }
  $('hint').style.display = 'none'; wa.classList.remove('off'); wa.setAttribute('aria-disabled', 'false');
  const nm = $('nm').value.trim(), nt = $('nt').value.trim();
  wa.href = waL(`Bonjour Les Délices de SADIYA, je souhaite commander :\n${msg}Total : ${fmt(tot)}\n${nm ? 'Nom : ' + nm + '\n' : ''}Mode : ${mode()}\n${liv ? 'Adresse : ' + $('ad').value.trim() + '\n' : ''}${nt ? 'Remarques : ' + nt : ''}`.trimEnd());
}
function bump() { const b = $('cartpill'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
function add(i, d, toastIt) {
  const o = qty[i]; qty[i] = cl(o + d, 0, 99);
  if (qty[i] === o) return;
  ui();
  if (d > 0) { navigator.vibrate && navigator.vibrate(10); bump(); if (toastIt) toast(`${D[i][0]} ajouté au panier`); }
}
$('menu').addEventListener('click', e => {
  const b = e.target.closest('button[data-i]'); if (!b) return;
  const i = +b.dataset.i, d = +b.dataset.d, card = b.closest('.dish'), wasAdd = b.classList.contains('addbtn');
  add(i, d, d > 0);
  if (wasAdd) { const p = $('.step button[data-d="1"]', card); p && p.focus(); }
  else if (!qty[i]) $('.addbtn', card).focus();
});
$('lines').addEventListener('click', e => {
  if (e.target.closest('[data-close]')) { openD(false); return; }
  const b = e.target.closest('button[data-i]'); if (!b) return;
  const i = b.dataset.i, d = +b.dataset.d; add(+i, d);
  const nb = $('lines').querySelector(`button[data-i="${i}"][data-d="${d === -99 ? -1 : d}"]`) || $('lines').querySelector('button[data-i]');
  if (nb) nb.focus(); else $('cx').focus();
});
$('clr').onclick = () => { qty.fill(0); ui(); $('cx').focus(); };
$('wa').addEventListener('click', e => { if ($('wa').classList.contains('off')) { e.preventDefault(); if (!$('adw').hidden && !$('ad').value.trim() && qty.some(Boolean)) $('ad').focus(); } });

try {
  const sv = JSON.parse(localStorage.getItem('sadiya-cart') || 'null');
  if (sv) {
    (sv.q || []).forEach((v, i) => { if (i < qty.length) qty[i] = cl(v | 0, 0, 99); });
    const f = sv.f || [];
    if (typeof f[0] === 'string') $('nm').value = f[0];
    const r = $$('input[name="md"]').find(x => x.value === f[1]); if (r) r.checked = true;
    if (typeof f[2] === 'string') $('ad').value = f[2];
    if (typeof f[3] === 'string') $('nt').value = f[3];
  }
} catch (e) {}
['nm', 'ad', 'nt'].forEach(id => $(id).addEventListener('input', ui));
$$('input[name="md"]').forEach(r => r.addEventListener('change', ui));

/* ---------- Toast ---------- */
let tt = 0;
function toast(t) {
  $('toastt').textContent = t; $('toast').classList.add('on'); clearTimeout(tt);
  tt = setTimeout(() => $('toast').classList.remove('on'), 2600);
}
$('toastb').onclick = () => { $('toast').classList.remove('on'); openD(true); };

/* ---------- Tiroir ---------- */
const dr = $('drawer'), ov = $('ov'); let lastF = null;
dr.inert = true;
function openD(o) {
  if (o) lastF = document.activeElement;
  dr.classList.toggle('on', o); ov.classList.toggle('on', o); dr.inert = !o;
  document.body.style.overflow = o ? 'hidden' : '';
  if (o) { $('toast').classList.remove('on'); setTimeout(() => $('cx').focus(), 60); }
  else if (lastF && lastF.focus) { lastF.focus(); lastF = null; }
  $('cartbar').hidden = o || !qty.some(Boolean);
}
$('cartpill').onclick = () => openD(true);
$('cartbar').onclick = () => openD(true);
$('cx').onclick = () => openD(false);
ov.onclick = () => openD(false);
addEventListener('keydown', e => {
  if (!dr.classList.contains('on')) return;
  if (e.key === 'Escape') openD(false);
  if (e.key === 'Tab') {
    const f = $$('a[href],button:not([hidden]),input:not([hidden]),textarea', dr).filter(x => x.offsetParent !== null);
    if (!f.length) return;
    const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});

/* ---------- Traiteur : devis WhatsApp (logique conservée) ---------- */
(function () {
  const st = { ev: '', sv: '', pl: new Set(), any: false }, td = new Date();
  const iso = new Date(td - td.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const touched = new Set(); let tried = false;
  $('tdate').min = iso;
  const pr = (b, on) => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); };
  const chip = (box, lab, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = lab; b.setAttribute('aria-pressed', 'false'); b.onclick = () => { fn(b); up(); }; box.appendChild(b); return b; };
  const single = (box, key, items, f) => { const bs = items.map(v => chip(box, v, () => { st[key] = st[key] === v ? '' : v; if (f) touched.add(f); bs.forEach((x, i) => pr(x, items[i] === st[key])); })); };
  single($('tev'), 'ev', ['Mariage', 'Baptême', 'Anniversaire', 'Dîner privé', 'Entreprise', 'Autre'], 'ev');
  single($('tsv'), 'sv', ['Retrait', 'Livraison', 'Service sur place']);
  const pb = D.map((d, i) => chip($('tpl'), d[0], () => { st.any = false; st.pl.has(i) ? st.pl.delete(i) : st.pl.add(i); sync(); }));
  const ab = chip($('tpl'), 'Conseillez-moi', () => { st.any = !st.any; if (st.any) st.pl.clear(); sync(); });
  function sync() { pb.forEach((b, i) => pr(b, st.pl.has(i))); pr(ab, st.any); }
  const PRE = [25, 50, 100, 200];
  PRE.forEach(n => chip($('tpre'), n + ' pers.', () => { $('tguests').value = n; touched.add('guests'); }));
  const gv = () => Math.max(0, Math.floor(+$('tguests').value || 0));
  $('gm').onclick = () => { $('tguests').value = Math.max(1, gv() - 5); touched.add('guests'); up(); };
  $('gp').onclick = () => { $('tguests').value = Math.min(5000, gv() + 5); touched.add('guests'); up(); };
  const map = { tdate: 'date', tguests: 'guests', tplace: 'place', tname: 'name' };
  ['tdate', 'tguests', 'tplace', 'tname', 'tnote'].forEach(id => {
    $(id).addEventListener('input', up);
    $(id).addEventListener('blur', () => { if (map[id]) { touched.add(map[id]); up(); } });
  });
  function up() {
    const g = gv(), nm = $('tname').value.trim(), pl = $('tplace').value.trim(), dt = $('tdate').value, note = $('tnote').value.trim();
    $$('#tpre .chip').forEach((b, i) => pr(b, g === PRE[i]));
    const pool = st.pl.size ? [...st.pl] : D.map((_, i) => i), avg = pool.reduce((s, i) => s + D[i][2], 0) / pool.length;
    const est = g ? Math.round(g * avg / 10) * 10 : 0;
    $('est').hidden = !g;
    if (g) {
      $('estv').textContent = '≈ ' + fmt0(est);
      $('estd').textContent = `${g} invité${g > 1 ? 's' : ''} × ~${fmt(avg)} (${st.pl.size ? 'prix moyen des plats choisis' : 'prix moyen de la carte'}). Le devis final est confirmé par SADIYA.`;
    }
    const days = dt ? Math.round((new Date(dt + 'T00:00') - new Date(iso + 'T00:00')) / 864e5) : 99;
    $('tsoon').hidden = !(dt && days >= 0 && days < 7);
    const bad = { ev: !st.ev, date: !dt || days < 0, guests: !g, place: !pl, name: !nm };
    const lbl = { ev: 'le type d’événement', date: 'la date', guests: 'le nombre d’invités', place: 'le lieu', name: 'votre nom' };
    $$('#tform .fg[data-f]').forEach(el => { const k = el.dataset.f; el.classList.toggle('err', !!bad[k] && (tried || touched.has(k))); });
    const miss = Object.keys(bad).filter(k => bad[k]).map(k => lbl[k]);
    const wa = $('twa');
    if (miss.length) {
      wa.classList.add('off'); wa.setAttribute('aria-disabled', 'true'); wa.href = '#traiteur';
      $('thint').textContent = 'Il manque : ' + miss.join(', ') + '.'; $('thint').style.display = 'block'; return;
    }
    wa.classList.remove('off'); wa.setAttribute('aria-disabled', 'false'); $('thint').style.display = 'none';
    const dd = new Date(dt + 'T00:00').toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const plats = st.any || !st.pl.size ? 'À conseiller' : [...st.pl].sort((a, b) => a - b).map(i => D[i][0]).join(', ');
    wa.href = waL(['Bonjour Les Délices de SADIYA, je souhaite un devis traiteur.', '', `🎉 Événement : ${st.ev}`, `📅 Date : ${dd}`, `👥 Invités : ${g}`, `📍 Lieu : ${pl}`, st.sv ? `🛵 Service : ${st.sv}` : '', `🍽️ Plats : ${plats}`, `💰 Estimation indicative : ≈ ${fmt(est)}`, `👤 Nom : ${nm}`, note ? `📝 Remarques : ${note}` : ''].filter((l, i) => l !== '' || i === 1).join('\n'));
  }
  $('twa').addEventListener('click', e => {
    if (!$('twa').classList.contains('off')) return;
    e.preventDefault(); tried = true; up();
    const first = $('#tform .fg.err'); if (first) { first.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); const f = $('input', first); f && f.focus({ preventScroll: true }); }
  });
  up();
})();

/* ---------- Header, menu mobile ---------- */
const hdr = $('hdr'), arch = $('arch'); let tick = false;
function onScroll() {
  tick = false; const y = scrollY;
  hdr.classList.toggle('sc', y > 24);
  if (!calm && y < innerHeight && innerWidth > 800) arch.style.setProperty('--py', (y * .06).toFixed(1) + 'px');
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();
const mn = $('mnav'), bg = $('burger');
const setMenu = o => { mn.hidden = !o; bg.setAttribute('aria-expanded', o); hdr.classList.toggle('mopen', o); };
bg.onclick = () => setMenu(mn.hidden);
mn.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !mn.hidden) { setMenu(false); bg.focus(); } });

/* ---------- Apparition au scroll ---------- */
const rv = $$('[data-rv]');
if ('IntersectionObserver' in window && !calm) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  rv.forEach(el => io.observe(el));
  $$('.dish').forEach((c, i) => { c.style.setProperty('--d', (i % 3) * .07 + 's'); c.setAttribute('data-rv', ''); io.observe(c); });
} else { rv.forEach(el => el.classList.add('in')); $$('.dish').forEach(c => c.classList.add('in')); }

/* ---------- Partage ---------- */
$('share').onclick = async () => {
  const url = location.href.split('#')[0], b = $('share'), s = $('span', b);
  let ok = false;
  try { await navigator.clipboard.writeText(url); ok = true; } catch (e) {
    try { const t = document.createElement('textarea'); t.value = url; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); ok = document.execCommand('copy'); t.remove(); } catch (e2) {}
  }
  if (!ok && navigator.share) { navigator.share({ title: document.title, url }).catch(() => {}); return; }
  s.textContent = ok ? 'Lien copié' : 'Copiez l’adresse du navigateur';
  b.classList.toggle('done', ok); b.querySelector('use').setAttribute('href', ok ? '#i-check' : '#i-share');
  setTimeout(() => { s.textContent = 'Partager le site'; b.classList.remove('done'); b.querySelector('use').setAttribute('href', '#i-share'); }, 2200);
};

/* ---------- Données structurées & PWA ---------- */
const ld = document.createElement('script'); ld.type = 'application/ld+json';
ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Restaurant', name: 'Les Délices de SADIYA', description: 'Restaurant et traiteur événementiel sénégalais.', servesCuisine: 'Sénégalaise', hasMenu: { '@type': 'Menu', hasMenuSection: { '@type': 'MenuSection', name: 'Plats', hasMenuItem: D.map(d => ({ '@type': 'MenuItem', name: d[0], description: d[1], offers: { '@type': 'Offer', price: d[2].toFixed(2), priceCurrency: CURRENCY } })) } } });
document.head.appendChild(ld);
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

ui();
})();
