export default `
§ plugin.team_types.recommendations.everyHasOne.title: Tidak menandai jenis tugas
§ plugin.team_types.recommendations.everyHasOne.description: sebagian besar jenis tugas dikerjakan oleh satu orang.
§ plugin.team_types.recommendations.oneMaintainer.title: Spesialisasi sempit
§ plugin.team_types.recommendations.oneMaintainer.description
sebagian besar tugas satu jenis dikerjakan oleh orang yang sama.

# Jenis tugas:

§ plugin.team_types.recommendations.common
# Mungkin ini tidak demikian

Perlu dipastikan bahwa karyawan lain menandatangani commit dengan benar.

Langkah yang membantu melakukan ini:
- mengatur pemeriksaan pre-commit untuk commit message;
- menjelaskan kepada tim bahwa jenis perlu dicantumkan;
- memeriksa di branch baru bahwa karyawan mengikuti aturan;

# Jika memang demikian

Anda telah mengatur pemeriksaan dan memastikan bahwa karyawan yang sama mengerjakan tugas dengan jenis yang sama.

Mengapa ini buruk:
- keluarnya ia akan menghentikan seluruh rangkaian proses;
- kompetensi anggota tim lainnya berkurang;
- sulit memahami perubahannya pada tingkat tinggi;

Cara memperbaikinya:
- mendistribusikan berbagai jenis tugas secara merata;
- mengganti bidang kerja (pengujian, dokumentasi, kesalahan) antar karyawan setiap sprint;

§ plugin.team_types.recommendations.fewTypes.title
Ini produk lokal

§ plugin.team_types.recommendations.fewTypes.description
untuk pelanggan atau masalah tertentu.

# Tanda apa yang dimiliki produk «global»:
- lokalisasi;
- dokumentasi;
- volume pengujian yang besar;
- kustomisasi visual;
- refactoring titik sempit;
- dan sejenisnya.

# Mengapa produk ini terlihat sebagai «lokal»:
- setiap tanda «global» akan memiliki keunggulan menurut jenis tugasnya sendiri;
- semakin banyak tanda «global», semakin besar kemungkinan produk «global»;

Dalam kasus ini kami melihat jumlah jenis yang sedikit, dan oleh karena itu kemungkinan besar ada kekurangan yang menghalangi penskalaan produk ke pasar dunia dan penjualannya di negara lain.

# Mungkin ini tidak demikian
Menurut jenis file kami dapat menduga jenis program (situs, aplikasi server, skrip DevOps, dan sebagainya). Untuk aplikasi frontend hipotesis kami akan lebih tepat daripada untuk skrip DevOps, yang mungkin hanya merupakan mikro-modul inisialisasi.

§ plugin.team_types.recommendations.diff.title
Pecah jenis yang memimpin menjadi subjenis

§ plugin.team_types.recommendations.diff.description
untuk merinci kesalahan.

Biasanya jenis tugas dengan label «perbaikan kesalahan» menjadi yang memimpin. Ini membuat statistik kurang terperinci.

*Jika situasi seperti itu terjadi pada Anda*, Anda dapat memecah jenis ini menjadi subjenis (misalnya menurut tempat ditemukannya).

Mari pertimbangkan beberapa opsi subjenis:
- fix_dev (kesalahan yang teridentifikasi selama pengembangan);
- fix_test (kesalahan yang teridentifikasi selama pengujian);
- fix (kesalahan yang teridentifikasi di produksi);

§ plugin.team_types.recommendations.buddy.title
Kumpulkan tugas kecil

§ plugin.team_types.recommendations.buddy.description
untuk karyawan baru.

# Jika tugas:
- tidak penting;
- tidak besar;
- tidak memerlukan pendalaman konteks yang kuat;
- lebih tentang refactoring daripada kode baru;

# Letakkan di backlog dengan label «untuk pemula».

Ketika karyawan baru datang, Anda dapat segera memberinya sekumpulan tugas kecil dan beragam jenisnya untuk mengenal proyek.

Selain itu, jika terjadi stagnasi dalam pekerjaan, Anda dapat mengambil satu per satu tugas kecil semacam itu dari backlog.
`;
