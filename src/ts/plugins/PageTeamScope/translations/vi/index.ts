import recommendations from './recommendations';

export default `
§ plugin.team_scope.sidebar: Tính năng
§ plugin.team_scope.title: Thống kê theo tính năng
§ plugin.team_scope.scope: Tính năng
§ plugin.team_scope.unknown: (tính năng chưa được gắn nhãn)
§ plugin.team_scope.days: Ngày làm việc
§ plugin.team_scope.authorsDays: Ngày-người
§ plugin.team_scope.tasks: Nhiệm vụ
§ plugin.team_scope.lastCommit: Commit cuối cùng
§ plugin.team_scope.commits: Commit
§ plugin.team_scope.authors: Đóng góp cá nhân
§ plugin.team_scope.cost: Chi phí
§ plugin.team_scope.details.cards: Thông tin chung về tính năng
§ plugin.team_scope.details.charts: Ai đã đóng góp
§ plugin.team_scope.details.tasks: Danh sách nhiệm vụ có chỉnh sửa
§ plugin.team_scope.details.commits: Danh sách commit phù hợp với bộ lọc tìm kiếm
§ plugin.team_scope.cards.firstCommit: commit đầu tiên
§ plugin.team_scope.cards.lastCommit: commit cuối cùng
§ plugin.team_scope.cards.totalDays.title: tổng thời lượng công việc
§ plugin.team_scope.cards.totalDays.description: Toàn bộ thời gian phát triển từ commit đầu tiên đến commit cuối cùng.
§ plugin.team_scope.cards.totalDaysWorked.title: ngày làm việc thực tế
§ plugin.team_scope.cards.totalDaysWorked.description: Các ngày đã tạo những commit được tìm thấy.
§ plugin.team_scope.cards.totalCommits.title: commit đã tìm thấy
§ plugin.team_scope.cards.totalCommits.description: Các commit khớp với bộ lọc tìm kiếm đã đặt ở trên. Các phép tính tiếp theo dựa trên chúng.
§ plugin.team_scope.cards.totalTasks.title: nhiệm vụ bị ảnh hưởng
§ plugin.team_scope.cards.totalTasks.description: Các số nhiệm vụ duy nhất được tìm thấy trong commit message.
§ plugin.team_scope.cards.authorsDays.title: ngày-người
§ plugin.team_scope.cards.authorsDays.description: Đơn vị đo thời gian làm việc, bằng một ngày lao động của một nhân viên.
§ plugin.team_scope.cards.cost.title: chi phí có thể
§ plugin.team_scope.cards.cost.description: Số ngày-người đã dùng được nhân với lương trung bình.
§ plugin.team_scope.chart.commits.title: Ai đã tạo commit
§ plugin.team_scope.chart.tasks.title: Ai đã làm nhiệm vụ
§ plugin.team_scope.chart.types.title: Loại commit
§ plugin.team_scope.chart.companies.title: Commit được tạo nhân danh những công ty nào
§ plugin.team_scope.calculator.title: Máy tính để đánh giá tính năng
§ plugin.team_scope.calculator.description: Lọc các commit cần thiết bằng tìm kiếm. Mô-đun thống kê sẽ nhóm chúng thành tính năng và hiển thị dữ liệu về tính năng đó.
§ plugin.team_scope.tasks.task: Nhiệm vụ
§ plugin.team_scope.tasks.types: Loại
§ plugin.team_scope.tasks.description: Mô tả
§ plugin.team_scope.commits.author: Nhân viên
§ plugin.team_scope.commits.message: Commit message
${recommendations}
`;
