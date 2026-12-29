import recommendations from './recommendations';

export default `
§ plugin.team_types.sidebar: Loại nhiệm vụ
§ plugin.team_types.title: Thống kê theo loại nhiệm vụ
§ plugin.team_types.description: *Đóng góp cá nhân* được tính theo số commit, không theo khối lượng dòng hoặc tệp đã thay đổi. Vì vậy cũng nên xem mục «Phân tích tệp» để đánh giá quy mô thay đổi.
§ plugin.team_types.type: Loại công việc
§ plugin.team_types.unknown: không xác định
§ plugin.team_types.tasks: Nhiệm vụ
§ plugin.team_types.tasksSmall: nhiệm vụ
§ plugin.team_types.days: Ngày
§ plugin.team_types.daysSmall: ngày
§ plugin.team_types.authorsDays: Ngày-người
§ plugin.team_types.commits: Commit
§ plugin.team_types.authors: Đóng góp cá nhân
${recommendations}
`;
