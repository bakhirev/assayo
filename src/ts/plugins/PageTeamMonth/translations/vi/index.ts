import recommendations from './recommendations';

export default `
§ plugin.team_month.sidebar: Theo tháng
§ plugin.team_month.title: Lịch làm việc của dự án
§ plugin.team_month.filters.release: Bản phát hành
§ plugin.team_month.filters.absence: Nghỉ phép và chuyển chỗ
§ plugin.team_month.filters.firstLastDays: Ngày đầu và ngày cuối
§ plugin.team_month.filters.authors: Tất cả nhân viên
§ plugin.team_month.filters.types: Tất cả loại
§ plugin.team_month.title: Lịch làm việc của dự án
§ plugin.team_month.travel: (đã đổi vị trí)
§ plugin.team_month.vacation.first: (bắt đầu nghỉ phép)
§ plugin.team_month.vacation.last: (trở lại sau nghỉ phép)
§ plugin.team_month.work.first: (ngày làm việc đầu tiên)
§ plugin.team_month.work.last: (ngày làm việc cuối cùng)
${recommendations}
`;
