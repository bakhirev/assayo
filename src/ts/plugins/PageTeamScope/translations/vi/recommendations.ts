export default `
§ plugin.team_scope.recommendations.parallelism.not.title
Không có công việc song song

§ plugin.team_scope.recommendations.parallelism.not.description
mọi tính năng tại một thời điểm do một người thực hiện.

# Phương pháp tính:
- ngày-người được chia cho ngày thực tế của từng tính năng;
- tìm trung bình cộng;
- nếu kết quả nhỏ hơn 1.3, chúng ta coi như trong phần lớn tính năng thường không có công việc song song;

# Vì sao điều này không tốt:
- bus factor tăng;
- nhân viên phát triển chậm hơn;
- khó kiểm tra chất lượng công việc của nhân viên;

# Vì sao điều này tốt:
- xuất hiện chuyên gia rất sâu về lĩnh vực và có thể đề xuất giải pháp chất lượng hơn;
- rất có thể không xảy ra xung đột merge;
- dự án có thể phát triển rất nhanh song song theo nhiều hướng;

§ plugin.team_scope.recommendations.parallelism.has.title
Một phần công việc song song

§ plugin.team_scope.recommendations.parallelism.has.description
Đôi khi một tính năng được nhiều người làm cùng lúc.

# Phương pháp tính:
- ngày-người được chia cho ngày thực tế của từng tính năng;
- tìm trung bình cộng;
- nếu kết quả từ 1.3 đến 2.0, chúng ta coi như một phần công việc trong các tính năng khác nhau đôi khi được làm song song;


§ plugin.team_scope.recommendations.parallelism.every.title
Công việc song song

§ plugin.team_scope.recommendations.parallelism.every.description
mọi tính năng tại một thời điểm do nhiều người thực hiện

# Phương pháp tính:
- ngày-người được chia cho ngày thực tế của từng tính năng;
- tìm trung bình cộng;
- nếu kết quả lớn hơn hai, chúng ta coi như phần lớn công việc trong các tính năng khác nhau thường được làm song song;


§ plugin.team_scope.recommendations.money
có thể ước tính công việc của dự án này bằng số tiền như vậy.

# Phương pháp tính:
- ngày-người đã dùng cho phát triển được nhân với lương cá nhân của lập trình viên;

Có thể đổi lương của từng lập trình viên để có số tiền chính xác hơn tại mục «Cài đặt»

# Như vậy là nhiều hay ít?
Để trả lời câu hỏi này, cần trả lời các câu sau:
- với số tiền này có thể mua giải pháp sẵn có không?
- với số tiền này có thể làm sản phẩm tốt hơn không?

Nếu câu trả lời cho cả hai câu là «có», thì có thể việc phát triển từ đầu không xứng với số tiền đã bỏ ra.
 
§ plugin.team_scope.recommendations.bus.everyHasOne.title
Bus factor = 1

§ plugin.team_scope.recommendations.bus.everyHasOne.description
Phần lớn tính năng chỉ một người nắm rõ.
Cần luân chuyển người.

# Vì sao điều này không tốt:
- nếu nhân viên nghỉ việc, sẽ khó tiếp tục công việc của họ;
- không thể kiểm soát chất lượng mã của người đó;

# Cách lấy mẫu:
- hơn 80% commit vào tính năng do một người tạo;
- dự án có hơn 60% tính năng như vậy;

§ plugin.team_scope.recommendations.bus.oneMaintainer
tính năng chỉ một người nắm rõ.

# Vì sao điều này không tốt:
- nếu người đó nghỉ việc, sẽ khó tiếp tục phát triển;
- chất lượng code-review giảm;
- khó song song hóa phát triển khi cần;

# Cách lấy mẫu:
- hơn 80% commit vào tính năng do một người tạo;

§ plugin.team_scope.recommendations.types.process.title
Quy trình kém

§ plugin.team_scope.recommendations.types.process.description
Phần lớn tính năng chỉ chứa một loại nhiệm vụ.

§ plugin.team_scope.recommendations.types.one
tính năng chứa một loại nhiệm vụ.

§ plugin.team_scope.recommendations.types.common
Có thể lập trình viên ký commit không đúng, hoặc quản lý luôn tạo cùng một loại nhiệm vụ.

# Vì sao điều này quan trọng:
- không thể chuyển hỗ trợ cho nhóm khác;
- không thể phát hành phiên bản «đóng hộp»;
- phụ thuộc mạnh vào một số lập trình viên cụ thể;
- nhiều lỗi và chất lượng mã thấp;
- khả năng phát triển chậm lại trong tương lai;

# Sai sót của quản lý nằm ở đâu:
- chỉ nhìn sản phẩm từ góc «bản demo chạy được»;

# Những gì cần có:
- kiểm thử;
- lỗi (phát hiện sau kiểm thử);
- tái cấu trúc (vì kiến trúc có thể thay đổi);
- tài liệu;
- chỉnh sửa giao diện (là kết quả khảo sát nhóm tập trung);

§ plugin.team_scope.recommendations.plan.title
Hãy lập kế hoạch dài hạn

§ plugin.team_scope.recommendations.plan.description
có tính đến kiến trúc.

Đồng thời kế hoạch này phải dựa ngay vào những nhiệm vụ khó nhất.

# Vì sao thiếu kế hoạch là không tốt:
- nhân viên làm phiên bản tối thiểu chạy được, không để sẵn điểm mở rộng. Sau đó viết mã không thể mở rộng, làm chậm các tính năng tiếp theo;

# Sai sót của quản lý nằm ở đâu:
- người đó không cho thấy sản phẩm sẽ phát triển tiếp như thế nào và tăng trưởng ở những điểm nào;

# Cách làm đúng:
- lập kế hoạch tổng thể phát triển sản phẩm;
- lập kế hoạch tổng thể phát triển kiến trúc (cùng lập trình viên và DBA);
- ngay ở mức sơ đồ đã nói rõ những điểm có thể thay đổi mạnh;

§ plugin.team_scope.recommendations.cost.title
Hãy đánh giá đầu tư vào tính năng

§ plugin.team_scope.recommendations.cost.description
so với lợi nhuận tiềm năng.

Những tính năng tốn kém khi phát triển nhưng mang lại ít lợi nhuận có thể nên hoãn hoặc thậm chí hủy. Điều này sẽ giúp dự án thành công hơn về mặt thương mại.
`;
