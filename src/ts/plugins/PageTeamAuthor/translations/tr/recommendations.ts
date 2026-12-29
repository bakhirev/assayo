export default `
§ plugin.team_author.recommendations.lotOfLazy.title: Çok az kod: {count}
§ plugin.team_author.recommendations.lotOfLazy.description
Sözleşmeyi gözden geçirmek gerekir mi?

# Kadro:
- {list};

# Kendinize şu soruları sorun:
- ekip lideri, mimar veya analist mi?
- bu onun ana projesi mi?
- ona bağlı herhangi bir bağımlılık var mı?

# Düzeltmenin neden anlamı yok
Geliştiriciye yapılan toplam harcama, işinden elde edilen kârdan zaten daha fazladır.
İşine nesnel bir engel olmadığını düşünüyorsak, kişi ya hiç çalışmak istemiyor ya da aynı anda iki projede çalışıyordur.
Sözleşmenin sonlandırılması ve yeni bir çalışanla değiştirilmesi, genel istatistik açısından gerekçeli görünür.

§ plugin.team_author.recommendations.manyLazy.title: Az kod yazıyorlar: {count}
§ plugin.team_author.recommendations.manyLazy.description
Kontrole almak gerekir.

# Kadro:
- {list};

# Seçim nasıl yapılır:
- test örneklemlerinde iyi bir programcı zamanının %80'inden fazlasında kod yazar;
- bu durumda gösterge %60 ile %80 arasındadır;

# Nasıl kontrol edilir:
- görevleri 1..2 güne bölmek;
- her gün durum sormak;
- görevlerin iyi yazıldığından ve geliştirmeye başlamaya hazır olduğundan emin olmak;
- gerçek hızı doğrulamak için eşli programlama düzenlemek;

§ plugin.team_author.recommendations.oneTypeMans
tür olarak fazla tekdüze görevler alıyor. Tükenmişlik yaşayabilir.

# Bu neden önemli:
- çalışan tükenirse çalışma hızı düşer;
- mesleki gelişim yavaşlar;
- işten ayrılma olasılığı artar;

# Seçim nasıl yapılır:
- her commit için görev türü belirlenir;
- görevlerin %70'inden fazlası aynı türdeyse, kişi sürekli aynı işi yapıyordur;

§ plugin.team_author.recommendations.workToday.title: Çalışıyor {count}
§ plugin.team_author.recommendations.workToday.description
şu anda proje üzerinde.

# Kadro:
- {list};

# Neden tam olarak onlar:
- çalışma günleri %50'den fazla;
- son 30 gün içinde çalıştılar;

§ plugin.team_author.recommendations.dismissed.title: Ayrıldı {count}
§ plugin.team_author.recommendations.dismissed.description
veya kısa bir süre çalıştı.

# Kadro:
- {list};

# Neden tam olarak onlar:
- normal bir tempoda çalıştılar (görünüşe göre bu onların ana deposudur);
- son bir ayda tek bir commit bile olmadı;
- izin genellikle 14 gündür (yoklukları izne benzemiyor);

§ plugin.team_author.recommendations.staff.title: Yardım ediyor {count}
§ plugin.team_author.recommendations.staff.description
Herhangi bir commit yapan, başka uzmanlıktaki kişiler.

# Kadro:
- {list};

# Neden tam olarak onlar:
- bu bir open-source proje değildir;
- çalışma günleri toplamın %15'inden azdır;
- yaklaşık olarak aynı dosyaları değiştirirler;

§ plugin.team_author.recommendations.projectType.openSource.title
Açık proje

§ plugin.team_author.recommendations.projectType.openSource.description
burada haftada beş gün çalışılmaz.

Proje kapalı da olabilir; bu çalışma temposu genellikle GitHub'daki açık kütüphanelerde görülür.

# Değerlendirme yöntemi:
- tüm etkin geliştiricilerin istatistiği alınır;
- çalışma günleri ile commit olmayan günlerin ortalama sayısı hesaplanır;
- open-source kütüphanelerde çalışma günleri genellikle en fazla %15..20'dir;

# Sonuçlar
İşin sürekli olmadığı projelerde birçok göstergenin anlamı yoktur. Bu nedenle commit olmayan günler, hız vb. göstergeler gizlenir.

Bu tür projelerin değerlendirmesi kural olarak kendi kapalı sürümünüzün geliştirilmesine başlamadan önce yapılır. Bu durumda en ilginç göstergeler olası maliyet ve toplam geliştirme süresidir.


§ plugin.team_author.recommendations.projectType.easy.title
Düşük yük

§ plugin.team_author.recommendations.projectType.easy.description
commit olmayan gün sayısı fazla.

Ekibin neden kod yazmadığını anlamak gerekir.

# Değerlendirme yöntemi:
- tüm etkin geliştiricilerin istatistiği alınır;
- çalışma günleri ile commit olmayan günlerin ortalama sayısı hesaplanır;
- commit olmayan gün oranı %5 ile %20 arasındaysa yük düşük kabul edilir;

# Olası nedenler:
- fiilen görev yoktur;
- görevler vardır, ancak mevcut mimariye iyi oturur;
- geliştiriciler toplantılarla meşgul edilir;
- ekip çalışmıyor;

# Çözüm seçenekleri:
- sorunu ekiple görüşmek;
- bir günde bir veya iki görevin tamamlanabilmesi için görev ayrıntı düzeyini azaltmak;
- görevlerin duruma göre ilerlemesini kontrol etmek için günlük toplantılar başlatmak;
- geliştiricinin daha hızlı çalışabildiğinden emin olmak için eşli programlama oturumları düzenlemek;

§ plugin.team_author.recommendations.manager.title
Son teslim tarihlerini belirleyin

§ plugin.team_author.recommendations.manager.description
Her görevin net bir son teslim tarihi olmalıdır.
 
Bu, yürütmenin birkaç gün veya hafta uzamasını önler.

# Hangi göstergeler kontrol edilmelidir:
- çalışanın bir göreve harcadığı gün sayısı;
- PR merge bekleme gün sayısı (PR istatistik sayfası);

§ plugin.team_author.recommendations.shorTalk.title
Günlük toplantılar yapın

§ plugin.team_author.recommendations.shorTalk.description
proje hakkında güncel kalmaya yardımcı olurlar.
 
Konu dışı konulara saparak toplantıları uzatmayın.

# Çalışan hangi sorulara yanıt vermelidir:
- ne yapıldı;
- ne yapılacak;
- herhangi bir sorun var mı;

# Şu durumlarda monoloğu kesmek gerekir:
- önemli olmayan küçük ayrıntıları uzun uzun anlatmaya başlarlarsa;
- diyaloğu ilk plandan uzaklaştırırlarsa;

# Bu neden önemli:
Hiçbir şey yapmayan çalışan çoğu zaman yanıttan kaçmaya çalışır. Bunun için işine dair bir yığın gereksiz ayrıntı anlatır. Bu, katılımcıların dikkatini uyutmaya ve yanıt süresini uzatmaya yarar. Aslında iş yapılmamış olsa da meşgul olduğu izlenimi oluşur.

§ plugin.team_author.recommendations.ipr.title
Eğitim planı hazırlayın

§ plugin.team_author.recommendations.ipr.description
her çalışan için.

*Bireysel eğitim planı*, kişinin belirli bir alanda gelişmesine yardımcı olan hedef ve görevlerin listesidir.

# Plan nasıl hazırlanır:
- yetkinlik matrisi oluşturmak;
- bilgi ve deneyimin en az olduğu yetkinlikleri belirlemek;
- bu yetkinliklerden hangilerinin çalışanın ilgisini çektiğini öğrenmek;
- bu yetkinliklerin her biri için bir buçuk yıl veya bir yıl içinde 3..5 hedef belirlemek;
- her ay bir hedefe ulaşmak için bir şey yapmaya çalışmak;
- her ay bu hedeflere ulaşmanın genel planını hatırlatmak;

# Yöneticinin plana ihtiyacı var mı?
Evet, yönetici de kendisi için bir plan hazırlamalıdır. Üst düzey bir yönetici yoksa kendini kendisi denetlemelidir.

# Bu neden önemli:
- çalışanlar şirkete daha bağlı hale gelir;
- aynı para karşılığında daha nitelikli kadro elde edersiniz;

§ plugin.team_author.recommendations.oneToOne.title
Her ay 1-1 yapın

§ plugin.team_author.recommendations.oneToOne.description
sorunları erken aşamada tespit etmeye yardımcı olur.

*One-to-one*, yöneticinin astıyla düzenli kişisel görüşmeleridir. Bu görüşmelerde genellikle çalışan için önemli olan, onu kaygılandıran ve yöneticiyle yalnızca baş başa paylaşabileceği konular konuşulur.

# Bu neden önemli:
- çalışanlardan hangisinin aşırı yüklü, hangisinin boş zamanı olduğunu kolayca öğrenmek mümkündür;
- çalışanın tükenmesi önlenebilir;
- fark etmeyebileceğiniz süreçler hakkında hızlı geri bildirim alınabilir;
- güven ilişkisi oluşur, çalışanlar şirkete daha bağlı hale gelir;
- çalışanların motivasyonu ve katılımı artar;

§ plugin.team_author.recommendations.club.title
Bara gidin

§ plugin.team_author.recommendations.club.description
ayda bir veya iki kez.

Bu, ekipte resmi olmayan iletişimi kurmaya ve konuşma kısa olsa bile ekibi kaynaştırmaya yardımcı olur.

# Bu neden önemli:
- fark etmeyebileceğiniz süreçler hakkında hızlı geri bildirim alınabilir;
- güven ilişkisi oluşur, çalışanlar şirkete daha bağlı hale gelir;
- çalışanların katılımı artar;
`;
