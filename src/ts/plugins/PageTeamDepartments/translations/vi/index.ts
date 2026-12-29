export default `
§ plugin.team_departments.sidebar: Phòng ban
§ plugin.team_departments.employmentsChart.title: Quy mô các nhóm hiện tại
§ plugin.team_departments.employmentsChart.item: nhóm
§ plugin.team_departments.employmentsChart.less1: một nhân viên
§ plugin.team_departments.employmentsChart.less2: hai nhân viên
§ plugin.team_departments.employmentsChart.less3: ba nhân viên
§ plugin.team_departments.employmentsChart.less6: đến sáu nhân viên
§ plugin.team_departments.employmentsChart.less9: đến chín nhân viên
§ plugin.team_departments.employmentsChart.less12: đến 12 nhân viên
§ plugin.team_departments.employmentsChart.less15: đến 15 nhân viên
§ plugin.team_departments.employmentsChart.more: hơn 15
§ plugin.team_departments.daysChart.title: Thời lượng dự án
§ plugin.team_departments.daysChart.item: dự án
§ plugin.team_departments.title: Danh sách dự án
§ plugin.team_departments.status: Trạng thái
§ plugin.team_departments.active.yes: Đang phát triển
§ plugin.team_departments.active.no: Không có nhiệm vụ mới
§ plugin.team_departments.author.work: đang làm việc
§ plugin.team_departments.author.dismissed: đã nghỉ
§ plugin.team_departments.author.staff: trợ lý
§ plugin.team_departments.code: Mã
§ plugin.team_departments.from: Commit đầu tiên
§ plugin.team_departments.to: Commit cuối cùng
§ plugin.team_departments.authors: người
§ plugin.team_departments.tasks: nhiệm vụ
§ plugin.team_departments.totalDays: Thời lượng
§ plugin.team_departments.totalAuthors: Nhân viên
§ plugin.team_departments.totalTasks: Nhiệm vụ
§ plugin.team_departments.employments.author: Nhân viên
§ plugin.team_departments.employments.worked: làm việc
§ plugin.team_departments.employments.losses: ngày không có commit
§ plugin.team_departments.employments.totalDays: Ngày trong phòng ban
§ plugin.team_departments.employments.totalTasks: Đã làm nhiệm vụ
§ plugin.team_departments.banner.title: thông tin mở rộng về phòng ban
§ plugin.team_departments.details.title: Dữ liệu thực tế về phòng ban
§ plugin.team_departments.details.totalDays: thời lượng công việc
§ plugin.team_departments.details.moneyInMonth: chi phí phát triển mỗi tháng
§ plugin.team_departments.details.moneyAll: chi phí phát triển trong toàn bộ thời gian
§ plugin.team_departments.details.mainLocation: vị trí chính
§ plugin.team_departments.details.activeAuthors.title: đang làm việc / đã nghỉ
§ plugin.team_departments.details.activeAuthors.description: Nếu nhân viên trong một tháng không tạo một commit nào, người đó được coi là đã nghỉ. Trạng thái được hiển thị theo nhân viên, không gắn với phòng ban này. Đang làm việc ở bất kỳ phòng ban nào hoặc đã nghỉ hoàn toàn khỏi công ty.
§ plugin.team_departments.details.linesInTask.title: dòng mã trên mỗi nhiệm vụ
§ plugin.team_departments.details.linesInTask.description: Số dòng mã trung bình có trọng số trên một nhiệm vụ. Giúp đánh giá độ chi tiết của nhiệm vụ.
§ plugin.team_departments.details.totalTasks.title: nhiệm vụ đã được thực hiện
§ plugin.team_departments.details.totalTasks.description: Mọi lần nhắc đến số nhiệm vụ duy nhất đều được tính. Nhiệm vụ có thể chưa được đóng trong trình theo dõi nhiệm vụ.
§ plugin.team_departments.months.title: Số nhân viên có thể trong phòng ban
§ plugin.team_departments.months.description: Trình theo dõi nhiệm vụ cấp số nhiệm vụ tuần tự. Biết số nhiệm vụ lớn nhất vào đầu và cuối tháng, chúng ta có thể biết số *nhiệm vụ mới*. Số nhiệm vụ *đã sửa* trong tháng này thấy trong log. Ai đã sửa chúng (*đã làm việc*) cũng thấy. Số nhiệm vụ được sửa muộn hơn (*backlog*) cũng được tính theo log của các tháng sau. Chúng ta ngoại suy tốc độ của các lập trình viên nhìn thấy được lên tổng số nhiệm vụ để ước lượng *tổng số lập trình viên* cần có trong phòng ban. Theo số "lập trình viên", chúng ta ước lượng số kiểm thử viên, chuyên viên phân tích và quản lý.
§ plugin.team_departments.months.newTaskInMonth: Nhiệm vụ mới
§ plugin.team_departments.months.tasksFixedThisGroup: Đã sửa
§ plugin.team_departments.months.tasksInBacklog: Backlog
§ plugin.team_departments.months.programmistInThisGroup: Đã làm việc
§ plugin.team_departments.months.allProgrammistInDepartment: Cần làm việc
§ plugin.team_departments.months.allUsersInDepartment: Tổng số nhân viên
§ plugin.team_departments.forecasting.title: Dự báo tổng chi phí
§ plugin.team_departments.forecasting.moneyInMonth.title: chi phí phòng ban mỗi tháng
§ plugin.team_departments.forecasting.moneyInMonth.description: Số tất cả nhân viên có thể (phát triển, kiểm thử, phân tích, quản lý) trong tháng gần nhất được nhân với lương trung bình.
§ plugin.team_departments.forecasting.moneyAll.title: chi phí phòng ban trong toàn bộ thời gian
§ plugin.team_departments.forecasting.moneyAll.description: Số tất cả nhân viên có thể (phát triển, kiểm thử, phân tích, quản lý) trong mỗi tháng được nhân với lương trung bình.
`;
