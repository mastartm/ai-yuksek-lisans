/* Ders ve bölüm kayıt defteri. Yeni bölüm eklenince ilgili satırda ready: true yapılır.
   Giriş sayfası ve ders sayfaları kartlarını buradan çizer. */
(function () {
  'use strict';
  var C = [
    { slug: 'yapay-zeka-temelleri', title: 'Yapay Zekâ Temelleri', blurb: 'Tanım, problem çözme, arama, mantık, karar verme, etik.', chapters: [
      [1, 'Yapay Zekâ Tanımı ve Tarihsel Gelişimi', 1], [2, 'Problem Çözme', 1], [3, 'Arama Algoritmaları', 1], [4, 'Bilgi Gösterimi', 1],
      [5, 'Mantık', 1], [6, 'Akıl Yürütme', 1], [7, 'Karar Verme', 1], [8, 'Karar Ağaçları', 1],
      [9, 'Yapay Zekâ Etiği ve Toplumsal Etkileri', 1], [10, 'Yapay Zekânın Geleceği', 1]
    ] },
    { slug: 'makine-ogrenmesi', title: 'Makine Öğrenmesi', blurb: 'Karar ağaçları, regresyon, Bayes, kümeleme, topluluklar, takviyeli öğrenme.', chapters: [
      [1, 'Giriş', 1], [2, 'Kavram Öğrenme', 1], [3, 'Karar Ağacı Öğrenme', 1], [4, 'Doğrusal Modeller ve Regresyon', 1],
      [5, 'Destek Vektör Makineleri ve Sinir Ağları', 1], [6, 'Bayes Öğrenmesi', 1], [7, 'Naive Bayes, Bayes Ağları ve Model Değerlendirme', 1],
      [8, 'Kümeleme', 1], [9, 'Bölümlemeli Kümeleme (k-means)', 1], [10, 'Hiyerarşik Kümeleme', 1],
      [11, 'Yoğunluk ve Izgara Tabanlı Kümeleme', 1], [12, 'Hesaplamalı Öğrenme Teorisi', 1], [13, 'Model Toplulukları', 1], [14, 'Takviyeli Öğrenme', 1]
    ] },
    { slug: 'goruntu-isleme', title: 'Görüntü İşleme', blurb: 'Piksel, histogram, filtre, frekans, morfoloji, bölütleme, nesne tanıma.', chapters: [
      [1, 'Görüntü İşlemeye Giriş', 1], [2, 'Histogramlar', 1], [3, 'Noktasal İşlemler', 1], [4, 'Piksel İlişkileri', 1], [5, 'Görüntü İyileştirme', 1],
      [6, 'Frekans Alanına Giriş', 1], [7, 'Filtreleme', 1], [8, 'Frekans Uzayında Filtreleme', 1], [9, 'Görüntü Onarımı ve Geri Çatma', 1],
      [10, 'Morfolojik Görüntü İşleme', 1], [11, 'Renkli Görüntü İşleme', 1], [12, 'Görüntü Bölütleme', 1], [13, 'Nesne Tanıma', 1], [14, 'Geleceğin Paradigmaları', 1]
    ] },
    { slug: 'veri-bilimi', title: 'Veri Bilimi', blurb: 'Temeller, veri toplama ve etik, EDA, istatistik, büyük veri, metodolojiler.', chapters: [
      [1, 'Veri Biliminin Bilimsel Temelleri', 1], [2, 'Felsefi ve Epistemolojik Temeller', 1], [3, 'Veri Toplama ve Etik', 1], [4, 'Keşifçi Veri Analizi ve Görselleştirme', 1],
      [5, 'İstatistiksel Analiz ve Çıkarım', 1], [6, 'Veri Mimarisi ve Yönetimi', 1], [7, 'Büyük Veri ve Ölçeklenebilirlik', 1],
      [8, 'Makine Öğrenmesi ve Yapay Zekâ', 1], [9, 'Veri Biliminin Geleceği', 1], [10, 'Metodolojiler ve Teknik Uygulamalar', 1]
    ] },
    { slug: 'arastirma-yontemleri', title: 'Araştırma Yöntemleri', blurb: 'Bilimsel yöntem, problem, nicel ve nitel araştırma, örnekleme, veri toplama.', chapters: [
      [1, 'Giriş', 1], [2, 'Araştırma Problemini Tanımlama', 1], [3, 'Nicel Araştırmalar', 1], [4, 'Nitel Araştırmalar', 1], [5, 'Örnekleme Yöntemleri', 1], [6, 'Verilerin Toplanması', 1]
    ] }
  ];
  window.COURSES = C;

  function card(href, num, title, desc, ready) {
    var a = document.createElement(ready ? 'a' : 'div');
    a.className = 'card' + (ready ? '' : ' soon');
    if (ready) a.href = href;
    a.innerHTML = '<div class="num">' + num + '</div><h3>' + title + '</h3>' + (desc ? '<p>' + desc + '</p>' : '') +
      '<span class="tag' + (ready ? '' : ' soon') + '">' + (ready ? 'Hazır' : 'Yakında') + '</span>';
    return a;
  }

  function row(href, num, title, ready) {
    var el = document.createElement(ready ? 'a' : 'div');
    el.className = 'row' + (ready ? '' : ' soon');
    if (ready) el.href = href;
    el.innerHTML = '<span class="rn">' + num + '</span><span class="rt">' + title + '</span>' +
      '<span class="tag' + (ready ? '' : ' soon') + '">' + (ready ? 'Hazır' : 'Yakında') + '</span>';
    return el;
  }

  /* Giriş sayfası: ders kartları, tıklayınca dersin bölüm listesine gider */
  var coursesBox = document.getElementById('courses');
  if (coursesBox) {
    C.forEach(function (c) {
      var ready = c.chapters.filter(function (x) { return x[2]; }).length;
      var a = document.createElement('a'); a.className = 'card'; a.href = c.slug + '/index.html';
      a.innerHTML = '<div class="num">DERS</div><h3>' + c.title + '</h3><p>' + c.blurb + '</p>' +
        '<span class="tag' + (ready ? '' : ' soon') + '">' + ready + ' / ' + c.chapters.length + ' bölüm hazır</span>';
      coursesBox.appendChild(a);
    });
  }

  /* Ders sayfası: tüm bölümler tek liste */
  var chBox = document.getElementById('chapters');
  if (chBox) {
    chBox.className = 'chlist';
    var slug = document.body.getAttribute('data-course');
    var codes = { 'yapay-zeka-temelleri': 'yz', 'makine-ogrenmesi': 'ml',
      'veri-bilimi': 'vb', 'goruntu-isleme': 'gi', 'arastirma-yontemleri': 'ar' };
    var course = C.find(function (c) { return c.slug === slug; });
    var panel = document.createElement('section');
    panel.className = 'study-progress';
    chBox.before(panel);

    function renderProgress() {
      var done = 0, latest = null, available = true;
      chBox.textContent = '';
      course.chapters.forEach(function (x) {
        var name = 'bolum-' + x[0];
        // İlk hazırlanan YZ3 quizinin kimliği ders kodu içermiyor.
        var id = codes[slug] === 'yz' && x[0] === 3 ? name : codes[slug] + '-' + name;
        var state = null, best = null;
        try {
          best = localStorage.getItem('quiz-best-' + id);
          state = JSON.parse(localStorage.getItem('study-v1-' + id));
        } catch (e) { available = false; }
        var item = row(name + '.html', x[0], x[1], !!x[2]);
        var tag = item.querySelector('.tag');
        var finished = best !== null && /^([0-9]{1,2}|100)$/.test(best);
        if (finished) {
          done++;
          tag.textContent = '✓ En iyi %' + best;
          tag.classList.add('passed');
        } else if (x[2]) tag.textContent = 'Başla';
        if (state && Array.isArray(state.seen) && Number.isInteger(state.slide) && state.slide > 0) {
          // Özetten önce eklenen örnek, eski özet ve quiz konumlarını bir slayt kaydırdı.
          var previousTotals = [0,12,14,14,12,11,9,13,10,10,11,13,11,10,11];
          if (codes[slug] === 'ml' && state.total === previousTotals[x[0]]) {
            state.total++;
            if (state.last === 'Bölüm özeti' || state.last === 'Quiz') state.slide++;
          }
          var info = document.createElement('small');
          info.textContent = state.seen.length + '/' + state.total + ' slayt görüldü';
          item.querySelector('.rt').appendChild(info);
          if (!finished) tag.textContent = 'Devam et';
          item.href += '#' + state.slide;
          if (!latest || state.time > latest.time) {
            latest = { time: state.time, href: item.href, title: 'Bölüm ' + x[0] + ' · ' + state.last };
          }
        }
        chBox.appendChild(item);
      });
      panel.innerHTML = '<b>Ders ilerlemen</b><span>' + done + ' / ' + course.chapters.length +
        ' quiz tamamlandı</span><progress aria-label="Tamamlanan quizler" max="' +
        course.chapters.length + '" value="' + done + '"></progress>';
      if (latest) {
        var link = document.createElement('a');
        link.href = latest.href;
        link.textContent = 'Kaldığın yerden devam et → ' + latest.title;
        panel.appendChild(link);
      }
      var note = document.createElement('small');
      note.textContent = available ? 'Tam quizler puandan bağımsız sayılır. Slayt konumu ve en iyi puan bu tarayıcıda saklanır. Yarım quiz baştan başlar.' :
        'Tarayıcı kayıtlarına erişilemedi. İlerlemen kaydedilemeyebilir.';
      panel.appendChild(note);
    }
    renderProgress();
    window.addEventListener('pageshow', function (e) { if (e.persisted) renderProgress(); });
    window.addEventListener('storage', renderProgress);
  }

  /* Tema (ders ve giriş sayfaları) */
  var btn = document.getElementById('theme');
  if (btn) {
    var root = document.documentElement;
    try { var t = localStorage.getItem('theme'); if (t) root.setAttribute('data-theme', t); } catch (e) { }
    btn.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') === 'dark' || (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
      var n = dark ? 'light' : 'dark'; root.setAttribute('data-theme', n);
      try { localStorage.setItem('theme', n); } catch (e) { }
    });
  }
})();
