export default `
§ plugin.team_total.sidebar: Thông tin chung
§ plugin.team_total.common.title: Tóm tắt về dự án
§ plugin.team_total.workSpeed.title: nhiệm vụ mỗi ngày
§ plugin.team_total.workSpeed.description: Tốc độ làm việc trung bình của nhóm với thành phần nhân viên hiện tại
§ plugin.team_total.employment.title: đang làm việc / đã nghỉ
§ plugin.team_total.employment.description: Nếu nhân viên trong một tháng không tạo một commit nào, người đó được coi là đã nghỉ
§ plugin.team_total.common.duration.title: tổng thời lượng công việc
§ plugin.team_total.common.duration.description: Toàn bộ thời gian phát triển từ commit đầu tiên đến commit cuối cùng.
§ plugin.team_total.common.location.title: văn phòng trung tâm
§ plugin.team_total.common.location.description: Vị trí phổ biến nhất đối với thành phần nhân viên chính hiện tại.
§ plugin.team_total.common.employees.title: người trong phòng ban
§ plugin.team_total.common.employees.description: Dựa trên dự báo tổng số nhân viên theo tốc độ thay đổi số nhiệm vụ.
§ plugin.team_total.release.title: Thông tin về bản phát hành
§ plugin.team_total.release.total.title: tổng số bản phát hành
§ plugin.team_total.release.total.description: Bản phát hành được coi là branch có từ "release". Thường chúng xuất hiện trong các sự kiện "auto-merge".
§ plugin.team_total.money.title: Ước tính chi phí phát triển
§ plugin.team_total.moneyAll.title: tổng
§ plugin.team_total.moneyAll.description: Tổng chi phí lương, bao gồm tiền nghỉ phép và khoản trả thừa cho việc làm vào cuối tuần.
§ plugin.team_total.moneyWorked.title: thực tế
§ plugin.team_total.moneyWorked.description: Số ngày thực tế đã làm việc nhân với lương trung bình.
§ plugin.team_total.moneyLosses.title: khả năng trả thừa
§ plugin.team_total.moneyLosses.description: Các ngày làm việc đã trả lương khi không có commit.
§ plugin.team_total.weekendPayment.title: làm việc cuối tuần
§ plugin.team_total.weekendPayment.description: Tổng khoản trả thừa cho việc làm vào cuối tuần.
§ plugin.team_total.moneySpeed.title: mỗi tháng
§ plugin.team_total.moneySpeed.description: Số tiền lương dự kiến với thành phần nhân viên hiện tại, chưa tính thuế, khấu hao thiết bị và các chi phí liên quan.
§ plugin.team_total.forecastingMoneyAll.title: chi phí dự án trong toàn bộ thời gian
§ plugin.team_total.additionalMoney.title: Ước tính các chi phí bổ sung có thể
§ plugin.team_total.forecastingMoneyAll.description: Số tiền lương có thể trong toàn bộ thời gian cho tất cả nhân viên có thể của phòng ban, kể cả những người không xuất hiện trong log nhưng có thể đã có (dựa trên đánh số nhiệm vụ trong trình theo dõi nhiệm vụ).    
§ plugin.team_total.moneyDevice.title: chi phí thiết bị
§ plugin.team_total.moneyDevice.description: Số tiền có thể đã chi để chuẩn bị chỗ làm việc (mua thiết bị, nội thất, thanh toán dịch vụ liên lạc và tương tự) trong toàn bộ thời gian cho tất cả nhân viên có thể của phòng ban, kể cả những người không xuất hiện trong log nhưng có thể đã có.    
§ plugin.team_total.moneyLicence.title: chi phí giấy phép (bao gồm gói đăng ký AI)
§ plugin.team_total.moneyLicence.description: Số tiền có thể đã chi để mua giấy phép và gói đăng ký cần thiết để thực hiện nhiệm vụ công việc trong toàn bộ thời gian cho tất cả nhân viên có thể của phòng ban, kể cả những người không xuất hiện trong log nhưng có thể đã có.    
§ plugin.team_total.description1: *Ngày-người* là công việc của một nhân viên trong một ngày làm việc. Ví dụ, trong một ngày lịch, nhóm ba nhân viên tạo ra khối lượng công việc bằng ba ngày-người.
§ plugin.team_total.description2: *Ngày vắng mặt* chỉ gồm các ngày làm việc khi commit có thể được tạo. Cuối tuần, ngày lễ quốc gia và nghỉ phép không tham gia vào phép tính.
§ plugin.team_total.description3: Thẻ *đang làm việc và đã nghỉ* hiển thị thành phần thực tế của nhân viên thường xuyên tham gia công việc. Ngoài ra còn có «trợ lý» — đó là nhân viên, thường thuộc chuyên môn khác, đôi khi có thể tạo commit vào dự án.
§ plugin.team_total.description4: *Khoản trả thừa* chỉ gồm các ngày làm việc khi commit có thể được tạo. Cuối tuần, ngày lễ quốc gia và nghỉ phép không tham gia vào phép tính. Chính vì vậy khoản trả thừa + chi phí thực tế != tổng. Trong tổng chi phí đã gồm thanh toán cuối tuần, ngày lễ quốc gia và nghỉ phép.
§ plugin.team_total.description5: *Làm việc cuối tuần* được tính theo hệ số x2 so với tiền công một ngày thường. Phía trên hiển thị chính khoản trả thừa (x2), vì bản thân việc làm thêm giờ trong ngữ cảnh này không quan trọng. Chúng ta không xem tốc độ đốt ngân sách. Chúng ta xem khoản trả thừa khi tốc độ làm việc tăng.
`;
