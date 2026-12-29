import recommendations from './recommendations';

export default `
§ plugin.team_month.sidebar: Per bulan
§ plugin.team_month.title: Kalender kerja proyek
§ plugin.team_month.filters.release: Rilis
§ plugin.team_month.filters.absence: Cuti dan perpindahan
§ plugin.team_month.filters.firstLastDays: Hari pertama dan terakhir
§ plugin.team_month.filters.authors: Semua karyawan
§ plugin.team_month.filters.types: Semua jenis
§ plugin.team_month.title: Kalender kerja proyek
§ plugin.team_month.travel: (mengubah lokasi)
§ plugin.team_month.vacation.first: (mulai cuti)
§ plugin.team_month.vacation.last: (kembali dari cuti)
§ plugin.team_month.work.first: (hari kerja pertama)
§ plugin.team_month.work.last: (hari kerja terakhir)
${recommendations}
`;
