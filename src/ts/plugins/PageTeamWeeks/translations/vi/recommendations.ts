export default `
§ plugin.team_weeks.recommendations.lazyDays.down.title: Số ngày vắng mặt đã giảm
§ plugin.team_weeks.recommendations.lazyDays.down.description: trong ba tuần gần đây chỉ số này đã giảm
§ plugin.team_weeks.recommendations.lazyDays.up.title: Số ngày vắng mặt đã tăng
§ plugin.team_weeks.recommendations.lazyDays.up.description: không có nhiệm vụ hoặc cần kiểm soát chặt hơn
§ plugin.team_weeks.recommendations.notWork.title: Liên tục làm việc chưa đủ
§ plugin.team_weeks.recommendations.notWork.description: vì mỗi tuần viết mã không đủ 100% thời gian
§ plugin.team_weeks.recommendations.upWork.title: Liên tục làm thêm giờ
§ plugin.team_weeks.recommendations.upWork.description: vì mỗi tuần viết mã vào các ngày cuối tuần
§ plugin.team_weeks.recommendations.task.up.title: Năng suất đang tăng
§ plugin.team_weeks.recommendations.task.up.description
hoặc nhiệm vụ đã trở nên quá nhỏ.
 
Cần kiểm tra. Nếu độ chi tiết vẫn như cũ, hãy duy trì kết quả.
§ plugin.team_weeks.recommendations.task.lazyMaintainer.description: người dẫn đầu ổn định về việc không có commit.
§ plugin.team_weeks.recommendations.task.down.title: Năng suất đang giảm
§ plugin.team_weeks.recommendations.task.down.description
hoặc nhiệm vụ được chia nhỏ kém hơn. Cần kiểm tra. Nếu độ chi tiết vẫn như cũ, hãy đưa vào diện theo dõi.

# Phương pháp đánh giá:
- số nhiệm vụ mỗi ngày đang được thực hiện trong ba tuần gần đây liên tục giảm.

# Sai sót có thể:
- nhiệm vụ có thể khó hơn vẻ ngoài;
- nhiệm vụ có thể có khối lượng công việc lớn (cần kiểm tra số lượng thay đổi, chúng có giảm hay không trong cùng kỳ)
`;
