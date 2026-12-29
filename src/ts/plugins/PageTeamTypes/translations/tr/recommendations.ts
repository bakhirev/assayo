export default `
§ plugin.team_types.recommendations.everyHasOne.title: Görev türünü imzalamıyorlar
§ plugin.team_types.recommendations.everyHasOne.description: görev türlerinin çoğu tek kişi tarafından yapılıyor.
§ plugin.team_types.recommendations.oneMaintainer.title: Dar uzmanlık
§ plugin.team_types.recommendations.oneMaintainer.description
aynı türdeki görevlerin çoğu aynı kişiler tarafından yapılıyor.

# Görev türleri:

§ plugin.team_types.recommendations.common
# Belki de öyle değildir

Diğer çalışanların commit'leri doğru imzaladığından emin olmak gerekir.

Bunu yapmaya yardımcı olacak adımlar:
- commit message için pre-commit denetimi ayarlamak;
- ekibe türün belirtilmesi gerektiğini açıklamak;
- yeni branch'lerde çalışanların kurala uyduğunu denetlemek;

# Gerçekten böyleyse

Denetimleri ayarladınız ve aynı çalışanın aynı türdeki görevleri yaptığından emin oldunuz.

Bu neden kötüdür:
- onun ayrılması bir dizi süreci durdurur;
- ekibin diğer üyelerinin yetkinliği azalır;
- üst düzeyde değişikliklerini anlamak zordur;

Nasıl düzeltilir:
- farklı görev türlerini eşit dağıtmak;
- çalışma alanını (testler, dokümantasyon, hatalar) çalışanlar arasında her sprintte değiştirmek;

§ plugin.team_types.recommendations.fewTypes.title
Bu yerel bir üründür

§ plugin.team_types.recommendations.fewTypes.description
belirli bir müşteri veya sorun için.

# «Küresel» bir ürünün belirtileri:
- yerelleştirme;
- dokümantasyon;
- büyük hacimde test;
- görsel özelleştirme;
- darboğaz refactoringi;
- vb.

# Bu ürün neden «yerel» görünüyor:
- her «küresel» belirtinin kendi görev türünde ağırlığı olur;
- «küresel» belirtiler ne kadar fazlaysa «küresel» ürün olasılığı o kadar artar;

Bu durumda az sayıda tür görüyoruz; dolayısıyla ürünü dünya pazarına kolayca ölçeklendirmeyi ve başka ülkelerde satmayı engelleyen eksikler olma olasılığı yüksektir.

# Belki de öyle değildir
Dosya türlerine göre programın türünü tahmin edebiliriz (site, sunucu uygulaması, DevOps betikleri vb.). Frontend uygulaması için hipotezimiz, yalnızca bir başlatma mikro modülü olabilecek DevOps betiklerine göre daha doğru olacaktır.

§ plugin.team_types.recommendations.diff.title
Önde gelen türü alt türlere ayırın

§ plugin.team_types.recommendations.diff.description
hataları ayrıntılandırmak için.

Kural olarak «hata düzeltme» etiketli görev türü öndedir. Bu, istatistiği az ayrıntılı kılar.

*Böyle bir durum yaşanırsa*, bu türü alt türlere ayırabilirsiniz (örneğin bulunduğu yere göre).

Birkaç alt tür seçeneğini ele alalım:
- fix_dev (geliştirme sırasında tespit edilen hata);
- fix_test (test sırasında tespit edilen hata);
- fix (üretimde tespit edilen hata);

§ plugin.team_types.recommendations.buddy.title
Küçük görevleri biriktirin

§ plugin.team_types.recommendations.buddy.description
yeni çalışanlar için.

# Görev şu özellikteyse:
- önemli değilse;
- büyük değilse;
- bağlama derinlemesine hâkim olmayı gerektirmiyorsa;
- yeni koddan çok refactoring ile ilgiliyse;

# Onu «yeni başlayanlar için» etiketiyle backlog'a koyun.

Yeni bir çalışan geldiğinde, projeyi tanıması için küçük ve tür bakımından çeşitli bir görev paketi çıkarabilirsiniz.

Ayrıca işte durgunluk olursa backlog'dan bu tür küçük görevleri teker teker çıkarabilirsiniz.
`;
