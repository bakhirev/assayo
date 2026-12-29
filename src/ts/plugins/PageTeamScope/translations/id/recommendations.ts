export default `
§ plugin.team_scope.recommendations.parallelism.not.title
Tidak ada pekerjaan paralel

§ plugin.team_scope.recommendations.parallelism.not.description
setiap fitur pada satu waktu dikerjakan oleh satu orang.

# Metode perhitungan:
- hari-orang dibagi dengan hari aktual untuk setiap fitur;
- mencari rata-rata aritmetika;
- jika hasilnya kurang dari 1.3, kami anggap pekerjaan paralel dalam sebagian besar fitur biasanya tidak ada;

# Mengapa ini buruk:
- bus factor meningkat;
- karyawan berkembang lebih lambat;
- sulit memeriksa pekerjaan karyawan secara berkualitas;

# Mengapa ini baik:
- muncul pakar yang sangat dalam memahami bidang subjek dan dapat mengusulkan solusi yang lebih berkualitas;
- kemungkinan besar tidak terjadi konflik merge;
- proyek dapat berkembang sangat cepat secara paralel ke berbagai arah;

§ plugin.team_scope.recommendations.parallelism.has.title
Sebagian pekerjaan paralel

§ plugin.team_scope.recommendations.parallelism.has.description
Terkadang fitur dikerjakan secara bersamaan oleh beberapa orang.

# Metode perhitungan:
- hari-orang dibagi dengan hari aktual untuk setiap fitur;
- mencari rata-rata aritmetika;
- jika hasilnya dari 1.3 hingga 2.0, kami anggap sebagian pekerjaan dalam berbagai fitur terkadang dikerjakan secara paralel;


§ plugin.team_scope.recommendations.parallelism.every.title
Pekerjaan paralel

§ plugin.team_scope.recommendations.parallelism.every.description
setiap fitur pada satu waktu dikerjakan oleh beberapa orang

# Metode perhitungan:
- hari-orang dibagi dengan hari aktual untuk setiap fitur;
- mencari rata-rata aritmetika;
- jika hasilnya lebih dari dua, kami anggap sebagian besar pekerjaan dalam berbagai fitur biasanya dikerjakan secara paralel;


§ plugin.team_scope.recommendations.money
dengan jumlah sebesar ini pekerjaan pada proyek ini dapat dinilai.

# Metode perhitungan:
- hari-orang yang dikeluarkan untuk pengembangan dikalikan dengan gaji individu pengembang;

Mengubah gaji setiap pengembang, untuk jumlah yang lebih akurat, dapat dilakukan di bagian «Pengaturan»

# Ini banyak atau sedikit?
Untuk menjawab pertanyaan ini, perlu menjawab pertanyaan berikut:
- dengan uang ini dapatkah membeli solusi yang sudah jadi?
- dengan uang ini dapatkah membuat produk yang lebih baik?

Jika jawaban untuk kedua pertanyaan adalah «ya», maka mungkin pengembangan dari nol tidak sebanding dengan uang yang dikeluarkan.
 
§ plugin.team_scope.recommendations.bus.everyHasOne.title
Bus factor = 1

§ plugin.team_scope.recommendations.bus.everyHasOne.description
Pada sebagian besar fitur hanya satu orang yang mendalami.
Perlu merotasi orang.

# Mengapa ini buruk:
- jika karyawan keluar, akan sulit melanjutkan pekerjaan mereka;
- tidak mungkin mengendalikan kualitas kodenya;

# Bagaimana sampel dibuat:
- lebih dari 80% commit ke fitur dibuat oleh satu orang;
- proyek memiliki lebih dari 60% fitur semacam itu;

§ plugin.team_scope.recommendations.bus.oneMaintainer
pada fitur hanya satu orang yang mendalami.

# Mengapa ini buruk:
- jika ia keluar, akan sulit melanjutkan pengembangan;
- kualitas code-review menurun;
- sulit memparalelkan pengembangan jika diperlukan;

# Bagaimana sampel dibuat:
- lebih dari 80% commit ke fitur dibuat oleh satu orang;

§ plugin.team_scope.recommendations.types.process.title
Proses yang buruk

§ plugin.team_scope.recommendations.types.process.description
Sebagian besar fitur berisi satu jenis tugas.

§ plugin.team_scope.recommendations.types.one
fitur berisi satu jenis tugas.

§ plugin.team_scope.recommendations.types.common
Mungkin pengembang salah menandatangani commit, atau manajer membuat jenis tugas yang sama.

# Mengapa ini penting:
- tidak mungkin menyerahkan dukungan kepada tim lain;
- tidak mungkin merilis versi «kotak»;
- ketergantungan kuat pada pengembang tertentu;
- banyak kesalahan dan kualitas kode yang rendah;
- kemungkinan perlambatan pengembangan di masa depan;

# Di mana kesalahan manajer:
- memandang produk hanya dari sudut «demo yang berjalan»;

# Apa yang seharusnya ada:
- pengujian;
- kesalahan (yang teridentifikasi dari hasil pengujian);
- refactoring (karena arsitektur dapat berubah);
- dokumentasi;
- perbaikan gaya (sebagai hasil survei kelompok fokus);

§ plugin.team_scope.recommendations.plan.title
Susun rencana jangka panjang

§ plugin.team_scope.recommendations.plan.description
dengan memperhitungkan arsitektur.

Selain itu rencana ini harus langsung bertumpu pada tugas-tugas yang paling sulit.

# Mengapa ketiadaan rencana buruk:
- karyawan membuat versi yang bekerja secara minimal, tanpa menyiapkan titik perluasan. Setelah itu ditulis kode yang tidak dapat diskalakan, yang memperlambat fitur berikutnya;

# Di mana kesalahan manajer:
- ia tidak menunjukkan bagaimana produk akan berkembang selanjutnya dan di titik mana akan ada pertumbuhan;

# Bagaimana seharusnya:
- disusun rencana global pengembangan produk;
- disusun rencana global pengembangan arsitektur (bersama pengembang dan DBA);
- pada tingkat skema langsung dibahas momen yang dapat berubah secara signifikan;

§ plugin.team_scope.recommendations.cost.title
Nilai investasi pada fitur

§ plugin.team_scope.recommendations.cost.description
dengan jumlah potensi keuntungan.

Fitur yang mahal dalam pengembangan tetapi membawa sedikit keuntungan mungkin sebaiknya ditunda atau bahkan dibatalkan. Ini akan membuat proyek lebih berhasil secara komersial.
`;
