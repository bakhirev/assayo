export default `
§ plugin.team_weeks.recommendations.lazyDays.down.title: Absen menjadi lebih sedikit
§ plugin.team_weeks.recommendations.lazyDays.down.description: selama tiga minggu terakhir indikator ini menurun
§ plugin.team_weeks.recommendations.lazyDays.up.title: Absen menjadi lebih banyak
§ plugin.team_weeks.recommendations.lazyDays.up.description: tidak ada tugas atau diperlukan kendali yang lebih ketat
§ plugin.team_weeks.recommendations.notWork.title: Secara konsisten kurang bekerja
§ plugin.team_weeks.recommendations.notWork.description: karena setiap minggu menulis kode tidak 100% waktu
§ plugin.team_weeks.recommendations.upWork.title: Secara konsisten lembur
§ plugin.team_weeks.recommendations.upWork.description: karena setiap minggu menulis kode di akhir pekan
§ plugin.team_weeks.recommendations.task.up.title: Produktivitas meningkat
§ plugin.team_weeks.recommendations.task.up.description
atau tugas menjadi terlalu kecil.
 
Perlu diperiksa. Jika granularitasnya sama, pertahankan hasilnya.
§ plugin.team_weeks.recommendations.task.lazyMaintainer.description: pemimpin yang stabil dalam ketiadaan commit.
§ plugin.team_weeks.recommendations.task.down.title: Produktivitas menurun
§ plugin.team_weeks.recommendations.task.down.description
atau tugas dipecah lebih buruk. Perlu diperiksa. Jika granularitasnya sama, ambil kendali.

# Metode penilaian:
- jumlah tugas per hari yang dikerjakan selama tiga minggu terakhir terus menurun.

# Kemungkinan kesalahan:
- tugas mungkin lebih sulit daripada yang terlihat;
- tugas mungkin memiliki volume kerja yang besar (perlu memeriksa jumlah perubahan, apakah menurun atau tidak pada periode yang sama)
`;
