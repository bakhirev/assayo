import recommendations from './recommendations';

export default `
§ plugin.team_weeks.sidebar: Haftalara göre
§ plugin.team_weeks.title: Haftalara göre istatistik
§ plugin.team_weeks.numberTasks: Görev sayısı
§ plugin.team_weeks.people: Çalışan sayısı
§ plugin.team_weeks.line: Satır değişimi
§ plugin.team_weeks.lossesDetails: Kim commit oluşturmadı
§ plugin.team_weeks.add: eklendi
§ plugin.team_weeks.change: değiştirildi
§ plugin.team_weeks.remove: silindi
§ plugin.team_weeks.hasCommits: commit vardı
§ plugin.team_weeks.hasNotCommits: commit yoktu
§ plugin.team_weeks.last.title: Seçilen haftanın istatistiği
§ plugin.team_weeks.last.titleDefault: Son hafta
§ plugin.team_weeks.last.tasks.title: Haftalık görev sayısı
§ plugin.team_weeks.last.tasks.statusUp: Ortalamanın üstünde
§ plugin.team_weeks.last.tasks.statusMiddle: Ortalama aralığında
§ plugin.team_weeks.last.tasks.statusDown: Ortalamanın altında
§ plugin.team_weeks.last.tasks.thisWeek: geçerli
§ plugin.team_weeks.last.tasks.prevWeek: önceki
§ plugin.team_weeks.last.tasks.lastMonth: ortalama
§ plugin.team_weeks.last.totalPR.title: Pull Request
§ plugin.team_weeks.last.changes.title: Değiştirilen kod satırı
§ plugin.team_weeks.last.changes.description: Eklenen, değiştirilen ve silinen satırlar
§ plugin.team_weeks.last.changes.scoring: Önceki haftanın değeri / Önceki ayın ortalama değeri
§ plugin.team_weeks.last.author.title: Çalışanlara göre görev sayısı
§ plugin.team_weeks.last.days.title: Commit olmayan gün sayısı
§ plugin.team_weeks.last.best.title: Haftada en çok görev
§ plugin.team_weeks.last.quiet.title: Sakin hafta
§ plugin.team_weeks.last.quiet.description: Haftada en az görev
§ plugin.team_weeks.last.vsPrev: önceki haftaya göre
${recommendations}
`;
