
> [English](https://github.com/bakhirev/assayo) | [Español](https://github.com/bakhirev/assayo/blob/main/documents/ES.md) | [Français](https://github.com/bakhirev/assayo/blob/main/documents/FR.md) | [Português](https://github.com/bakhirev/assayo/blob/main/documents/PT.md) | [Deutsch](https://github.com/bakhirev/assayo/blob/main/documents/DE.md) | [中文](https://github.com/bakhirev/assayo/blob/main/documents/ZH.md) | [日本語](https://github.com/bakhirev/assayo/blob/main/documents/JA.md) | [한국어](https://github.com/bakhirev/assayo/blob/main/documents/KO.md) | [العربية](https://github.com/bakhirev/assayo/blob/main/documents/AR.md) | [हिन्दी](https://github.com/bakhirev/assayo/blob/main/documents/HI.md) | [Русский](https://github.com/bakhirev/assayo/blob/main/documents/RU.md) | [Türkçe](https://github.com/bakhirev/assayo/blob/main/documents/TR.md) | __[Bahasa Indonesia](https://github.com/bakhirev/assayo/blob/main/documents/ID.md)__ | [Italiano](https://github.com/bakhirev/assayo/blob/main/documents/IT.md) | [Tiếng Việt](https://github.com/bakhirev/assayo/blob/main/documents/VI.md)

# [Assayo](https://bakhirev.github.io/?ref=github&lang=id)
Membuat laporan HTML dengan analisis statistik commit:
- tempo kerja dan jumlah jam lembur;
- zona tanggung jawab, jumlah fitur dan bug;
- gaya kerja rekan;
- tingkat pergantian karyawan dan komposisi tim;
- lokasi pengembang;
- jadwal rilis dan kalender cuti;
- biaya fitur dan proyek secara keseluruhan;
- tempat untuk refaktor, file yang dihapus, dll.

**Tautan:** [demo](https://bakhirev.github.io/demo/?ref=github&dump=./test.txt), [online version](https://bakhirev.github.io/demo/?ref=github), [docker](https://hub.docker.com/r/bakhirev/assayo), [reddit](https://www.reddit.com/r/ITManagers/comments/1e5k291/the_visualization_and_analysis_of_git_commit/), [habr](https://habr.com/ru/articles/852782/)

**Video:** [english](https://www.youtube.com/watch?v=uMbhrrd25t4), [español](https://www.youtube.com/watch?v=skmctb_2rZ0), [русский](https://www.youtube.com/watch?v=jwCp_-bhrCQ)

<a href="https://bakhirev.github.io/demo/?ref=github&dump=./test.txt" target="_blank"><img src="https://bakhirev.github.io/assets/images/index.gif" width="100%" /></a>

<a name="link-0"></a>
### Daftar isi
- [LAPORAN STATISTIK COMMIT](#link-1)
  - [Bagaimana cara membuat dan melihat laporan?](#link-2)
    - [Menggunakan server publik](#link-3)
    - [Gunakan pustaka NodeJS](#link-4)
    - [Gunakan pustaka PHP](#link-5)
    - [Gunakan pustaka Python](#link-6)
    - [Gunakan pustaka Ruby](#link-7)
    - [Gunakan pustaka Go](#link-8)
    - [Gunakan kode sumber](#link-9)
    - [Gunakan github actions](#link-10)
    - [Gunakan server privat](#link-11)
  - [Bagaimana cara menggabungkan penulis?](#link-12)
  - [Bagaimana cara mengekspor data dari git ke file txt?](#link-13)
    - [Untuk tampilan online](#link-14)
    - [Untuk tampilan offline](#link-15)
    - [Jika Anda menggunakan PowerShell di Windows](#link-16)
  - [Bagaimana cara melihat laporan untuk sekelompok microservice?](#link-17)


- [PRAKTIK TERBAIK DALAM PROYEK](#link-18)
  - [Bagaimana cara menandatangani commit?](#link-19)
  - [Bagaimana cara menambahkan pemeriksaan pesan commit?](#link-20)
    - [Gunakan file commit-msg](#link-21)
    - [Gunakan paket pre-commit](#link-22)


- [TENTANG APLIKASI INI](#link-23)
  - [Bagaimana cara memberi merek pada antarmuka?](#link-24)
  - [Bagaimana cara membangun ulang file laporan dari kode sumber?](#link-25)
  - [Bagaimana cara menambah atau mengedit terjemahan?](#link-26)
  - [Konfigurasi](#link-31)
  - [️Arsitektur](#link-27)
    - [Arsitektur umum microservice](#link-29)
  - [Masukan, komentar](#link-30)

<a name="link-1"></a>
##  LAPORAN STATISTIK COMMIT

<a name="link-2"></a>
### 📈 Bagaimana cara membuat dan melihat laporan?

<a name="link-3"></a>
#### Menggunakan server publik
- buka [situs web](https://bakhirev.github.io/)
- ikuti petunjuk

<a name="link-4"></a>
#### Gunakan pustaka NodeJS
- jalankan `npx assayo`
- buka `./assayo/index.html`

<a name="link-5"></a>
#### Gunakan pustaka PHP
- jalankan `composer require bakhirev/assayo`
- jalankan `vendor/bin/assayo`
- buka `./assayo/index.html`

<a name="link-6"></a>
#### Gunakan pustaka Python
- jalankan `pipx install assayo`
- jalankan `assayo`
- buka `./assayo/index.html`

<a name="link-7"></a>
#### Gunakan pustaka Ruby
- jalankan `gem install assayo`
- jalankan `assayo`
- buka `./assayo/index.html`

<a name="link-8"></a>
#### Gunakan pustaka Go
- jalankan `go get github.com/bakhirev/assayo`
- jalankan `go install github.com/bakhirev/assayo`
- jalankan `assayo`
- buka `./assayo/index.html`

<a name="link-801"></a>
#### report.create.vscode.title
- report.create.vscode.open
- report.create.vscode.site
- report.create.vscode.run
- jalankan `assayo`
- buka `./assayo/index.html`

<a name="link-9"></a>
#### Gunakan kode sumber
- unduh repositori ini
- letakkan file `log.txt` ke `/build`
- buka `/build/index.html`
- atau letakkan folder `/build` ke repositori Anda (tempat `log.txt` berada). Anda dapat mengubah namanya. Misalnya, dari `/build` menjadi `/report`.

Dalam hal ini, penting agar file `log.txt` dibuat dengan perintah untuk tampilan offline.

<a name="link-10"></a>
####  Gunakan github actions
Tambahkan [script](https://github.com/bakhirev/assayo/blob/main/documents/ActionExample.yml) di folder `.github/workflows/` atau gunakan [action](https://github.com/marketplace/actions/assayo) ini dari marketplace. Laporan yang siap dan terbaru akan disimpan di artifacts.

<a name="link-11"></a>
#### Gunakan server privat
- unduh [image docker](https://hub.docker.com/r/bakhirev/assayo);
- jalankan di jaringan lokal Anda;
- gunakan antarmuka web untuk melihat laporan, atur URL data di parameter URL `dump`:

```
http://assayo_url/?dump=//you_url/some/log.txt
assayo_url - URL kontainer assayo, yang mendengarkan port 80;
you_url    - URL kontainer Anda dengan log git;
```
Secara default, image akan berjalan di `http://127.0.0.1:80/`. Jika tidak berfungsi, periksa apakah port `80` kosong.

<a name="link-12"></a>
### ‍🎭 Bagaimana cara menggabungkan penulis?
Di direktori akar proyek Anda, Anda perlu membuat file `.mailmap`.

Contoh isi file:
```
Alex B <alex@mail.uk>
Alex B <alex@mail.uk> <alex@gov.tk>
Alex B <alex@mail.uk> <bakhirev@ya.kz>
Alex B <alex@mail.uk> <man64@yahoo.com>
```
Baca selengkapnya tentang format file ini [di sini](https://git-scm.com/docs/gitmailmap).

<a name="link-13"></a>
### 📤 Bagaimana cara mengekspor data dari git ke file txt?

<a name="link-14"></a>
####  Untuk tampilan online
Di direktori akar proyek Anda, jalankan:
```
git --no-pager log --raw --numstat --oneline --all --reverse --date=iso-strict --pretty=format:"%ad>%aN>%aE>%s" > log.txt
```

<a name="link-15"></a>
####  Untuk tampilan offline
```
git --no-pager log --raw --numstat --oneline --all --reverse --date=iso-strict --pretty=format:"%ad>%aN>%aE>%s" | sed -e 's/\\/\\\\/g' | sed -e 's/`/"/g' | sed -e 's/\$/S/g' | sed -e '1s/^/R(f\`/' | sed -e '$s/$/\`\);/' > log.txt
```

Git akan membuat file `log.txt`. File ini berisi data untuk menampilkan laporan. Perbedaan antara format online dan offline adalah adanya pembungkus untuk string. Format offline akan dimuat seperti file `js` jika Anda hanya membuka `/build/index.html`

<a name="link-16"></a>
#### Jika Anda menggunakan PowerShell di Windows
Secara default, encoding keluaran mungkin tidak sesuai dengan UTF-8 dan file log yang dihasilkan tidak dapat dibaca. Sebelum menyimpan log, Anda dapat mengubah encoding dengan perintah.
```
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
```
Atau buka file yang tersimpan dan ubah encoding secara manual ke UTF-8.

<a name="link-17"></a>
### 🗃️ Bagaimana cara melihat laporan untuk sekelompok microservice?
- Buat file `log.txt` untuk setiap microservice (`log-1.txt`, `log-2.txt`, `log-3.txt`, dll.). Anda dapat melakukannya secara manual, atau menggunakan modul [Assayo Crawler](https://github.com/bakhirev/assayo-crawler) untuk pengumpulan log otomatis;
- Lihat "Bagaimana cara melihat laporan online?". Pada langkah terakhir, seret semua file sekaligus ke jendela browser.
- Lihat "Bagaimana cara melihat laporan offline?". Pada langkah kedua, seret semua file microservice (`log-1.txt`, `log-2.txt`, `log-3.txt`, dll.) ke folder laporan (`/build`).

<a name="link-18"></a>
## PRAKTIK TERBAIK DALAM PROYEK

<a name="link-19"></a>
### 📝 Bagaimana cara menandatangani commit?
Ikuti [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). Contoh:
```
JIRA-1234 feat(profile): Added avatar for user
```
- nomor tugas di pelacak tugas `(JIRA-1234)`
- jenis pekerjaan `(feat, fix, style, refactor, test, doc, dll.)`
- fitur `(profile - halaman baru di situs atau fungsi baru, gunakan satu (dua) kata pendek atau singkatan)`
- masalah apa yang diselesaikan `(Added avatar for user)`

<a name="link-20"></a>
### 👮 Bagaimana cara menambahkan pemeriksaan pesan commit?

<a name="link-21"></a>
####  Gunakan file commit-msg
1. Buat file `commit-msg` di folder `.git/hooks/`
2. Tambahkan teks ini ke file:
```
#!/usr/bin/env bash
if ! grep -iqE "(JIRA-[0-9]{1,5})(s)(feat|fix|docs|style|refactor|test|chore)((([a-z0-9_-]{1,})){0,})(:s)([a-z]{1,})" "$1"; then
   echo "Need commit message like: JIRA-12 fix(profile): some text. Read Semantic Commit Messages" >&2
   exit 1
fi
```

<a name="link-22"></a>
#### Gunakan paket [pre-commit](https://www.npmjs.com/package/pre-commit)
1. Tambahkan properti `commit-msg` di file `package.json`:
```
...
"commit-msg": {
  "regex": "(JIRA-[0-9]{1,5})(\s)(feat|fix|docs|style|refactor|test|chore)((\([a-z0-9_-]{1,}\)){0,})(:\s)([a-z]{1,})",
    "error-message": "Need commit message like: JIRA-12 fix(profile): some text Read Semantic Commit Messages"
},
...
```
2. Jalankan perintah `npm install pre-commit`

<a name="link-23"></a>
##  TENTANG APLIKASI INI

<a name="link-25"></a>
### 🛠️ Bagaimana cara membangun ulang file laporan dari kode sumber?
- unduh repositori ini `git clone https://github.com/bakhirev/assayo.git`
- jalankan `npm install`
- jalankan `npm run build:local`
- build HTML baru akan berada di folder `/build`

<a name="link-24"></a>
### 🎨 Bagaimana cara memberi merek pada antarmuka?
Anda dapat menulis tema sendiri untuk laporan. **Contoh:** [demo](https://bakhirev.github.io/demo/themes/)

<a name="link-26"></a>
### 🈯 Bagaimana cara menambah atau mengedit terjemahan?
Anda dapat menambahkan terjemahan baru atau memperbaiki yang sudah ada di folder `**/translations/**`.
[Petunjuk](https://github.com/firstcontributions/first-contributions)

<a name="link-31"></a>
### ⚙️ Konfigurasi

Aplikasi dapat disesuaikan melalui file konfigurasi. Anda dapat menentukan file konfigurasi yang aktif di alamat URL halaman. Misalnya:

```
./assayo/index.html?config=you_custom_config.json
```

#### Parameter

| Kode | Tipe | Deskripsi | Nilai default |
|-|-|-|-|
| title | string | Nama tab browser (`document.title`) | |
| logo | string | jalur ke logo | `"./assets/logo.svg"` |
| language | string | bahasa antarmuka | |
| languages | object[] | bahasa yang tersedia | |
| languages[].id | string | ID bahasa | |
| languages[].currency | string | mata uang | |
| languages[].title | string | nama bahasa di antarmuka (pojok kanan atas) | |
| urlForCss | string | jalur ke file CSS untuk menimpa gaya. Anda dapat membuat tema visual sendiri. Contoh: [demo](https://bakhirev.github.io/demo/themes/) | |
| urlForGitLog | string | jalur ke file log GIT | `"./log.txt"` |
| prefixForTask | string | awalan untuk tautan tugas | `"https://jira.com/secure/RapidBoard.jspa?task="` |
| prefixForPR | string | awalan untuk tautan Pull Request | `"https://bitbucket.com/projects/assayo/repos/frontend/pull-requests/"` |
| middleSalaryInMonth | number | gaji rata-rata per bulan dalam USD | 3000 |
| workDays | boolean[] | hari mana yang dianggap "kerja", di mana 0 adalah Senin dan 6 adalah Minggu | `[true, true, true, true, true, false, false]` |
| currency | string | mata uang saat ini | `"RUB"` |
| exchangeRate | object<string, number> | nilai tukar dalam format "kunci: nilai", terhadap USD. Contoh: `{ USD: 1 }` | `{ USD: 1, EUR: 0.9, RUB: 82, CNY: 7, JPY: 160, KRW: 1500, CAD: 1.4, INR: 92, ILS: 3.1, AED: 3.6}` |
| permissions | string[] | array izin yang tersedia | | []
| disabledPermissions | string[] | array izin yang tidak tersedia | | []
| plugins | string[] | array plugin yang diaktifkan | | []
| disabledPlugins | string[] | array plugin yang dinonaktifkan | | []

#### Parameter URL

Beberapa parameter digunakan lebih sering daripada yang lain. Oleh karena itu, parameter tersebut dapat diatur di URL, tanpa file konfigurasi.

| Kode | Deskripsi | Contoh |
|-|-|-|
| title | Nama tab browser (`document.title`) | `?title=Company_Name` |
| lang | bahasa antarmuka | `?lang=es` |
| theme | jalur ke file CSS untuk menimpa gaya. Anda dapat membuat tema visual sendiri. Contoh: [demo](https://bakhirev.github.io/demo/themes/) | `?theme=//company.com/some.css` |

#### File konfigurasi default

Lihat `src\ts\helpers\ApplicationConfig\getDefaultConfig.ts`

#### Contoh file konfigurasi
```
{
  title: '',
  logo: 'https://yousite.com/yousite.svg',
  urlForCss: 'https://yousite.com/themes/white.css',
  urlForGitLog: 'https://yousite.com/logs/team.txt',
  prefixForTask: 'https://yousite.com/?task=',
  prefixForPR: 'https://yousite.com/?pullRequests=',
  middleSalaryInMonth: 4000,
  currency: 'RUB',
  exchangeRate: {
    RUB: 90,
  },
  disabledPlugins: ['print'],
}
```

<a name="link-27"></a>
### 📐 ️Arsitektur

<a name="link-29"></a>
#### Arsitektur umum microservice
<img src="https://raw.githubusercontent.com/bakhirev/assayo-crawler/12af4410fc93384cafb108a4429e43f9a874dbaa/schema.svg" width="70%" />

1. [Reports showcase UI](https://github.com/bakhirev/assayo-showcase) menampilkan daftar laporan yang tersedia. Setiap laporan terdiri dari judul, deskripsi, dan daftar repositori.
2. [Crawler service](https://github.com/bakhirev/assayo-crawler) mengumpulkan log repositori untuk laporan.
3. [Log visualization UI](https://github.com/bakhirev/assayo) **(Anda di sini)** menampilkan laporan. Membutuhkan file log untuk bekerja.

<a name="link-30"></a>
### 📧 Masukan, komentar
- 📱 [https://t.me/bakhirev](https://t.me/bakhirev) (metode komunikasi prioritas)
- 📧 [alexey-bakhirev@yandex.ru](mailto:alexey-bakhirev@yandex.ru)
- 🌐 [https://bakhirev.github.io/](https://bakhirev.github.io/?ref=github&lang=id)

