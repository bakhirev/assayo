import recommendations from './recommendations';

export default `
§ plugin.team_weeks.sidebar: Theo tuần
§ plugin.team_weeks.title: Thống kê theo tuần
§ plugin.team_weeks.numberTasks: Số nhiệm vụ
§ plugin.team_weeks.people: Số nhân viên
§ plugin.team_weeks.line: Thay đổi dòng
§ plugin.team_weeks.lossesDetails: Ai đã không tạo commit
§ plugin.team_weeks.add: đã thêm
§ plugin.team_weeks.change: đã sửa
§ plugin.team_weeks.remove: đã xóa
§ plugin.team_weeks.hasCommits: đã có commit
§ plugin.team_weeks.hasNotCommits: không có commit
§ plugin.team_weeks.last.title: Thống kê tuần đã chọn
§ plugin.team_weeks.last.titleDefault: Tuần gần nhất
§ plugin.team_weeks.last.tasks.title: Số nhiệm vụ mỗi tuần
§ plugin.team_weeks.last.tasks.statusUp: Trên mức trung bình
§ plugin.team_weeks.last.tasks.statusMiddle: Trong khoảng trung bình
§ plugin.team_weeks.last.tasks.statusDown: Dưới mức trung bình
§ plugin.team_weeks.last.tasks.thisWeek: hiện tại
§ plugin.team_weeks.last.tasks.prevWeek: trước đó
§ plugin.team_weeks.last.tasks.lastMonth: trung bình
§ plugin.team_weeks.last.totalPR.title: Pull Request
§ plugin.team_weeks.last.changes.title: Số dòng mã đã thay đổi
§ plugin.team_weeks.last.changes.description: Dòng đã thêm, đã sửa và đã xóa
§ plugin.team_weeks.last.changes.scoring: Giá trị tuần trước / Giá trị trung bình tháng trước
§ plugin.team_weeks.last.author.title: Số nhiệm vụ theo nhân viên
§ plugin.team_weeks.last.days.title: Số ngày không có commit
§ plugin.team_weeks.last.best.title: Nhiều nhiệm vụ nhất trong tuần
§ plugin.team_weeks.last.quiet.title: Tuần yên ắng
§ plugin.team_weeks.last.quiet.description: Ít nhiệm vụ nhất trong tuần
§ plugin.team_weeks.last.vsPrev: so với tuần trước
${recommendations}
`;
