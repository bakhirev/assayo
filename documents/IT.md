
> [English](https://github.com/bakhirev/assayo) | [Español](https://github.com/bakhirev/assayo/blob/main/documents/ES.md) | [Français](https://github.com/bakhirev/assayo/blob/main/documents/FR.md) | [Português](https://github.com/bakhirev/assayo/blob/main/documents/PT.md) | [Deutsch](https://github.com/bakhirev/assayo/blob/main/documents/DE.md) | [中文](https://github.com/bakhirev/assayo/blob/main/documents/ZH.md) | [日本語](https://github.com/bakhirev/assayo/blob/main/documents/JA.md) | [한국어](https://github.com/bakhirev/assayo/blob/main/documents/KO.md) | [العربية](https://github.com/bakhirev/assayo/blob/main/documents/AR.md) | [हिन्दी](https://github.com/bakhirev/assayo/blob/main/documents/HI.md) | [Русский](https://github.com/bakhirev/assayo/blob/main/documents/RU.md) | [Türkçe](https://github.com/bakhirev/assayo/blob/main/documents/TR.md) | [Bahasa Indonesia](https://github.com/bakhirev/assayo/blob/main/documents/ID.md) | __[Italiano](https://github.com/bakhirev/assayo/blob/main/documents/IT.md)__ | [Tiếng Việt](https://github.com/bakhirev/assayo/blob/main/documents/VI.md)

# [Assayo](https://bakhirev.github.io/?ref=github&lang=it)
Crea un report HTML con l'analisi delle statistiche dei commit:
- il ritmo di lavoro e il numero di ore di straordinario;
- zone di responsabilità, numero di funzionalità e bug;
- stile di lavoro dei colleghi;
- il tasso di turnover dei dipendenti e la composizione del team;
- posizione degli sviluppatori;
- calendario dei rilasci e calendario delle ferie;
- costo delle funzionalità e del progetto nel suo complesso;
- punti per il refactoring, file eliminati, ecc.

**Collegamenti:** [demo](https://bakhirev.github.io/demo/?ref=github&dump=./test.txt), [online version](https://bakhirev.github.io/demo/?ref=github), [docker](https://hub.docker.com/r/bakhirev/assayo), [reddit](https://www.reddit.com/r/ITManagers/comments/1e5k291/the_visualization_and_analysis_of_git_commit/), [habr](https://habr.com/ru/articles/852782/)

**Video:** [english](https://www.youtube.com/watch?v=uMbhrrd25t4), [español](https://www.youtube.com/watch?v=skmctb_2rZ0), [русский](https://www.youtube.com/watch?v=jwCp_-bhrCQ)

<a href="https://bakhirev.github.io/demo/?ref=github&dump=./test.txt" target="_blank"><img src="https://bakhirev.github.io/assets/images/index.gif" width="100%" /></a>

<a name="link-0"></a>
### Indice
- [REPORT SULLE STATISTICHE DEI COMMIT](#link-1)
  - [Come creare e visualizzare il report?](#link-2)
    - [Usando il server pubblico](#link-3)
    - [Usa la libreria NodeJS](#link-4)
    - [Usa la libreria PHP](#link-5)
    - [Usa la libreria Python](#link-6)
    - [Usa la libreria Ruby](#link-7)
    - [Usa la libreria Go](#link-8)
    - [Usa il codice sorgente](#link-9)
    - [Usa github actions](#link-10)
    - [Usa un server privato](#link-11)
  - [Come unire gli autori?](#link-12)
  - [Come esportare i dati da git in un file txt?](#link-13)
    - [Per la visualizzazione online](#link-14)
    - [Per la visualizzazione offline](#link-15)
    - [Se usi PowerShell in Windows](#link-16)
  - [Come visualizzare un report su un gruppo di microservizi?](#link-17)


- [LE MIGLIORI PRATICHE NEL PROGETTO](#link-18)
  - [Come firmare i commit?](#link-19)
  - [Come aggiungere il controllo del messaggio di commit?](#link-20)
    - [Usa il file commit-msg](#link-21)
    - [Usa il pacchetto pre-commit](#link-22)


- [INFORMAZIONI SU QUESTA APP](#link-23)
  - [Come personalizzare l'interfaccia?](#link-24)
  - [Come ricostruire il file del report dal codice sorgente?](#link-25)
  - [Come aggiungere o modificare una traduzione?](#link-26)
  - [Configurazione](#link-31)
  - [️Architettura](#link-27)
    - [Architettura generale dei microservizi](#link-29)
  - [Feedback, commenti](#link-30)

<a name="link-1"></a>
##  REPORT SULLE STATISTICHE DEI COMMIT

<a name="link-2"></a>
### 📈 Come creare e visualizzare il report?

<a name="link-3"></a>
#### Usando il server pubblico
- vai al [sito web](https://bakhirev.github.io/)
- segui le istruzioni

<a name="link-4"></a>
#### Usa la libreria NodeJS
- esegui `npx assayo`
- apri `./assayo/index.html`

<a name="link-5"></a>
#### Usa la libreria PHP
- esegui `composer require bakhirev/assayo`
- esegui `vendor/bin/assayo`
- apri `./assayo/index.html`

<a name="link-6"></a>
#### Usa la libreria Python
- esegui `pipx install assayo`
- esegui `assayo`
- apri `./assayo/index.html`

<a name="link-7"></a>
#### Usa la libreria Ruby
- esegui `gem install assayo`
- esegui `assayo`
- apri `./assayo/index.html`

<a name="link-8"></a>
#### Usa la libreria Go
- esegui `go get github.com/bakhirev/assayo`
- esegui `go install github.com/bakhirev/assayo`
- esegui `assayo`
- apri `./assayo/index.html`

<a name="link-801"></a>
#### report.create.vscode.title
- report.create.vscode.open
- report.create.vscode.site
- report.create.vscode.run
- esegui `assayo`
- apri `./assayo/index.html`

<a name="link-9"></a>
#### Usa il codice sorgente
- scarica questo repository
- trascina il file `log.txt` in `/build`
- apri `/build/index.html`
- oppure trascina la cartella `/build` nel tuo repository (dove si trova `log.txt`). Puoi cambiare il nome. Ad esempio, da `/build` a `/report`.

In questo caso, è importante che il file `log.txt` sia generato dal comando per la visualizzazione offline.

<a name="link-10"></a>
####  Usa github actions
Aggiungi lo [script](https://github.com/bakhirev/assayo/blob/main/documents/ActionExample.yml) nella cartella `.github/workflows/` oppure usa questa [action](https://github.com/marketplace/actions/assayo) dal marketplace. Un report pronto e aggiornato verrà salvato negli artifact.

<a name="link-11"></a>
#### Usa un server privato
- scarica l'[immagine docker](https://hub.docker.com/r/bakhirev/assayo);
- eseguila nella tua rete locale;
- usa l'interfaccia web per visualizzare i report, imposta l'URL dei dati nel parametro URL `dump`:

```
http://assayo_url/?dump=//you_url/some/log.txt
assayo_url - URL del container assayo, in ascolto sulla porta 80;
you_url    - URL del tuo container con i log git;
```
Per impostazione predefinita, l'immagine verrà eseguita all'indirizzo `http://127.0.0.1:80/`. Se non funziona, verifica che la porta `80` sia libera.

<a name="link-12"></a>
### ‍🎭 Come unire gli autori?
Nella directory radice del progetto è necessario creare un file `.mailmap`.

Esempio del contenuto del file:
```
Alex B <alex@mail.uk>
Alex B <alex@mail.uk> <alex@gov.tk>
Alex B <alex@mail.uk> <bakhirev@ya.kz>
Alex B <alex@mail.uk> <man64@yahoo.com>
```
Puoi leggere di più sul formato di questo file [qui](https://git-scm.com/docs/gitmailmap).

<a name="link-13"></a>
### 📤 Come esportare i dati da git in un file txt?

<a name="link-14"></a>
####  Per la visualizzazione online
Nella directory radice del progetto esegui:
```
git --no-pager log --raw --numstat --oneline --all --reverse --date=iso-strict --pretty=format:"%ad>%aN>%aE>%s" > log.txt
```

<a name="link-15"></a>
####  Per la visualizzazione offline
```
git --no-pager log --raw --numstat --oneline --all --reverse --date=iso-strict --pretty=format:"%ad>%aN>%aE>%s" | sed -e 's/\\/\\\\/g' | sed -e 's/`/"/g' | sed -e 's/\$/S/g' | sed -e '1s/^/R(f\`/' | sed -e '$s/$/\`\);/' > log.txt
```

Git creerà un file `log.txt`. Questo file contiene i dati per mostrare un report. La differenza tra il formato online e quello offline è la presenza di un involucro per le stringhe. Il formato offline verrà caricato come un file `js` se hai semplicemente aperto `/build/index.html`

<a name="link-16"></a>
#### Se usi PowerShell in Windows
Per impostazione predefinita, la codifica di output potrebbe non corrispondere a UTF-8 e il file di log risultante sarà illeggibile. Prima di salvare il log, puoi cambiare la codifica con il comando.
```
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
```
Oppure apri un file salvato e cambia manualmente la codifica in UTF-8.

<a name="link-17"></a>
### 🗃️ Come visualizzare un report su un gruppo di microservizi?
- Genera per ogni microservizio un file `log.txt` (`log-1.txt`, `log-2.txt`, `log-3.txt`, ecc.). Puoi farlo manualmente oppure usare il modulo [Assayo Crawler](https://github.com/bakhirev/assayo-crawler) per la raccolta automatica dei log;
- Vedi "Come visualizzare un report online?". All'ultimo passaggio, trascina tutti i file contemporaneamente nella finestra del browser.
- Vedi "Come vedere un report offline?". Al secondo passaggio, trascina tutti i file dei microservizi (`log-1.txt`, `log-2.txt`, `log-3.txt`, ecc.) nella cartella del report (`/build`).

<a name="link-18"></a>
## LE MIGLIORI PRATICHE NEL PROGETTO

<a name="link-19"></a>
### 📝 Come firmare i commit?
Segui i [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). Esempio:
```
JIRA-1234 feat(profile): Added avatar for user
```
- numero dell'attività nel task tracker `(JIRA-1234)`
- tipo di lavoro `(feat, fix, style, refactor, test, doc, ecc.)`
- funzionalità `(profile - nuova pagina sul sito o nuova funzione, usa una (due) parola breve o un'abbreviazione)`
- quale problema è stato risolto `(Added avatar for user)`

<a name="link-20"></a>
### 👮 Come aggiungere il controllo del messaggio di commit?

<a name="link-21"></a>
####  Usa il file commit-msg
1. Crea il file `commit-msg` nella cartella `.git/hooks/`
2. Aggiungi questo testo nel file:
```
#!/usr/bin/env bash
if ! grep -iqE "(JIRA-[0-9]{1,5})(s)(feat|fix|docs|style|refactor|test|chore)((([a-z0-9_-]{1,})){0,})(:s)([a-z]{1,})" "$1"; then
   echo "Need commit message like: JIRA-12 fix(profile): some text. Read Semantic Commit Messages" >&2
   exit 1
fi
```

<a name="link-22"></a>
#### Usa il pacchetto [pre-commit](https://www.npmjs.com/package/pre-commit)
1. Aggiungi nel file `package.json` la proprietà `commit-msg`:
```
...
"commit-msg": {
  "regex": "(JIRA-[0-9]{1,5})(\s)(feat|fix|docs|style|refactor|test|chore)((\([a-z0-9_-]{1,}\)){0,})(:\s)([a-z]{1,})",
    "error-message": "Need commit message like: JIRA-12 fix(profile): some text Read Semantic Commit Messages"
},
...
```
2. Esegui il comando `npm install pre-commit`

<a name="link-23"></a>
##  INFORMAZIONI SU QUESTA APP

<a name="link-25"></a>
### 🛠️ Come ricostruire il file del report dal codice sorgente?
- scarica questo repository `git clone https://github.com/bakhirev/assayo.git`
- esegui `npm install`
- esegui `npm run build:local`
- la nuova build HTML sarà nella cartella `/build`

<a name="link-24"></a>
### 🎨 Come personalizzare l'interfaccia?
Puoi scrivere un tema personalizzato per il report. **Esempio:** [demo](https://bakhirev.github.io/demo/themes/)

<a name="link-26"></a>
### 🈯 Come aggiungere o modificare una traduzione?
Puoi aggiungere una nuova traduzione o correggerne una esistente nella cartella `**/translations/**`.
[Istruzioni](https://github.com/firstcontributions/first-contributions)

<a name="link-31"></a>
### ⚙️ Configurazione

L'applicazione può essere personalizzata tramite un file di configurazione. Puoi specificare il file di configurazione effettivo nell'indirizzo URL della pagina. Ad esempio:

```
./assayo/index.html?config=you_custom_config.json
```

#### Parametri

| Codice | Tipo | Descrizione | Valore predefinito |
|-|-|-|-|
| title | string | Nome della scheda del browser (`document.title`) | |
| logo | string | percorso del logo | `"./assets/logo.svg"` |
| language | string | lingua dell'interfaccia | |
| languages | object[] | lingue disponibili | |
| languages[].id | string | ID lingua | |
| languages[].currency | string | valuta | |
| languages[].title | string | nome della lingua nell'interfaccia (angolo in alto a destra) | |
| urlForCss | string | percorso del file CSS per sovrascrivere gli stili. Puoi creare un tema visivo personalizzato. Esempio: [demo](https://bakhirev.github.io/demo/themes/) | |
| urlForGitLog | string | percorso del file dei log GIT | `"./log.txt"` |
| prefixForTask | string | prefisso per i collegamenti alle attività | `"https://jira.com/secure/RapidBoard.jspa?task="` |
| prefixForPR | string | prefisso per i collegamenti alle Pull Request | `"https://bitbucket.com/projects/assayo/repos/frontend/pull-requests/"` |
| middleSalaryInMonth | number | stipendio medio mensile in USD | 3000 |
| workDays | boolean[] | quali giorni considerare "lavorativi", dove 0 è lunedì e 6 è domenica | `[true, true, true, true, true, false, false]` |
| currency | string | valuta corrente | `"RUB"` |
| exchangeRate | object<string, number> | tasso di cambio nel formato "chiave: valore", rispetto a USD. Esempio: `{ USD: 1 }` | `{ USD: 1, EUR: 0.9, RUB: 82, CNY: 7, JPY: 160, KRW: 1500, CAD: 1.4, INR: 92, ILS: 3.1, AED: 3.6}` |
| permissions | string[] | array dei permessi disponibili | | []
| disabledPermissions | string[] | array dei permessi non disponibili | | []
| plugins | string[] | array dei plugin abilitati | | []
| disabledPlugins | string[] | array dei plugin disabilitati | | []

#### Parametri URL

Alcuni parametri vengono usati più spesso di altri. Pertanto possono essere impostati nell'URL, senza un file di configurazione.

| Codice | Descrizione | Esempio |
|-|-|-|
| title | Nome della scheda del browser (`document.title`) | `?title=Company_Name` |
| lang | lingua dell'interfaccia | `?lang=es` |
| theme | percorso del file CSS per sovrascrivere gli stili. Puoi creare un tema visivo personalizzato. Esempio: [demo](https://bakhirev.github.io/demo/themes/) | `?theme=//company.com/some.css` |

#### File di configurazione predefinito

Vedi `src\ts\helpers\ApplicationConfig\getDefaultConfig.ts`

#### Esempio di file di configurazione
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
### 📐 ️Architettura

<a name="link-29"></a>
#### Architettura generale dei microservizi
<img src="https://raw.githubusercontent.com/bakhirev/assayo-crawler/12af4410fc93384cafb108a4429e43f9a874dbaa/schema.svg" width="70%" />

1. [Reports showcase UI](https://github.com/bakhirev/assayo-showcase) mostra un elenco dei report disponibili. Ogni report è composto da un titolo, una descrizione e un elenco di repository.
2. [Crawler service](https://github.com/bakhirev/assayo-crawler) raccoglie i log dei repository per il report.
3. [Log visualization UI](https://github.com/bakhirev/assayo) **(sei qui)** mostra il report. Per funzionare necessita di un file di log.

<a name="link-30"></a>
### 📧 Feedback, commenti
- 📱 [https://t.me/bakhirev](https://t.me/bakhirev) (metodo di comunicazione prioritario)
- 📧 [alexey-bakhirev@yandex.ru](mailto:alexey-bakhirev@yandex.ru)
- 🌐 [https://bakhirev.github.io/](https://bakhirev.github.io/?ref=github&lang=it)

