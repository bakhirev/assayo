export default `
§ plugin.person_week.recommendations.lazyDays.down.title: Absen menjadi lebih sedikit
§ plugin.person_week.recommendations.lazyDays.down.description: selama tiga minggu terakhir indikator ini menurun
§ plugin.person_week.recommendations.lazyDays.up.title: Absen menjadi lebih banyak
§ plugin.person_week.recommendations.lazyDays.up.description: tidak ada tugas atau diperlukan kendali yang lebih ketat
§ plugin.person_week.recommendations.notWork.title: Secara konsisten kurang bekerja
§ plugin.person_week.recommendations.notWork.description: karena setiap minggu menulis kode tidak 100% waktu
§ plugin.person_week.recommendations.upWork.title: Secara konsisten lembur
§ plugin.person_week.recommendations.upWork.description: karena setiap minggu menulis kode di akhir pekan
§ plugin.person_week.recommendations.task.up.title: Produktivitas meningkat
§ plugin.person_week.recommendations.task.up.description
atau tugas menjadi terlalu kecil.
 
Perlu diperiksa. Jika granularitasnya sama, pertahankan hasilnya.
§ plugin.person_week.recommendations.task.down.title: Produktivitas menurun
§ plugin.person_week.recommendations.task.down.description
atau tugas dipecah lebih buruk. Perlu diperiksa. Jika granularitasnya sama, ambil kendali.

# Metode penilaian:
- jumlah tugas per hari yang dikerjakan selama tiga minggu terakhir terus menurun.

# Kemungkinan kesalahan:
- tugas mungkin lebih sulit daripada yang terlihat;
- tugas mungkin memiliki volume kerja yang besar (perlu memeriksa jumlah perubahan, apakah menurun atau tidak pada periode yang sama)
`;
