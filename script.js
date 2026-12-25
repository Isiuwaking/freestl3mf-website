// I&J STL3MF Studio — freestl3mf.com
// Free-library categories, gallery switching, special-request pricing.

// ---- Categories with details under each ----
const cats = [
  ["Lamps & Lighting", "Moon, tree, vase and sculpture lamps that glow.",
    ["Size and height in millimetres", "Light type: puck, strip or rotating base", "Colours and filament used", "STL / 3MF format and number of parts", "Layer height, walls, infill, supports, brim"]],
  ["Photo Lamps & Lithophanes", "Your photos glowing in light, thin shell 0.8–2.8 mm.",
    ["How many photos it holds", "Photo size and shape", "Shell thickness for a clear glow", "Light in the base, lift out to charge", "STL / 3MF format and print settings"]],
  ["City Maps & Architecture", "Streets, rivers, buildings and labels in 3D.",
    ["City and area covered", "Plate size and number of parts", "Colours for water, parks and roads", "Label size — readable after printing", "STL / 3MF format and print settings"]],
  ["Home & Household", "Useful things for the home that fit and last.",
    ["Exact size and what it fits", "Strength for its load and use", "One piece or parts that join", "Colours and filament", "STL / 3MF format"]],
  ["Kitchen", "Kitchen helpers, holders and organisers.",
    ["Size and what it holds", "Food-contact note where it matters", "Easy-clean shape", "Colours and filament", "STL / 3MF format and settings"]],
  ["Tools & Functional", "Brackets, holders, jigs and fixes that work.",
    ["Load and use it is built for", "Screw / fit sizes", "Wall thickness and strength", "Orientation for strongest print", "STL / 3MF format"]],
  ["Toys & Games", "Fun prints, moving toys and games.",
    ["Age note and small-parts warning", "Moving parts and how they join", "Size and colours", "Print-in-place or assembly", "STL / 3MF format"]],
  ["Art & Decor", "Sculpture and wall decor with real detail.",
    ["Size and display style", "Colours or paint-after", "Fine-detail layer height", "Supports needed", "STL / 3MF format"]],
  ["Animals", "Real-looking and cute animals.",
    ["Species and pose", "Size and colours", "Paint-after or printed colours", "Supports needed", "STL / 3MF format"]],
  ["Human Figures", "People, couples and gift figures.",
    ["Height and pose", "Colours printed in, one job", "Face detail and layer height", "Base included", "STL / 3MF format"]],
  ["Buildings", "Houses, castles and city pieces.",
    ["Scale and footprint", "Number of parts and joins", "Roof / window detail", "Colours and filament", "STL / 3MF format"]],
  ["Phone Cases & Accessories", "Cases and holders that fit your exact phone.",
    ["Phone type / brand", "Phone model", "Product model and size / fit", "Buttons, camera holes and ports", "STL / 3MF format and flexible filament note"]],
  ["Inventions & Gadgets", "New ideas you will not find everywhere.",
    ["What it does and how it works", "Size, parts and moving pieces", "Strength for its use", "Extra parts to buy, if any", "STL / 3MF format"]],
  ["Education", "Learning models for school and home.",
    ["Subject and what it teaches", "Size and colours", "Labels included", "Safe, strong shape", "STL / 3MF format"]],
  ["Seasonal & Gifts", "Holiday and gift prints for every occasion.",
    ["Occasion and who it is for", "Size and colours", "Personalising: name or photo", "Ready-to-gift finish", "STL / 3MF format"]],
  ["Miniatures & Tabletop", "Small figures and terrain for tabletop games.",
    ["Scale and base size", "Fine-detail layer height", "Supports needed", "Paint-after or printed colours", "STL / 3MF format"]],
  ["Cosplay & Props", "Costume pieces and display props, sized to wear or show.",
    ["Size and how it is worn / held", "Parts and how they join", "Strength for wearing", "Colours or paint-after", "STL / 3MF format and settings"]],
  ["Articulated & Flexi", "Print-in-place moving models, no assembly.",
    ["Print-in-place: hinged or interlocking parts move off the bed", "Built-in clearance so joints stay free", "How it moves and how far it bends", "Size, colours, first-layer and brim advice", "STL / 3MF format"]],
  ["Assembly & Multi-Part", "Split models that join into one bigger, stronger build.",
    ["Number of parts and joining order", "Keyed, threaded, snap-fit or screw joins", "Multi-colour filaments and larger builds", "Glue, screws or extra parts needed, if any", "STL / 3MF format and settings for each part"]],
  ["Parametric & CAD Parts", "Dimension-driven parts where exact fit matters most.",
    ["Exact dimensions and tolerances in millimetres", "Holes, threads and wall thickness", "What it fits, its load and its use", "Material and orientation for strength", "STL / 3MF format and print settings"]],
  ["Gadgets & Electronics", "Holders, cases and mounts for electronics.",
    ["Device it fits, exact size", "Cable and button openings", "Extra parts to buy, if any", "Heat and strength note", "STL / 3MF format"]],
  ["Garden & Outdoor", "Planters, garden helpers and outdoor pieces.",
    ["Size and what it holds / fits", "Sun and weather filament note", "Drainage where it matters", "Strength for outdoor use", "STL / 3MF format"]],
  ["Office & Organizers", "Desk organisers, holders and tidy storage.",
    ["Exact size and what it holds", "Stacking or joining parts", "Colours and filament", "Strong walls, clean finish", "STL / 3MF format"]],
  ["Fashion & Jewelry", "Wearable prints, earrings, pendants and accessories.",
    ["Size and how it is worn", "Fine-detail layer height", "Colours and finish", "Extra findings to buy, if any", "STL / 3MF format"]],
  ["3D Printer Accessories", "Spool holders, tools and upgrades for your printer.",
    ["Printer model it fits", "Exact fit sizes", "Strength and heat note", "Orientation for strongest print", "STL / 3MF format"]],
  ["Vehicles", "Cars, boats, planes and machines to display or play.",
    ["Scale and size", "Wheels / moving parts", "Number of parts and joins", "Colours printed in or paint-after", "STL / 3MF format"]],
  ["Board Games & Puzzles", "Game pieces, inserts, puzzles and brain teasers.",
    ["Game it fits / how it plays", "Piece size and count", "Storage box included or not", "Colours for each player", "STL / 3MF format"]],
  ["Bathroom", "Bathroom holders, organisers and helpers.",
    ["Exact size and what it fits", "Water-friendly shape and filament", "Wall-mount or stand", "Easy-clean finish", "STL / 3MF format"]],
  ["Music", "Instrument helpers, stands and music gifts.",
    ["Instrument it fits, exact size", "Strength for its load", "Soft-contact / felt note", "Colours and filament", "STL / 3MF format"]]
];

