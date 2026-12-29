export default `
§ plugin.team_author.recommendations.lotOfLazy.title: Terlalu sedikit kode: {count}
§ plugin.team_author.recommendations.lotOfLazy.description
Meninjau ulang kontrak?

# Komposisi: 
- {list};

# Jawablah pertanyaan berikut:
- apakah ia team lead, arsitek, analis?
- apakah ini proyek utamanya?
- apakah ada ketergantungan padanya?

# Mengapa tidak ada gunanya memperbaiki
Total biaya untuk pengembang sudah lebih besar daripada keuntungan dari pekerjaannya.
Jika kami menganggap tidak ada hambatan objektif bagi pekerjaannya, maka orang tersebut entah tidak ingin bekerja sama sekali, atau bekerja di dua proyek sekaligus.
Pengakhiran kontrak dan penggantian dengan karyawan baru tampak wajar dari sudut pandang statistik keseluruhan.

§ plugin.team_author.recommendations.manyLazy.title: Menulis sedikit kode: {count}
§ plugin.team_author.recommendations.manyLazy.description
Perlu diawasi.

# Komposisi: 
- {list};

# Bagaimana sampel dibuat:
- pada sampel uji, programmer yang baik menulis kode lebih dari 80% waktu;
- dalam kasus ini indikatornya dari 60% hingga 80%;

# Cara mengendalikan:
- memecah tugas menjadi 1..2 hari;
- setiap hari menanyakan status;
- memastikan tugas diuraikan dengan baik dan siap untuk mulai dikembangkan;
- mengadakan pair programming untuk memeriksa kecepatan aktual;

§ plugin.team_author.recommendations.oneTypeMans
menerima tugas yang terlalu seragam menurut jenis. Dapat mengalami kejenuhan.

# Mengapa ini penting:
- jika karyawan mengalami kejenuhan, kecepatan kerjanya akan menurun;
- pertumbuhan profesional melambat;
- kemungkinan keluar meningkat;

# Bagaimana sampel dibuat:
- untuk setiap commit ditentukan jenis tugas;
- jika lebih dari 70% tugas berjenis sama, berarti orang tersebut melakukan hal yang sama;

§ plugin.team_author.recommendations.workToday.title: Bekerja {count}
§ plugin.team_author.recommendations.workToday.description
pada proyek saat ini.

# Komposisi: 
- {list};

# Mengapa justru mereka:
- hari kerja lebih dari 50%;
- bekerja selama 30 hari terakhir;

§ plugin.team_author.recommendations.dismissed.title: Keluar {count}
§ plugin.team_author.recommendations.dismissed.description
atau bekerja dalam jangka waktu singkat.

# Komposisi:
- {list};

# Mengapa justru mereka:
- bekerja dengan ritme normal (tampaknya ini repositori utama mereka);
- selama sebulan terakhir tidak ada satu pun commit;
- cuti biasanya 14 hari (ketidakhadiran mereka tidak mirip cuti);

§ plugin.team_author.recommendations.staff.title: Membantu {count}
§ plugin.team_author.recommendations.staff.description
Orang dengan spesialisasi lain yang membuat commit apa pun.

# Komposisi: 
- {list};

# Mengapa justru mereka:
- ini bukan proyek open-source;
- hari kerja kurang dari 15% dari jumlah total;
- mengubah kira-kira file yang sama;

§ plugin.team_author.recommendations.projectType.openSource.title
Proyek terbuka

§ plugin.team_author.recommendations.projectType.openSource.description
lima hari seminggu di sini tidak bekerja.

Proyek mungkin juga tertutup, hanya saja ritme kerja seperti itu biasanya dimiliki pustaka terbuka di GitHub.

# Metode penilaian:
- diambil statistik semua pengembang aktif;
- dihitung jumlah rata-rata hari kerja dan tanpa commit;
- pada pustaka open-source hari kerja biasanya paling banyak 15..20%;

# Konsekuensi
Untuk proyek di mana pekerjaan tidak berlangsung terus-menerus, banyak indikator tidak ada artinya. Karena itu indikator tanpa commit, kecepatan, dan sejenisnya akan disembunyikan.

Biasanya penilaian proyek semacam itu dilakukan sebelum mulai mengembangkan versi tertutup sendiri. Indikator yang paling menarik dalam kasus ini adalah kemungkinan biaya dan total waktu pengembangan.


§ plugin.team_author.recommendations.projectType.easy.title
Beban kerja lemah

§ plugin.team_author.recommendations.projectType.easy.description
terlalu banyak hari tanpa commit.

Perlu dipahami mengapa tim tidak menulis kode.

# Metode penilaian:
- diambil statistik semua pengembang aktif;
- dihitung jumlah rata-rata hari kerja dan tanpa commit;
- beban dianggap lemah jika persentase tanpa commit dari 5% hingga 20%;

# Kemungkinan penyebab:
- sebenarnya tidak ada tugas;
- tugas ada, tetapi cocok dengan arsitektur saat ini;
- pengembang terganggu oleh rapat;
- tim tidak bekerja;

# Pilihan solusi:
- membahas masalah dengan tim;
- mengurangi granularitas tugas agar dalam sehari dapat menyelesaikan satu atau dua tugas;
- memperkenalkan rapat harian untuk memeriksa pergerakan tugas menurut status;
- mengadakan sesi pair programming untuk memastikan pengembang dapat bekerja lebih cepat;

§ plugin.team_author.recommendations.manager.title
Tetapkan tenggat waktu

§ plugin.team_author.recommendations.manager.description
Setiap tugas harus memiliki tenggat waktu yang jelas.
 
Ini akan mencegah pelaksanaannya tertunda selama beberapa hari atau minggu.

# Indikator apa yang sebaiknya diperiksa:
- jumlah hari untuk satu tugas yang dihabiskan pekerja;
- jumlah hari menunggu merge PR (halaman statistik PR);

§ plugin.team_author.recommendations.shorTalk.title
Adakan rapat harian

§ plugin.team_author.recommendations.shorTalk.description
rapat membantu tetap mengikuti perkembangan proyek.
 
Jangan memperpanjangnya dengan teralih ke topik lain.

# Pertanyaan apa yang harus dijawab karyawan:
- apa yang telah dikerjakan;
- apa yang akan dikerjakan;
- apakah ada masalah;

# Sebaiknya memotong monolog jika:
- mulai menjelaskan secara rinci detail kecil yang tidak penting;
- membawa dialog menjauh dari rencana awal;

# Mengapa ini penting:
Sering kali karyawan yang tidak melakukan apa pun berusaha menghindari jawaban. Untuk itu ia menceritakan banyak detail pekerjaan yang tidak perlu. Ini memungkinkan perhatian peserta tertidur dan memperpanjang waktu jawaban. Tercipta kesan bahwa ia sibuk dengan sesuatu, padahal sebenarnya tidak ada pekerjaan.

§ plugin.team_author.recommendations.ipr.title
Susun rencana pelatihan

§ plugin.team_author.recommendations.ipr.description
untuk setiap karyawan.

*Rencana pelatihan individu* adalah daftar tujuan dan tugas yang membantu seseorang berkembang di bidang tertentu.

# Cara menyusun rencana:
- menyusun matriks kompetensi;
- menentukan kompetensi mana yang paling sedikit pengetahuan dan pengalamannya;
- mengetahui kompetensi mana yang menarik bagi karyawan;
- merancang 3..5 tujuan dalam setiap kompetensi tersebut untuk satu setengah tahun atau satu tahun;
- setiap bulan berusaha melakukan sesuatu untuk mencapai satu tujuan;
- setiap bulan mengingatkan rencana keseluruhan untuk mencapai tujuan tersebut;

# Apakah atasan memerlukan rencana?
Ya, atasan juga harus menyusun rencana untuk dirinya sendiri. Jika tidak ada atasan yang lebih tinggi, ia harus memeriksa dirinya sendiri.

# Mengapa ini penting:
- karyawan menjadi lebih loyal kepada perusahaan;
- dengan uang yang sama Anda mendapatkan tenaga yang lebih berkualifikasi;

§ plugin.team_author.recommendations.oneToOne.title
Adakan 1-1 setiap bulan

§ plugin.team_author.recommendations.oneToOne.description
ini akan membantu mengidentifikasi masalah pada tahap awal.

*One-to-one* adalah pertemuan pribadi rutin atasan dengan bawahan. Pada pertemuan semacam itu biasanya dibahas segala sesuatu yang penting bagi karyawan, yang mengganggunya, dan yang hanya dapat ia bagikan kepada atasan secara empat mata.

# Mengapa ini penting:
- mudah mengetahui siapa di antara karyawan yang kelebihan beban, dan siapa yang memiliki waktu luang;
- dapat mencegah kejenuhan karyawan;
- dapat memperoleh umpan balik cepat tentang proses yang mungkin tidak Anda perhatikan;
- terbentuk hubungan saling percaya, karyawan menjadi lebih loyal kepada perusahaan;
- motivasi dan keterlibatan karyawan meningkat;

§ plugin.team_author.recommendations.club.title
Pergi ke bar

§ plugin.team_author.recommendations.club.description
sekali sebulan atau dua bulan.

Ini akan membantu membangun komunikasi informal di antara rekan kerja dan mempererat tim, bahkan jika percakapannya singkat.

# Mengapa ini penting:
- dapat memperoleh umpan balik cepat tentang proses yang mungkin tidak Anda perhatikan;
- terbentuk hubungan saling percaya, karyawan menjadi lebih loyal kepada perusahaan;
- keterlibatan karyawan meningkat;
`;
