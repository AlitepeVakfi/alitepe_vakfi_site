import { asset, cdn } from './site'

// Haberler — ana sayfa, haber listesi ve haber detay sayfası bu dosyadan beslenir.
// Sıralama tarihe göre otomatik yapılır; yeni haberi listenin herhangi bir yerine ekleyebilirsiniz.
//
//   slug     → adres çubuğunda görünen kısım (/haber/<slug>), her haberde farklı olmalı
//   date     → YYYY-AA-GG biçiminde (ör. 2026-08-01)
//   summary  → kartlarda görünen kısa özet
//   body     → haber metni; dizideki her eleman bir paragraf, ilki giriş paragrafı olarak büyük yazılır
//   gallery  → fotoğraflar foto_1, foto_2 … adıyla bir klasörde durur
//              folder: klasör adı, count: son fotoğrafın numarası,
//              ext: dosya uzantısı (varsayılan webp), local: true ise public/events altından okunur,
//              exclude: klasörde bulunmayan numaralar

export const news = [
  {
    slug: 'turk-milliyetciliginin-dunu-ve-bugunu-konferansi',
    title: '“Türk Milliyetçiliğinin Dünü ve Bugünü” Konferansı',
    category: 'Konferans',
    date: '2026-12-26',
    time: '14:00',
    location: 'Ali Tepe Vakfı',
    speaker: 'Yazar Cemal Yavuz',
    cover: asset('events/turk-milliyetciliginin-dunu-ve-bugunu/kapak.webp'),
    summary:
      'Ali Tepe Vakfı’nda düzenlenen “Türk Milliyetçiliğinin Dünü ve Bugünü” konferansı, Yazar Cemal Yavuz’un katılımıyla gerçekleştirildi. Konferansta Türk milliyetçiliğinin dünü ve bugünü ele alındı. Programa Mütevelli Heyeti Başkanımız Dr. Reşat Doğru da katıldı.',
    body: [
      'Ali Tepe Vakfı olarak düzenlediğimiz “Türk Milliyetçiliğinin Dünü ve Bugünü” konferansını, 26 Aralık 2026 Cumartesi günü saat 14.00’te Ali Tepe Vakfı’nda gerçekleştirdik. Programa Yazar Cemal Yavuz konuşmacı olarak katıldı.',
      'Konferansta, Yazar Cemal Yavuz’un konuşmasıyla Türk milliyetçiliğinin dünü ve bugünü ele alındı. Programa davetlilerimiz ve misafirlerimiz katıldı; Devlet Eski Bakanı ve Mütevelli Heyeti Başkanımız Dr. Reşat Doğru da programda yer aldı.',
      'Programın ardından Yazar Cemal Yavuz’un kitapları katılımcılara dağıtıldı.',
      'Katılımlarından dolayı Yazar Cemal Yavuz’a ve tüm davetlilere teşekkür ediyoruz.',
    ],
    gallery: { folder: 'turk-milliyetciliginin-dunu-ve-bugunu', count: 4, local: true },
  },
  {
    slug: 'ali-tepe-orhan-ziya-diren-ve-osman-bas-anma-programi',
    title: 'Ali Tepe, Orhan Ziya Diren ve Osman Baş İçin Anma Programı',
    category: 'Anma Programı',
    date: '2026-12-19',
    time: '14:00',
    location: 'Ali Tepe Vakfı',
    cover: asset('events/anma-programi/kapak.webp'),
    summary:
      'Ali Tepe Vakfı’nda düzenlenen anma programında merhum Ali Tepe, Orhan Ziya Diren ve Osman Baş rahmet ve minnetle anıldı. Programda Kur’an-ı Kerim tilaveti ve Mevlid-i Şerif okundu, dualar edildi; Devlet Eski Bakanı ve Mütevelli Heyeti Başkanımız Dr. Reşat Doğru’nun konuşmasıyla başlayan programda Tokat Eski Valisi Mustafa Taşkesen, DİMES Yönetim Kurulu Üyesi Ali Rıza Diren ve Muğla Eski Valisi Amir Çiçek de birer konuşma yaptı.',
    body: [
      'Ali Tepe Vakfı olarak merhum Ali Tepe, Orhan Ziya Diren ve Osman Baş için 19 Aralık 2026 Cumartesi günü saat 14.00’te Ali Tepe Vakfı’nda anma programı düzenledik.',
      'Programda Kur’an-ı Kerim tilaveti ve Mevlid-i Şerif okundu, dualar edildi; merhum Ali Tepe, Orhan Ziya Diren ve Osman Baş rahmet ve minnetle anıldı.',
      'Program, Devlet Eski Bakanı ve Mütevelli Heyeti Başkanımız Dr. Reşat Doğru’nun konuşmasıyla başladı. Doğru’nun ardından Tokat Eski Valisi Mustafa Taşkesen, DİMES Yönetim Kurulu Üyesi Ali Rıza Diren ve Muğla Eski Valisi Amir Çiçek’e de söz verildi.',
      'Katılımlarından dolayı tüm davetlilerimize teşekkür ediyor; merhum Ali Tepe, Orhan Ziya Diren ve Osman Baş’a Allah’tan rahmet, ailelerine ve sevenlerine sabır ve başsağlığı diliyoruz.',
    ],
    gallery: { folder: 'anma-programi', count: 10, local: true },
  },
  {
    slug: 'din-dunya-iliskisi-konferansi',
    title: '“Din-Dünya İlişkisi” Konferansı',
    category: 'Konferans',
    date: '2026-12-05',
    time: '14:00',
    location: 'Ali Tepe Vakfı',
    speaker: 'Prof. Dr. Mustafa Erdem',
    cover: asset('events/din-dunya-iliskisi/foto_1.webp'),
    summary:
      'Ali Tepe Vakfı’nda düzenlenen “Din-Dünya İlişkisi” konferansı, Eski Ankara Milletvekili Prof. Dr. Mustafa Erdem’in katılımıyla gerçekleştirildi. Programda din ile dünya hayatı arasındaki ilişki ele alındı.',
    body: [
      'Ali Tepe Vakfı olarak düzenlediğimiz “Din-Dünya İlişkisi” konferansını, 5 Aralık 2026 Cumartesi günü saat 14.00’te Ali Tepe Vakfı’nda gerçekleştirdik. Mütevelli Heyeti Başkanımız Dr. Reşat Doğru’nun davetiyle düzenlenen programa, Eski Ankara Milletvekili Prof. Dr. Mustafa Erdem konuşmacı olarak katıldı.',
      'Prof. Dr. Mustafa Erdem, konuşmasında din ile dünya hayatı arasındaki ilişkiyi ele aldı. Konferansa davetlilerimiz ve misafirlerimiz katıldı.',
      'Katılımlarından dolayı Prof. Dr. Mustafa Erdem’e ve programımıza katılan tüm davetlilere teşekkür ediyor; eğitim, kültür ve toplumsal farkındalık alanındaki buluşmalarımızı sürdürmeye devam edeceğimizi bildiriyoruz.',
    ],
    gallery: { folder: 'din-dunya-iliskisi', count: 4, local: true },
  },
  {
    slug: 'gonul-medeniyetimizin-iletisim-dili-konferansi',
    title: 'Gönül Medeniyetimizin İletişim Dili Konferansını Gerçekleştirdik',
    category: 'Konferans',
    date: '2026-11-07',
    time: '14:00',
    location: 'Ali Tepe Vakfı',
    speaker: 'İlhan Tatar',
    cover: asset('events/gonul-medeniyetimizin-iletisim-dili/foto_1.webp'),
    summary:
      'Ali Tepe Vakfı’nda düzenlenen “Gönül Medeniyetimizin İletişim Dili” konferansı, Araştırmacı Yazar ve İletişim Uzmanı İlhan Tatar’ın katılımıyla gerçekleştirildi. “İletişim, Empati ve Odaklanma” alt başlığıyla düzenlenen programda, iletişimin gönül temelli boyutları ele alındı. Programa Mütevelli Heyeti Başkanımız Dr. Reşat Doğru da katıldı.',
    body: [
      'Ali Tepe Vakfı olarak düzenlediğimiz “Gönül Medeniyetimizin İletişim Dili” konferansını, 7 Kasım 2026 Cumartesi günü saat 14.00’te Ali Tepe Vakfı’nda gerçekleştirdik. “İletişim, Empati ve Odaklanma” alt başlığıyla düzenlenen programa davetliler katıldı.',
      'Konferansta, iletişimin yalnızca kelimelerle kurulan bir ilişki olmadığı; dinleme, anlama ve empati kurma becerilerinin de iletişimin temelini oluşturduğu vurgulandı. Gönül medeniyetimizin iletişim dilini şekillendiren samimiyet, saygı, sabır ve karşıdakini anlamaya çalışma gibi değerler ele alındı. Devlet Eski Bakanı ve Mütevelli Heyeti Başkanımız Dr. Reşat Doğru da programda yer aldı.',
      'Araştırmacı Yazar ve İletişim Uzmanı İlhan Tatar’ın konuşmasında iletişim, empati ve odaklanma kavramları gönül medeniyetimiz perspektifinden ele alındı; gündelik hayatta kurulan ilişkilerde odaklanmanın ve karşıdakini gerçekten dinlemenin önemine dikkat çekildi.',
      'Programın sonunda konuşmacı İlhan Tatar’a plaket takdim edildi.',
      'Katılımlarından dolayı İlhan Tatar’a ve tüm davetlilere teşekkür ediyor; iletişim, kültür ve medeniyet alanındaki buluşmalarımızı sürdürmeye devam edeceğimizi bildiriyoruz.',
    ],
  },
  {
    slug: 'ozcan-yeniceri-genclik-ve-gelecek-konferansi',
    title: 'Prof. Dr. Özcan Yeniçeri ile “Gençlik ve Gelecek” Konferansını Gerçekleştirdik',
    category: 'Konferans',
    date: '2026-10-24',
    time: '14:00',
    location: 'Ali Tepe Vakfı, Ankara',
    speaker: 'Prof. Dr. Özcan Yeniçeri',
    cover: asset('events/genclik-ve-gelecek/foto_1.webp'),
    summary:
      'Vakfımızda Prof. Dr. Özcan Yeniçeri’nin konuşmacı olarak katıldığı “Gençlik ve Gelecek” konulu konferansı düzenledik. Programın ardından Mütevelli Heyeti Başkanımız Dr. Reşat Doğru, Yeniçeri’ye plaket takdim etti.',
    body: [
      'Ali Tepe Çağdaş Eğitim ve Sağlık Vakfı olarak, 24 Ekim 2026 Cumartesi günü saat 14.00’te Ankara’daki vakıf merkezimizde Prof. Dr. Özcan Yeniçeri’yi ağırladık. “Gençlik ve Gelecek” başlıklı konferansta davetlilerimiz bir araya geldi.',
      'Prof. Dr. Özcan Yeniçeri, konferansın konusu olan gençlik ve geleceğe ilişkin görüşlerini katılımcılarla paylaştı. Devlet Eski Bakanı ve Mütevelli Heyeti Başkanımız Dr. Reşat Doğru da programda yer aldı.',
      'Konferansın ardından Dr. Reşat Doğru, katılımı ve katkıları dolayısıyla Prof. Dr. Özcan Yeniçeri’ye teşekkür plaketi takdim etti. Plaket takdimi sırasında birlikte hatıra fotoğrafları çekildi.',
      'Davetimizi kabul eden Prof. Dr. Özcan Yeniçeri’ye ve konferansımıza katılan tüm misafirlerimize teşekkür ederiz.',
    ],
    gallery: { folder: 'genclik-ve-gelecek', count: 3, local: true },
  },
  {
    slug: '2026-2027-egitim-ogretim-yili-acilis-programi',
    title: '2026-2027 Eğitim ve Öğretim Yılı Açılış Programımızı Gerçekleştirdik',
    category: 'Açılış Programı',
    date: '2026-10-10',
    time: '14:00',
    location: 'Ali Tepe Vakfı',
    speaker: 'Dr. Reşat Doğru ve Uzm. Dr. Sametcan Demirci',
    cover: cdn('events/acilis_programi/foto_7.webp'),
    summary:
      '2026-2027 eğitim ve öğretim yılı açılış programımız, mütevelli heyetimizin, öğrencilerimizin ve davetlilerin katılımıyla Ali Tepe Vakfı’nda gerçekleştirildi. Devlet Eski Bakanı ve Mütevelli Heyeti Başkanımız Dr. Reşat Doğru’nun açılış konuşmasıyla başlayan programda, bağımlılıkları konu alan “Bir Milletin Sessiz Çığlığı” adlı kitabın tanıtımı Dr. Reşat Doğru ve Uzm. Dr. Sametcan Demirci tarafından yapıldı.',
    body: [
      'Ali Tepe Vakfı olarak 2026-2027 eğitim ve öğretim yılının açılışını, 10 Ekim 2026 Cumartesi günü saat 14.00’te Ali Tepe Vakfı’nda düzenlenen programla gerçekleştirdik. Programa mütevelli heyetimiz, öğrencilerimiz ve çok sayıda davetli katıldı.',
      'Program, Devlet Eski Bakanı ve Mütevelli Heyeti Başkanımız Dr. Reşat Doğru’nun açılış konuşmasıyla başladı.',
      'Programın en öne çıkan bölümünde, bağımlılıkları konu alan “Bir Milletin Sessiz Çığlığı” adlı kitabın tanıtımı Devlet Eski Bakanı ve Mütevelli Heyeti Başkanımız Dr. Reşat Doğru ve Uzm. Dr. Sametcan Demirci tarafından yapıldı. Tanıtımda, bağımlılıkların toplumumuz için bir beka sorunu olduğu vurgulandı.',
      'Kitaba katkı yapan öğrencilerimiz de bağımlılıklar ve zararları hakkında kısa konuşmalar yaptı; vakfımızın desteklerine ilişkin duygu ve düşüncelerini paylaştı.',
      'Program, kapanış konuşmasının ardından sona erdi. Emeği geçen konuşmacılara, öğrencilerimize ve tüm davetlilere teşekkür ediyor; 2026-2027 eğitim ve öğretim yılının hayırlı olmasını diliyoruz.',
    ],
    gallery: { folder: 'acilis_programi', count: 19 },
  },
  {
    slug: 'tokatli-hemsehrilerle-aksam-yemegi-bulusmasi',
    title: 'Tokatlı Hemşehrilerimizle Akşam Yemeğinde Buluştuk',
    category: 'Hemşehri Buluşması',
    date: '2026-09-24',
    location: 'Tokat',
    cover: asset('events/tokatli-hemsehrilerle-aksam-yemegi/foto_1.webp'),
    summary:
      'Tokat’ta düzenlenen akşam yemeğinde, Dr. Reşat Doğru’nun katılımıyla Tokatlı hemşehrilerimiz bir araya geldi. Sofra başındaki sohbette Tokat’ın bugünü ve vakfımızın çalışmaları konuşuldu.',
    body: [
      'Tokat’ta, Dr. Reşat Doğru’nun katılımıyla hemşehrilerimize yönelik bir akşam yemeği düzenlendi. Bahçede kurulan uzun sofrada, çay ve yemek eşliğinde yapılan buluşmaya çok sayıda Tokatlı katıldı.',
      'Yemek boyunca Tokat’ın bugünü, hemşehrilerimizin gündemi ve vakfımızın eğitim ile sağlık alanındaki çalışmaları üzerine sohbet edildi. Katılımcılar görüş ve önerilerini paylaştı.',
      'Samimi bir havada geçen buluşma, hatıra fotoğrafı çekilmesinin ardından sona erdi. Hemşehrilerimizle bir araya gelmeyi önümüzdeki dönemde de sürdüreceğiz.',
    ],
    gallery: { folder: 'tokatli-hemsehrilerle-aksam-yemegi', count: 2, local: true },
  },
  {
    slug: 'tokatta-bagimlilikla-mucadele-bulusmasi',
    title: 'Tokat’ta Bağımlılıkla Mücadele İçin Ortak İrade',
    category: 'Toplumsal Farkındalık',
    date: '2026-09-22',
    location: 'Tokat Uyuşturucu ve Madde Bağımlılığı ile Mücadele Derneği',
    speaker: 'Dr. Reşat Doğru',
    cover: asset('events/bagimlilikla-mucadele-bulusmasi/foto_1.webp'),
    summary:
      'Sivil toplum kuruluşlarının temsilcileri, uyuşturucu madde ve sanal kumar bağımlılığına karşı ortak çözüm yollarını değerlendirmek üzere Tokat’ta bir araya geldi.',
    body: [
      'Tokat’taki sivil toplum kuruluşlarının temsilcileri, uyuşturucu madde ve sanal kumar bağımlılığıyla mücadelede ortak çözüm yollarını değerlendirmek amacıyla bir araya geldi. Buluşmaya, görev yaptığı dönemde Bağımlılıkla Mücadele Komisyonu Başkanlığı yapan Vakfımız Mütevelli Heyeti Başkanı ve eski Devlet Bakanı Dr. Reşat Doğru da konuşmacı olarak katıldı.',
      'Tokat Uyuşturucu ve Madde Bağımlılığı ile Mücadele Derneğinde gerçekleştirilen programa; akademisyenler, hukukçular, kültür-sanat alanında çalışan sivil toplum temsilcileri ve davetliler iştirak etti.',
      'Programda konuşan Dr. Reşat Doğru, uyuşturucu madde kullanımının aileleri ve toplumları derinden etkileyen ciddi bir halk sağlığı sorunu olduğuna dikkat çekti. Tedavi sürecinde kişinin sosyal çevresinin belirleyici önem taşıdığını vurgulayan Doğru, bağımlılıkla mücadelenin yalnızca bireysel değil, toplumsal bir sorumluluk olduğunu ifade etti.',
      'Dijital çağla birlikte büyüyen sanal kumar tehlikesine de değinen Dr. Doğru; kolay erişilebilirliği nedeniyle hızla yayılan bu bağımlılık türünün finansal kayıplara, psikolojik sorunlara ve sosyal yaşamda ciddi tahribata yol açabildiğini belirtti.',
      'Toplantıda özellikle gençlerin zararlı alışkanlıklardan korunması, toplumsal farkındalığın artırılması ve kurumlar arası iş birliğinin güçlendirilmesi konuları ele alındı. Programın sonunda Dr. Reşat Doğru, “Bağ” ve “Bir Milletin Sessiz Çığlığı” adlı kitaplarını katılımcılar için imzaladı.',
    ],
    gallery: { folder: 'bagimlilikla-mucadele-bulusmasi', count: 3, local: true },
  },
  {
    slug: 'orhan-ziya-diren-cenaze-toreni',
    title: "Mütevelli Heyeti Üyemiz Orhan Ziya Diren'i Kaybettik",
    category: 'Cenaze Töreni',
    date: '2026-08-01',
    time: 'İkindi namazı sonrası',
    location: 'Alipaşa Camii, Tokat',
    cover: cdn('events/orhan_ziya_diren_cenaze_kapak.webp'),
    summary:
      "Vakfımız mütevelli heyeti asil üyesi, DİREN Holding Onursal Yönetim Kurulu Başkanı ve eski Tokat Milletvekili Orhan Ziya Diren'i kaybetmenin derin üzüntüsünü yaşıyoruz. Merhum, Tokat Alipaşa Camii'nde kılınan cenaze namazının ardından Erenler Mezarlığı'ndaki aile kabristanına defnedildi.",
    body: [
      "Vakfımızın mütevelli heyeti asil üyelerinden, DİREN Holding Onursal Yönetim Kurulu Başkanı ve 22. ile 23. Dönem Tokat Milletvekili Orhan Ziya Diren'i kaybetmenin derin üzüntüsü içindeyiz. Merhuma Allah'tan rahmet, ailesine, yakınlarına ve tüm sevenlerine sabır ve başsağlığı diliyoruz.",
      "Ankara'da tedavi gördüğü hastanede vefat eden Orhan Ziya Diren'in naaşı Tokat'a getirildi. Öncelikle DİMES Tokat Fabrikası'nda düzenlenen törenle çalışma arkadaşları ve yakınları tarafından son kez uğurlanan merhum, ardından Tokat Alipaşa Camii'ne getirildi. İkindi namazını müteakip kılınan cenaze namazının ardından Orhan Ziya Diren, Tokat Merkez Erenler Mezarlığı'ndaki aile kabristanında dualarla toprağa verildi.",
      'Cenaze törenine devlet erkânı, iş dünyası temsilcileri, siyasetçiler, vakfımız mütevelli heyeti üyeleri ve çok sayıda vatandaş katılarak merhuma son görevlerini yerine getirdi. Tören boyunca cami avlusuna çok sayıda çelenk gönderildi.',
      'Sanayici ve siyasetçi kimliğiyle Tokat ekonomisine ve Türkiye sanayisine uzun yıllar önemli katkılar sunan, sivil toplum faaliyetleriyle de tanınan Orhan Ziya Diren, vakfımızın mütevelli heyetinde de değerli hizmetler vermiştir. Kendisini saygı, minnet ve rahmetle anıyoruz.',
      'Allah rahmet eylesin. Mekânı cennet, makamı âli olsun.',
    ],
    gallery: { folder: 'orhan_ziya_diren_cenaze_toreni', count: 9 },
  },
  {
    slug: 'hayati-bice-turk-dunyasi-konferansi',
    title: 'Türk Dünyasında Yesevi Hedefleri',
    category: 'Konferans',
    date: '2026-06-06',
    time: '14:00',
    location: 'Ali Tepe Vakfı Konferans Salonu',
    speaker: 'Dr. Hayati Bice',
    cover: asset('events/hayati_bice_konferans/foto_2.jpeg'),
    summary:
      'Araştırmacı yazar Dr. Hayati Bice, Türk dünyasını şekillendiren Yesevi geleneğini ve bu geleneğin Türk milletleri için taşıdığı hedefleri derinlemesine ele aldı.',
    body: [
      "Ali Tepe Vakfı, değerli düşünür ve yazar Dr. Hayati Bice'yi Türk dünyasının geleceğine dair son derece önemli bir konferans için ağırlamaktan büyük onur duydu.",
      '"Türk Dünyasında Yesevi Hedefleri" başlıklı bu konferansta Dr. Bice, Türk milletinin ortak kültürel ve medeni mirasından hareketle gelecek vizyonunu ele aldı. Yüzyıllık birikimin ışığında şekillenen bu hedefler; birlik, dayanışma, eğitim ve kültürel kimliğin güçlendirilmesi ekseninde tartışıldı.',
      "Konferans, Türk dünyasının farklı coğrafyalarındaki bağlarına ve bu bağları daha da derinleştirecek adımlara ilişkin önemli perspektifler sundu. Dr. Bice'nin zengin akademik birikimi ve saha deneyimiyle zenginleşen sunum, katılımcılara ilham verici bir bakış açısı kazandırdı.",
      'Konferans; akademisyenler, araştırmacılar, sivil toplum temsilcileri ve konuya ilgi duyan tüm misafirlerin katılımıyla gerçekleşti. Soru-cevap bölümünde derinleşen tartışmalar, konferansın kalıcı bir iz bırakmasını sağladı.',
      "Ali Tepe Vakfı olarak Dr. Hayati Bice'ye değerli katkıları için teşekkür ediyor, bu tür aydınlatıcı buluşmaları sürdürmeye devam edeceğimizi bildiriyoruz.",
    ],
    gallery: { folder: 'hayati_bice_konferans', count: 8, ext: 'jpeg', local: true },
  },
  {
    slug: 'ali-tepe-anma-programi',
    title: 'Ali Tepe Vefat Yıl Dönümü Anma Programı',
    category: 'Anma Programı',
    date: '2026-04-18',
    time: '14:00',
    location: 'Ali Tepe Eğitim ve Sağlık Vakfı',
    cover: cdn('events/ali_tepe_anma_kapak.webp'),
    summary:
      "Eğitim ve sağlık alanında büyük hizmetler veren, okullar açan ve öğrencilere burs bağlayan Ali Tepe, vefat yıl dönümünde Kur'an-ı Kerim eşliğinde düzenlenen anma programıyla rahmetle anıldı.",
    body: [
      "Ali Tepe Eğitim ve Sağlık Vakfı'nın kurucusu, hayırsever iş insanı merhum Ali Tepe, vefatının yıl dönümünde düzenlenen anma programıyla rahmet ve minnetle anıldı.",
      'Hayatı boyunca eğitime ve sağlığa büyük önem veren, pek çok okul açılmasına öncülük eden, ihtiyaç sahibi öğrencilere burs bağlayan ve topluma sayısız hizmette bulunan Ali Tepe, geride bıraktığı eserlerle gönüllerde yaşamaya devam etmektedir.',
      "Anma programı, Ali Tepe Eğitim ve Sağlık Vakfı'nda gerçekleştirildi. Programa vakıf mütevelli heyeti, sevenleri ve öğrenciler katılım sağladı.",
      'Programda Yasin suresi, Nur suresi, İhlas, Felak ve Nas sureleri ile Fatihalar okunarak merhumun ruhuna hediye edildi, dualar edildi.',
      "Eğitim ve sağlık alanında yaptığı eşsiz hizmetler, açtığı okullar ve binlerce öğrenciye sağladığı desteklerle anılan merhum Ali Tepe'yi bir kez daha sevgi, saygı ve özlemle yâd ediyoruz.",
      'Allah rahmet eylesin. Mekânı cennet, makamı âli olsun.',
    ],
    gallery: { folder: 'ali_tepe_anma_programi', count: 36 },
  },
  {
    slug: 'toplumsal-yasamda-hosgorunun-yeri',
    title: 'Toplumsal Yaşamda Hoşgörünün Yeri',
    category: 'Konferans',
    date: '2025-11-01',
    time: '15:00',
    location: 'Ali Tepe Vakfı Konferans Salonu',
    speaker: 'Prof. Dr. Mustafa Erdem',
    cover: cdn('events/konferans_kapak_toplumsal_yasamda_hosgorunun_yeri.webp'),
    summary:
      'Toplumsal Yaşamda Hoşgörünün Yeri konferansında, Prof. Dr. Mustafa Erdem tarafından sunulan çok kültürlü toplumlarda toplumsal uyum ve barış konuları ele alınmıştır.',
    body: [
      'Toplumsal Yaşamda Hoşgörünün Yeri konferansı, sosyal uyumun sağlanmasında hoşgörünün rolünü incelemektedir.',
      'Prof. Dr. Mustafa Erdem tarafından sunulan bu konferansta, çok kültürlü toplumlarda barış ve istikrarın nasıl sağlanacağı, hoşgörü kültürünün geliştirilmesi ve sosyal dayanışmanın önemi gibi kritik konular tartışılmıştır.',
      'Konferans, akademisyenler, öğrenciler ve sosyal sorumluluk faaliyetleriyle ilgilenen bireyler için bir araya gelme fırsatı sunmuştur.',
    ],
    gallery: { folder: 'toplumsal_yasamda_hosgorunun_yeri_konferans', count: 37, exclude: [5, 6] },
  },
]

export const sortedNews = [...news].sort((a, b) => b.date.localeCompare(a.date))

export const getNewsBySlug = (slug) => news.find((item) => item.slug === slug)

export const getGalleryImages = ({ gallery }) => {
  if (!gallery) return []
  const { folder, count, ext = 'webp', local = false, exclude = [] } = gallery
  const base = local ? asset(`events/${folder}`) : cdn(`events/${folder}`)
  const images = []
  for (let number = 1; number <= count; number++) {
    if (!exclude.includes(number)) images.push(`${base}/foto_${number}.${ext}`)
  }
  return images
}
