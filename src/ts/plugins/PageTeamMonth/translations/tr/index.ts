import recommendations from './recommendations';

export default `
§ plugin.team_month.sidebar: Aylara göre
§ plugin.team_month.title: Proje çalışma takvimi
§ plugin.team_month.filters.release: Sürümler
§ plugin.team_month.filters.absence: İzinler ve yer değişiklikleri
§ plugin.team_month.filters.firstLastDays: İlk ve son günler
§ plugin.team_month.filters.authors: Tüm çalışanlar
§ plugin.team_month.filters.types: Tüm türler
§ plugin.team_month.title: Proje çalışma takvimi
§ plugin.team_month.travel: (saat dilimini değiştirdi)
§ plugin.team_month.vacation.first: (izne çıkıyor)
§ plugin.team_month.vacation.last: (izinden döndü)
§ plugin.team_month.work.first: (ilk iş günü)
§ plugin.team_month.work.last: (son iş günü)
${recommendations}
`;
