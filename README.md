# Tự Tu Luyện — mod tự chơi cho Vạn Kiếp Tu Tiên

## Cài (một lần)
1. Cấu hình → Mods → gỡ bản `tu_tu_luyen` cài từ tệp (nếu có).
2. Cài mod → dán link rồi bấm **Cài**:
   `https://raw.githubusercontent.com/HaoDH/auto-vankieptutien/main/tu_tu_luyen.zip`
3. Bật mod, tải lại trang, bấm **Bắt đầu** trên bảng Tự Tu Luyện.

## Cập nhật
Cấu hình → Mods → bấm vào Tự Tu Luyện → **Kiểm bản mới**, rồi tải lại trang.

## Phát hành bản mới
Sửa `main.js`, tăng `version` trong `main.js` và `mod.yaml`, chạy `sh build.sh`, commit và push.

## Lưu ý
- Còn đang thử: kế hoạch đấu giá tự động chưa chạy thật trong game.
- Chưa tự câu cá, nên Ao linh ngư chỉ được dùng khi túi đã có cá.
- Tự vào tông môn (bật sẵn, tắt được trên bảng): khi còn Phàm Nhân hoặc Luyện Khí, lấy tông mod Trợ Lý xếp đầu trong 8 năm đường, hoặc tông bạn ghi tên. Vào rồi thì tự lĩnh bổng lộc, xin thăng bậc khi đủ, làm điện nhiệm vụ, đổi công pháp lộ trình cần ở Tàng Kinh Các, bế quan trên linh mạch.
- Trong tông: bái sư khi chưa có thầy, dự đại bỉ khi dự báo thắng, đổi đan và đan phương đang cần ở Bảo khố, Đan phòng.
- Hỏi AI khi khó (tắt sẵn): nhập DeepSeek API key trên bảng. Chỉ hỏi khi hai phương án sát điểm hoặc không chạy thử được, AI chỉ chọn trong các phương án an toàn; bảng hiện số lần gọi, token và tiền ước tính. Key lưu trong trình duyệt ở trang game, mod khác có thể đọc được: dùng key riêng, nạp ít tiền.
- Tự học (bật sẵn): một mạng neural nhỏ học từ kết quả thật sau mỗi lựa chọn và từ ý AI. Chỉ tự quyết khi có ít nhất 300 mẫu và đoán trùng AI từ 70% trong các câu hỏi mới gần đây; thỉnh thoảng vẫn hỏi AI để đối chiếu. Dữ liệu giữ qua các kiếp, nút Xuất dữ liệu học để lưu ra file.
- Nên sao lưu save trước khi để mod tự chạy.
