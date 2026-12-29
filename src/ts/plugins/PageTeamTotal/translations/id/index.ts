export default `
§ plugin.team_total.sidebar: Informasi umum
§ plugin.team_total.common.title: Ringkasan proyek
§ plugin.team_total.workSpeed.title: tugas per hari
§ plugin.team_total.workSpeed.description: Kecepatan rata-rata kerja tim dengan komposisi karyawan saat ini
§ plugin.team_total.employment.title: bekerja / keluar
§ plugin.team_total.employment.description: Jika karyawan dalam sebulan tidak membuat satu pun commit, ia dianggap keluar
§ plugin.team_total.common.duration.title: total durasi pekerjaan
§ plugin.team_total.common.duration.description: Seluruh waktu pengembangan dari commit pertama hingga commit terakhir.
§ plugin.team_total.common.location.title: kantor pusat
§ plugin.team_total.common.location.description: Lokasi paling populer untuk komposisi inti karyawan saat ini.
§ plugin.team_total.common.employees.title: orang di departemen
§ plugin.team_total.common.employees.description: Berdasarkan prakiraan jumlah total karyawan menurut kecepatan perubahan nomor tugas.
§ plugin.team_total.release.title: Informasi rilis
§ plugin.team_total.release.total.title: total rilis
§ plugin.team_total.release.total.description: Rilis dianggap sebagai branch dengan kata "release". Biasanya muncul pada peristiwa "auto-merge".
§ plugin.team_total.money.title: Perkiraan biaya pengembangan
§ plugin.team_total.moneyAll.title: total
§ plugin.team_total.moneyAll.description: Total biaya gaji, termasuk uang cuti dan kelebihan pembayaran untuk kerja di akhir pekan.
§ plugin.team_total.moneyWorked.title: aktual
§ plugin.team_total.moneyWorked.description: Hari yang benar-benar dikerjakan dikalikan dengan gaji rata-rata.
§ plugin.team_total.moneyLosses.title: kemungkinan kelebihan pembayaran
§ plugin.team_total.moneyLosses.description: Hari kerja yang dibayar ketika tidak ada commit.
§ plugin.team_total.weekendPayment.title: kerja di akhir pekan
§ plugin.team_total.weekendPayment.description: Total kelebihan pembayaran untuk kerja di akhir pekan.
§ plugin.team_total.moneySpeed.title: per bulan
§ plugin.team_total.moneySpeed.description: Perkiraan jumlah pembayaran gaji dengan komposisi karyawan saat ini tanpa memperhitungkan pajak, penyusutan peralatan, dan biaya terkait.
§ plugin.team_total.forecastingMoneyAll.title: biaya proyek sepanjang waktu
§ plugin.team_total.additionalMoney.title: Perkiraan kemungkinan biaya tambahan
§ plugin.team_total.forecastingMoneyAll.description: Kemungkinan jumlah pembayaran gaji sepanjang waktu untuk semua kemungkinan karyawan departemen, termasuk yang tidak muncul di log tetapi mungkin ada (berdasarkan penomoran tugas di pelacak tugas).    
§ plugin.team_total.moneyDevice.title: biaya peralatan
§ plugin.team_total.moneyDevice.description: Kemungkinan jumlah yang dikeluarkan untuk menyiapkan tempat kerja (pembelian perangkat, furnitur, pembayaran layanan komunikasi, dan sejenisnya) sepanjang waktu untuk semua kemungkinan karyawan departemen, termasuk yang tidak muncul di log tetapi mungkin ada.    
§ plugin.team_total.moneyLicence.title: biaya lisensi (termasuk langganan AI)
§ plugin.team_total.moneyLicence.description: Kemungkinan jumlah yang dikeluarkan untuk pembelian lisensi dan langganan yang diperlukan untuk melaksanakan tugas kerja sepanjang waktu untuk semua kemungkinan karyawan departemen, termasuk yang tidak muncul di log tetapi mungkin ada.    
§ plugin.team_total.description1: *Hari-orang* adalah kerja satu karyawan selama satu hari kerja. Misalnya, dalam satu hari kalender, tim yang terdiri dari tiga karyawan menghasilkan volume kerja sebesar tiga hari-orang.
§ plugin.team_total.description2: *Hari absen* hanya mencakup hari kerja ketika commit dapat dibuat. Akhir pekan, hari libur nasional, dan cuti tidak ikut dalam perhitungan.
§ plugin.team_total.description3: Kartu *bekerja dan keluar* menampilkan komposisi aktual karyawan yang terus-menerus terlibat dalam pekerjaan. Selain itu, ada «asisten» — yaitu karyawan, biasanya dengan spesialisasi lain, yang kadang-kadang dapat membuat commit ke proyek.
§ plugin.team_total.description4: *Kelebihan pembayaran* hanya mencakup hari kerja ketika commit dapat dibuat. Akhir pekan, hari libur nasional, dan cuti tidak ikut dalam perhitungan. Karena itulah kelebihan pembayaran + biaya aktual != total. Dalam biaya total sudah termasuk pembayaran akhir pekan, hari libur nasional, dan cuti.
§ plugin.team_total.description5: *Kerja di akhir pekan* dihitung dengan koefisien x2 dari pembayaran hari biasa. Di atas ditampilkan justru kelebihan pembayaran (x2), karena fakta lembur itu sendiri dalam konteks ini tidak menarik. Kami tidak melihat kecepatan pembakaran anggaran. Kami melihat kelebihan pembayaran saat kecepatan kerja meningkat.
`;
