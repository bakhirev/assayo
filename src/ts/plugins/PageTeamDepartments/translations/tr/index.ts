export default `
§ plugin.team_departments.sidebar: Departmanlar
§ plugin.team_departments.employmentsChart.title: Mevcut ekiplerin büyüklüğü
§ plugin.team_departments.employmentsChart.item: ekip
§ plugin.team_departments.employmentsChart.less1: bir çalışan
§ plugin.team_departments.employmentsChart.less2: iki çalışan
§ plugin.team_departments.employmentsChart.less3: üç çalışan
§ plugin.team_departments.employmentsChart.less6: altı çalışana kadar
§ plugin.team_departments.employmentsChart.less9: dokuz çalışana kadar
§ plugin.team_departments.employmentsChart.less12: 12 çalışana kadar
§ plugin.team_departments.employmentsChart.less15: 15 çalışana kadar
§ plugin.team_departments.employmentsChart.more: 15'ten fazla
§ plugin.team_departments.daysChart.title: Proje süreleri
§ plugin.team_departments.daysChart.item: proje
§ plugin.team_departments.title: Proje listesi
§ plugin.team_departments.status: Durum
§ plugin.team_departments.active.yes: Geliştirme sürüyor
§ plugin.team_departments.active.no: Yeni görev yok
§ plugin.team_departments.author.work: çalışıyor
§ plugin.team_departments.author.dismissed: ayrıldı
§ plugin.team_departments.author.staff: asistan
§ plugin.team_departments.code: Kod
§ plugin.team_departments.from: İlk commit
§ plugin.team_departments.to: Son commit
§ plugin.team_departments.authors: kişi
§ plugin.team_departments.tasks: görev
§ plugin.team_departments.totalDays: Süre
§ plugin.team_departments.totalAuthors: Çalışan
§ plugin.team_departments.totalTasks: Görev
§ plugin.team_departments.employments.author: Çalışan
§ plugin.team_departments.employments.worked: çalışma
§ plugin.team_departments.employments.losses: commit olmayan günler
§ plugin.team_departments.employments.totalDays: Departmandaki günler
§ plugin.team_departments.employments.totalTasks: Tamamlanan görev
§ plugin.team_departments.banner.title: departman hakkında genişletilmiş bilgi
§ plugin.team_departments.details.title: Departmana ilişkin fiili veriler
§ plugin.team_departments.details.totalDays: iş süresi
§ plugin.team_departments.details.moneyInMonth: aylık geliştirme maliyeti
§ plugin.team_departments.details.moneyAll: tüm süre boyunca geliştirme maliyeti
§ plugin.team_departments.details.mainLocation: ana konum
§ plugin.team_departments.details.activeAuthors.title: çalışıyor / ayrıldı
§ plugin.team_departments.details.activeAuthors.description: Çalışan bir ay içinde tek bir commit yapmadıysa ayrılmış kabul edilir. Durum, bu departmana bağlı olmaksızın çalışanlara göre gösterilir. Herhangi bir departmanda çalışıyor veya şirketten tamamen ayrılmış olabilir.
§ plugin.team_departments.details.linesInTask.title: görev başına kod satırı
§ plugin.team_departments.details.linesInTask.description: Bir görev başına ağırlıklı ortalama kod satırı sayısı. Görev ayrıntı düzeyini değerlendirmeye yardımcı olur.
§ plugin.team_departments.details.totalTasks.title: üzerinde çalışılan görev
§ plugin.team_departments.details.totalTasks.description: Benzersiz görev numarasının herhangi bir anılması sayılır. Görev, görev izleyicide kapatılmamış olabilir.
§ plugin.team_departments.months.title: Departmandaki olası çalışan sayısı
§ plugin.team_departments.months.description: Görev izleyici seri görev numaraları verir. Ayın başında ve sonunda en yüksek görev numarasını bilerek *yeni görev* sayısını öğrenebiliriz. Bu ay *düzeltilen* görev sayısını loglarda görürüz. Bunları kimin düzelttiğini (*çalıştı*) da görürüz. Daha sonra düzeltilen görev sayısını (*backlog*) sonraki ayların loglarından da hesaplarız. Gördüğümüz programcıların hızını toplam görev sayısına ekstrapolasyon yaparak departmanda *toplam kaç programcı* olması gerektiğini tahmin ederiz. "Programcı" sayısına göre test uzmanı, analist ve yönetici sayısını tahmin ederiz.
§ plugin.team_departments.months.newTaskInMonth: Yeni görev
§ plugin.team_departments.months.tasksFixedThisGroup: Düzeltildi
§ plugin.team_departments.months.tasksInBacklog: Backlog
§ plugin.team_departments.months.programmistInThisGroup: Çalıştı
§ plugin.team_departments.months.allProgrammistInDepartment: Çalışması gereken
§ plugin.team_departments.months.allUsersInDepartment: Toplam çalışan
§ plugin.team_departments.forecasting.title: Tam maliyet tahmini
§ plugin.team_departments.forecasting.moneyInMonth.title: aylık departman giderleri
§ plugin.team_departments.forecasting.moneyInMonth.description: Son aydaki tüm olası çalışan sayısını (geliştirme, test, analitik, yönetim) ortalama maaşla çarparız.
§ plugin.team_departments.forecasting.moneyAll.title: tüm süre boyunca departman giderleri
§ plugin.team_departments.forecasting.moneyAll.description: Her aydaki tüm olası çalışan sayısını (geliştirme, test, analitik, yönetim) ortalama maaşla çarparız.
`;
