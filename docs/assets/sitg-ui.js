/*
 * Školský IT Guru – spoločné správanie troch webov.
 * Zdroj: SkolskyIT.guru.webportal/user/plugins/sitg-theme/shared (kópie neupravuj,
 * rozošle ich Sync-DesignSystem.ps1).
 */
(function () {
  'use strict';
  var d = document, root = d.documentElement, KEY = 'sitg-theme';
  var en = root.lang === 'en';
  function all(sel, el) { return Array.prototype.slice.call((el || d).querySelectorAll(sel)); }

  /* --- Téma: svetlá / tmavá / podľa systému ------------------------------- */
  var mql = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function apply(pref) {
    var dark = pref === 'dark' || (pref !== 'light' && mql && mql.matches);
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    root.setAttribute('data-theme-pref', pref);
    all('[data-sg-theme]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-sg-theme') === pref));
    });
  }
  if (!root.hasAttribute('data-theme-force')) {
    apply(root.getAttribute('data-theme-pref') || 'auto');
    all('[data-sg-theme]').forEach(function (b) {
      b.addEventListener('click', function () {
        var pref = b.getAttribute('data-sg-theme');
        // „Podľa systému“ je predvolené správanie, preto si ho netreba pamätať.
        try { if (pref === 'auto') { localStorage.removeItem(KEY); } else { localStorage.setItem(KEY, pref); } } catch (e) {}
        apply(pref);
      });
    });
    if (mql && mql.addEventListener) {
      mql.addEventListener('change', function () { apply(root.getAttribute('data-theme-pref') || 'auto'); });
    }
    window.addEventListener('storage', function (e) { if (e.key === KEY) { apply(e.newValue || 'auto'); } });
  }

  /* --- Mobilné menu --------------------------------------------------------- */
  var header = d.querySelector('.sg-header'), menuBtn = d.querySelector('[data-sg-menu]');
  if (header && menuBtn) {
    var setMenu = function (open) {
      header.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', menuBtn.getAttribute(open ? 'data-close' : 'data-open'));
    };
    menuBtn.addEventListener('click', function () { setMenu(!header.classList.contains('is-open')); });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
    });
    d.addEventListener('click', function (e) { if (!header.contains(e.target)) { setMenu(false); } });
  }

  /* --- Hľadanie na portáli (bez JS vedie odkaz priamo na /hladat) ------------ */
  var dlg = d.getElementById('sg-search');
  if (dlg && dlg.showModal) {
    all('[data-sg-search]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) { return; }
        e.preventDefault(); dlg.showModal();
      });
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) { dlg.close(); } });
    all('[data-sg-close]', dlg).forEach(function (b) { b.addEventListener('click', function () { dlg.close(); }); });
    dlg.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = dlg.querySelector('input').value.trim();
      // Lomka by v adrese Gravu rozdelila cestu, preto ju nahrádza medzera.
      if (q.length >= 3) { location.href = dlg.getAttribute('data-url') + '/query:' + encodeURIComponent(q.replace(/[\/\\]+/g, ' ')); }
    });
  }

  /* --- Oznamy: prepína ich len používateľ ------------------------------------ */
  all('[data-sg-notices]').forEach(function (box) {
    var items = all('.sg-notice', box), i = 0, count = box.querySelector('[data-sg-count]');
    if (items.length < 2) { return; }
    function show(n) {
      i = (n + items.length) % items.length;
      items.forEach(function (el, k) { el.hidden = k !== i; });
      count.textContent = (i + 1) + ' / ' + items.length;
    }
    all('[data-sg-step]', box).forEach(function (b) {
      b.addEventListener('click', function () { show(i + parseInt(b.getAttribute('data-sg-step'), 10)); });
    });
    show(0);
    box.setAttribute('data-ready', '');
  });

  /* --- Text článku: tabuľky, kopírovanie kódu, obsah --------------------------- */
  all('.sg-prose table').forEach(function (t) {
    if (t.parentNode.classList.contains('sg-tablewrap')) { return; }
    var w = d.createElement('div');
    w.className = 'sg-tablewrap'; w.tabIndex = 0;
    w.setAttribute('role', 'region'); w.setAttribute('aria-label', en ? 'Table' : 'Tabuľka');
    t.parentNode.insertBefore(w, t); w.appendChild(t);
  });
  if (navigator.clipboard && window.isSecureContext) {
    all('.sg-prose pre').forEach(function (pre) {
      var box = d.createElement('div'), b = d.createElement('button');
      box.className = 'sg-code'; b.type = 'button'; b.className = 'sg-copy';
      b.textContent = en ? 'Copy' : 'Kopírovať';
      pre.parentNode.insertBefore(box, pre); box.appendChild(pre); box.appendChild(b);
      b.addEventListener('click', function () {
        navigator.clipboard.writeText((pre.querySelector('code') || pre).innerText).then(function () {
          b.textContent = en ? 'Copied' : 'Skopírované';
        }, function () { b.textContent = en ? 'Copy failed' : 'Nepodarilo sa'; }).then(function () {
          setTimeout(function () { b.textContent = en ? 'Copy' : 'Kopírovať'; }, 2000);
        });
      });
    });
  }
  var toc = d.querySelector('[data-sg-toc]');
  if (toc) {
    var heads = all('.sg-prose h2'), list = toc.querySelector('ol');
    if (heads.length >= 3) {
      heads.forEach(function (h, n) {
        if (!h.id) { h.id = 'cast-' + (n + 1); }
        var li = d.createElement('li'), a = d.createElement('a');
        a.href = '#' + h.id; a.textContent = h.textContent; li.appendChild(a); list.appendChild(li);
      });
      toc.hidden = false;
      if (window.matchMedia && matchMedia('(max-width: 1080px)').matches) { toc.open = false; }
    }
  }

  /* --- Katalóg: hľadanie a kategórie ------------------------------------------- */
  var cat = d.querySelector('[data-sg-catalog]');
  if (cat) {
    var input = cat.querySelector('[data-sg-filter]'), chips = all('[data-sg-cat]', cat),
        tools = all('[data-sg-item]', cat), empty = cat.querySelector('[data-sg-empty]'), active = '';
    var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    var filter = function () {
      var words = norm(input.value).split(/\s+/).filter(Boolean), n = 0;
      tools.forEach(function (t) {
        var text = norm(t.textContent + ' ' + (t.getAttribute('data-words') || ''));
        var ok = (!active || t.getAttribute('data-sg-item') === active) && words.every(function (w) { return text.indexOf(w) >= 0; });
        t.hidden = !ok; if (ok) { n++; }
      });
      all('[data-sg-group]', cat).forEach(function (g) { g.hidden = !g.querySelector('[data-sg-item]:not([hidden])'); });
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-sg-cat') === active)); });
      empty.hidden = n > 0;
    };
    input.addEventListener('input', filter);
    chips.forEach(function (c) { c.addEventListener('click', function () { active = c.getAttribute('data-sg-cat'); filter(); }); });
    cat.querySelector('[data-sg-reset]').addEventListener('click', function () { active = ''; input.value = ''; filter(); input.focus(); });
  }
})();
