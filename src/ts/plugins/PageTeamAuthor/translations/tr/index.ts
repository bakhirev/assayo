import recommendations from './recommendations';

export default `
§ plugin.team_author.sidebar: Çalışanlar
§ plugin.team_author.statusChart.title: Güncel durum
§ plugin.team_author.daysChart.title: Çalışma süresi
§ plugin.team_author.daysChart.item: gün
§ plugin.team_author.days.half: yarım yıl
§ plugin.team_author.days.one: yıl
§ plugin.team_author.days.15: bir buçuk
§ plugin.team_author.days.two: iki yıl
§ plugin.team_author.days.more: iki yıldan fazla
§ plugin.team_author.title: Ayrıntılar
§ plugin.team_author.description1: *İstatistiklerin bir kısmı* (çalışma hızı, harcanan para vb.) *«Asistan» türündeki çalışanlar için hesaplanmaz*, çünkü bu projede dönemsel bir roldür. Projeyi etkilemedikleri ve düzeltmelerinin toplam iş hacmi karşısında ihmal edilebileceği varsayılır.
§ plugin.team_author.author: Çalışan
§ plugin.team_author.status: Durum
§ plugin.team_author.company: Şirket
§ plugin.team_author.firstCommit: İlk commit
§ plugin.team_author.lastCommit: Son
§ plugin.team_author.daysAll: Toplam gün
§ plugin.team_author.types: İş türü
§ plugin.team_author.commits: Commit
§ plugin.team_author.commitsSmall: commit
§ plugin.team_author.tasks: Görev
§ plugin.team_author.workedLosses: Commit olan ve olmayan günler
§ plugin.team_author.worked: çalışma
§ plugin.team_author.losses: commit olmayan günler
§ plugin.team_author.daysForTask: Görev başına gün
§ plugin.team_author.scopes: Özellik
§ plugin.team_author.moneyAll: Aldı
§ plugin.team_author.moneyWorked: Çalıştı
§ plugin.team_author.moneyLosses: Fazla ödeme
§ plugin.team_author.type.work: çalışıyor
§ plugin.team_author.type.dismissed: ayrıldı
§ plugin.team_author.type.staff: asistan
§ plugin.team_author.absence.title: İzin takvimi
§ plugin.team_author.absence.vacation: İzin
§ plugin.team_author.absence.transfer: Başka departmana geçiş
§ plugin.team_author.absence.duration: Süre
${recommendations}
`;
