/* Bölüm sonlarındaki çözümlü örnekler. İçerik ve çizimler yereldir. */
(function () {
  'use strict';
  var box = document.querySelector('[data-examples]');
  if (!box) return;
  var chapter = Number(box.dataset.examples);
  var lessons = [];
  function add(name, frames) { lessons.push({ name: name, frames: frames }); }
  function fmt(n) { return n.toLocaleString('tr-TR', { maximumFractionDigits: 3 }); }
  function bars(caption, labels, values, max, focus) {
    return '<b>' + caption + '</b>' + values.map(function (v, i) {
      return '<div class="ex-bar' + (i === focus ? ' chosen' : '') + '"><span>' + labels[i] +
        '</span><div><i style="width:' + 100 * v / max + '%"></i></div><strong>' + fmt(v) + '</strong></div>';
    }).join('');
  }
  function cells(caption, rows, active) {
    return '<b>' + caption + '</b><div class="ex-cells">' + rows.map(function (r, i) {
      return '<div class="' + (active.includes(i) ? 'chosen' : '') + '">' + r + '</div>';
    }).join('') + '</div>';
  }
  function chain(labels, active) {
    return '<div class="ex-chain">' + labels.map(function (label, i) {
      return '<span class="' + (i === active ? 'chosen' : '') + '">' + label + '</span>';
    }).join('<i aria-hidden="true">↓</i>') + '</div>';
  }
  function tree(root, left, right, selected) {
    return '<div class="ex-tree"><b>' + root + '</b><div>' + [left, right].map(function (label, i) {
      return '<span class="' + (selected === i ? 'chosen' : '') + '">' + label + '</span>';
    }).join('') + '</div></div>';
  }
  function numberLine(xs, colors, marks) {
    return '<svg viewBox="0 0 320 144" role="img" aria-label="Sayı doğrusu üzerinde ' + xs.join(', ') +
      '"><path d="M14 70H306" stroke="var(--muted)" />' + xs.map(function (v, i) {
        var x = 22 + 276 * (v - xs[0]) / (xs[xs.length - 1] - xs[0]);
        var c = ['var(--muted)', 'var(--brand)', 'var(--ok)', 'var(--warn)'][colors[i] || 0];
        return '<g transform="translate(' + x + ' 70)"><circle r="6" fill="' + c + '"/>' +
          (marks.includes(i) ? '<circle r="11" stroke="var(--text)" fill="none" stroke-width="2"/>' : '') +
          '<text y="' + (i % 2 ? 53 : 32) + '">' + v + '</text><text y="' + (i % 2 ? -40 : -20) + '">' + (colors[i] ? 'K' + colors[i] : '') + '</text></g>';
      }).join('') + '</svg>';
  }

  if (chapter === 1) {
    var boards = ['A', 'B'];
    add('Dama için değer fonksiyonu', [
      ['İki hamleyi karşılaştır', 'A hamlesinden sonra dört normal taş ve bir şah, B’den sonra iki normal taş ve iki şah kalıyor. Rakibin durumu iki tahtada aynı.', cells('Normal taş · Şah', ['A · ●●●● ♛', 'B · ●● ♛♛'], [])],
      ['Her taşa bir puan ver', 'Şahı da bir taş sayarsan A beş, B dört puan alır. Bu model A hamlesini seçer.', bars('Tahta puanı', boards, [5,4], 8, 0)],
      ['Şahın ağırlığını değiştir', 'Şaha üç puan ver. A için 4 + 3 = 7, B için 2 + 6 = 8. Seçim değişti. Hangi ağırlığın daha iyi olduğunu sınamak için oyun sonuçları gerekir.', bars('Yeni tahta puanı', boards, [7,8], 8, 1)]
    ]);
  }
  if (chapter === 2) {
    var rules = ['Güneşli · Ilık','Güneşli · ?','? · Ilık','? · ?'];
    add('FIND-S', [
      ['İlk olumlu örnek', 'Güneşli ve ılık bir günde oyun oynandı. İki özelliği de aynen tut. Soru işareti her değeri kabul eder.', cells('En özel kural', rules, [0])],
      ['Olumsuz örnek', 'Yağmurlu ve ılık günde oynanmadı. FIND-S olumsuz örnekle kuralı değiştirmez.', cells('Kural aynı kaldı', rules, [0])],
      ['İkinci olumlu örnek', 'Güneşli ve soğuk günde de oynandı. Sıcaklık koşulunu kaldır, hava koşulunu koru.', cells('Yeni kural', rules, [1])]
    ]);
    add('Aday eleme', [
      ['Olumlu örnekle başla', 'Güneşli ve ılık günü kabul eden dört kural kaldı. En özel sınır S ilk, en genel sınır G son kuraldır.', cells('Tutarlı kurallar', rules, [0,1,2,3])],
      ['Yağmurlu ve ılık günü reddet', 'Sıcaklığı tek başına kullanan kural ve her şeyi kabul eden kural bu olumsuz örneği yanlış sınıflandırır. G artık Güneşli · ? olur.', cells('Kalan kurallar', rules, [0,1])],
      ['Güneşli ve soğuk günü kabul et', 'Ilık koşulu artık geçersiz. S ve G tek bir kuralda buluştu. Bu sonuç seçtiğimiz hipotez uzayına bağlıdır.', cells('S = G', rules, [1])]
    ]);
  }
  if (chapter === 3) {
    add('ID3', [
      ['Kökün belirsizliğini bul', 'Dört örnekte iki evet ve iki hayır var. Eşit dağılımın entropisi 1 bittir.', cells('Hava · Rüzgâr · Oyun', ['Açık · Az · Evet','Açık · Çok · Evet','Yağış · Az · Hayır','Yağış · Çok · Hayır'], [])],
      ['Rüzgâra göre ayır', 'Her iki dalda da bir evet ve bir hayır var. Ağırlıklı entropi 1 bit kalır. Bilgi kazancı 1 − 1 = 0.', tree('Rüzgâr', 'Az · 1E 1H','Çok · 1E 1H')],
      ['Havaya göre ayır', 'İki dal da saf. Ağırlıklı entropi sıfıra indi. Kazanç 1 − 0 = 1 bit olduğundan köke hava gelir.', tree('Hava','Açık · 2E','Yağış · 2H')],
      ['Yeni örneği sınıflandır', 'Açık ve çok rüzgârlı bir gün için sol dala git. Yaprak zaten saf olduğu için ikinci bir test gerekmez.', tree('Hava','Açık → Evet','Yağış → Hayır',0)]
    ]);
    add('Eşik ve Gini', [
      ['Sayısal değerleri sırala', '2 ve 4 hayır, 6 ve 9 evet. Başlangıç Gini değeri 1 − 0,5² − 0,5² = 0,5.', numberLine([2,4,6,9],[1,1,2,2],[])],
      ['Aday eşiği hesapla', 'Sınıfın değiştiği iki komşuyu bul. 4 ile 6 arasındaki orta nokta 5’tir.', numberLine([2,4,6,9],[1,1,2,2],[1,2])],
      ['Saflığı kontrol et', 'İki tarafta da yalnız bir sınıf var. Gini her iki çocukta sıfır. Safsızlık 0,5 azaldı.', tree('x ≤ 5 mi?', 'Evet → Hayır sınıfı', 'Hayır → Evet sınıfı')]
    ]);
    add('Budama', [
      ['Derin dalı incele', 'Eğitimdeki küçük farkları ayırmak için son bir soru eklenmiş. Ayrı doğrulama kümesinde bu dalın dört örneğini izle.', tree('Son soru', 'Sol → Evet', 'Sağ → Hayır')],
      ['Hataları say', 'Sol dalın iki örneği de evet. Sağda bir evet ve bir hayır var. Dallı sürüm bir hata yapıyor.', cells('Gerçek etiketler', ['Sol · Evet','Sol · Evet','Sağ · Evet','Sağ · Hayır'], [2])],
      ['Tek yaprakla değiştir', 'Eğitimde düğümün çoğunluğu evet olsun. Tek yaprak da doğrulamada bir hata yapar. Eşitlikte küçük ağacı seçen budama yöntemi dalı kaldırır.', chain(['Üst düğüm','Tek yaprak · Evet'],1)]
    ]);
  }
  if (chapter === 4) {
    function regression(stage) {
      return '<svg viewBox="0 0 300 200" role="img" aria-label="Üç gözlem ve regresyon doğrusu">' +
        '<path d="M30 10V175H286" fill="none" stroke="var(--muted)"/>' +
        (stage >= 2 ? '<path d="M30 155L270 35" stroke="var(--brand)" stroke-width="3"/>' : '') +
        [[90,108.333],[150,128.333],[210,48.333]].map(function (p,i) {
          return (stage === 3 ? '<path d="M' + p[0] + ' ' + p[1] + 'V' + (125 - i*30) +
            '" stroke="var(--warn)" stroke-width="3" stroke-dasharray="5 2"/>' : '') +
            '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="var(--ok)"/>' +
            '<text x="' + p[0] + '" y="194">' + (i+1) + '</text>';
        }).join('') + (stage >= 1 ? '<circle cx="150" cy="95" r="9" fill="none" stroke="var(--text)" stroke-width="2"/>' : '') + '</svg>';
    }
    add('En küçük kareler', [
      ['Noktaları çiz','Üç gözlem (1, 3), (2, 2) ve (3, 6). Hedef, dikey hataların kareleri toplamını en küçük yapan doğruyu bulmak.',regression(0)],
      ['Ortalamaları bul','x ortalaması 2, y ortalaması 11/3. Sabit terimli en küçük kareler doğrusu ortalama noktasından geçer. Halkayı izle.',regression(1)],
      ['Eğimi hesapla','Merkezlenmiş x ile y çarpımlarının toplamı 3. Merkezlenmiş x kareleri toplamı 2. Eğim 3/2 = 1,5 ve sabit 11/3 − 1,5 × 2 = 2/3.',regression(2)],
      ['Artıkları incele','Gözlemden tahmini çıkar. Soldan sağa artıklar 5/6, −5/3 ve 5/6. Ortadaki nokta en büyük mutlak hatayı veriyor.',regression(3)]
    ]);
    add('Lojistik regresyon', [
      ['Doğrusal skoru hesapla', 'Tek özellik x = 2, ağırlık w = 0,5 ve sabit b = −1. Bu durumda z = wx + b = 0.', chain(['x = 2','0,5 × 2 − 1','z = 0'],2)],
      ['Olasılığa dönüştür', 'Sigmoid fonksiyonu 1 / (1 + exp(−z)) sıfırda 0,5 verir. İki sınıf da eşit olasılıklı.', bars('Sınıf olasılığı', ['0','1'],[0.5,0.5],1)],
      ['Etiketten öğren', 'Etiket 1, öğrenme oranı 0,2. Çapraz entropi için w artışı 0,2 × (1 − 0,5) × 2 = 0,2. Sabit terim 0,1 artar.', chain(['w = 0,7 · b = −0,9','z = 0,7 × 2 − 0,9','z = 0,5'],1)],
      ['Tekrar tahmin et', 'Aynı girdide sınıf 1 olasılığı yaklaşık 0,622 oldu. Tek kayıt üzerinde iyileşme, test başarısını garanti etmez.', bars('Yeni olasılık', ['0','1'],[0.378,0.622],1,1)]
    ]);
    add('Yığın ve stokastik', [
      ['Aynı noktadan başla', 'Sabit bir değer tahmin eden modelde başlangıç b = 0. Hedefler 2 ve 6. Yarı kare hata ve öğrenme oranı 0,5 kullan.', bars('Hedefler',['A','B'],[2,6],6)],
      ['Yığın güncellemesi', 'İki örneği de b = 0 ile değerlendir. Ortalama düzeltme (2 + 6) / 2 = 4. Yeni b = 0 + 0,5 × 4 = 2.', bars('Tahmin',['Yığın','Tek tek'],[2,0],6,0)],
      ['Örnekleri sırayla işle', 'İlk örnekte b = 1. İkinci örnek artık 6 − 1 = 5 fark görür. Yeni b = 1 + 0,5 × 5 = 3,5. Aynı turda iki güncelleme yaptın.', bars('Tur sonu',['Yığın','Tek tek'],[2,3.5],6,1)]
    ]);
    add('Yerel regresyon', [
      ['Sorgu noktasını seç', 'x = 2 için tahmin yap. Eğitim noktaları (1, 4), (3, 8) ve (8, 20). Burada yerel sabit model kullanacağız.', numberLine([1,2,3,8],[1,0,1,1],[1])],
      ['Yakın örneklere ağırlık ver', 'Bu örnekte uzaklığı en çok 2 olan gözlemler eşit ağırlık alıyor. Uzak gözlemin ağırlığı sıfır.', bars('Ağırlık',['x = 1','x = 3','x = 8'],[1,1,0],1)],
      ['Yerel tahmini hesapla', 'Ağırlıklı ortalama (4 + 8) / 2 = 6. Sorgu noktası taşınınca kullanılacak komşular da değişebilir.', chain(['4 ve 8','Toplam 12 ÷ 2','Tahmin 6'],2)]
    ]);
  }

  if (chapter === 5) {
    add('Doğrusal SVM', [
      ['İki sınıfı yerleştir', 'K1 noktaları 1 ve 3, K2 noktaları 7 ve 8. Aralarına birçok farklı karar sınırı koyabilirsin.', numberLine([1,3,7,8],[1,1,2,2],[])],
      ['Destek vektörlerini bul', 'En yakın karşıt örnekler 3 ile 7. Sert marjlı modelde bu iki nokta aralığı belirler.', numberLine([1,3,7,8],[1,1,2,2],[1,2])],
      ['Aralığı en büyük yap', 'Sınır x = (3 + 7) / 2 = 5. Her iki destek vektörüne uzaklık 2. İki destek düzlemi arası genişlik 4.', numberLine([1,3,5,7,8],[1,1,0,2,2],[2])],
      ['Yeni noktayı sınıflandır', 'x = 6 sınırın sağında. K2 tahmini yap. Bu nokta eğitimde kullanılmadı.', tree('x ≤ 5 mi?', 'K1', 'K2 · x = 6',1)]
    ]);
    add('Çekirdek fikri', [
      ['Bir eşik yetmiyor', 'Dış noktalar K1, iç noktalar K2. Sayı doğrusunda tek bir kesimle bunları ayıramazsın.', numberLine([-3,-1,1,3],[1,2,2,1],[])],
      ['Yeni özellik oluştur', 'Her x değerini x² ile temsil et. İşaret bilgisi gider. Aynı sınıfın iki örneği aynı noktaya düşer.', cells('x → x²',['−3 → 9','−1 → 1','1 → 1','3 → 9'],[1,2])],
      ['Yeni uzayda ayır', 'x² = 5 sınırı yeterli. Burada dönüşümü açıkça hesapladık. Çekirdek yöntemi ilgili iç çarpımları doğrudan hesaplayabilir.', tree('x² ≤ 5 mi?', 'Evet · K2','Hayır · K1')]
    ]);
    add('XOR', [
      ['Dört girişi karşılaştır','Çıkış yalnız bir giriş 1 olduğunda 1 olsun. Vurgulu iki köşe çapraz durduğu için tek doğruyla diğer ikisinden ayrılamaz.',cells('Girişler',['0, 0','0, 1','1, 0','1, 1'],[1,2])],
      ['İki ara özellik hesapla','İlk düğüm en az bir girişin 1 olup olmadığına, ikincisi ikisinin de 1 olup olmadığına baksın.',cells('VEYA · VE',['0 · 0','1 · 0','1 · 0','1 · 1'],[1,2])],
      ['Çıkışı birleştir','İlk düğümden ikinciyi çıkar. İki 1 birbirini götürür. Bu, XOR’u gerçekleştiren elle kurulmuş bir eşik ağıdır.',cells('XOR çıktısı',['0','1','1','0'],[1,2])]
    ]);
    add('Geriyayılım', [
      ['İleri geçiş', 'Tek girişli, sabitsiz küçük ağda x = 2. İlk ağırlık 0,5. Gizli düğüm ReLU(2 × 0,5) = 1 üretir. Çıkış doğrusal ve ikinci ağırlık 2.', chain(['x = 2','Gizli h = 1','Çıkış ŷ = 2'],1)],
      ['Kaybı hesapla', 'Hedef 3. Kayıp (2 − 3)² / 2 = 0,5. Çıkışa göre türev ŷ − y = −1.', chain(['ŷ = 2','y = 3','Türev −1'],2)],
      ['Türevi geriye taşı', 'İkinci ağırlığın türevi −1 × h = −1. Gizli giriş pozitif, ReLU türevi 1. İlk ağırlığın türevi −1 × 2 × 1 × 2 = −4.', chain(['Çıkıştan −1','Gizli düğüme −2','İlk ağırlığa −4'],2)],
      ['İki ağırlığı birlikte güncelle', 'Öğrenme oranı 0,05 ile ağırlıklar 0,7 ve 2,05 olur. Yeni çıkış 1,4 × 2,05 = 2,87. Kayıp yaklaşık 0,00845.', bars('Çıkış ve hedef',['Önce','Sonra','Hedef'],[2,2.87,3],3,1)]
    ]);
  }
  if (chapter === 6) {
    add('Bayes ve MAP', [
      ['Önsel olasılıkları kur', 'Parçaların %80’i A, %20’si B hattından geliyor. Bir parçanın kaynağını tahmin edeceğiz.', bars('1000 parçada beklenen',['A','B'],[800,200],1000)],
      ['Gözlemi hesaba kat', 'İşaret A hattında %5, B hattında %30 oranında görülüyor. İşaretli parça sayıları 800 × 0,05 ve 200 × 0,30 olur.', bars('İşaretli parçalar',['A','B'],[40,60],100,1)],
      ['Normalize et', 'İşaretli 100 parçanın 60’ı B’den. Sonsal olasılıklar 40/100 ve 60/100. MAP en yüksek sonsal olasılığa sahip B’yi seçer.', bars('Kaynağın olasılığı',['A','B'],[0.4,0.6],1,1)]
    ]);
    add('Hipotez ayıklama', [
      ['Üç kuralı listele', 'Gürültüsüz bir deneyde lamba bir eşik değerine ulaşınca yanıyor. Eşik adayları 2, 4 ve 6. Önsel olasılıkları eşit.', bars('Önsel',['2','4','6'],[1/3,1/3,1/3],1)],
      ['3 değerinde lamba sönük', 'Eşiği 2 olan kural yanlış tahmin yaptı. Olasılığını sıfırla ve kalan iki adayı yeniden ölçekle.', bars('İlk gözlemden sonra',['2','4','6'],[0,0.5,0.5],1)],
      ['5 değerinde lamba yanıyor', 'Eşik 6 olsaydı lamba yanmazdı. Tek tutarlı hipotez kaldı. Ölçümler gürültülü olsaydı kesin eleme riskli olurdu.', bars('İkinci gözlemden sonra',['2','4','6'],[0,1,0],1,1)]
    ]);
  }
  if (chapter === 7) {
    add('Naive Bayes', [
      ['Önsel sıklıkları say', 'On iletinin dördü reklam, altısı normal. Yeni iletide hem indirim hem kupon sözcüğü var.', bars('İleti sayısı',['Reklam','Normal'],[4,6],10)],
      ['Reklam skorunu bul', 'Dört reklamın üçünde indirim, ikisinde kupon var. Sınıf verildiğinde bağımsızlık varsayımıyla 0,4 × 3/4 × 2/4 = 0,15.', chain(['Önsel 0,4','3/4 × 2/4','Skor 0,15'],2)],
      ['Normal iletileri hesapla', 'Altı normal iletinin ikisinde indirim, birinde kupon var. Skor 0,6 × 2/6 × 1/6 ≈ 0,0333.', bars('Normalize edilmemiş skor',['Reklam','Normal'],[0.15,1/30],0.2,0)],
      ['Skorları olasılığa çevir', 'Her skoru toplamlarına böl. Reklam için 9/11 ≈ 0,818 bulunur. Modelin seçimi reklamdır.', bars('Sonsal olasılık',['Reklam','Normal'],[9/11,2/11],1,0)]
    ]);
    add('m-tahmini', [
      ['Sıfır frekansı gör','Dört reklamın hiçbirinde hediye sözcüğü yok. Ham olasılık 0/4. Bu değer Naive Bayes çarpımındaki diğer kanıtları da sıfırlar.',bars('Gözlem',['Mevcut','Yok'],[0,4],4)],
      ['Önsel katkıyı ekle','m = 2 ve önsel olasılık p = 0,5 seç. Paydaki ek katkı m × p = 1. Paydaya iki ek gözlem ağırlığı gelir.',chain(['n = 4 · sayı = 0','(0 + 2 × 0,5) / (4 + 2)','1 / 6'],1)],
      ['Yeni olasılığı kullan','Tahmin yaklaşık 0,167. Veri çoğaldıkça sabit m’nin göreli katkısı küçülür.',bars('Tahmin',['Ham','Düzeltilmiş'],[0,1/6],1,1)]
    ]);
    add('Bayes ağı', [
      ['Bağımlılığı çiz', 'Yağmur olasılığı 0,2. Yolun ıslak olma olasılığı yağmurda 0,9 ve yağmur yokken 0,1.', tree('Yağmur','Var · 0,2','Yok · 0,8')],
      ['İki yolu topla', 'Yağmur ve ıslak yol 0,18. Yağmursuz ama ıslak yol 0,08. Toplam ıslak yol olasılığı 0,26.', bars('Islak yola katkı',['Yağışlı','Yağışsız'],[0.18,0.08],0.26)],
      ['Kanıttan nedene git', 'Yolun ıslak olduğunu gözledin. Yağmur olasılığı 0,18 / 0,26 ≈ 0,692 oldu. Okun yönüne ters çıkarım da yapılabilir.', bars('Yağmur olasılığı',['Önce','Sonra'],[0.2,9/13],1,1)]
    ]);
    add('Çapraz doğrulama', [0,1,2].map(function (i) {
      return [(i+1) + '. katı doğrulamaya ayır', 'Vurgulanan katı dışarıda tut. Diğer ikisiyle modeli sıfırdan eğit. Bu kattaki doğruluk %' + [80,90,70][i] + '.',
        cells('Eşit büyüklükte üç kat', ['A','B','C'],[i])];
    }).concat([['Üç sonucu birleştir','Ortalama doğruluk (80 + 90 + 70) / 3 = %80. Her örnek bir kez doğrulamada yer aldı.', bars('Doğruluk (%)',['A','B','C'],[80,90,70],100)]]));
  }

  if (chapter === 8) {
    add('Kümeyle ön işleme', [
      ['Tek boyutlu veriyi oku', 'Altı müşterinin aylık sipariş sayısı 1, 2, 3, 8, 9 ve 10. Daha önce öğrenilen merkezler 2 ve 9.', numberLine([1,2,3,8,9,10],[],[1,4])],
      ['En yakın merkezi seç', 'Her sayıyı kendisine yakın merkeze bağla. İlk üç müşteri K1, son üçü K2 olur.', numberLine([1,2,3,8,9,10],[1,1,1,2,2,2],[1,4])],
      ['Yeni kaydı dönüştür', '7 siparişli bir müşteri için uzaklıklar 5 ve 2. K2 bilgisini ya da iki uzaklığı sonraki modelde özellik olarak kullanabilirsin.', bars('7 için uzaklık',['K1','K2'],[5,2],7,1)]
    ]);
    add('Küme kalitesi', [
      ['Küme içini ölç', 'K1 = {1, 3}, K2 = {8, 10}. Her kümenin kendi içindeki nokta çifti 2 birim uzakta.', numberLine([1,3,8,10],[1,1,2,2],[])],
      ['Kümeler arasını ölç', 'En yakın farklı küme çifti 3 ve 8. Aralarındaki uzaklık 5 birim.', numberLine([1,3,8,10],[1,1,2,2],[1,2])],
      ['İki ölçüyü karşılaştır', 'Bu örnekte en küçük dış uzaklık, en büyük iç uzaklıktan büyük. Küme biçimleri değişince bu karşılaştırma tek başına yeterli olmayabilir.', bars('Uzaklık',['İç','Dış'],[2,5],5,1)]
    ]);
  }

  if (chapter === 9) {
    var xs = [1,2,4,8,9,12];
    function medoids(a, b) {
      var cost = 0;
      var labels = xs.map(function (v) {
        var da = Math.abs(v - a), db = Math.abs(v - b);
        cost += Math.min(da, db);
        return da <= db ? 1 : 2;
      });
      return numberLine(xs, labels, [xs.indexOf(a), xs.indexOf(b)]) +
        '<b>Medoidler ' + a + ' ve ' + b + ' · Toplam uzaklık ' + cost + '</b>';
    }
    add('PAM', [
      ['İki medoid seç','Halkalar gerçek veri noktalarını gösterir. Her noktanın en yakın medoide uzaklığını topla.',medoids(1,12)],
      ['Bir takası dene','12 yerine 9 koy. Sağdaki grubun toplam uzaklığı 4 + 3 + 0 = 7 yerine 1 + 0 + 3 = 4 olur. Takası kabul et.',medoids(1,9)],
      ['Soldaki temsilciyi iyileştir','1 yerine 2 koy. Soldaki maliyet 4’ten 3’e iner. Toplam 7. Kalan tekli takasların hiçbiri bunu azaltmıyor.',medoids(2,9)]
    ]);
    add('CLARA', [
      ['Örneklemde medoid ara','İlk örneklem 1, 2, 4, 8 ve 12. Örneklemde PAM ile 2 ve 8 seçilsin. Adayları altı gözlemin tamamında puanla.', medoids(2,8)],
      ['Başka örneklem al','İkinci örneklem 1, 2, 8, 9 ve 12. Olası bir en iyi çift 2 ve 9. Tam veri maliyetini yeniden hesapla.',medoids(2,9)],
      ['Tam veriyle karar ver','İkinci çiftin maliyeti 7, ilkinin 8. Örneklem aramayı küçültür, karşılaştırma bütün veriyle yapılır.',bars('Toplam uzaklık',['İlk','İkinci'],[8,7],8,1)]
    ]);
    add('CLARANS', [
      ['Bir çözümden başla','Mevcut çift 2 ve 8. Komşu çözüm, tek medoid değiştirilerek elde edilir. Bu örnekte rastgele seçim sırasını sabitledik.',medoids(2,8)],
      ['İlk komşuyu dene','2 yerine 1 koyduğunda maliyet artar. Bu adayı reddet ve 2 ile 8 çiftine geri dön.',medoids(1,8)],
      ['İkinci komşuyu dene','8 yerine 9 koyunca maliyet düşer. Yeni çifti kabul et. Arama bu çiftin komşularından sürer.',medoids(2,9)]
    ]);
  }
  if (chapter === 10) {
    var points = [1,2,5,9,10,14];
    function mean(g) { return g.reduce(function (s,x) { return s+x; },0) / g.length; }
    function merge(name, metric, rule) {
      var groups = points.map(function (p) { return [p]; });
      function picture() {
        return cells('Geçerli kümeler', groups.map(function (g) { return g.join(' · '); }), []);
      }
      var frames = [['Altı tekil nokta', rule + ' En küçük değere sahip kümeleri birleştir. Eşitlikte soldaki çifti seç.', picture()]];
      while (groups.length > 1) {
        var best = Infinity, a, b;
        groups.forEach(function (g,i) {
          groups.forEach(function (h,j) {
            if (i >= j) return;
            var distances = [];
            g.forEach(function (x) { h.forEach(function (y) { distances.push(Math.abs(x-y)); }); });
            var d = metric(distances,g,h);
            if (d < best) { best = d; a = i; b = j; }
          });
        });
        var pair = '{' + groups[a].join(', ') + '} ile {' + groups[b].join(', ') + '}';
        groups[a] = groups[a].concat(groups[b]);
        groups.splice(b,1);
        frames.push([groups.length + ' küme kaldı', pair + ' birleşti. ' + name + ' ölçüsü ' + fmt(best) +
          '. ' + (groups.length === 1 ? 'Son birleşmenin yüksekliğini diğer yöntemlerle karşılaştır.' : 'Uzaklıkları yeni kümeye göre yeniden hesapla.'),picture()]);
      }
      add(name,frames);
    }
    merge('Tam bağlantı', function (ds) { return Math.max.apply(null,ds); }, "Kümeler arasındaki en uzak nokta çiftini kullan.");
    merge('Grup ortalama', function (ds) { return mean(ds); }, "İki küme arasındaki tüm ikili uzaklıkların ortalamasını al.");
    merge('Merkez uzaklığı', function (_,g,h) { return Math.abs(mean(g)-mean(h)); }, "İki grubun ortalamaları arasındaki uzaklığı kullan.");
    merge('Ward', function (_,g,h) {
      return g.length*h.length/(g.length+h.length) * Math.pow(mean(g)-mean(h),2);
    }, 'Birleşmenin küme içi hata kareleri toplamında oluşturacağı artışı hesapla.');
    add('Bölücü yöntem', [
      ['Tek kümeden başla','Bu basit bölücü örnekte en büyük ardışık boşluktan kesiyoruz. Eşitlikte soldaki boşluğu seç.',numberLine(points,[1,1,1,1,1,1],[])],
      ['İlk kesimi yap','5 ile 9 arasındaki uzaklık 4. Solda 1, 2 ve 5, sağda 9, 10 ve 14 kaldı.',numberLine(points,[1,1,1,2,2,2],[2,3])],
      ['Aynı kuralı tekrarla','10 ile 14 arasındaki boşluk 4. Sağ grubu ikiye böl. Üç küme isteniyorsa burada dur.',numberLine(points,[1,1,1,2,2,3],[4,5])]
    ]);
  }
  if (chapter === 11) {
    add('OPTICS', [
      ['Başlangıç noktasını seç','Konumlar 1, 2, 4 ve 9. ε = 6 ve kendisi dahil MinPts = 2. İlk nokta 1. Çekirdek uzaklığı en yakın diğer noktaya kadar 1 birim.', numberLine([1,2,4,9],[],[0])],
      ['Öncelikleri hesapla','Erişilebilirlik için çekirdek uzaklığı ile doğrudan uzaklığın büyüğünü al. 2 için 1, 4 için 3. En düşük değerli 2’yi işle.', bars('Aday uzaklıkları',['2','4'],[1,3],5,0)],
      ['Daha kısa yolu bul','2’nin çekirdek uzaklığı 1. Buradan 4 için max(1, 2) = 2 bulunur. Eski değer 3 olduğu için 2 ile değiştir.', bars('4 için uzaklık',['Önce','Sonra'],[3,2],5,1)],
      ['Sıralamayı oku','4 üzerinden 9’a erişilebilirlik 5. Sıra 1 → 2 → 4 → 9. İlk noktanın değeri tanımsızdır. Son sıçrama daha seyrek bir geçiş gösterir.', bars('Erişilebilirlik',['2','4','9'],[1,2,5],5,2)]
    ]);
    add('STING', [
      ['Hücreleri özetle','Bir bölgeyi dört hücreye ayır. Bu örnekte saklanan özet kayıt sayısı. Üst hücrede toplam 18 gözlem var.',cells('Alt hücrelerdeki sayılar',['A · 8','B · 1','C · 7','D · 2'],[])],
      ['Üstten aşağı in','En az 6 kayıt içeren hücreler aranıyor. Üst toplam 18 olduğundan alt düzeyi incele.',tree('Toplam 18','A + B = 9','C + D = 9')],
      ['İlgili hücreleri seç','A ve C eşiği geçti. Bu küçük örnek yalnız sayım özetini kullanıyor. Ayrıntılı istatistiksel sorgular ek özetler gerektirebilir.',cells('Seçilen hücreler',['A · 8','B · 1','C · 7','D · 2'],[0,2])]
    ]);
    add('CLIQUE', [
      ['Tek boyuttan başla','İki sütunun toplamları 7 ve 5, satırların toplamları 9 ve 3. Yoğunluk eşiği en az 4 kayıt. İki sütun ve üst satır eşiği geçer.',cells('İki boyutlu sayımlar',['5','4','2','1'],[])],
      ['Adayları daralt','Alt satırda toplam 3 kayıt var. Bu satırdaki hiçbir hücre tek başına 4 kayıt içeremez. Üstteki iki adayı kontrol et.',cells('Aday hücreler',['5','4','2','1'],[0,1])],
      ['Komşuları birleştir','5 ve 4 kayıtlı hücreler yoğun ve ortak kenar taşıyor. Bu iki boyutlu alt uzayda tek bir bağlı bölge oluştururlar.',tree('Yoğun bölge · 9','Sol · 5','Sağ · 4')]
    ]);
    add('Silüet', [
      ['Kendi kümesine bak','K1 = {1, 3}, K2 = {8, 10}. 3 için kendi kümesindeki diğer noktalara ortalama uzaklık a = 2.', numberLine([1,3,8,10],[1,1,2,2],[1])],
      ['Diğer kümeye bak','3’ten 8 ve 10’a uzaklıklar 5 ve 7. Tek alternatif küme olduğu için b = (5 + 7) / 2 = 6.',bars('Ortalama uzaklık',['a','b'],[2,6],6,1)],
      ['Puanı bul','s = (b − a) / max(a, b) = 4/6 ≈ 0,667. Pozitif sonuç bu noktanın kendi kümesine ortalamada daha yakın olduğunu gösterir.',chain(['b − a = 4','max(a, b) = 6','s ≈ 0,667'],2)]
    ]);
  }

  if (chapter === 12) {
    add('Çevrimiçi öğrenme', [
      ['Önce tahmin et','Gizli kural yalnız kırmızı nesneleri kabul ediyor. Öğrenici başlangıçta her şeyi reddediyor. İlk örnek kırmızı bir daire. Tahmin hayır, gerçek evet.',cells('Birikmiş hata · 1',['Kırmızı','Daire'],[0,1])],
      ['Olumsuz örneği gör','Mavi daire için kural hayır diyor. Doğru tahmin. İlk olumlu örnekten öğrendiğin iki koşulu da tut.',cells('Birikmiş hata · 1',['Kırmızı','Daire'],[0,1])],
      ['Fazla koşulu bırak','Kırmızı kareye hayır dedin ama cevap evet. İkinci hata. Daire koşulunu çıkar. Artık yalnız renge bakıyorsun.',cells('Birikmiş hata · 2',['Kırmızı','Her şekil'],[0])],
      ['Tekrar dene','Kırmızı üçgen için evet tahmini doğru. Bu dizide iki hata gözledik. Bu sayı tek başına tüm diziler için bir üst sınır kanıtlamaz.',bars('Toplam hata',['1','2','3','4'],[1,1,2,2],2,3)]
    ]);
    add('PAC örnek sınırı', [
      ['Toleransı belirle','Sonlu hipotez kümesinde 100 aday var. Gerçekleşebilir ve gürültüsüz durumda tutarlı öğrenici kullan. Hata toleransı ε = 0,1 ve başarısızlık olasılığı δ = 0,05.',chain(['|H| = 100','ε = 0,1','δ = 0,05'],0)],
      ['Sınırı hesapla','Bağımsız ve aynı dağılımdan örneklerde yeterli sayı için ln(|H| / δ) / ε kullan. ln(2000) / 0,1 ≈ 76,009. Yukarı yuvarla.',chain(['100 / 0,05 = 2000','ln(2000) ≈ 7,601','77 örnek'],2)],
      ['Toleransı yarıya indir','ε = 0,05 alırsan aynı sınır 153 örnek verir. Bunlar yeterli sayılardır. Belirli bir görev daha az veriyle öğrenilebilir.',bars('Yeterli örnek',['%10','%5'],[77,153],153,1)]
    ]);
  }
  if (chapter === 13) {
    add('Bagging', [
      ['Yerine koyarak örnekle','A, B, C ve D kayıtlarından her seferinde dört çekiliş yap. Bir kayıt tekrar gelebilir. İlk örnekte C hiç seçilmedi.',cells('Üç eğitim örneklemi',['A A B D','B C C D','A B C A'],[0])],
      ['Ayrı modeller eğit','Her örneklemden bir ağaç öğren. Aynı yeni kayıt için üç ağacın örnek tahminleri evet, hayır ve evet olsun.',cells('Yeni kayıt için oylar',['1 · Evet','2 · Hayır','3 · Evet'],[0,2])],
      ['Çoğunluğu seç','Üç eşit oydan ikisi evet. Sınıflandırma sonucu evet. Her ağacın eğitim verisi farklıydı.',bars('Oy sayısı',['Evet','Hayır'],[2,1],3,0)]
    ]);
    add('Rastgele orman', [
      ['Farklı kayıtlar seç','Bagging gibi, her ağaca yerine koyarak ayrı bir eğitim örneklemi ver. Şimdi ilk ağacın köküne odaklan.',cells('Örneklemler',['A C A B','D B C D','C A B C'],[0])],
      ['Kökte özellikleri sınırla','Üç özellikten rastgele ikisi seçildi. Yalnız süre ve sıklığı karşılaştır. Kazançlar 0,12 ve 0,30 ise sıklık kazanır.',bars('Bilgi kazancı',['Süre','Sıklık'],[0.12,0.3],0.4,1)],
      ['Alt düğümde yeniden seç','Bu kez süre ve tutar aday olabilir. Her düğümde yeni bir alt küme seçimi, ağaçların aynı güçlü özelliğe bağımlılığını azaltabilir.',tree('Sıklık','Süre veya tutar','Yeni adaylar',0)],
      ['Ağaçları birleştir','Aynı yeni müşteri için örnek oylar kalır, ayrılır, kalır. Bu örnekte çoğunluk oyu kalır sonucunu verir.',bars('Oy sayısı',['Kalır','Ayrılır'],[2,1],3,0)]
    ]);
    var ids = ['A','B','C','D'];
    add('AdaBoost', [
      ['Eşit ağırlıkla başla','Dört kaydın her birine 1/4 ağırlık ver. İlk zayıf sınıflandırıcı yalnız D kaydını yanlış tahmin etsin.',bars('Kayıt ağırlığı',ids,[0.25,0.25,0.25,0.25],0.5,3)],
      ['Modelin oyunu hesapla','İkili AdaBoost için ağırlıklı hata 0,25. Oy katsayısı ½ ln((1 − 0,25) / 0,25) ≈ 0,549.',chain(['Hata 0,25','Oran 3','α ≈ 0,549'],2)],
      ['Ağırlıkları güncelle','Doğruları exp(−α), yanlışı exp(α) ile çarp. Toplamı bire ölçekleyince D tek başına ağırlığın yarısını alır.',bars('İkinci tura giriş',ids,[1/6,1/6,1/6,0.5],0.5,3)],
      ['Ağırlıklı oyları birleştir','İkinci model yalnız A’yı kaçırırsa hatası 1/6 ve katsayısı ½ ln(5) ≈ 0,805 olur. Yeni kayıtta ilk model hayır, ikincisi evet derse evet kazanır.',bars('Oy ağırlığı',['Hayır','Evet'],[0.549,0.805],1,1)]
    ]);
    add('Stacking', [
      ['Kat dışı tahmin üret','Kayıtları iki parçaya ayır. İlk parçayı tahmin eden temel modelleri ikinci parçada eğit. Sonra rolleri değiştir.',tree('Eğitim kümesi','A → B tahmini','B → A tahmini')],
      ['Üst modele veri hazırla','Her satırda iki temel modelin o satırı görmeden verdiği olasılıklar ve gerçek etiket bulunur. Üst model bu ilişkiden öğrenir.',cells('Model 1 · Model 2 · Etiket',['0,8 · 0,6 · 1','0,1 · 0,4 · 0','0,7 · 0,9 · 1'],[])],
      ['Yeni kaydı işle','Temel modelleri tüm eğitim verisiyle yeniden eğit. Yeni kayıtta 0,8 ve 0,4 üretirlerse örnek üst model 0,75 × 0,8 + 0,25 × 0,4 = 0,7 verir.',chain(['0,8 ve 0,4','Öğrenilen ağırlıklar','Tahmin 0,7'],2)]
    ]);
  }
  if (chapter === 14) {
    add('Q-öğrenme', [
      ['Hedefi bul','A → B → hedef yolunda yalnız son geçiş 10 ödül getiriyor. Başlangıçta tüm Q değerleri sıfır. γ = 0,9 ve güncelleme oranı 1.',chain(['A · ileri 0','B · ileri 0','Hedef'],0)],
      ['İlk geçişi güncelle','A’dan B’ye geçince ödül 0. B’de henüz öğrenilmiş değer yok. Q(A, ileri) = 0 + 0,9 × 0 = 0.',chain(['A · ileri 0','B · ileri 0','Hedef'],1)],
      ['Ödülü kaydet','B’den hedefe geçince 10 al. Hedef terminal olduğu için gelecek değer sıfır. Q(B, ileri) = 10.',chain(['A · ileri 0','B · ileri 10','Hedef · +10'],1)],
      ['Yeni turda geri taşı','A’dan B’ye tekrar git. Artık B’nin en iyi eylemi 10 değerinde. Q(A, ileri) = 0 + 0,9 × 10 = 9.',chain(['A · ileri 9','B · ileri 10','Hedef · +10'],0)],
      ['Kararı karşılaştır','A’dan başka bir eylemle hemen 8 alıp bitirebilseydin, γ = 0,9 ile uzun yolu seçerdin. γ = 0,5 olsaydı uzun yolun değeri 5 olurdu.',bars('γ = 0,9 için Q',['Hemen','İki adım'],[8,9],10,1)]
    ]);
  }

  var step = 0, current = 0;
  box.innerHTML = '<div class="ex-pick" role="group" aria-label="Örnek seç"></div>' +
    '<div class="walk"><div class="ex-visual"></div><div class="walk-side">' +
    '<div aria-live="polite"><small></small><h3></h3><p></p></div>' +
    '<div class="walk-actions"><button type="button" class="btn">Geri</button>' +
    '<button type="button" class="btn primary">İleri</button><button type="button" class="btn">Başa dön</button></div></div></div>';
  var nav = box.querySelectorAll('.walk-actions button');
  var picks = lessons.map(function (l, index) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn';
    btn.textContent = l.name;
    btn.onclick = function () { current = index; step = 0; draw(); };
    box.querySelector('.ex-pick').appendChild(btn);
    return btn;
  });
  if (lessons.length === 1) picks[0].hidden = true;
  function draw() {
    var lesson = lessons[current], item = lesson.frames[step];
    picks.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === current)); });
    box.querySelector('small').textContent = lesson.name + ' · Adım ' + (step + 1) + ' / ' + lesson.frames.length;
    box.querySelector('h3').textContent = item[0];
    box.querySelector('p').textContent = item[1];
    box.querySelector('.ex-visual').innerHTML = item[2];
    nav[0].disabled = nav[2].disabled = step === 0;
    nav[1].disabled = step === lesson.frames.length - 1;
  }
  nav[0].onclick = function () { step--; draw(); };
  nav[1].onclick = function () { step++; draw(); };
  nav[2].onclick = function () { step = 0; draw(); };
  draw();
})();
