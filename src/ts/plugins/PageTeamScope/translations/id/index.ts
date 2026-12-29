import recommendations from './recommendations';

export default `
§ plugin.team_scope.sidebar: Fitur
§ plugin.team_scope.title: Statistik menurut fitur
§ plugin.team_scope.scope: Fitur
§ plugin.team_scope.unknown: (fitur tidak ditandai)
§ plugin.team_scope.days: Hari kerja
§ plugin.team_scope.authorsDays: Hari-orang
§ plugin.team_scope.tasks: Tugas
§ plugin.team_scope.lastCommit: Commit terakhir
§ plugin.team_scope.commits: Commit
§ plugin.team_scope.authors: Kontribusi pribadi
§ plugin.team_scope.cost: Biaya
§ plugin.team_scope.details.cards: Informasi umum tentang fitur
§ plugin.team_scope.details.charts: Siapa yang berkontribusi
§ plugin.team_scope.details.tasks: Daftar tugas yang di dalamnya terdapat perubahan
§ plugin.team_scope.details.commits: Daftar commit yang sesuai dengan filter pencarian
§ plugin.team_scope.cards.firstCommit: commit pertama
§ plugin.team_scope.cards.lastCommit: commit terakhir
§ plugin.team_scope.cards.totalDays.title: total durasi pekerjaan
§ plugin.team_scope.cards.totalDays.description: Seluruh waktu pengembangan dari commit pertama hingga commit terakhir.
§ plugin.team_scope.cards.totalDaysWorked.title: hari kerja aktual
§ plugin.team_scope.cards.totalDaysWorked.description: Hari ketika commit yang ditemukan dibuat.
§ plugin.team_scope.cards.totalCommits.title: commit ditemukan
§ plugin.team_scope.cards.totalCommits.description: Commit yang sesuai dengan filter pencarian yang ditetapkan di atas. Perhitungan selanjutnya didasarkan pada commit tersebut.
§ plugin.team_scope.cards.totalTasks.title: tugas yang terdampak
§ plugin.team_scope.cards.totalTasks.description: Nomor tugas unik yang ditemukan dalam commit message.
§ plugin.team_scope.cards.authorsDays.title: hari-orang
§ plugin.team_scope.cards.authorsDays.description: Satuan pengukuran waktu kerja yang setara dengan satu hari kerja satu karyawan.
§ plugin.team_scope.cards.cost.title: kemungkinan biaya
§ plugin.team_scope.cards.cost.description: Hari-orang yang dikeluarkan dikalikan dengan gaji rata-rata.
§ plugin.team_scope.chart.commits.title: Siapa yang membuat commit
§ plugin.team_scope.chart.tasks.title: Siapa yang mengerjakan tugas
§ plugin.team_scope.chart.types.title: Jenis commit
§ plugin.team_scope.chart.companies.title: Atas nama perusahaan mana commit dibuat
§ plugin.team_scope.calculator.title: Kalkulator untuk menilai fitur
§ plugin.team_scope.calculator.description: Saring commit yang diperlukan dengan pencarian. Modul statistik akan mengelompokkannya menjadi fitur dan menampilkan data tentangnya.
§ plugin.team_scope.tasks.task: Tugas
§ plugin.team_scope.tasks.types: Jenis
§ plugin.team_scope.tasks.description: Deskripsi
§ plugin.team_scope.commits.author: Karyawan
§ plugin.team_scope.commits.message: Commit message
${recommendations}
`;
