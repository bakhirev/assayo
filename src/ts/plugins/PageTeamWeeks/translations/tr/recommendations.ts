export default `
§ plugin.team_weeks.recommendations.lazyDays.down.title: Devamsızlık azaldı
§ plugin.team_weeks.recommendations.lazyDays.down.description: son üç haftada bu gösterge düştü
§ plugin.team_weeks.recommendations.lazyDays.up.title: Devamsızlık arttı
§ plugin.team_weeks.recommendations.lazyDays.up.description: görev yok veya daha sıkı denetim gerekiyor
§ plugin.team_weeks.recommendations.notWork.title: İstikrarlı biçimde eksik çalışıyor
§ plugin.team_weeks.recommendations.notWork.description: çünkü her hafta zamanın %100'ünde kod yazmıyor
§ plugin.team_weeks.recommendations.upWork.title: İstikrarlı biçimde fazla mesai yapıyor
§ plugin.team_weeks.recommendations.upWork.description: çünkü her hafta hafta sonu günlerinde kod yazıyor
§ plugin.team_weeks.recommendations.task.up.title: Verimlilik artıyor
§ plugin.team_weeks.recommendations.task.up.description
veya görevler fazla küçüldü.
 
Kontrol etmek gerekir. Granülerlik aynıysa sonucu pekiştirin.
§ plugin.team_weeks.recommendations.task.lazyMaintainer.description: commit yokluğunda istikrarlı lider.
§ plugin.team_weeks.recommendations.task.down.title: Verimlilik düşüyor
§ plugin.team_weeks.recommendations.task.down.description
veya görevler daha kötü bölünüyor. Kontrol etmek gerekir. Granülerlik aynıysa takibe alın.

# Değerlendirme yöntemi:
- son üç hafta boyunca üzerinde çalışılan günlük görev sayısı istikrarlı biçimde düşüyor.

# Olası hatalar:
- görevler göründüğünden daha zor olmuş olabilir;
- görevlerin iş hacmi büyük olmuş olabilir (aynı dönemde değişiklik sayısının düşüp düşmediğini kontrol etmek gerekir)
`;
