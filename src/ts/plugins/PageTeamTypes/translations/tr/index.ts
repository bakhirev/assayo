import recommendations from './recommendations';

export default `
§ plugin.team_types.sidebar: Görev türleri
§ plugin.team_types.title: Görev türlerine göre istatistik
§ plugin.team_types.description: *Kişisel katkı*, değiştirilen satır veya dosya hacmine göre değil, commit sayısına göre hesaplanır. Bu nedenle değişikliklerin ölçeğini değerlendirmek için «Dosya analizi» bölümüne de bakılmalıdır.
§ plugin.team_types.type: İş türü
§ plugin.team_types.unknown: bilinmiyor
§ plugin.team_types.tasks: Görev
§ plugin.team_types.tasksSmall: görev
§ plugin.team_types.days: Gün
§ plugin.team_types.daysSmall: gün
§ plugin.team_types.authorsDays: Kişi-gün
§ plugin.team_types.commits: Commit
§ plugin.team_types.authors: Kişisel katkı
${recommendations}
`;
