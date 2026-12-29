export default `
§ plugin.team_total.sidebar: Genel bilgi
§ plugin.team_total.common.title: Proje hakkında kısaca
§ plugin.team_total.workSpeed.title: günde görev
§ plugin.team_total.workSpeed.description: Mevcut çalışan kadrosuyla ekibin ortalama çalışma hızı
§ plugin.team_total.employment.title: çalışıyor / ayrıldı
§ plugin.team_total.employment.description: Bir çalışan bir ay içinde hiç commit oluşturmazsa ayrılmış sayılır
§ plugin.team_total.common.duration.title: toplam çalışma süresi
§ plugin.team_total.common.duration.description: İlk commit'ten son commit'e kadar tüm geliştirme süresi.
§ plugin.team_total.common.location.title: merkez ofis
§ plugin.team_total.common.location.description: Mevcut çekirdek çalışan kadrosu için en yaygın konum.
§ plugin.team_total.common.employees.title: departmandaki kişi
§ plugin.team_total.common.employees.description: Görev numaralarının değişim hızına göre toplam çalışan sayısının tahminine dayanır.
§ plugin.team_total.release.title: Sürüm bilgisi
§ plugin.team_total.release.total.title: toplam sürüm
§ plugin.team_total.release.total.description: Sürüm, "release" sözcüğünü içeren bir branch olarak kabul edilir. Kural olarak "auto-merge" olaylarında görülürler.
§ plugin.team_total.money.title: Geliştirme maliyeti tahmini
§ plugin.team_total.moneyAll.title: toplam
§ plugin.team_total.moneyAll.description: İzin ücretleri ve hafta sonu çalışması için fazla ödeme dahil toplam maaş giderleri.
§ plugin.team_total.moneyWorked.title: fiili
§ plugin.team_total.moneyWorked.description: Fiilen çalışılan günler ortalama maaşla çarpılır.
§ plugin.team_total.moneyLosses.title: olası fazla ödeme
§ plugin.team_total.moneyLosses.description: Commit olmayan, ücreti ödenmiş iş günleri.
§ plugin.team_total.weekendPayment.title: hafta sonu çalışması
§ plugin.team_total.weekendPayment.description: Hafta sonu çalışması için toplam fazla ödeme.
§ plugin.team_total.moneySpeed.title: aylık
§ plugin.team_total.moneySpeed.description: Vergiler, ekipman amortismanı ve ilgili giderler hariç, mevcut çalışan kadrosuyla öngörülen maaş ödemesi tutarı.
§ plugin.team_total.forecastingMoneyAll.title: tüm süre boyunca proje giderleri
§ plugin.team_total.additionalMoney.title: Olası ek giderlerin tahmini
§ plugin.team_total.forecastingMoneyAll.description: Departmandaki, loglarda görünmeyen ancak var olabilecekler dahil, tüm olası çalışanlara tüm süre boyunca ödenebilecek maaş tutarı (görev izleyicisindeki görev numaralandırmasına göre).    
§ plugin.team_total.moneyDevice.title: ekipman giderleri
§ plugin.team_total.moneyDevice.description: Departmandaki, loglarda görünmeyen ancak var olabilecekler dahil, tüm olası çalışanlar için tüm süre boyunca çalışma yerlerinin hazırlanmasına (cihaz, mobilya alımı, iletişim hizmetlerinin ödemesi vb.) harcanmış olabilecek tutar.    
§ plugin.team_total.moneyLicence.title: lisans giderleri (yapay zeka abonelikleri dahil)
§ plugin.team_total.moneyLicence.description: Departmandaki, loglarda görünmeyen ancak var olabilecekler dahil, tüm olası çalışanlar için iş görevlerini yerine getirmek üzere gerekli lisans ve aboneliklerin satın alınmasına tüm süre boyunca harcanmış olabilecek tutar.    
§ plugin.team_total.description1: *Kişi-gün*, bir çalışanın bir iş günü boyunca yaptığı iştir. Örneğin bir takvim gününde üç çalışandan oluşan bir ekip, üç kişi-günlük iş hacmi üretir.
§ plugin.team_total.description2: *Devamsızlık günleri* yalnızca commit oluşturulabilecek iş günlerini kapsar. Hafta sonları, resmi tatiller ve izinler hesaba katılmaz.
§ plugin.team_total.description3: *Çalışıyor ve ayrıldı* kartı, işe sürekli katılan çalışanların fiili kadrosunu gösterir. Bunun dışında «asistanlar» vardır; bunlar genellikle başka bir uzmanlıktan olup projeye ara sıra commit oluşturabilen çalışanlardır.
§ plugin.team_total.description4: *Fazla ödeme* yalnızca commit oluşturulabilecek iş günlerini kapsar. Hafta sonları, resmi tatiller ve izinler hesaba katılmaz. Bu nedenle fazla ödeme + fiili maliyet != toplam. Toplam maliyete hafta sonu, resmi tatil ve izin ödemeleri dahildir.
§ plugin.team_total.description5: *Hafta sonu çalışması*, olağan bir günün ücretine göre x2 katsayısıyla hesaplanır. Yukarıda gösterilen tam olarak fazla ödemedir (x2); bu bağlamda fazla mesainin kendisi önemli değildir. Bütçenin tükenme hızına bakmıyoruz. İş hızı arttığında oluşan fazla ödemeye bakıyoruz.
`;
