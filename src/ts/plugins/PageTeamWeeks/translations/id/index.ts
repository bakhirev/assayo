import recommendations from './recommendations';

export default `
§ plugin.team_weeks.sidebar: Per minggu
§ plugin.team_weeks.title: Statistik per minggu
§ plugin.team_weeks.numberTasks: Jumlah tugas
§ plugin.team_weeks.people: Jumlah karyawan
§ plugin.team_weeks.line: Perubahan baris
§ plugin.team_weeks.lossesDetails: Siapa yang tidak membuat commit
§ plugin.team_weeks.add: ditambahkan
§ plugin.team_weeks.change: diubah
§ plugin.team_weeks.remove: dihapus
§ plugin.team_weeks.hasCommits: ada commit
§ plugin.team_weeks.hasNotCommits: tidak ada commit
§ plugin.team_weeks.last.title: Statistik minggu yang dipilih
§ plugin.team_weeks.last.titleDefault: Minggu terakhir
§ plugin.team_weeks.last.tasks.title: Jumlah tugas per minggu
§ plugin.team_weeks.last.tasks.statusUp: Di atas rata-rata
§ plugin.team_weeks.last.tasks.statusMiddle: Dalam kisaran rata-rata
§ plugin.team_weeks.last.tasks.statusDown: Di bawah rata-rata
§ plugin.team_weeks.last.tasks.thisWeek: saat ini
§ plugin.team_weeks.last.tasks.prevWeek: sebelumnya
§ plugin.team_weeks.last.tasks.lastMonth: rata-rata
§ plugin.team_weeks.last.totalPR.title: Pull Request
§ plugin.team_weeks.last.changes.title: Baris kode yang diubah
§ plugin.team_weeks.last.changes.description: Baris yang ditambahkan, diubah, dan dihapus
§ plugin.team_weeks.last.changes.scoring: Nilai minggu lalu / Nilai rata-rata bulan lalu
§ plugin.team_weeks.last.author.title: Jumlah tugas menurut karyawan
§ plugin.team_weeks.last.days.title: Jumlah hari tanpa commit
§ plugin.team_weeks.last.best.title: Tugas terbanyak dalam seminggu
§ plugin.team_weeks.last.quiet.title: Minggu yang tenang
§ plugin.team_weeks.last.quiet.description: Tugas paling sedikit dalam seminggu
§ plugin.team_weeks.last.vsPrev: terhadap minggu sebelumnya
${recommendations}
`;
