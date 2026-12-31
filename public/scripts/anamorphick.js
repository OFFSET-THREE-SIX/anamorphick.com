/* ANAMORPHICK site script: menu, search, sticky nav, reveal, theme, forms,
   countdowns, lite YouTube, shop filters and the Shopify cart. No framework. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var body = document.body;
  var lang = body.dataset.lang || 'en';
  var scrim = $('#scrim');

  /* ---------- overlays: menu, search, cart ---------- */
  var panels = { menu: $('#menu'), search: $('#search'), cart: $('#cart') };
  function closeAll() {
    Object.keys(panels).forEach(function (k) { var p = panels[k]; if (p) { p.classList.remove('open'); p.setAttribute('aria-hidden', 'true'); } });
    scrim && scrim.classList.remove('open');
    var mb = $('#menuBtn'); mb && mb.setAttribute('aria-expanded', 'false');
    body.style.overflow = '';
  }
  function open(name) {
    closeAll();
    var p = panels[name]; if (!p) return;
    p.classList.add('open'); p.setAttribute('aria-hidden', 'false');
    if (name !== 'search' && scrim) scrim.classList.add('open');
    if (name === 'menu') { var mb = $('#menuBtn'); mb && mb.setAttribute('aria-expanded', 'true'); }
    body.style.overflow = 'hidden';
    if (name === 'search') { loadIndex(); setTimeout(function () { var i = $('#searchInput'); i && i.focus(); }, 60); }
  }
  [['#menuBtn', 'menu'], ['#searchBtn', 'search'], ['#cartBtn', 'cart']].forEach(function (pair) {
    var b = $(pair[0]); b && b.addEventListener('click', function () { open(pair[1]); });
  });
  ['#menuClose', '#searchClose', '#cartClose'].forEach(function (s) { var b = $(s); b && b.addEventListener('click', closeAll); });
  scrim && scrim.addEventListener('click', closeAll);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
    if (e.key === '/' && !/input|textarea|select/i.test((e.target.tagName || ''))) { e.preventDefault(); open('search'); }
  });
  $$('#menu nav a').forEach(function (a) { a.addEventListener('click', closeAll); });

  /* "Subscribe" links scroll to the page's Dispatch form, or the footer one. */
  $$('[data-dispatch]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = $('#dispatch');
      if (!target) return;
      e.preventDefault(); closeAll();
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      var input = $('input[type=email]', target); input && setTimeout(function () { input.focus({ preventScroll: true }); }, 500);
    });
  });

  /* ---------- search ---------- */
  var index = null;
  function loadIndex() {
    if (index) return;
    fetch((lang === 'ja' ? '/ja' : '') + '/search.json').then(function (r) { return r.json(); }).then(function (d) { index = d; render(); }).catch(function () { index = []; });
  }
  var input = $('#searchInput'), out = $('#searchResults');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render() {
    if (!input || !out || !index) return;
    var q = input.value.trim().toLowerCase();
    if (!q) { out.innerHTML = ''; return; }
    var words = q.split(/\s+/);
    var hits = index.filter(function (it) { var hay = (it.title + ' ' + it.text + ' ' + it.k).toLowerCase(); return words.every(function (w) { return hay.indexOf(w) > -1; }); }).slice(0, 8);
    out.innerHTML = hits.length
      ? hits.map(function (h) { return '<li><a href="' + esc(h.url) + '"><span class="k">' + esc(h.k) + '</span><span class="ttl">' + esc(h.title) + '</span></a></li>'; }).join('')
      : '<li class="none">' + (lang === 'ja' ? '見つかりませんでした。' : 'Nothing found. Try another word.') + '</li>';
  }
  input && input.addEventListener('input', render);
  $$('.shint b').forEach(function (b) { b.addEventListener('click', function () { if (input) { input.value = b.textContent; render(); input.focus(); } }); });

  /* ---------- sticky nav shadow ---------- */
  var nav = $('#nav');
  if (nav) { var onScroll = function () { nav.classList.toggle('stuck', window.scrollY > 140); }; window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); }

  /* ---------- reveal on scroll ---------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else revealEls.forEach(function (el) { el.classList.add('in'); });

  /* ---------- theme toggle ---------- */
  var themeBtn = $('#themeBtn');
  function syncTheme() { if (!themeBtn) return; var dark = document.documentElement.getAttribute('data-theme') === 'dark'; themeBtn.textContent = dark ? themeBtn.dataset.light : themeBtn.dataset.dark; }
  themeBtn && themeBtn.addEventListener('click', function () {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (dark) document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', 'dark');
    try { localStorage.setItem('anamorphick-theme', dark ? 'light' : 'dark'); } catch (e) {}
    syncTheme();
  });
  syncTheme();

  /* ---------- countdowns ---------- */
  $$('[data-countdown]').forEach(function (el) {
    var at = new Date(el.dataset.countdown).getTime();
    if (isNaN(at)) return;
    var span = document.createElement('span'); span.className = 'cd'; el.appendChild(document.createTextNode(' ')); el.appendChild(span);
    function tick() {
      var ms = at - Date.now();
      if (ms <= 0) { span.textContent = lang === 'ja' ? '公開中' : 'Now showing'; return; }
      var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
      span.innerHTML = '<span><b>' + d + '</b>' + el.dataset.labelD + '</span><span><b>' + h + '</b>' + el.dataset.labelH + '</span><span><b>' + m + '</b>' + el.dataset.labelM + '</span>';
    }
    tick(); setInterval(tick, 30000);
  });

  /* ---------- lite YouTube ---------- */
  $$('.lite-yt[data-yt]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.dataset.yt) + '?autoplay=1&rel=0';
      f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.title = b.getAttribute('aria-label') || 'YouTube';
      b.appendChild(f);
    }, { once: true });
  });

  /* ---------- forms (Dispatch + enquiry) → Pages Functions ---------- */
  function wire(form, okSelector) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = $(okSelector, form), btn = $('button[type=submit]', form);
      var data = new FormData(form);
      var payload = {}; data.forEach(function (v, k) { if (k === 'interests') (payload.interests = payload.interests || []).push(v); else payload[k] = v; });
      btn && (btn.disabled = true);
      fetch(form.action, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }).then(function (j) { return { status: r.status, j: j }; }); })
        .then(function (res) {
          ok.classList.remove('err');
          if (res.j.ok) { ok.textContent = ok.dataset.ok; form.classList.add('sent'); }
          else if (res.j.reason === 'not_configured' && form.dataset.msgOff) { ok.textContent = form.dataset.msgOff; }
          else { ok.textContent = form.dataset.msgErr; ok.classList.add('err'); }
        })
        .catch(function () { ok.textContent = form.dataset.msgErr; ok.classList.add('err'); })
        .then(function () { btn && (btn.disabled = false); });
    });
  }
  $$('form.js-subscribe').forEach(function (f) { wire(f, '.ok'); });
  $$('form.js-enquiry').forEach(function (f) { wire(f, '.ok'); });

  /* ---------- shop filters ---------- */
  var chips = $$('.shop-filters .chip');
  function applyFilter(k) {
    chips.forEach(function (c) { c.classList.toggle('on', c.dataset.filter === k); });
    var shown = 0;
    $$('.shop-grid .print-card').forEach(function (card) { var vis = k === 'all' || card.dataset.type === k; card.hidden = !vis; if (vis) { shown++; card.classList.add('in'); } });
    var empty = $('.shop-empty'); if (empty) empty.hidden = shown > 0;
  }
  if (chips.length) {
    chips.forEach(function (c) { c.addEventListener('click', function () { applyFilter(c.dataset.filter); history.replaceState(null, '', c.dataset.filter === 'all' ? location.pathname : '?type=' + c.dataset.filter); }); });
    var qt = new URLSearchParams(location.search).get('type'); if (qt) applyFilter(qt);
  }

  /* ---------- cart (Shopify Storefront API cart → hosted checkout) ---------- */
  var shopDomain = body.dataset.shopDomain, shopToken = body.dataset.shopToken;
  var cartPanel = panels.cart;
  var S = cartPanel ? JSON.parse(cartPanel.dataset.strings) : {};
  var KEY = 'anamorphick-cart';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(lines) { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch (e) {} drawCart(); }
  function num(p) { return parseFloat(String(p).replace(/[^0-9.]/g, '')) || 0; }
  function drawCart() {
    var lines = load(), count = 0, total = 0;
    var ul = $('#cartLines');
    if (ul) ul.innerHTML = lines.map(function (l, i) {
      count += l.qty; total += num(l.price) * l.qty;
      return '<li><img src="' + esc(l.image) + '" alt=""><div><div class="t">' + esc(l.title) + '</div><div class="q"><button data-i="' + i + '" data-d="-1" aria-label="-">−</button>' + l.qty + '<button data-i="' + i + '" data-d="1" aria-label="+">+</button></div></div><div class="p">' + esc(l.price) + '</div></li>';
    }).join('');
    $$('[data-cart-count]').forEach(function (c) { c.textContent = count; if (count) c.removeAttribute('data-zero'); else c.setAttribute('data-zero', ''); });
    var empty = $('#cartEmpty'); if (empty) empty.hidden = lines.length > 0;
    var tot = $('#cartTotal'); if (tot) tot.textContent = '$' + (total % 1 ? total.toFixed(2) : total);
    var co = $('#cartCheckout'); if (co) co.disabled = !lines.length || !shopDomain;
    var note = $('#cartNote'); if (note) note.textContent = shopDomain ? S.note : S.off;
  }
  $('#cartLines') && $('#cartLines').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (!b) return;
    var lines = load(), i = +b.dataset.i; lines[i].qty += +b.dataset.d; if (lines[i].qty < 1) lines.splice(i, 1); save(lines);
  });
  $$('.js-add').forEach(function (b) {
    b.addEventListener('click', function () {
      var lines = load(), v = b.dataset.variant, hit = lines.filter(function (l) { return l.variant === v; })[0];
      if (hit) hit.qty++; else lines.push({ variant: v, title: b.dataset.title, price: b.dataset.price, image: b.dataset.image, qty: 1 });
      save(lines); open('cart');
    });
  });
  $('#cartCheckout') && $('#cartCheckout').addEventListener('click', function () {
    var lines = load(); if (!lines.length || !shopDomain) return;
    var btn = this; btn.disabled = true;
    var q = 'mutation($lines:[CartLineInput!]!){cartCreate(input:{lines:$lines}){cart{checkoutUrl} userErrors{message}}}';
    fetch('https://' + shopDomain + '/api/2026-10/graphql.json', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': shopToken },
      body: JSON.stringify({ query: q, variables: { lines: lines.map(function (l) { return { merchandiseId: l.variant, quantity: l.qty }; }) } }),
    }).then(function (r) { return r.json(); }).then(function (j) {
      var url = j && j.data && j.data.cartCreate && j.data.cartCreate.cart && j.data.cartCreate.cart.checkoutUrl;
      if (url) { if (lang === 'ja') url += (url.indexOf('?') > -1 ? '&' : '?') + 'locale=ja'; location.href = url; }
      else { btn.disabled = false; alert('Checkout is unavailable right now. Please try again.'); }
    }).catch(function () { btn.disabled = false; });
  });
  drawCart();
})();
