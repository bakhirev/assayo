export default `
§ plugin.team_departments.sidebar: Departemen
§ plugin.team_departments.employmentsChart.title: Ukuran tim saat ini
§ plugin.team_departments.employmentsChart.item: tim
§ plugin.team_departments.employmentsChart.less1: satu karyawan
§ plugin.team_departments.employmentsChart.less2: dua karyawan
§ plugin.team_departments.employmentsChart.less3: tiga karyawan
§ plugin.team_departments.employmentsChart.less6: hingga enam karyawan
§ plugin.team_departments.employmentsChart.less9: hingga sembilan karyawan
§ plugin.team_departments.employmentsChart.less12: hingga 12 karyawan
§ plugin.team_departments.employmentsChart.less15: hingga 15 karyawan
§ plugin.team_departments.employmentsChart.more: lebih dari 15
§ plugin.team_departments.daysChart.title: Durasi proyek
§ plugin.team_departments.daysChart.item: proyek
§ plugin.team_departments.title: Daftar proyek
§ plugin.team_departments.status: Status
§ plugin.team_departments.active.yes: Pengembangan sedang berjalan
§ plugin.team_departments.active.no: Tidak ada tugas baru
§ plugin.team_departments.author.work: bekerja
§ plugin.team_departments.author.dismissed: keluar
§ plugin.team_departments.author.staff: asisten
§ plugin.team_departments.code: Kode
§ plugin.team_departments.from: Commit pertama
§ plugin.team_departments.to: Commit terakhir
§ plugin.team_departments.authors: orang
§ plugin.team_departments.tasks: tugas
§ plugin.team_departments.totalDays: Durasi
§ plugin.team_departments.totalAuthors: Karyawan
§ plugin.team_departments.totalTasks: Tugas
§ plugin.team_departments.employments.author: Karyawan
§ plugin.team_departments.employments.worked: kerja
§ plugin.team_departments.employments.losses: hari tanpa commit
§ plugin.team_departments.employments.totalDays: Hari di departemen
§ plugin.team_departments.employments.totalTasks: Tugas diselesaikan
§ plugin.team_departments.banner.title: informasi diperluas tentang departemen
§ plugin.team_departments.details.title: Data aktual tentang departemen
§ plugin.team_departments.details.totalDays: durasi pekerjaan
§ plugin.team_departments.details.moneyInMonth: biaya pengembangan per bulan
§ plugin.team_departments.details.moneyAll: biaya pengembangan sepanjang waktu
§ plugin.team_departments.details.mainLocation: lokasi utama
§ plugin.team_departments.details.activeAuthors.title: bekerja / keluar
§ plugin.team_departments.details.activeAuthors.description: Jika karyawan dalam sebulan tidak membuat satu pun commit, ia dianggap keluar. Status ditampilkan relatif terhadap karyawan, tanpa keterikatan pada departemen ini. Bekerja di suatu departemen secara umum atau keluar dari perusahaan sepenuhnya.
§ plugin.team_departments.details.linesInTask.title: baris kode per tugas
§ plugin.team_departments.details.linesInTask.description: Jumlah rata-rata tertimbang baris kode per satu tugas. Membantu menilai granularitas tugas.
§ plugin.team_departments.details.totalTasks.title: tugas yang dikerjakan
§ plugin.team_departments.details.totalTasks.description: Setiap penyebutan nomor tugas unik dihitung. Tugas mungkin belum ditutup di pelacak tugas.
§ plugin.team_departments.months.title: Kemungkinan jumlah karyawan di departemen
§ plugin.team_departments.months.description: Pelacak tugas mengeluarkan nomor seri tugas. Dengan mengetahui nomor tugas maksimum di awal dan akhir bulan, kita dapat mengetahui jumlah *tugas baru*. Jumlah tugas yang *diperbaiki* pada bulan ini terlihat di log. Siapa yang memperbaikinya (*bekerja*) juga terlihat. Jumlah tugas yang diperbaiki kemudian (*backlog*) juga dihitung dari log bulan-bulan berikutnya. Kami mengekstrapolasi kecepatan programmer yang kami lihat ke jumlah total tugas untuk memperkirakan berapa *total programmer* yang seharusnya ada di departemen. Dari jumlah "programmer" kami memperkirakan jumlah penguji, analis, dan manajer.
§ plugin.team_departments.months.newTaskInMonth: Tugas baru
§ plugin.team_departments.months.tasksFixedThisGroup: Diperbaiki
§ plugin.team_departments.months.tasksInBacklog: Backlog
§ plugin.team_departments.months.programmistInThisGroup: Bekerja
§ plugin.team_departments.months.allProgrammistInDepartment: Seharusnya bekerja
§ plugin.team_departments.months.allUsersInDepartment: Total karyawan
§ plugin.team_departments.forecasting.title: Prakiraan biaya penuh
§ plugin.team_departments.forecasting.moneyInMonth.title: biaya departemen per bulan
§ plugin.team_departments.forecasting.moneyInMonth.description: Jumlah semua kemungkinan karyawan (pengembangan, pengujian, analitik, manajemen) untuk bulan terakhir dikalikan dengan gaji rata-rata.
§ plugin.team_departments.forecasting.moneyAll.title: biaya departemen sepanjang waktu
§ plugin.team_departments.forecasting.moneyAll.description: Jumlah semua kemungkinan karyawan (pengembangan, pengujian, analitik, manajemen) untuk setiap bulan dikalikan dengan gaji rata-rata.
`;
