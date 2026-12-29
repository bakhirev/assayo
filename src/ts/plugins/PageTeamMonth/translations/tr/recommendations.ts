export default `
§ plugin.team_month.recommendations.firstCommit.description
ilk commit'i yaptı

Haftanın günü: {day}

§ plugin.team_month.recommendations.lastCommit.description
son commit'i yaptı

Haftanın günü: {day}

§ plugin.team_month.recommendations.common.title: {days} gün
§ plugin.team_month.recommendations.allDays.description: ilk commit'ten son commit'e kadar (hafta sonları ve resmi tatiller dahil).
§ plugin.team_month.recommendations.lossesDays.description: commit olmadan; hafta sonları, izin ve resmi tatiller dikkate alınsa bile.
§ plugin.team_month.recommendations.weekendDays.description
hafta sonu çalışması

# Bu neden kötü:
- müşteri hafta sonu günündeki çalışma için iki kat ücret öder;
- çalışanlar daha hızlı tükenir;

§ plugin.team_month.recommendations.regularWeekendWord.title: Düzenli fazla mesai
§ plugin.team_month.recommendations.sometimeWeekendWord.title: Fazla mesai oluyor
§ plugin.team_month.recommendations.weekendWord.description
Muhtemelen proje yöneticisini, analisti ve mimarı değiştirmek gerekir.

# Bu neden kötü:
- müşteri hafta sonu günündeki çalışma için iki kat ücret öder;
- ürün kalitesi genellikle düşük olur;
- çalışanların bir kısmı ayrılır;
- acele nedeniyle yeni hatalar ortaya çıkar;

# Büyük olasılıkla:
- süreler en başta yanlış tahmin edildi;
- teknik şartname yok;
- zayıf analiz;
- zayıf mimari (mimar işe alınmadı ve ekip orta düzey geliştiricilerden oluşuyor);
- önce kod yazmaya, sonra tasarlamaya başlandı;
- hataları anlamak için düzgün süreçler yok;

§ plugin.team_month.recommendations.neverWeekendWord.title: Genellikle fazla mesai yok
§ plugin.team_month.recommendations.neverWeekendWord.description
Ancak bazen olur.

# Bu neden kötü:
- müşteri hafta sonu günündeki çalışma için iki kat ücret öder;
- çalışanlar daha hızlı tükenir;
`;
