export default `
§ plugin.team_scope.recommendations.parallelism.not.title
Paralel çalışma yok

§ plugin.team_scope.recommendations.parallelism.not.description
herhangi bir özelliği aynı anda bir kişi yapar.

# Hesaplama yöntemi:
- kişi-gün, her özellik için fiili günlere bölünür;
- aritmetik ortalama bulunur;
- sonuç 1.3'ten küçükse, çoğu özellik kapsamında genellikle paralel çalışma olmadığı kabul edilir;

# Bu neden kötü:
- bus factor artar;
- çalışanlar daha yavaş gelişir;
- çalışanın işini nitelikli biçimde denetlemek zordur;

# Bu neden iyi:
- konu alanına çok derinlemesine hâkim olan ve daha nitelikli çözümler önerebilen uzmanlar ortaya çıkar;
- büyük olasılıkla merge çakışması olmaz;
- proje farklı yönlerde çok hızlı paralel gelişebilir;

§ plugin.team_scope.recommendations.parallelism.has.title
İşlerin bir kısmı paralel

§ plugin.team_scope.recommendations.parallelism.has.description
Bazen bir özelliği aynı anda birkaç kişi yapar.

# Hesaplama yöntemi:
- kişi-gün, her özellik için fiili günlere bölünür;
- aritmetik ortalama bulunur;
- sonuç 1.3 ile 2.0 arasındaysa, farklı özellikler kapsamındaki işlerin bir kısmının bazen paralel yapıldığı kabul edilir;


§ plugin.team_scope.recommendations.parallelism.every.title
Paralel çalışmalar

§ plugin.team_scope.recommendations.parallelism.every.description
herhangi bir özelliği aynı anda birkaç kişi yapar

# Hesaplama yöntemi:
- kişi-gün, her özellik için fiili günlere bölünür;
- aritmetik ortalama bulunur;
- sonuç ikiden büyükse, farklı özellikler kapsamındaki işlerin büyük kısmının genellikle paralel yapıldığı kabul edilir;


§ plugin.team_scope.recommendations.money
bu tutarla bu projedeki iş değerlendirilebilir.

# Hesaplama yöntemi:
- geliştirmeye harcanan kişi-gün, geliştiricilerin bireysel maaşıyla çarpılır;

Her geliştiricinin maaşını, daha doğru bir tutar için, «Ayarlar» bölümünde değiştirebilirsiniz

# Bu çok mu, az mı?
Bu soruyu yanıtlamak için şunları yanıtlamak gerekir:
- bu parayla hazır bir çözüm satın alınabilir mi?
- bu parayla daha iyi bir ürün yapılabilir mi?

Her iki sorunun yanıtı «evet» ise, sıfırdan geliştirme harcanan paraya değmemiş olabilir.
 
§ plugin.team_scope.recommendations.bus.everyHasOne.title
Bus factor = 1

§ plugin.team_scope.recommendations.bus.everyHasOne.description
Çoğu özelliğe bir kişi hâkimdir.
Kişileri değiştirmek gerekir.

# Bu neden kötü:
- çalışanlar ayrılırsa, işlerini sürdürmek zor olur;
- kodunun kalitesini denetlemek mümkün değildir;

# Örneklem nasıl yapılır:
- özellikteki commit'lerin %80'inden fazlasını bir kişi yapar;
- projede bu tür özelliklerin oranı %60'tan fazladır;

§ plugin.team_scope.recommendations.bus.oneMaintainer
özelliklere bir kişi hâkimdir.

# Bu neden kötü:
- ayrılırsa, geliştirmeyi sürdürmek zor olur;
- code-review kalitesi düşer;
- gerektiğinde geliştirmeyi paralel yürütmek zordur;

# Örneklem nasıl yapılır:
- özellikteki commit'lerin %80'inden fazlasını bir kişi yapmıştır;

§ plugin.team_scope.recommendations.types.process.title
Kötü süreçler

§ plugin.team_scope.recommendations.types.process.description
Çoğu özellik tek bir görev türü içerir.

§ plugin.team_scope.recommendations.types.one
özellikler tek bir görev türü içerir.

§ plugin.team_scope.recommendations.types.common
Geliştiriciler commit'leri yanlış imzalıyor veya yönetici aynı görev türünü oluşturuyor olabilir.

# Bu neden önemli:
- desteği başka bir ekibe devretmek mümkün değildir;
- «kutulu» sürüm çıkarmak mümkün değildir;
- belirli geliştiricilere güçlü bağımlılık;
- çok sayıda hata ve düşük kod kalitesi;
- gelecekte geliştirmenin yavaşlaması olasıdır;

# Yöneticinin hatası nedir:
- ürüne yalnızca «çalışan demo» bakış açısından bakmak;

# Ne olmalıdır:
- testler;
- hatalar (test sonuçlarına göre tespit edilen);
- refactoring (çünkü mimari değişebilir);
- dokümantasyon;
- stil düzeltmeleri (odak grubu anketinin sonucu olarak);

§ plugin.team_scope.recommendations.plan.title
Uzun vadeli bir plan oluşturun

§ plugin.team_scope.recommendations.plan.description
mimariyi dikkate alarak.

Bununla birlikte bu plan hemen en zor görevlere dayanmalıdır.

# Planın olmaması neden kötü:
- çalışanlar genişleme noktaları koymadan asgari işleyen sürümü yapar. Bundan sonra ölçeklenemeyen kod yazılır ve bu sonraki özellikleri yavaşlatır;

# Yöneticinin hatası nedir:
- ürünün daha sonra nasıl gelişeceğini ve hangi noktalarda büyüme olacağını göstermemiştir;

# Nasıl olmalıdır:
- ürünün küresel gelişim planı hazırlanır;
- mimarinin küresel gelişim planı hazırlanır (geliştiriciler ve DBA ile);
- şema düzeyinde büyük ölçüde değişebilecek noktalar hemen konuşulur;

§ plugin.team_scope.recommendations.cost.title
Özelliğe yapılan yatırımı değerlendirin

§ plugin.team_scope.recommendations.cost.description
potansiyel kâr miktarıyla.

Geliştirmesi pahalı olan ancak az kâr getiren özelliklerin ertelenmesi veya tamamen iptal edilmesi gerekebilir. Bu, projeyi ticari olarak daha başarılı kılar.
`;
