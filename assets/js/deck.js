/* Slayt motoru: ok tuşları, kaydırma, içindekiler, ilerleme çubuğu, tema. */
(function () {
  'use strict';
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  if (!slides.length) return;
  var cur = 0;
  var bar = document.querySelector('.progress > i');
  var count = document.getElementById('count');
  var prev = document.getElementById('prev');
  var next = document.getElementById('next');
  var toc = document.getElementById('toc');
  var tocList = document.getElementById('toc-list');

  function safe(fn) { try { return fn(); } catch (e) { return null; } }

  // Sadece açılmış ders slaytlarını say. Quiz sonucu quiz.js tarafından saklanır.
  var quiz = document.getElementById('quiz');
  var data = quiz && window[quiz.dataset.quiz];
  var key = data && 'study-v1-' + data.id;
  var titles = slides.filter(function (s) { return !s.contains(quiz); })
    .map(function (s) { return s.dataset.title; });
  function remember() {
    if (!key) return;
    var state = safe(function () { return JSON.parse(localStorage.getItem(key)); });
    var seen = state && Array.isArray(state.seen) ? state.seen : [];
    var last = slides[cur].dataset.title;
    seen = titles.filter(function (t) { return t === last || seen.indexOf(t) !== -1; });
    slides.forEach(function (s, i) {
      tocList.children[i].classList.toggle('seen', seen.indexOf(s.dataset.title) !== -1);
    });
    safe(function () {
      localStorage.setItem(key, JSON.stringify({
        seen: seen, total: titles.length, slide: cur + 1, last: last, time: Date.now()
      }));
    });
  }

  /* İçindekiler: her slaytın data-title değerinden */
  slides.forEach(function (s, i) {
    var li = document.createElement('li');
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = s.getAttribute('data-title') || ('Slayt ' + (i + 1));
    b.addEventListener('click', function () { go(i); toc.classList.remove('open'); });
    li.appendChild(b);
    tocList.appendChild(li);
  });

  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides[cur].classList.remove('active');
    cur = i;
    slides[cur].classList.add('active');
    remember();
    count.textContent = (cur + 1) + ' / ' + slides.length;
    bar.style.width = ((cur + 1) / slides.length * 100) + '%';
    prev.disabled = cur === 0;
    next.disabled = cur === slides.length - 1;
    Array.prototype.forEach.call(tocList.children, function (li, k) { li.classList.toggle('cur', k === cur); });
    safe(function () { history.replaceState(null, '', '#' + (cur + 1)); });
    window.scrollTo(0, 0);
    document.dispatchEvent(new CustomEvent('slidechange', { detail: { index: cur, el: slides[cur] } }));
  }

  prev.addEventListener('click', function () { go(cur - 1); });
  next.addEventListener('click', function () { go(cur + 1); });
  document.getElementById('toc-open').addEventListener('click', function () { toc.classList.toggle('open'); });
  document.getElementById('toc-close').addEventListener('click', function () { toc.classList.remove('open'); });

  document.addEventListener('keydown', function (e) {
    var t = e.target && e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { go(cur + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { go(cur - 1); }
    else if (e.key === 'Escape') { toc.classList.remove('open'); }
  });

  /* Telefonda yana kaydırarak sayfa değiştirme bilerek yok: kaydırıcılara dokunurken yanlışlıkla slayt değişiyordu. Geçiş yalnızca alttaki düğmelerle. */

  /* Tema */
  var themeBtn = document.getElementById('theme');
  function applyTheme(t) { if (t) document.documentElement.setAttribute('data-theme', t); else document.documentElement.removeAttribute('data-theme'); }
  applyTheme(safe(function () { return localStorage.getItem('theme'); }));
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark' ||
      (!document.documentElement.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
    var t = dark ? 'light' : 'dark';
    applyTheme(t);
    safe(function () { localStorage.setItem('theme', t); });
  });

  window.addEventListener('hashchange', function () {
    var n = parseInt((location.hash || '').replace('#', ''), 10);
    if (!isNaN(n) && n - 1 !== cur) go(n - 1);
  });

  var start = parseInt((location.hash || '').replace('#', ''), 10);
  go(isNaN(start) ? 0 : start - 1);
  /* Ters çevrilen kartlar (.flip): tıkla ya da Enter/Boşluk ile aç-kapat */
  Array.prototype.forEach.call(document.querySelectorAll('.flip'), function (f) {
    f.addEventListener('click', function () { f.classList.toggle('on'); f.setAttribute('aria-pressed', f.classList.contains('on') ? 'true' : 'false'); });
  });
  window.Deck = { go: go, current: function () { return cur; } };
})();
