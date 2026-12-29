import recommendations from './recommendations';

export default `
§ plugin.team_author.sidebar: Karyawan
§ plugin.team_author.statusChart.title: Status saat ini
§ plugin.team_author.daysChart.title: Waktu kerja
§ plugin.team_author.daysChart.item: hari
§ plugin.team_author.days.half: setengah tahun
§ plugin.team_author.days.one: tahun
§ plugin.team_author.days.15: satu setengah tahun
§ plugin.team_author.days.two: dua tahun
§ plugin.team_author.days.more: lebih dari dua tahun
§ plugin.team_author.title: Rincian
§ plugin.team_author.description1: *Sebagian statistik* (kecepatan kerja, biaya yang dikeluarkan, dan sejenisnya) *untuk karyawan bertipe «Asisten» tidak dihitung*, karena ini peran episodik dalam proyek. Kami menganggap mereka tidak memengaruhi proyek, dan perubahan mereka dapat diabaikan dibandingkan volume kerja keseluruhan.
§ plugin.team_author.author: Karyawan
§ plugin.team_author.status: Status
§ plugin.team_author.company: Perusahaan
§ plugin.team_author.firstCommit: Commit pertama
§ plugin.team_author.lastCommit: Terakhir
§ plugin.team_author.daysAll: Total hari
§ plugin.team_author.types: Jenis pekerjaan
§ plugin.team_author.commits: Commit
§ plugin.team_author.commitsSmall: commit
§ plugin.team_author.tasks: Tugas
§ plugin.team_author.workedLosses: Hari dengan dan tanpa commit
§ plugin.team_author.worked: kerja
§ plugin.team_author.losses: hari tanpa commit
§ plugin.team_author.daysForTask: Hari per tugas
§ plugin.team_author.scopes: Fitur
§ plugin.team_author.moneyAll: Diterima
§ plugin.team_author.moneyWorked: Dikerjakan
§ plugin.team_author.moneyLosses: Kelebihan pembayaran
§ plugin.team_author.type.work: bekerja
§ plugin.team_author.type.dismissed: keluar
§ plugin.team_author.type.staff: asisten
§ plugin.team_author.absence.title: Kalender cuti
§ plugin.team_author.absence.vacation: Cuti
§ plugin.team_author.absence.transfer: Pindah ke departemen lain
§ plugin.team_author.absence.duration: Durasi
${recommendations}
`;
