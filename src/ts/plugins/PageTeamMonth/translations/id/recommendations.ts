export default `
§ plugin.team_month.recommendations.firstCommit.description
membuat commit pertama

Hari dalam seminggu: {day}

§ plugin.team_month.recommendations.lastCommit.description
membuat commit terakhir

Hari dalam seminggu: {day}

§ plugin.team_month.recommendations.common.title: {days} hari
§ plugin.team_month.recommendations.allDays.description: dari commit pertama hingga commit terakhir (termasuk akhir pekan dan hari libur).
§ plugin.team_month.recommendations.lossesDays.description: tanpa commit, bahkan dengan memperhitungkan akhir pekan, cuti, dan hari libur nasional.
§ plugin.team_month.recommendations.weekendDays.description
kerja di akhir pekan

# Mengapa ini buruk:
- pelanggan membayar harga ganda untuk kerja di hari akhir pekan;
- karyawan lebih cepat mengalami kejenuhan;

§ plugin.team_month.recommendations.regularWeekendWord.title: Lembur rutin
§ plugin.team_month.recommendations.sometimeWeekendWord.title: Terkadang ada lembur
§ plugin.team_month.recommendations.weekendWord.description
Mungkin sebaiknya mengganti manajer proyek, analis, dan arsitek.

# Mengapa ini buruk:
- pelanggan membayar harga ganda untuk kerja di hari akhir pekan;
- kualitas produk biasanya menjadi rendah;
- sebagian karyawan keluar;
- karena terburu-buru muncul kesalahan baru;

# Kemungkinan besar:
- tenggat waktu dinilai secara keliru sejak awal;
- spesifikasi teknis tidak ada;
- analitik lemah;
- arsitektur lemah (arsitek tidak dipekerjakan, dan tim terdiri dari pengembang tingkat menengah);
- mula-mula mulai menulis kode, kemudian merancang;
- tidak ada proses yang baik untuk memahami kesalahan;

§ plugin.team_month.recommendations.neverWeekendWord.title: Biasanya tanpa lembur
§ plugin.team_month.recommendations.neverWeekendWord.description
Namun terkadang terjadi.

# Mengapa ini buruk:
- pelanggan membayar harga ganda untuk kerja di hari akhir pekan;
- karyawan lebih cepat mengalami kejenuhan;
`;