const catsEl = document.getElementById('cats');
const searchEl = document.getElementById('catSearch');
const sortEl = document.getElementById('catSort');
const countEl = document.getElementById('catCount');
const emptyEl = document.getElementById('catEmpty');

function renderCats() {
  const q = (searchEl.value || '').trim().toLowerCase();
  let list = cats.filter(c =>
    !q || (c[0] + ' ' + c[1] + ' ' + c[2].join(' ')).toLowerCase().includes(q));
  if (sortEl.value === 'az') list = [...list].sort((a, b) => a[0].localeCompare(b[0]));
  if (sortEl.value === 'za') list = [...list].sort((a, b) => b[0].localeCompare(a[0]));
  catsEl.innerHTML = list.map(c =>
    `<article class="cat"><div class="fmt"><span class="free">FREE</span><span>STL</span><span class="mf">3MF</span></div><h3>${c[0]}</h3><p class="cat-desc">${c[1]}</p>` +
    `<ul>${c[2].map(d => `<li>${d}</li>`).join('')}</ul>` +
    `<p class="coming">First free files coming</p></article>`).join('');
  emptyEl.hidden = list.length > 0;
  countEl.textContent = q
    ? `${list.length} of ${cats.length} categories match “${searchEl.value.trim()}”`
    : `${cats.length} categories — first free files coming to each`;
}
searchEl.addEventListener('input', renderCats);
sortEl.addEventListener('change', renderCats);
renderCats();

