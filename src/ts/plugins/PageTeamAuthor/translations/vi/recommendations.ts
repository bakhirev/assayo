export default `
§ plugin.team_author.recommendations.lotOfLazy.title: Quá ít mã: {count}
§ plugin.team_author.recommendations.lotOfLazy.description
Xem lại hợp đồng?

# Thành phần: 
- {list};

# Hãy tự trả lời các câu hỏi:
- người đó là team lead, kiến trúc sư, chuyên viên phân tích?
- đây có phải dự án chính của họ?
- có phụ thuộc nào vào họ không?

# Vì sao không còn ý nghĩa để sửa
Tổng chi phí cho lập trình viên đã lớn hơn lợi ích từ công việc của họ.
Nếu chúng ta cho rằng không có trở ngại khách quan đối với công việc của họ, thì người đó hoặc không muốn làm việc nói chung, hoặc đang làm hai dự án cùng lúc.
Chấm dứt hợp đồng và thay bằng nhân viên mới trông hợp lý từ góc nhìn thống kê tổng thể.

§ plugin.team_author.recommendations.manyLazy.title: Viết ít mã: {count}
§ plugin.team_author.recommendations.manyLazy.description
Cần đưa vào diện theo dõi.

# Thành phần: 
- {list};

# Cách lấy mẫu:
- trên các mẫu thử, lập trình viên tốt viết mã hơn 80% thời gian;
- trong trường hợp này chỉ số từ 60% đến 80%;

# Cách kiểm soát:
- chia nhiệm vụ thành 1..2 ngày;
- mỗi ngày hỏi trạng thái;
- chắc chắn rằng nhiệm vụ đã được mô tả rõ và sẵn sàng để bắt đầu phát triển;
- tổ chức pair programming để kiểm tra tốc độ thực tế;

§ plugin.team_author.recommendations.oneTypeMans
nhận nhiệm vụ quá đơn điệu theo loại. Có thể kiệt sức.

# Vì sao điều này quan trọng:
- nếu nhân viên kiệt sức, tốc độ làm việc của họ sẽ giảm;
- sự phát triển chuyên môn chậm lại;
- khả năng nghỉ việc tăng;

# Cách lấy mẫu:
- với mỗi commit xác định loại nhiệm vụ;
- nếu hơn 70% nhiệm vụ cùng một loại, nghĩa là người đó luôn làm cùng một việc;

§ plugin.team_author.recommendations.workToday.title: Đang làm việc {count}
§ plugin.team_author.recommendations.workToday.description
trên dự án vào thời điểm hiện tại.

# Thành phần: 
- {list};

# Vì sao chính họ:
- ngày làm việc hơn 50%;
- đã làm việc trong 30 ngày gần nhất;

§ plugin.team_author.recommendations.dismissed.title: Đã nghỉ {count}
§ plugin.team_author.recommendations.dismissed.description
hoặc đã làm việc trong khoảng thời gian ngắn.

# Thành phần:
- {list};

# Vì sao chính họ:
- đã làm việc với nhịp bình thường (có vẻ đây là kho chính của họ);
- trong tháng gần nhất không có một commit nào;
- nghỉ phép thường 14 ngày (sự vắng mặt của họ không giống nghỉ phép);

§ plugin.team_author.recommendations.staff.title: Đang hỗ trợ {count}
§ plugin.team_author.recommendations.staff.description
Những người thuộc chuyên môn khác đã tạo commit nào đó.

# Thành phần: 
- {list};

# Vì sao chính họ:
- đây không phải dự án open-source;
- ngày làm việc dưới 15% tổng số;
- thay đổi gần như cùng những tệp đó;

§ plugin.team_author.recommendations.projectType.openSource.title
Dự án mở

§ plugin.team_author.recommendations.projectType.openSource.description
năm ngày một tuần ở đây không làm việc.

Dự án cũng có thể là đóng, chỉ là nhịp làm việc như vậy thường thấy ở các thư viện mở trên GitHub.

# Phương pháp đánh giá:
- lấy thống kê của tất cả lập trình viên đang hoạt động;
- tính số ngày trung bình có làm việc và không có commit;
- ở thư viện open-source ngày làm việc thường tối đa 15..20%;

# Hệ quả
Đối với các dự án mà công việc không liên tục, nhiều chỉ số không còn ý nghĩa. Vì vậy các chỉ số không có commit, tốc độ và tương tự sẽ bị ẩn.

Thông thường việc đánh giá các dự án như vậy được thực hiện trước khi bắt đầu phát triển phiên bản đóng của mình. Các chỉ số thú vị nhất trong trường hợp này là chi phí có thể và tổng thời gian phát triển.


§ plugin.team_author.recommendations.projectType.easy.title
Tải công việc yếu

§ plugin.team_author.recommendations.projectType.easy.description
quá nhiều ngày không có commit.

Cần hiểu vì sao nhóm không viết mã.

# Phương pháp đánh giá:
- lấy thống kê của tất cả lập trình viên đang hoạt động;
- tính số ngày trung bình có làm việc và không có commit;
- tải được coi là yếu nếu tỷ lệ không có commit từ 5% đến 20%;

# Nguyên nhân có thể:
- thực tế không có nhiệm vụ;
- có nhiệm vụ, nhưng khớp tốt với kiến trúc hiện tại;
- lập trình viên bị họp làm gián đoạn;
- nhóm không làm việc;

# Phương án giải quyết:
- thảo luận vấn đề với nhóm;
- giảm độ chi tiết của nhiệm vụ để trong một ngày có thể làm xong một hoặc hai nhiệm vụ;
- đưa vào họp hàng ngày để kiểm tra tiến độ nhiệm vụ theo trạng thái;
- tổ chức các buổi pair programming để chắc chắn lập trình viên có thể làm nhanh hơn;

§ plugin.team_author.recommendations.manager.title
Hãy đặt hạn chót

§ plugin.team_author.recommendations.manager.description
Mọi nhiệm vụ phải có hạn chót rõ ràng.
 
Điều này giúp không kéo dài việc thực hiện trong nhiều ngày hoặc nhiều tuần.

# Những chỉ số nào nên kiểm tra:
- số ngày cho một nhiệm vụ mà nhân viên bỏ ra;
- số ngày chờ merge PR (trang thống kê PR);

§ plugin.team_author.recommendations.shorTalk.title
Hãy tổ chức họp hàng ngày

§ plugin.team_author.recommendations.shorTalk.description
chúng giúp nắm được tình hình dự án.
 
Đừng kéo dài chúng bằng cách chuyển sang chủ đề khác.

# Nhân viên phải trả lời những câu hỏi nào:
- đã làm gì;
- sẽ làm gì;
- có vấn đề gì không;

# Nên cắt lời độc thoại nếu:
- bắt đầu mô tả chi tiết những tiểu tiết không quan trọng;
- đưa cuộc nói chuyện ra khỏi kế hoạch ban đầu;

# Vì sao điều này quan trọng:
Thường nhân viên không làm gì cả sẽ cố né câu trả lời. Để làm vậy họ kể rất nhiều chi tiết không cần thiết về công việc của mình. Điều này làm người tham dự mất tập trung và kéo dài thời gian trả lời. Tạo cảm giác họ đang bận việc gì đó, trong khi thực tế không có công việc.

§ plugin.team_author.recommendations.ipr.title
Hãy lập kế hoạch đào tạo

§ plugin.team_author.recommendations.ipr.description
cho từng nhân viên.

*Kế hoạch đào tạo cá nhân* là danh sách mục tiêu và nhiệm vụ giúp một người phát triển trong một lĩnh vực nhất định.

# Cách lập kế hoạch:
- lập ma trận năng lực;
- xác định năng lực nào còn ít kiến thức và kinh nghiệm nhất;
- tìm hiểu năng lực nào trong số đó nhân viên quan tâm;
- nghĩ 3..5 mục tiêu trong từng năng lực đó cho một năm rưỡi hoặc một năm;
- mỗi tháng cố gắng làm điều gì đó để đạt một mục tiêu;
- mỗi tháng nhắc lại kế hoạch tổng thể để đạt các mục tiêu đó;

# Người quản lý có cần kế hoạch không?
Có, người quản lý cũng phải lập kế hoạch cho chính mình. Nếu không có cấp trên, người đó phải tự kiểm tra mình.

# Vì sao điều này quan trọng:
- nhân viên trung thành hơn với công ty;
- với cùng số tiền bạn nhận được nhân sự có trình độ cao hơn;

§ plugin.team_author.recommendations.oneToOne.title
Hãy tổ chức 1-1 mỗi tháng

§ plugin.team_author.recommendations.oneToOne.description
điều này giúp phát hiện vấn đề từ sớm.

*One-to-one* là các buổi gặp riêng định kỳ giữa người quản lý và cấp dưới. Trong các buổi như vậy thường bàn mọi điều quan trọng với nhân viên, điều họ lo lắng, và điều họ chỉ có thể chia sẻ riêng với người quản lý.

# Vì sao điều này quan trọng:
- dễ biết nhân viên nào đang quá tải và ai còn thời gian rảnh;
- có thể ngăn nhân viên kiệt sức;
- có thể nhận phản hồi nhanh về các quy trình mà bạn có thể không để ý;
- hình thành quan hệ tin cậy, nhân viên trung thành hơn với công ty;
- động lực và mức độ tham gia của nhân viên tăng;

§ plugin.team_author.recommendations.club.title
Hãy đi quán bar

§ plugin.team_author.recommendations.club.description
một lần mỗi tháng hoặc hai tháng.

Điều này giúp xây dựng giao tiếp không chính thức trong tập thể và gắn kết nhóm, dù cuộc trò chuyện có ngắn.

# Vì sao điều này quan trọng:
- có thể nhận phản hồi nhanh về các quy trình mà bạn có thể không để ý;
- hình thành quan hệ tin cậy, nhân viên trung thành hơn với công ty;
- mức độ tham gia của nhân viên tăng;
`;
