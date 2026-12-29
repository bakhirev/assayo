
> __[English](https://github.com/bakhirev/assayo)__ | [Español](https://github.com/bakhirev/assayo/blob/main/documents/ES.md) | [Français](https://github.com/bakhirev/assayo/blob/main/documents/FR.md) | [Português](https://github.com/bakhirev/assayo/blob/main/documents/PT.md) | [Deutsch](https://github.com/bakhirev/assayo/blob/main/documents/DE.md) | [中文](https://github.com/bakhirev/assayo/blob/main/documents/ZH.md) | [日本語](https://github.com/bakhirev/assayo/blob/main/documents/JA.md) | [한국어](https://github.com/bakhirev/assayo/blob/main/documents/KO.md) | [العربية](https://github.com/bakhirev/assayo/blob/main/documents/AR.md) | [हिन्दी](https://github.com/bakhirev/assayo/blob/main/documents/HI.md) | [Русский](https://github.com/bakhirev/assayo/blob/main/documents/RU.md) | [Türkçe](https://github.com/bakhirev/assayo/blob/main/documents/TR.md) | [Bahasa Indonesia](https://github.com/bakhirev/assayo/blob/main/documents/ID.md) | [Italiano](https://github.com/bakhirev/assayo/blob/main/documents/IT.md) | [Tiếng Việt](https://github.com/bakhirev/assayo/blob/main/documents/VI.md)

# [Assayo](https://bakhirev.github.io/?ref=github&lang=en)
Creates an HTML-report with analysis of commit statistics:
- the work pace and number of overtime hours;
- zones of responsibility, number of features and bugs;
- colleagues working style;
- the rate of employee turnover and the makeup of the team;
- location of developers;
- release schedule and vacation calendar;
- cost of features and project as a whole;
- places for refactoring, deleted files, etc.

**Links:** [demo](https://bakhirev.github.io/demo/?ref=github&dump=./test.txt), [online version](https://bakhirev.github.io/demo/?ref=github), [docker](https://hub.docker.com/r/bakhirev/assayo), [reddit](https://www.reddit.com/r/ITManagers/comments/1e5k291/the_visualization_and_analysis_of_git_commit/), [habr](https://habr.com/ru/articles/852782/)

**Video:** [english](https://www.youtube.com/watch?v=uMbhrrd25t4), [español](https://www.youtube.com/watch?v=skmctb_2rZ0), [русский](https://www.youtube.com/watch?v=jwCp_-bhrCQ)

<a href="https://bakhirev.github.io/demo/?ref=github&dump=./test.txt" target="_blank"><img src="https://bakhirev.github.io/assets/images/index.gif" width="100%" /></a>

<a name="link-0"></a>
### Table of contents
- [COMMIT STATISTICS REPORT](#link-1)
  - [How to create and view the report?](#link-2)
    - [Using public server](#link-3)
    - [Use the library NodeJS](#link-4)
    - [Use the library PHP](#link-5)
    - [Use the library Python](#link-6)
    - [Use the library Ruby](#link-7)
    - [Use the library Go](#link-8)
    - [Use source code](#link-9)
    - [Use github actions](#link-10)
    - [Use private server](#link-11)
  - [How to concat authors?](#link-12)
  - [How to export data from git to txt file?](#link-13)
    - [For online viewing](#link-14)
    - [For offline viewing](#link-15)
    - [If you use PowerShell in Windows](#link-16)
  - [How to view a report on a group of microservices?](#link-17)


- [THE BEST PRACTICES IN THE PROJECT](#link-18)
  - [How to sign commits?](#link-19)
  - [How to add checking for commit message?](#link-20)
    - [Use file commit-msg](#link-21)
    - [Use package pre-commit](#link-22)


- [ABOUT THIS APP](#link-23)
  - [How to brand the interface?](#link-24)
  - [How to rebuild the report file from source code?](#link-25)
  - [How to add or edit a translation?](#link-26)
  - [Configuration](#link-31)
  - [️Architecture](#link-27)
    - [General architecture of microservices](#link-29)
  - [Feedback, comments](#link-30)

<a name="link-1"></a>
##  COMMIT STATISTICS REPORT

<a name="link-2"></a>
### 📈 How to create and view the report?

<a name="link-3"></a>
#### Using public server
- go to the [website](https://bakhirev.github.io/)
- follow the instructions

<a name="link-4"></a>
#### Use the library NodeJS
- run `npx assayo`
- open `./assayo/index.html`

<a name="link-5"></a>
#### Use the library PHP
- run `composer require bakhirev/assayo`
- run `vendor/bin/assayo`
- open `./assayo/index.html`

<a name="link-6"></a>
#### Use the library Python
- run `pipx install assayo`
- run `assayo`
- open `./assayo/index.html`

<a name="link-7"></a>
#### Use the library Ruby
- run `gem install assayo`
- run `assayo`
- open `./assayo/index.html`

<a name="link-8"></a>
#### Use the library Go
- run `go get github.com/bakhirev/assayo`
- run `go install github.com/bakhirev/assayo`
- run `assayo`
- open `./assayo/index.html`

<a name="link-801"></a>
#### report.create.vscode.title
- report.create.vscode.open
- report.create.vscode.site
- report.create.vscode.run
- run `assayo`
- open `./assayo/index.html`

<a name="link-9"></a>
#### Use source code
- download this repository
- drop the `log.txt` file to the `/build`
- open `/build/index.html`
- or drop the `/build` folder to your repository (where the `log.txt` is located). You can change the name. For example, from `/build` to `/report`.

In this case, it is important that the `log.txt` file is generated by the command for offline viewing.

<a name="link-10"></a>
####  Use github actions
Add [script](https://github.com/bakhirev/assayo/blob/main/documents/ActionExample.yml) in folder `.github/workflows/` or use this [action](https://github.com/marketplace/actions/assayo) from the marketplace. A ready, fresh report will be saved in the artifacts.

<a name="link-11"></a>
#### Use private server
- download the [docker image](https://hub.docker.com/r/bakhirev/assayo);
- run it on your local network;
- use the web interface to view the reports, set the URL of the data in the URL parameter `dump`:

```
http://assayo_url/?dump=//you_url/some/log.txt
assayo_url - URL of the assayo container, it listens on port 80;
you_url    - URL of your container with git logs;
```
By default, the image will run at `http://127.0.0.1:80/`. If it doesn't work, check if port `80` is free.

<a name="link-12"></a>
### ‍🎭 How to concat authors?
In the root directory of your project, you need to create a `.mailmap` file.

Example of the contents of the file:
```
Alex B <alex@mail.uk>
Alex B <alex@mail.uk> <alex@gov.tk>
Alex B <alex@mail.uk> <bakhirev@ya.kz>
Alex B <alex@mail.uk> <man64@yahoo.com>
```
Read more about the format of this file you can [here](https://git-scm.com/docs/gitmailmap).

<a name="link-13"></a>
### 📤 How to export data from git to txt file?

<a name="link-14"></a>
####  For online viewing
In the root directory of your project run:
```
git --no-pager log --raw --numstat --oneline --all --reverse --date=iso-strict --pretty=format:"%ad>%aN>%aE>%s" > log.txt
```

<a name="link-15"></a>
####  For offline viewing
```
git --no-pager log --raw --numstat --oneline --all --reverse --date=iso-strict --pretty=format:"%ad>%aN>%aE>%s" | sed -e 's/\\/\\\\/g' | sed -e 's/`/"/g' | sed -e 's/\$/S/g' | sed -e '1s/^/R(f\`/' | sed -e '$s/$/\`\);/' > log.txt
```

Git will create a file `log.txt`. This file contains data for show a report. The difference between the online and offline format is the presence of a wrapper for strings. The offline format will be pulled up like a `js` file if you just opened `/build/index.html`

<a name="link-16"></a>
#### If you use PowerShell in Windows
By default, the output encoding may not match UTF-8 and the resulting log file will be unreadable. Before saving the log, you can change the encoding with the command.
```
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
```
Or open a saved file and manually change the encoding to UTF-8.

<a name="link-17"></a>
### 🗃️ How to view a report on a group of microservices?
- Generate for each microservice a `log.txt` file (`log-1.txt`, `log-2.txt`, `log-3.txt`, etc.). You can do this manually, or use the [Assayo Crawler](https://github.com/bakhirev/assayo-crawler) module for automatic log collection;
- See "How to view an online report?". At the last step, drag all files at once into the browser window.
- See "How to see a report offline?". At the second step, drag all microservice files (`log-1.txt`, `log-2.txt`, `log-3.txt`, etc.) to the report folder (`/build`).

<a name="link-18"></a>
## THE BEST PRACTICES IN THE PROJECT

<a name="link-19"></a>
### 📝 How to sign commits?
Follow the [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). Example:
```
JIRA-1234 feat(profile): Added avatar for user
```
- task number in the task tracker `(JIRA-1234)`
- type of work `(feat, fix, style, refactor, test, doc, etc.)`
- feature `(profile - new page on site or new function, use one (two) short word or an abbreviation)`
- what problem were solved `(Added avatar for user)`

<a name="link-20"></a>
### 👮 How to add checking for commit message?

<a name="link-21"></a>
####  Use file commit-msg
1. Create file `commit-msg` in folder `.git/hooks/`
2. Add this text in file:
```
#!/usr/bin/env bash
if ! grep -iqE "(JIRA-[0-9]{1,5})(s)(feat|fix|docs|style|refactor|test|chore)((([a-z0-9_-]{1,})){0,})(:s)([a-z]{1,})" "$1"; then
   echo "Need commit message like: JIRA-12 fix(profile): some text. Read Semantic Commit Messages" >&2
   exit 1
fi
```

<a name="link-22"></a>
#### Use package [pre-commit](https://www.npmjs.com/package/pre-commit)
1. Add in file `package.json` property `commit-msg`:
```
...
"commit-msg": {
  "regex": "(JIRA-[0-9]{1,5})(\s)(feat|fix|docs|style|refactor|test|chore)((\([a-z0-9_-]{1,}\)){0,})(:\s)([a-z]{1,})",
    "error-message": "Need commit message like: JIRA-12 fix(profile): some text Read Semantic Commit Messages"
},
...
```
2. Run command `npm install pre-commit`

<a name="link-23"></a>
##  ABOUT THIS APP

<a name="link-25"></a>
### 🛠️ How to rebuild the report file from source code?
- download this repository `git clone https://github.com/bakhirev/assayo.git`
- run `npm install`
- run `npm run build:local`
- the new HTML build will be in the `/build` folder

<a name="link-24"></a>
### 🎨 How to brand the interface?
You can write your own theme for the report. **Example:** [demo](https://bakhirev.github.io/demo/themes/)

<a name="link-26"></a>
### 🈯 How to add or edit a translation?
You can add a new translation or correct an existing one in the `**/translations/**` folder.
[Instruction](https://github.com/firstcontributions/first-contributions)

<a name="link-31"></a>
### ⚙️ Configuration

The application can be customized via a configuration file. You can specify the actual configuration file in the page URL address. For example:

```
./assayo/index.html?config=you_custom_config.json
```

#### Parameters

| Code | Type | Description | Default value |
|-|-|-|-|
| title | string | Browser tab name (`document.title`) | |
| logo | string | path to the logo | `"./assets/logo.svg"` |
| language | string | interface language | |
| languages | object[] | available languages | |
| languages[].id | string | language ID | |
| languages[].currency | string | currency | |
| languages[].title | string | language name in the interface (top right corner) | |
| urlForCss | string | path to the CSS file for overriding styles. You can create your own visual theme. Example: [demo](https://bakhirev.github.io/demo/themes/) | |
| urlForGitLog | string | path to the GIT logs file | `"./log.txt"` |
| prefixForTask | string | prefix for task links | `"https://jira.com/secure/RapidBoard.jspa?task="` |
| prefixForPR | string | prefix for Pull Request links | `"https://bitbucket.com/projects/assayo/repos/frontend/pull-requests/"` |
| middleSalaryInMonth | number | average salary per month in USD | 3000 |
| workDays | boolean[] | which days to consider "working", where 0 is Monday and 6 is Sunday | `[true, true, true, true, true, false, false]` |
| currency | string | current currency | `"RUB"` |
| exchangeRate | object<string, number> | exchange rate in the format "key: value", to USD. Example: `{ USD: 1 }` | `{ USD: 1, EUR: 0.9, RUB: 82, CNY: 7, JPY: 160, KRW: 1500, CAD: 1.4, INR: 92, ILS: 3.1, AED: 3.6}` |
| permissions | string[] | array of available permissions | | []
| disabledPermissions | string[] | array of unavailable permissions | | []
| plugins | string[] | array of enabled plugins | | []
| disabledPlugins | string[] | array of disabled plugins | | []

#### URL parameters

Some parameters are used more often than others. Therefore, they can be set in the URL, without a configuration file.

| Code | Description | Example |
|-|-|-|
| title | Browser tab name (`document.title`) | `?title=Company_Name` |
| lang | interface language | `?lang=es` |
| theme | path to the CSS file for overriding styles. You can create your own visual theme. Example: [demo](https://bakhirev.github.io/demo/themes/) | `?theme=//company.com/some.css` |

#### Default configuration file

See `src\ts\helpers\ApplicationConfig\getDefaultConfig.ts`

#### Example configuration file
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
### 📐 ️Architecture

<a name="link-29"></a>
#### General architecture of microservices
<img src="https://raw.githubusercontent.com/bakhirev/assayo-crawler/12af4410fc93384cafb108a4429e43f9a874dbaa/schema.svg" width="70%" />

1. [Reports showcase UI](https://github.com/bakhirev/assayo-showcase) displays a list of available reports. Each report consists of a title, description, and a list of repositories.
2. [Crawler service](https://github.com/bakhirev/assayo-crawler) collects repository logs for the report.
3. [Log visualization UI](https://github.com/bakhirev/assayo) **(you here)** displays report. Needs a log file for work.

<a name="link-30"></a>
### 📧 Feedback, comments
- 📱 [https://t.me/bakhirev](https://t.me/bakhirev) (priority method of communication)
- 📧 [alexey-bakhirev@yandex.ru](mailto:alexey-bakhirev@yandex.ru)
- 🌐 [https://bakhirev.github.io/](https://bakhirev.github.io/?ref=github&lang=en)

