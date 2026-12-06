/* Tokyo Blossom — interactions */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;

  /* ---------------------------------------------------------
     Language toggle  (JP default, EN optional)
     --------------------------------------------------------- */
  var LS_KEY = 'tb-lang';
  var original = new WeakMap();
  var i18nNodes = Array.prototype.slice.call(doc.querySelectorAll('[data-jp],[data-en]'));

  i18nNodes.forEach(function (el) {
    original.set(el, el.innerHTML);
  });

  var metaDesc = {
    jp: '荻窪駅から徒歩7分、看板のない隠れ家バー Tokyo Blossom。カウンター10席、聴きたい一曲をリクエストできる小さなバーです。営業時間 20:00–26:00。東京都杉並区天沼3-12-1。',
    en: 'A hidden bar without a signboard in Ogikubo, Tokyo. Ten seats at the counter, music requests welcome. 20:00–26:00 daily. 3-12-1 Amanuma, Suginami-ku.'
  };
  var descNode = doc.querySelector('meta[name="description"]');

  function applyLang(lang) {
    var isEn = lang === 'en';

    i18nNodes.forEach(function (el) {
      var value = el.getAttribute(isEn ? 'data-en' : 'data-jp');
      if (isEn) {
        el.innerHTML = value !== null ? value : original.get(el);
      } else {
        el.innerHTML = value !== null ? value : original.get(el);
      }
    });

    doc.documentElement.lang = isEn ? 'en' : 'ja';
    body.setAttribute('data-lang', isEn ? 'en' : 'jp');

    doc.title = isEn
      ? 'Tokyo Blossom — A hidden bar in Ogikubo, Tokyo'
      : 'Tokyo Blossom｜荻窪の看板のない隠れ家バー';
    if (descNode) descNode.setAttribute('content', isEn ? metaDesc.en : metaDesc.jp);

    Array.prototype.forEach.call(doc.querySelectorAll('.lang__btn'), function (btn) {
      var on = btn.getAttribute('data-lang') === (isEn ? 'en' : 'jp');
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    try { localStorage.setItem(LS_KEY, isEn ? 'en' : 'jp'); } catch (e) {}
  }

  Array.prototype.forEach.call(doc.querySelectorAll('.lang__btn'), function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang'));
    });
  });

  var saved = null;
  try { saved = localStorage.getItem(LS_KEY); } catch (e) {}
  applyLang(saved === 'en' ? 'en' : 'jp');

  /* ---------------------------------------------------------
     Header state on scroll
     --------------------------------------------------------- */
  var head = doc.getElementById('siteHead');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.pageYOffset || doc.documentElement.scrollTop;
      head.classList.toggle('is-solid', y > 40);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------- */
  var revealItems = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealItems.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------
     Gallery lightbox
     --------------------------------------------------------- */
  var lb = doc.getElementById('lb');
  var lbImg = doc.getElementById('lbImg');
  var lbCap = doc.getElementById('lbCap');
  var lbClose = doc.getElementById('lbClose');
  var lbPrev = doc.getElementById('lbPrev');
  var lbNext = doc.getElementById('lbNext');
  var items = Array.prototype.slice.call(doc.querySelectorAll('.gal__item'));
  var index = 0;
  var lastFocus = null;

  function fullSrc(img) {
    var src = img.getAttribute('src') || '';
    if (window.innerWidth > 640) return src.replace('-900', '-1200');
    return img.currentSrc || src;
  }

  function show(i) {
    index = (i + items.length) % items.length;
    var item = items[index];
    var img = item.querySelector('img');
    var cap = item.querySelector('figcaption');

    lbImg.src = fullSrc(img);
    lbImg.alt = img.getAttribute('alt') || '';
    lbCap.textContent = cap ? cap.textContent.replace(/\s+/g, ' ').trim() : '';
    lb.setAttribute('aria-label', 'Gallery — ' + (index + 1) + ' / ' + items.length);
  }

  function open(i) {
    lastFocus = doc.activeElement;
    show(i);
    lb.hidden = false;
    body.classList.add('is-locked');
    requestAnimationFrame(function () { lb.classList.add('is-open'); });
    lbClose.focus();
  }

  function close() {
    lb.classList.remove('is-open');
    body.classList.remove('is-locked');
    var done = function () {
      lb.hidden = true;
      lbImg.removeAttribute('src');
    };
    if (reduce) { done(); } else { setTimeout(done, 330); }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  items.forEach(function (item, i) {
    var btn = item.querySelector('.gal__btn');
    if (btn) btn.addEventListener('click', function () { open(i); });
  });

  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', function () { show(index - 1); });
  lbNext.addEventListener('click', function () { show(index + 1); });
  lb.addEventListener('click', function (e) {
    if (e.target === lb) close();
  });

  doc.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') { close(); }
    else if (e.key === 'ArrowLeft') { show(index - 1); }
    else if (e.key === 'ArrowRight') { show(index + 1); }
  });

  /* swipe */
  var startX = null, startY = null;
  lb.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  lb.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var t = e.changedTouches[0];
    var dx = t.clientX - startX;
    var dy = t.clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      show(index + (dx < 0 ? 1 : -1));
    }
    startX = startY = null;
  }, { passive: true });

  /* preload neighbours for snappy paging */
  items.forEach(function (item) {
    var img = item.querySelector('img');
    var pre = new Image();
    pre.src = (img.getAttribute('src') || '').replace('-900', '-1200');
  });
})();
