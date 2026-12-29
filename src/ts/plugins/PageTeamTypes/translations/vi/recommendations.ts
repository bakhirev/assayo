export default `
§ plugin.team_types.recommendations.everyHasOne.title: Không gắn loại nhiệm vụ
§ plugin.team_types.recommendations.everyHasOne.description: phần lớn loại nhiệm vụ do một người thực hiện.
§ plugin.team_types.recommendations.oneMaintainer.title: Chuyên môn hẹp
§ plugin.team_types.recommendations.oneMaintainer.description
phần lớn nhiệm vụ cùng một loại do cùng những người thực hiện.

# Loại nhiệm vụ:

§ plugin.team_types.recommendations.common
# Có thể không phải như vậy

Cần chắc chắn rằng các nhân viên khác ký commit đúng cách.

Các bước giúp làm việc này:
- thiết lập kiểm tra pre-commit cho commit message;
- giải thích cho nhóm rằng cần ghi loại;
- kiểm tra trên các branch mới rằng nhân viên tuân thủ quy tắc;

# Nếu thực sự như vậy

Bạn đã thiết lập kiểm tra và chắc chắn rằng cùng một nhân viên làm các nhiệm vụ cùng một loại.

Vì sao điều này không tốt:
- việc người đó nghỉ sẽ dừng cả một loạt quy trình;
- năng lực của các thành viên khác trong nhóm giảm;
- khó hiểu các chỉnh sửa của người đó ở mức tổng quan;

Cách khắc phục:
- phân bổ các loại nhiệm vụ khác nhau một cách đồng đều;
- đổi phạm vi công việc (kiểm thử, tài liệu, lỗi) giữa các nhân viên theo từng sprint;

§ plugin.team_types.recommendations.fewTypes.title
Đây là sản phẩm địa phương

§ plugin.team_types.recommendations.fewTypes.description
cho một khách hàng hoặc một vấn đề cụ thể.

# Sản phẩm «toàn cầu» có những dấu hiệu nào:
- bản địa hóa;
- tài liệu;
- khối lượng kiểm thử lớn;
- tùy biến giao diện;
- tái cấu trúc các điểm hẹp;
- và tương tự.

# Vì sao sản phẩm này trông như «địa phương»:
- mỗi dấu hiệu «toàn cầu» sẽ có ưu thế theo loại nhiệm vụ riêng;
- càng nhiều dấu hiệu «toàn cầu», khả năng sản phẩm «toàn cầu» càng cao;

Trong trường hợp này chúng ta thấy ít loại, và do đó rất có thể còn thiếu sót cản trở việc mở rộng sản phẩm ra thị trường thế giới và bán ở các nước khác.

# Có thể không phải như vậy
Theo loại tệp chúng ta có thể đoán loại chương trình (trang web, ứng dụng máy chủ, script DevOps, v.v.). Đối với ứng dụng frontend giả thuyết của chúng ta sẽ đúng hơn so với script DevOps, vốn có thể chỉ là mô-đun khởi tạo rất nhỏ.

§ plugin.team_types.recommendations.diff.title
Hãy chia loại đang dẫn đầu thành các loại phụ

§ plugin.team_types.recommendations.diff.description
để chi tiết hóa lỗi.

Thông thường loại nhiệm vụ có nhãn «sửa lỗi» là loại dẫn đầu. Điều này làm thống kê kém chi tiết.

*Nếu bạn gặp tình huống như vậy*, bạn có thể chia loại này thành các loại phụ (ví dụ theo nơi phát hiện).

Hãy xem một vài phương án loại phụ:
- fix_dev (lỗi phát hiện trong quá trình phát triển);
- fix_test (lỗi phát hiện trong quá trình kiểm thử);
- fix (lỗi phát hiện trên production);

§ plugin.team_types.recommendations.buddy.title
Hãy tích lũy nhiệm vụ nhỏ

§ plugin.team_types.recommendations.buddy.description
cho nhân viên mới.

# Nếu nhiệm vụ:
- không quan trọng;
- không lớn;
- không đòi hỏi đi sâu vào ngữ cảnh;
- thiên về tái cấu trúc hơn là mã mới;

# Hãy đặt nó vào backlog với nhãn «dành cho người mới».

Khi nhân viên mới đến, bạn có thể ngay lập tức giao cho họ một loạt nhiệm vụ nhỏ và đa dạng về loại để làm quen với dự án.

Ngoài ra, nếu công việc bị đình trệ, bạn có thể lấy từng nhiệm vụ nhỏ như vậy từ backlog.
`;
