import recommendations from './recommendations';

export default `
§ plugin.team_scope.sidebar: Özellikler
§ plugin.team_scope.title: Özelliklere göre istatistik
§ plugin.team_scope.scope: Özellik
§ plugin.team_scope.unknown: (özellik etiketlenmemiş)
§ plugin.team_scope.days: İş günü
§ plugin.team_scope.authorsDays: Kişi-gün
§ plugin.team_scope.tasks: Görev
§ plugin.team_scope.lastCommit: Son commit
§ plugin.team_scope.commits: Commit
§ plugin.team_scope.authors: Kişisel katkı
§ plugin.team_scope.cost: Maliyet
§ plugin.team_scope.details.cards: Özellik hakkında genel bilgi
§ plugin.team_scope.details.charts: Kim katkıda bulundu
§ plugin.team_scope.details.tasks: Değişiklik yapılan görevlerin listesi
§ plugin.team_scope.details.commits: Arama filtrelerine uyan commit listesi
§ plugin.team_scope.cards.firstCommit: ilk commit
§ plugin.team_scope.cards.lastCommit: son commit
§ plugin.team_scope.cards.totalDays.title: toplam çalışma süresi
§ plugin.team_scope.cards.totalDays.description: İlk commit'ten son commit'e kadar tüm geliştirme süresi.
§ plugin.team_scope.cards.totalDaysWorked.title: fiili çalışma günü
§ plugin.team_scope.cards.totalDaysWorked.description: Bulunan commit'lerin yapıldığı günler.
§ plugin.team_scope.cards.totalCommits.title: bulunan commit
§ plugin.team_scope.cards.totalCommits.description: Yukarıda belirtilen arama filtresine uyan commit'ler. Sonraki hesaplama bunlara dayanır.
§ plugin.team_scope.cards.totalTasks.title: etkilenen görev
§ plugin.team_scope.cards.totalTasks.description: Commit message içinde bulunan benzersiz görev numaraları.
§ plugin.team_scope.cards.authorsDays.title: kişi-gün
§ plugin.team_scope.cards.authorsDays.description: Bir çalışanın bir günlük emeğine eşit çalışma süresi birimi.
§ plugin.team_scope.cards.cost.title: olası maliyet
§ plugin.team_scope.cards.cost.description: Harcanan kişi-gün, ortalama maaş ile çarpılır.
§ plugin.team_scope.chart.commits.title: Commit'leri kim yaptı
§ plugin.team_scope.chart.tasks.title: Görevleri kim yaptı
§ plugin.team_scope.chart.types.title: Commit türleri
§ plugin.team_scope.chart.companies.title: Commit'ler hangi şirketler adına yapıldı
§ plugin.team_scope.calculator.title: Özellik değerlendirme hesaplayıcısı
§ plugin.team_scope.calculator.description: Gerekli commit'leri arama ile filtreleyin. İstatistik modülü bunları bir özellik olarak gruplayacak ve buna ilişkin verileri gösterecektir.
§ plugin.team_scope.tasks.task: Görev
§ plugin.team_scope.tasks.types: Türler
§ plugin.team_scope.tasks.description: Açıklama
§ plugin.team_scope.commits.author: Çalışan
§ plugin.team_scope.commits.message: Commit message
${recommendations}
`;
