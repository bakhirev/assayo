import recommendations from './recommendations';

export default `
§ plugin.team_author.sidebar: Nhân viên
§ plugin.team_author.statusChart.title: Trạng thái hiện tại
§ plugin.team_author.daysChart.title: Thời gian làm việc
§ plugin.team_author.daysChart.item: ngày
§ plugin.team_author.days.half: nửa năm
§ plugin.team_author.days.one: năm
§ plugin.team_author.days.15: một năm rưỡi
§ plugin.team_author.days.two: hai năm
§ plugin.team_author.days.more: hơn hai năm
§ plugin.team_author.title: Chi tiết
§ plugin.team_author.description1: *Một phần thống kê* (tốc độ làm việc, tiền đã chi và tương tự) *đối với nhân viên loại «Trợ lý» không được tính*, vì đây là vai trò không thường xuyên trong dự án. Chúng tôi giả định họ không ảnh hưởng đến dự án, và các chỉnh sửa của họ có thể bỏ qua so với tổng khối lượng công việc.
§ plugin.team_author.author: Nhân viên
§ plugin.team_author.status: Trạng thái
§ plugin.team_author.company: Công ty
§ plugin.team_author.firstCommit: Commit đầu tiên
§ plugin.team_author.lastCommit: Cuối cùng
§ plugin.team_author.daysAll: Tổng số ngày
§ plugin.team_author.types: Loại công việc
§ plugin.team_author.commits: Commit
§ plugin.team_author.commitsSmall: commit
§ plugin.team_author.tasks: Nhiệm vụ
§ plugin.team_author.workedLosses: Ngày có và không có commit
§ plugin.team_author.worked: làm việc
§ plugin.team_author.losses: ngày không có commit
§ plugin.team_author.daysForTask: Ngày cho mỗi nhiệm vụ
§ plugin.team_author.scopes: Tính năng
§ plugin.team_author.moneyAll: Đã nhận
§ plugin.team_author.moneyWorked: Đã làm việc
§ plugin.team_author.moneyLosses: Trả thừa
§ plugin.team_author.type.work: đang làm việc
§ plugin.team_author.type.dismissed: đã nghỉ
§ plugin.team_author.type.staff: trợ lý
§ plugin.team_author.absence.title: Lịch nghỉ phép
§ plugin.team_author.absence.vacation: Nghỉ phép
§ plugin.team_author.absence.transfer: Chuyển sang phòng ban khác
§ plugin.team_author.absence.duration: Thời lượng
${recommendations}
`;
