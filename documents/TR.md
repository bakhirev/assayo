
> [English](https://github.com/bakhirev/assayo) | [Español](https://github.com/bakhirev/assayo/blob/main/documents/ES.md) | [Français](https://github.com/bakhirev/assayo/blob/main/documents/FR.md) | [Português](https://github.com/bakhirev/assayo/blob/main/documents/PT.md) | [Deutsch](https://github.com/bakhirev/assayo/blob/main/documents/DE.md) | [中文](https://github.com/bakhirev/assayo/blob/main/documents/ZH.md) | [日本語](https://github.com/bakhirev/assayo/blob/main/documents/JA.md) | [한국어](https://github.com/bakhirev/assayo/blob/main/documents/KO.md) | [العربية](https://github.com/bakhirev/assayo/blob/main/documents/AR.md) | [हिन्दी](https://github.com/bakhirev/assayo/blob/main/documents/HI.md) | [Русский](https://github.com/bakhirev/assayo/blob/main/documents/RU.md) | __[Türkçe](https://github.com/bakhirev/assayo/blob/main/documents/TR.md)__ | [Bahasa Indonesia](https://github.com/bakhirev/assayo/blob/main/documents/ID.md) | [Italiano](https://github.com/bakhirev/assayo/blob/main/documents/IT.md) | [Tiếng Việt](https://github.com/bakhirev/assayo/blob/main/documents/VI.md)

# [Assayo](https://bakhirev.github.io/?ref=github&lang=tr)
Commit istatistiklerinin analizini içeren bir HTML raporu oluşturur:
- çalışma temposu ve fazla mesai saatlerinin sayısı;
- sorumluluk alanları, özellik ve hata sayısı;
- meslektaşların çalışma tarzı;
- çalışan devir hızı ve ekibin yapısı;
- geliştiricilerin konumu;
- sürüm takvimi ve izin takvimi;
- özelliklerin ve projenin genel maliyeti;
- yeniden düzenleme yerleri, silinen dosyalar vb.

**Bağlantılar:** [demo](https://bakhirev.github.io/demo/?ref=github&dump=./test.txt), [online version](https://bakhirev.github.io/demo/?ref=github), [docker](https://hub.docker.com/r/bakhirev/assayo), [reddit](https://www.reddit.com/r/ITManagers/comments/1e5k291/the_visualization_and_analysis_of_git_commit/), [habr](https://habr.com/ru/articles/852782/)

**Video:** [english](https://www.youtube.com/watch?v=uMbhrrd25t4), [español](https://www.youtube.com/watch?v=skmctb_2rZ0), [русский](https://www.youtube.com/watch?v=jwCp_-bhrCQ)

<a href="https://bakhirev.github.io/demo/?ref=github&dump=./test.txt" target="_blank"><img src="https://bakhirev.github.io/assets/images/index.gif" width="100%" /></a>

<a name="link-0"></a>
### İçindekiler
- [COMMIT İSTATİSTİK RAPORU](#link-1)
  - [Rapor nasıl oluşturulur ve görüntülenir?](#link-2)
    - [Genel sunucuyu kullanma](#link-3)
    - [NodeJS kitaplığını kullanın](#link-4)
    - [PHP kitaplığını kullanın](#link-5)
    - [Python kitaplığını kullanın](#link-6)
    - [Ruby kitaplığını kullanın](#link-7)
    - [Go kitaplığını kullanın](#link-8)
    - [Kaynak kodu kullanın](#link-9)
    - [github actions kullanın](#link-10)
    - [Özel sunucu kullanın](#link-11)
  - [Yazarlar nasıl birleştirilir?](#link-12)
  - [Git verileri txt dosyasına nasıl aktarılır?](#link-13)
    - [Çevrimiçi görüntüleme için](#link-14)
    - [Çevrimdışı görüntüleme için](#link-15)
    - [Windows'ta PowerShell kullanıyorsanız](#link-16)
  - [Mikroservis grubu için rapor nasıl görüntülenir?](#link-17)


- [PROJEDEKİ EN İYİ UYGULAMALAR](#link-18)
  - [Commit'ler nasıl imzalanır?](#link-19)
  - [Commit iletisi denetimi nasıl eklenir?](#link-20)
    - [commit-msg dosyasını kullanın](#link-21)
    - [pre-commit paketini kullanın](#link-22)


- [BU UYGULAMA HAKKINDA](#link-23)
  - [Arayüz nasıl markalanır?](#link-24)
  - [Rapor dosyası kaynak koddan nasıl yeniden oluşturulur?](#link-25)
  - [Çeviri nasıl eklenir veya düzenlenir?](#link-26)
  - [Yapılandırma](#link-31)
  - [️Mimari](#link-27)
    - [Mikroservislerin genel mimarisi](#link-29)
  - [Geri bildirim, yorumlar](#link-30)

<a name="link-1"></a>
##  COMMIT İSTATİSTİK RAPORU

<a name="link-2"></a>
### 📈 Rapor nasıl oluşturulur ve görüntülenir?

<a name="link-3"></a>
#### Genel sunucuyu kullanma
- [web sitesine](https://bakhirev.github.io/) gidin
- yönergeleri izleyin

<a name="link-4"></a>
#### NodeJS kitaplığını kullanın
- `npx assayo` komutunu çalıştırın
- `./assayo/index.html` dosyasını açın

<a name="link-5"></a>
#### PHP kitaplığını kullanın
- `composer require bakhirev/assayo` komutunu çalıştırın
- `vendor/bin/assayo` komutunu çalıştırın
- `./assayo/index.html` dosyasını açın

<a name="link-6"></a>
#### Python kitaplığını kullanın
- `pipx install assayo` komutunu çalıştırın
- `assayo` komutunu çalıştırın
- `./assayo/index.html` dosyasını açın

<a name="link-7"></a>
#### Ruby kitaplığını kullanın
- `gem install assayo` komutunu çalıştırın
- `assayo` komutunu çalıştırın
- `./assayo/index.html` dosyasını açın

<a name="link-8"></a>
#### Go kitaplığını kullanın
- `go get github.com/bakhirev/assayo` komutunu çalıştırın
- `go install github.com/bakhirev/assayo` komutunu çalıştırın
- `assayo` komutunu çalıştırın
- `./assayo/index.html` dosyasını açın

<a name="link-801"></a>
#### report.create.vscode.title
- report.create.vscode.open
- report.create.vscode.site
- report.create.vscode.run
- `assayo` komutunu çalıştırın
- `./assayo/index.html` dosyasını açın

<a name="link-9"></a>
#### Kaynak kodu kullanın
- bu depoyu indirin
- `log.txt` dosyasını `/build` klasörüne bırakın
- `/build/index.html` dosyasını açın
- veya `/build` klasörünü deponuza bırakın (`log.txt` dosyasının bulunduğu yere). Adı değiştirebilirsiniz. Örneğin `/build` yerine `/report`.

Bu durumda `log.txt` dosyasının çevrimdışı görüntüleme komutuyla oluşturulmuş olması önemlidir.

<a name="link-10"></a>
####  github actions kullanın
`.github/workflows/` klasörüne [script](https://github.com/bakhirev/assayo/blob/main/documents/ActionExample.yml) ekleyin veya marketplace'teki bu [action](https://github.com/marketplace/actions/assayo) öğesini kullanın. Hazır, güncel rapor artifact'lerde kaydedilir.

<a name="link-11"></a>
#### Özel sunucu kullanın
- [docker imajını](https://hub.docker.com/r/bakhirev/assayo) indirin;
- yerel ağınızda çalıştırın;
- raporları görüntülemek için web arayüzünü kullanın, veri URL'sini URL parametresi `dump` içinde ayarlayın:

```
http://assayo_url/?dump=//you_url/some/log.txt
assayo_url - assayo konteynerinin URL'si, 80 portunu dinler;
you_url    - git loglarınızın bulunduğu konteynerin URL'si;
```
Varsayılan olarak imaj `http://127.0.0.1:80/` adresinde çalışır. Çalışmazsa `80` portunun boş olup olmadığını kontrol edin.

<a name="link-12"></a>
### ‍🎭 Yazarlar nasıl birleştirilir?
Projenizin kök dizininde bir `.mailmap` dosyası oluşturmanız gerekir.

Dosya içeriği örneği:
```
Alex B <alex@mail.uk>
Alex B <alex@mail.uk> <alex@gov.tk>
Alex B <alex@mail.uk> <bakhirev@ya.kz>
Alex B <alex@mail.uk> <man64@yahoo.com>
```
Bu dosyanın biçimi hakkında daha fazla bilgiyi [buradan](https://git-scm.com/docs/gitmailmap) okuyabilirsiniz.

<a name="link-13"></a>
### 📤 Git verileri txt dosyasına nasıl aktarılır?

<a name="link-14"></a>
####  Çevrimiçi görüntüleme için
Projenizin kök dizininde şunu çalıştırın:
```
git --no-pager log --raw --numstat --oneline --all --reverse --date=iso-strict --pretty=format:"%ad>%aN>%aE>%s" > log.txt
```

<a name="link-15"></a>
####  Çevrimdışı görüntüleme için
```
git --no-pager log --raw --numstat --oneline --all --reverse --date=iso-strict --pretty=format:"%ad>%aN>%aE>%s" | sed -e 's/\\/\\\\/g' | sed -e 's/`/"/g' | sed -e 's/\$/S/g' | sed -e '1s/^/R(f\`/' | sed -e '$s/$/\`\);/' > log.txt
```

Git bir `log.txt` dosyası oluşturur. Bu dosya raporu göstermek için veri içerir. Çevrimiçi ve çevrimdışı biçim arasındaki fark, dizeler için bir sarmalayıcının bulunmasıdır. `/build/index.html` dosyasını doğrudan açarsanız çevrimdışı biçim bir `js` dosyası gibi yüklenir

<a name="link-16"></a>
#### Windows'ta PowerShell kullanıyorsanız
Varsayılan olarak çıktı kodlaması UTF-8 ile eşleşmeyebilir ve oluşan log dosyası okunamaz hale gelir. Logu kaydetmeden önce kodlamayı komutla değiştirebilirsiniz.
```
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
```
Veya kaydedilmiş bir dosyayı açıp kodlamayı elle UTF-8 olarak değiştirin.

<a name="link-17"></a>
### 🗃️ Mikroservis grubu için rapor nasıl görüntülenir?
- Her mikroservis için bir `log.txt` dosyası oluşturun (`log-1.txt`, `log-2.txt`, `log-3.txt` vb.). Bunu elle yapabilir veya otomatik log toplama için [Assayo Crawler](https://github.com/bakhirev/assayo-crawler) modülünü kullanabilirsiniz;
- "Çevrimiçi rapor nasıl görüntülenir?" bölümüne bakın. Son adımda tüm dosyaları bir kerede tarayıcı penceresine sürükleyin.
- "Çevrimdışı rapor nasıl görüntülenir?" bölümüne bakın. İkinci adımda tüm mikroservis dosyalarını (`log-1.txt`, `log-2.txt`, `log-3.txt` vb.) rapor klasörüne (`/build`) sürükleyin.

<a name="link-18"></a>
## PROJEDEKİ EN İYİ UYGULAMALAR

<a name="link-19"></a>
### 📝 Commit'ler nasıl imzalanır?
[Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) kurallarına uyun. Örnek:
```
JIRA-1234 feat(profile): Added avatar for user
```
- görev izleyicideki görev numarası `(JIRA-1234)`
- iş türü `(feat, fix, style, refactor, test, doc vb.)`
- özellik `(profile - sitede yeni sayfa veya yeni işlev; bir (iki) kısa sözcük veya kısaltma kullanın)`
- hangi sorunun çözüldüğü `(Added avatar for user)`

<a name="link-20"></a>
### 👮 Commit iletisi denetimi nasıl eklenir?

<a name="link-21"></a>
####  commit-msg dosyasını kullanın
1. `.git/hooks/` klasöründe `commit-msg` dosyasını oluşturun
2. Dosyaya bu metni ekleyin:
```
#!/usr/bin/env bash
if ! grep -iqE "(JIRA-[0-9]{1,5})(s)(feat|fix|docs|style|refactor|test|chore)((([a-z0-9_-]{1,})){0,})(:s)([a-z]{1,})" "$1"; then
   echo "Need commit message like: JIRA-12 fix(profile): some text. Read Semantic Commit Messages" >&2
   exit 1
fi
```

<a name="link-22"></a>
#### [pre-commit](https://www.npmjs.com/package/pre-commit) paketini kullanın
1. `package.json` dosyasına `commit-msg` özelliğini ekleyin:
```
...
"commit-msg": {
  "regex": "(JIRA-[0-9]{1,5})(\s)(feat|fix|docs|style|refactor|test|chore)((\([a-z0-9_-]{1,}\)){0,})(:\s)([a-z]{1,})",
    "error-message": "Need commit message like: JIRA-12 fix(profile): some text Read Semantic Commit Messages"
},
...
```
2. `npm install pre-commit` komutunu çalıştırın

<a name="link-23"></a>
##  BU UYGULAMA HAKKINDA

<a name="link-25"></a>
### 🛠️ Rapor dosyası kaynak koddan nasıl yeniden oluşturulur?
- bu depoyu indirin `git clone https://github.com/bakhirev/assayo.git`
- `npm install` komutunu çalıştırın
- `npm run build:local` komutunu çalıştırın
- yeni HTML derlemesi `/build` klasöründe olur

<a name="link-24"></a>
### 🎨 Arayüz nasıl markalanır?
Rapor için kendi temanızı yazabilirsiniz. **Örnek:** [demo](https://bakhirev.github.io/demo/themes/)

<a name="link-26"></a>
### 🈯 Çeviri nasıl eklenir veya düzenlenir?
`**/translations/**` klasöründe yeni bir çeviri ekleyebilir veya mevcut bir çeviriyi düzeltebilirsiniz.
[Yönerge](https://github.com/firstcontributions/first-contributions)

<a name="link-31"></a>
### ⚙️ Yapılandırma

Uygulama bir yapılandırma dosyasıyla özelleştirilebilir. Geçerli yapılandırma dosyasını sayfa URL adresinde belirtebilirsiniz. Örneğin:

```
./assayo/index.html?config=you_custom_config.json
```

#### Parametreler

| Kod | Tür | Açıklama | Varsayılan değer |
|-|-|-|-|
| title | string | Tarayıcı sekmesi adı (`document.title`) | |
| logo | string | logonun yolu | `"./assets/logo.svg"` |
| language | string | arayüz dili | |
| languages | object[] | kullanılabilir diller | |
| languages[].id | string | dil kimliği | |
| languages[].currency | string | para birimi | |
| languages[].title | string | arayüzdeki dil adı (sağ üst köşe) | |
| urlForCss | string | stilleri geçersiz kılmak için CSS dosyasının yolu. Kendi görsel temanızı oluşturabilirsiniz. Örnek: [demo](https://bakhirev.github.io/demo/themes/) | |
| urlForGitLog | string | GIT log dosyasının yolu | `"./log.txt"` |
| prefixForTask | string | görev bağlantıları için önek | `"https://jira.com/secure/RapidBoard.jspa?task="` |
| prefixForPR | string | Pull Request bağlantıları için önek | `"https://bitbucket.com/projects/assayo/repos/frontend/pull-requests/"` |
| middleSalaryInMonth | number | USD cinsinden aylık ortalama maaş | 3000 |
| workDays | boolean[] | hangi günlerin "çalışma" günü sayılacağı; 0 Pazartesi, 6 Pazar | `[true, true, true, true, true, false, false]` |
| currency | string | geçerli para birimi | `"RUB"` |
| exchangeRate | object<string, number> | USD'ye göre "anahtar: değer" biçiminde döviz kuru. Örnek: `{ USD: 1 }` | `{ USD: 1, EUR: 0.9, RUB: 82, CNY: 7, JPY: 160, KRW: 1500, CAD: 1.4, INR: 92, ILS: 3.1, AED: 3.6}` |
| permissions | string[] | kullanılabilir izinler dizisi | | []
| disabledPermissions | string[] | kullanılamayan izinler dizisi | | []
| plugins | string[] | etkin eklentiler dizisi | | []
| disabledPlugins | string[] | devre dışı eklentiler dizisi | | []

#### URL parametreleri

Bazı parametreler diğerlerinden daha sık kullanılır. Bu nedenle yapılandırma dosyası olmadan URL içinde ayarlanabilirler.

| Kod | Açıklama | Örnek |
|-|-|-|
| title | Tarayıcı sekmesi adı (`document.title`) | `?title=Company_Name` |
| lang | arayüz dili | `?lang=es` |
| theme | stilleri geçersiz kılmak için CSS dosyasının yolu. Kendi görsel temanızı oluşturabilirsiniz. Örnek: [demo](https://bakhirev.github.io/demo/themes/) | `?theme=//company.com/some.css` |

#### Varsayılan yapılandırma dosyası

Bkz. `src\ts\helpers\ApplicationConfig\getDefaultConfig.ts`

#### Örnek yapılandırma dosyası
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
### 📐 ️Mimari

<a name="link-29"></a>
#### Mikroservislerin genel mimarisi
<img src="https://raw.githubusercontent.com/bakhirev/assayo-crawler/12af4410fc93384cafb108a4429e43f9a874dbaa/schema.svg" width="70%" />

1. [Reports showcase UI](https://github.com/bakhirev/assayo-showcase) kullanılabilir raporların listesini gösterir. Her rapor bir başlık, açıklama ve depo listesinden oluşur.
2. [Crawler service](https://github.com/bakhirev/assayo-crawler) rapor için depo loglarını toplar.
3. [Log visualization UI](https://github.com/bakhirev/assayo) **(buradasınız)** raporu gösterir. Çalışması için bir log dosyası gerekir.

<a name="link-30"></a>
### 📧 Geri bildirim, yorumlar
- 📱 [https://t.me/bakhirev](https://t.me/bakhirev) (öncelikli iletişim yöntemi)
- 📧 [alexey-bakhirev@yandex.ru](mailto:alexey-bakhirev@yandex.ru)
- 🌐 [https://bakhirev.github.io/](https://bakhirev.github.io/?ref=github&lang=tr)