// ---- Category tiles: same list as the library, tap to filter ----
function wireCatTiles(el) {
  if (!el) return;
  el.querySelectorAll('button[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      searchEl.value = btn.dataset.cat;
      renderCats();
      document.getElementById('free').scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
}

// Hero headline categories: first categories + see-all, part of the headline area
const heroCatsEl = document.getElementById('heroCats');
if (heroCatsEl) {
  heroCatsEl.innerHTML = cats.slice(0, 8).map(c =>
    `<button type="button" class="hero-cat" data-cat="${c[0]}">${c[0]}</button>`).join('') +
    `<a class="hero-cat see-all" href="#categories">See all ${cats.length} categories →</a>`;
  wireCatTiles(heroCatsEl);
}

// Home-page category tiles: all categories, right under the hero
const homeCatsEl = document.getElementById('homeCats');
if (homeCatsEl) {
  homeCatsEl.innerHTML = cats.map(c =>
    `<button type="button" class="home-cat" data-cat="${c[0]}"><strong>${c[0]}</strong><span>FREE · STL · 3MF</span></button>`).join('');
  wireCatTiles(homeCatsEl);
}

// ---- Lamp galleries: tap a thumbnail to change the main photo ----
document.querySelectorAll('.thumbs[data-gallery]').forEach(group => {
  const main = document.getElementById(group.dataset.gallery);
  const cap = group.dataset.caption ? document.getElementById(group.dataset.caption) : null;
  if (!main) return;
  const buttons = group.querySelectorAll('button[data-src]');
  buttons.forEach((btn, i) => {
    if (i === 0) btn.classList.add('active');
    btn.addEventListener('click', () => {
      main.src = btn.dataset.src;
      if (cap && btn.dataset.cap) cap.textContent = btn.dataset.cap;
      buttons.forEach(b => b.classList.toggle('active', b === btn));
    });
  });
});

// ---- Special request: category hints + automatic easy/hard price ----
const hints = {
  'Phone case': 'For a phone case, please write: phone type/brand, phone model, product model, size/fit, and where the buttons and camera holes are.',
  'Photo lamp': 'For a photo lamp, please write how many photos, the size you want, and the glow colour you like. You can email the photos after.',
  'City map': 'For a city map, please write the city, the area, the size, and the colours you want for water, parks and roads.',
  'Lamp': 'For a lamp, please write the size, the shape, the glow colour, and whether the light should lift out for charging.'
};
const reqCategory = document.getElementById('reqCategory');
const reqHint = document.getElementById('reqHint');
function showHint() { reqHint.textContent = hints[reqCategory.value] || ''; }
reqCategory.addEventListener('change', showHint);
showHint();

const q1 = document.getElementById('q1');
const q2 = document.getElementById('q2');
const idea = document.getElementById('idea');
const priceBox = document.getElementById('priceBox');
const priceField = document.getElementById('priceField');

function price() {
  let s = (+q1.value) + (+q2.value);
  const text = idea.value.toLowerCase();
  if (/photo|face|map|city|moving|motor|light|thread|exact|fit|detailed|phone case|portrait/.test(text)) s += 2;
  if (['Photo lamp', 'City map', 'Human figures'].includes(reqCategory.value)) s += 1;
  const hard = s >= 3;
  const t = hard ? 'Hard design · CA$5' : 'Easy design · CA$3';
  priceBox.textContent = t + (hard
    ? ' — detailed work. We confirm by email before building.'
    : ' — simple work. We confirm by email before building.');
  priceField.value = t;
}
[q1, q2, idea, reqCategory].forEach(el => el.addEventListener('input', price));
price();

// ---- Popular-search chips ----
document.querySelectorAll('.chips button[data-search]').forEach(btn => {
  btn.addEventListener('click', () => {
    searchEl.value = btn.dataset.search;
    renderCats();
    document.getElementById('cats').scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// ---- Lamp photos: side-by-side duo, click for bold/big lightbox view ----
(function () {
  const duoImgs = document.querySelectorAll('.photo-duo img');
  if (!duoImgs.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-hidden', 'true');
  box.setAttribute('aria-label', 'Big lamp photo view');
  box.innerHTML =
    '<button type="button" class="lightbox-close" aria-label="Close big photo">&times;</button>' +
    '<div class="lightbox-inner">' +
      '<img class="lightbox-img" alt="">' +
      '<p class="lightbox-caption"></p>' +
      '<div class="lightbox-actions"><a class="lightbox-download" href="#" download>Download STL + 3MF — FREE</a></div>' +
    '</div>';
  document.body.appendChild(box);

  const bigImg = box.querySelector('.lightbox-img');
  const caption = box.querySelector('.lightbox-caption');
  const download = box.querySelector('.lightbox-download');
  const closeBtn = box.querySelector('.lightbox-close');
  let lastFocus = null;

  function closeBox() {
    box.classList.remove('open');
    box.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    bigImg.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }

  function openBox(img) {
    const card = img.closest('.model-card');
    const fig = img.closest('figure');
    const figCap = fig ? fig.querySelector('figcaption') : null;
    const tag = card ? card.querySelector('.tag') : null;
    const order = card ? card.querySelector('a.order[href]') : null;

    lastFocus = img;
    bigImg.src = img.currentSrc || img.src;
    bigImg.alt = img.alt || '';
    caption.textContent = '';
    caption.append(document.createTextNode(tag ? tag.textContent.trim() : (img.alt || 'Lamp photo')));
    const sub = document.createElement('span');
    sub.textContent = figCap ? figCap.textContent.trim() : '';
    caption.append(sub);

    if (order) {
      download.href = order.getAttribute('href');
      download.textContent = order.textContent.trim();
      download.setAttribute('download', '');
      download.style.display = '';
    } else {
      download.style.display = 'none';
    }

    box.classList.add('open');
    box.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    closeBtn.focus();
  }

  duoImgs.forEach(img => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.title = 'Click for big view';
    img.addEventListener('click', () => openBox(img));
    img.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBox(img); }
    });
  });

  closeBtn.addEventListener('click', closeBox);
  box.addEventListener('click', e => { if (e.target === box) closeBox(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && box.classList.contains('open')) closeBox();
  });
})();
