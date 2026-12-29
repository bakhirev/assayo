
> [English](https://github.com/bakhirev/assayo) | [Español](https://github.com/bakhirev/assayo/blob/main/documents/ES.md) | [Français](https://github.com/bakhirev/assayo/blob/main/documents/FR.md) | [Português](https://github.com/bakhirev/assayo/blob/main/documents/PT.md) | [Deutsch](https://github.com/bakhirev/assayo/blob/main/documents/DE.md) | [中文](https://github.com/bakhirev/assayo/blob/main/documents/ZH.md) | [日本語](https://github.com/bakhirev/assayo/blob/main/documents/JA.md) | [한국어](https://github.com/bakhirev/assayo/blob/main/documents/KO.md) | [العربية](https://github.com/bakhirev/assayo/blob/main/documents/AR.md) | [हिन्दी](https://github.com/bakhirev/assayo/blob/main/documents/HI.md) | [Русский](https://github.com/bakhirev/assayo/blob/main/documents/RU.md) | [Türkçe](https://github.com/bakhirev/assayo/blob/main/documents/TR.md) | [Bahasa Indonesia](https://github.com/bakhirev/assayo/blob/main/documents/ID.md) | [Italiano](https://github.com/bakhirev/assayo/blob/main/documents/IT.md) | __[Tiếng Việt](https://github.com/bakhirev/assayo/blob/main/documents/VI.md)__

# [Assayo](https://bakhirev.github.io/?ref=github&lang=vi)
Tạo báo cáo HTML với phân tích thống kê commit:
- nhịp độ làm việc và số giờ làm thêm;
- vùng trách nhiệm, số lượng tính năng và lỗi;
- phong cách làm việc của đồng nghiệp;
- tỷ lệ biến động nhân sự và cơ cấu nhóm;
- vị trí của nhà phát triển;
- lịch phát hành và lịch nghỉ phép;
- chi phí của tính năng và toàn bộ dự án;
- chỗ cần tái cấu trúc, tệp đã xóa, v.v.

**Liên kết:** [demo](https://bakhirev.github.io/demo/?ref=github&dump=./test.txt), [online version](https://bakhirev.github.io/demo/?ref=github), [docker](https://hub.docker.com/r/bakhirev/assayo), [reddit](https://www.reddit.com/r/ITManagers/comments/1e5k291/the_visualization_and_analysis_of_git_commit/), [habr](https://habr.com/ru/articles/852782/)

**Video:** [english](https://www.youtube.com/watch?v=uMbhrrd25t4), [español](https://www.youtube.com/watch?v=skmctb_2rZ0), [русский](https://www.youtube.com/watch?v=jwCp_-bhrCQ)

<a href="https://bakhirev.github.io/demo/?ref=github&dump=./test.txt" target="_blank"><img src="https://bakhirev.github.io/assets/images/index.gif" width="100%" /></a>

<a name="link-0"></a>
### Mục lục
- [BÁO CÁO THỐNG KÊ COMMIT](#link-1)
  - [Làm thế nào để tạo và xem báo cáo?](#link-2)
    - [Dùng máy chủ công khai](#link-3)
    - [Dùng thư viện NodeJS](#link-4)
    - [Dùng thư viện PHP](#link-5)
    - [Dùng thư viện Python](#link-6)
    - [Dùng thư viện Ruby](#link-7)
    - [Dùng thư viện Go](#link-8)
    - [Dùng mã nguồn](#link-9)
    - [Dùng github actions](#link-10)
    - [Dùng máy chủ riêng](#link-11)
  - [Làm thế nào để gộp tác giả?](#link-12)
  - [Làm thế nào để xuất dữ liệu từ git sang tệp txt?](#link-13)
    - [Để xem trực tuyến](#link-14)
    - [Để xem ngoại tuyến](#link-15)
    - [Nếu bạn dùng PowerShell trên Windows](#link-16)
  - [Làm thế nào để xem báo cáo cho một nhóm microservice?](#link-17)


- [CÁC THỰC HÀNH TỐT NHẤT TRONG DỰ ÁN](#link-18)
  - [Làm thế nào để ký commit?](#link-19)
  - [Làm thế nào để thêm kiểm tra thông điệp commit?](#link-20)
    - [Dùng tệp commit-msg](#link-21)
    - [Dùng gói pre-commit](#link-22)


- [VỀ ỨNG DỤNG NÀY](#link-23)
  - [Làm thế nào để gắn thương hiệu cho giao diện?](#link-24)
  - [Làm thế nào để dựng lại tệp báo cáo từ mã nguồn?](#link-25)
  - [Làm thế nào để thêm hoặc sửa bản dịch?](#link-26)
  - [Cấu hình](#link-31)
  - [️Kiến trúc](#link-27)
    - [Kiến trúc chung của microservice](#link-29)
  - [Phản hồi, nhận xét](#link-30)

<a name="link-1"></a>
##  BÁO CÁO THỐNG KÊ COMMIT

<a name="link-2"></a>
### 📈 Làm thế nào để tạo và xem báo cáo?

<a name="link-3"></a>
#### Dùng máy chủ công khai
- truy cập [trang web](https://bakhirev.github.io/)
- làm theo hướng dẫn

<a name="link-4"></a>
#### Dùng thư viện NodeJS
- chạy `npx assayo`
- mở `./assayo/index.html`

<a name="link-5"></a>
#### Dùng thư viện PHP
- chạy `composer require bakhirev/assayo`
- chạy `vendor/bin/assayo`
- mở `./assayo/index.html`

<a name="link-6"></a>
#### Dùng thư viện Python
- chạy `pipx install assayo`
- chạy `assayo`
- mở `./assayo/index.html`

<a name="link-7"></a>
#### Dùng thư viện Ruby
- chạy `gem install assayo`
- chạy `assayo`
- mở `./assayo/index.html`

<a name="link-8"></a>
#### Dùng thư viện Go
- chạy `go get github.com/bakhirev/assayo`
- chạy `go install github.com/bakhirev/assayo`
- chạy `assayo`
- mở `./assayo/index.html`

<a name="link-801"></a>
#### report.create.vscode.title
- report.create.vscode.open
- report.create.vscode.site
- report.create.vscode.run
- chạy `assayo`
- mở `./assayo/index.html`

<a name="link-9"></a>
#### Dùng mã nguồn
- tải xuống kho lưu trữ này
- thả tệp `log.txt` vào `/build`
- mở `/build/index.html`
- hoặc thả thư mục `/build` vào kho lưu trữ của bạn (nơi có `log.txt`). Bạn có thể đổi tên. Ví dụ, từ `/build` thành `/report`.

Trong trường hợp này, điều quan trọng là tệp `log.txt` được tạo bằng lệnh dành cho chế độ xem ngoại tuyến.

<a name="link-10"></a>
####  Dùng github actions
Thêm [script](https://github.com/bakhirev/assayo/blob/main/documents/ActionExample.yml) vào thư mục `.github/workflows/` hoặc dùng [action](https://github.com/marketplace/actions/assayo) này từ marketplace. Báo cáo sẵn sàng, mới nhất sẽ được lưu trong artifacts.

<a name="link-11"></a>
#### Dùng máy chủ riêng
- tải xuống [ảnh docker](https://hub.docker.com/r/bakhirev/assayo);
- chạy nó trên mạng nội bộ của bạn;
- dùng giao diện web để xem báo cáo, đặt URL dữ liệu trong tham số URL `dump`:

```
http://assayo_url/?dump=//you_url/some/log.txt
assayo_url - URL của container assayo, lắng nghe cổng 80;
you_url    - URL của container chứa log git của bạn;
```
Theo mặc định, ảnh sẽ chạy tại `http://127.0.0.1:80/`. Nếu không hoạt động, hãy kiểm tra xem cổng `80` có đang trống không.

<a name="link-12"></a>
### ‍🎭 Làm thế nào để gộp tác giả?
Trong thư mục gốc của dự án, bạn cần tạo tệp `.mailmap`.

Ví dụ nội dung tệp:
```
Alex B <alex@mail.uk>
Alex B <alex@mail.uk> <alex@gov.tk>
Alex B <alex@mail.uk> <bakhirev@ya.kz>
Alex B <alex@mail.uk> <man64@yahoo.com>
```
Bạn có thể đọc thêm về định dạng của tệp này [tại đây](https://git-scm.com/docs/gitmailmap).

<a name="link-13"></a>
### 📤 Làm thế nào để xuất dữ liệu từ git sang tệp txt?

<a name="link-14"></a>
####  Để xem trực tuyến
Trong thư mục gốc của dự án, hãy chạy:
```
git --no-pager log --raw --numstat --oneline --all --reverse --date=iso-strict --pretty=format:"%ad>%aN>%aE>%s" > log.txt
```

<a name="link-15"></a>
####  Để xem ngoại tuyến
```
git --no-pager log --raw --numstat --oneline --all --reverse --date=iso-strict --pretty=format:"%ad>%aN>%aE>%s" | sed -e 's/\\/\\\\/g' | sed -e 's/`/"/g' | sed -e 's/\$/S/g' | sed -e '1s/^/R(f\`/' | sed -e '$s/$/\`\);/' > log.txt
```

Git sẽ tạo tệp `log.txt`. Tệp này chứa dữ liệu để hiển thị báo cáo. Sự khác biệt giữa định dạng trực tuyến và ngoại tuyến là sự hiện diện của lớp bọc cho chuỗi. Định dạng ngoại tuyến sẽ được tải như tệp `js` nếu bạn chỉ mở `/build/index.html`

<a name="link-16"></a>
#### Nếu bạn dùng PowerShell trên Windows
Theo mặc định, mã hóa đầu ra có thể không khớp với UTF-8 và tệp log tạo ra sẽ không đọc được. Trước khi lưu log, bạn có thể đổi mã hóa bằng lệnh.
```
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
```
Hoặc mở tệp đã lưu và đổi mã hóa thủ công sang UTF-8.

<a name="link-17"></a>
### 🗃️ Làm thế nào để xem báo cáo cho một nhóm microservice?
- Tạo tệp `log.txt` cho từng microservice (`log-1.txt`, `log-2.txt`, `log-3.txt`, v.v.). Bạn có thể làm thủ công, hoặc dùng mô-đun [Assayo Crawler](https://github.com/bakhirev/assayo-crawler) để thu thập log tự động;
- Xem "Làm thế nào để xem báo cáo trực tuyến?". Ở bước cuối, kéo tất cả tệp cùng lúc vào cửa sổ trình duyệt.
- Xem "Làm thế nào để xem báo cáo ngoại tuyến?". Ở bước thứ hai, kéo tất cả tệp microservice (`log-1.txt`, `log-2.txt`, `log-3.txt`, v.v.) vào thư mục báo cáo (`/build`).

<a name="link-18"></a>
## CÁC THỰC HÀNH TỐT NHẤT TRONG DỰ ÁN

<a name="link-19"></a>
### 📝 Làm thế nào để ký commit?
Làm theo [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). Ví dụ:
```
JIRA-1234 feat(profile): Added avatar for user
```
- số nhiệm vụ trong trình theo dõi nhiệm vụ `(JIRA-1234)`
- loại công việc `(feat, fix, style, refactor, test, doc, v.v.)`
- tính năng `(profile - trang mới trên trang web hoặc chức năng mới, dùng một (hai) từ ngắn hoặc chữ viết tắt)`
- vấn đề nào đã được giải quyết `(Added avatar for user)`

<a name="link-20"></a>
### 👮 Làm thế nào để thêm kiểm tra thông điệp commit?

<a name="link-21"></a>
####  Dùng tệp commit-msg
1. Tạo tệp `commit-msg` trong thư mục `.git/hooks/`
2. Thêm văn bản này vào tệp:
```
#!/usr/bin/env bash
if ! grep -iqE "(JIRA-[0-9]{1,5})(s)(feat|fix|docs|style|refactor|test|chore)((([a-z0-9_-]{1,})){0,})(:s)([a-z]{1,})" "$1"; then
   echo "Need commit message like: JIRA-12 fix(profile): some text. Read Semantic Commit Messages" >&2
   exit 1
fi
```

<a name="link-22"></a>
#### Dùng gói [pre-commit](https://www.npmjs.com/package/pre-commit)
1. Thêm thuộc tính `commit-msg` vào tệp `package.json`:
```
...
"commit-msg": {
  "regex": "(JIRA-[0-9]{1,5})(\s)(feat|fix|docs|style|refactor|test|chore)((\([a-z0-9_-]{1,}\)){0,})(:\s)([a-z]{1,})",
    "error-message": "Need commit message like: JIRA-12 fix(profile): some text Read Semantic Commit Messages"
},
...
```
2. Chạy lệnh `npm install pre-commit`

<a name="link-23"></a>
##  VỀ ỨNG DỤNG NÀY

<a name="link-25"></a>
### 🛠️ Làm thế nào để dựng lại tệp báo cáo từ mã nguồn?
- tải xuống kho lưu trữ này `git clone https://github.com/bakhirev/assayo.git`
- chạy `npm install`
- chạy `npm run build:local`
- bản dựng HTML mới sẽ nằm trong thư mục `/build`

<a name="link-24"></a>
### 🎨 Làm thế nào để gắn thương hiệu cho giao diện?
Bạn có thể viết chủ đề riêng cho báo cáo. **Ví dụ:** [demo](https://bakhirev.github.io/demo/themes/)

<a name="link-26"></a>
### 🈯 Làm thế nào để thêm hoặc sửa bản dịch?
Bạn có thể thêm bản dịch mới hoặc sửa bản dịch hiện có trong thư mục `**/translations/**`.
[Hướng dẫn](https://github.com/firstcontributions/first-contributions)

<a name="link-31"></a>
### ⚙️ Cấu hình

Ứng dụng có thể được tùy chỉnh qua tệp cấu hình. Bạn có thể chỉ định tệp cấu hình hiện tại trong địa chỉ URL của trang. Ví dụ:

```
./assayo/index.html?config=you_custom_config.json
```

#### Tham số

| Mã | Kiểu | Mô tả | Giá trị mặc định |
|-|-|-|-|
| title | string | Tên tab trình duyệt (`document.title`) | |
| logo | string | đường dẫn tới logo | `"./assets/logo.svg"` |
| language | string | ngôn ngữ giao diện | |
| languages | object[] | các ngôn ngữ khả dụng | |
| languages[].id | string | ID ngôn ngữ | |
| languages[].currency | string | tiền tệ | |
| languages[].title | string | tên ngôn ngữ trên giao diện (góc trên bên phải) | |
| urlForCss | string | đường dẫn tới tệp CSS để ghi đè kiểu. Bạn có thể tạo chủ đề hình ảnh riêng. Ví dụ: [demo](https://bakhirev.github.io/demo/themes/) | |
| urlForGitLog | string | đường dẫn tới tệp log GIT | `"./log.txt"` |
| prefixForTask | string | tiền tố cho liên kết nhiệm vụ | `"https://jira.com/secure/RapidBoard.jspa?task="` |
| prefixForPR | string | tiền tố cho liên kết Pull Request | `"https://bitbucket.com/projects/assayo/repos/frontend/pull-requests/"` |
| middleSalaryInMonth | number | lương trung bình mỗi tháng tính bằng USD | 3000 |
| workDays | boolean[] | những ngày nào được coi là "làm việc", trong đó 0 là thứ Hai và 6 là Chủ nhật | `[true, true, true, true, true, false, false]` |
| currency | string | tiền tệ hiện tại | `"RUB"` |
| exchangeRate | object<string, number> | tỷ giá theo định dạng "khóa: giá trị", so với USD. Ví dụ: `{ USD: 1 }` | `{ USD: 1, EUR: 0.9, RUB: 82, CNY: 7, JPY: 160, KRW: 1500, CAD: 1.4, INR: 92, ILS: 3.1, AED: 3.6}` |
| permissions | string[] | mảng các quyền khả dụng | | []
| disabledPermissions | string[] | mảng các quyền không khả dụng | | []
| plugins | string[] | mảng các plugin đã bật | | []
| disabledPlugins | string[] | mảng các plugin đã tắt | | []

#### Tham số URL

Một số tham số được dùng thường xuyên hơn những tham số khác. Vì vậy chúng có thể được đặt trong URL, không cần tệp cấu hình.

| Mã | Mô tả | Ví dụ |
|-|-|-|
| title | Tên tab trình duyệt (`document.title`) | `?title=Company_Name` |
| lang | ngôn ngữ giao diện | `?lang=es` |
| theme | đường dẫn tới tệp CSS để ghi đè kiểu. Bạn có thể tạo chủ đề hình ảnh riêng. Ví dụ: [demo](https://bakhirev.github.io/demo/themes/) | `?theme=//company.com/some.css` |

#### Tệp cấu hình mặc định

Xem `src\ts\helpers\ApplicationConfig\getDefaultConfig.ts`

#### Ví dụ tệp cấu hình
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
### 📐 ️Kiến trúc

<a name="link-29"></a>
#### Kiến trúc chung của microservice
<img src="https://raw.githubusercontent.com/bakhirev/assayo-crawler/12af4410fc93384cafb108a4429e43f9a874dbaa/schema.svg" width="70%" />

1. [Reports showcase UI](https://github.com/bakhirev/assayo-showcase) hiển thị danh sách các báo cáo khả dụng. Mỗi báo cáo gồm tiêu đề, mô tả và danh sách kho lưu trữ.
2. [Crawler service](https://github.com/bakhirev/assayo-crawler) thu thập log kho lưu trữ cho báo cáo.
3. [Log visualization UI](https://github.com/bakhirev/assayo) **(bạn đang ở đây)** hiển thị báo cáo. Cần tệp log để hoạt động.

<a name="link-30"></a>
### 📧 Phản hồi, nhận xét
- 📱 [https://t.me/bakhirev](https://t.me/bakhirev) (phương thức liên lạc ưu tiên)
- 📧 [alexey-bakhirev@yandex.ru](mailto:alexey-bakhirev@yandex.ru)
- 🌐 [https://bakhirev.github.io/](https://bakhirev.github.io/?ref=github&lang=vi)

