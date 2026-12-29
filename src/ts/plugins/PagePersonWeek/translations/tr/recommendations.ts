export default `
§ plugin.person_week.recommendations.lazyDays.down.title: Devamsızlık azaldı
§ plugin.person_week.recommendations.lazyDays.down.description: son üç haftada bu gösterge düştü
§ plugin.person_week.recommendations.lazyDays.up.title: Devamsızlık arttı
§ plugin.person_week.recommendations.lazyDays.up.description: görev yok veya daha sıkı denetim gerekiyor
§ plugin.person_week.recommendations.notWork.title: İstikrarlı biçimde eksik çalışıyor
§ plugin.person_week.recommendations.notWork.description: çünkü her hafta zamanın %100'ünde kod yazmıyor
§ plugin.person_week.recommendations.upWork.title: İstikrarlı biçimde fazla mesai yapıyor
§ plugin.person_week.recommendations.upWork.description: çünkü her hafta hafta sonu günlerinde kod yazıyor
§ plugin.person_week.recommendations.task.up.title: Verimlilik artıyor
§ plugin.person_week.recommendations.task.up.description
veya görevler fazla küçüldü.
 
Kontrol etmek gerekir. Granülerlik aynıysa sonucu pekiştirin.
§ plugin.person_week.recommendations.task.down.title: Verimlilik düşüyor
§ plugin.person_week.recommendations.task.down.description
veya görevler daha kötü bölünüyor. Kontrol etmek gerekir. Granülerlik aynıysa takibe alın.

# Değerlendirme yöntemi:
- son üç hafta boyunca üzerinde çalışılan günlük görev sayısı istikrarlı biçimde düşüyor.

# Olası hatalar:
- görevler göründüğünden daha zor olmuş olabilir;
- görevlerin iş hacmi büyük olmuş olabilir (aynı dönemde değişiklik sayısının düşüp düşmediğini kontrol etmek gerekir)
`;
