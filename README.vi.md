[繁體中文](README.md) | [简体中文](README.zh-CN.md) | [English](README.en.md) | **Tiếng Việt**

# Công cụ Tam Quốc Chí: Vương Chiến

Trang công cụ cho Tam Quốc Chí: Vương Chiến, gồm hai phần:

- **Chia sẻ & Đội hình**: xuất tướng và chiến pháp bạn đang có (kèm cấp và sao) cùng năm đội hình hiện tại thành
  một dòng chữ để gửi cho bạn bè. Dán vào trang để xem người khác có gì, xếp đội ra sao, hoặc tự xếp đội rồi gửi liên kết.
- **Dữ liệu game**: đồ giám tướng và chiến pháp, tài nguyên và thời gian nâng cấp công trình, kinh nghiệm tướng.

## Cách xuất mã

1. Tải `sg-roster-export.exe` (Windows) ở [Releases](../../releases/latest).
2. Trong giả lập, bật **ADB** và đặt độ phân giải **1600×900 ngang**. Để trò chơi ở bản đồ lớn (hoặc trong thành),
   đóng mọi cửa sổ.
3. Chạy exe, mất khoảng 20 giây (đừng chạm vào giả lập), xong sẽ hiện mã chia sẻ (`SG2…`) và tự sao chép.
4. Mở mục Chia sẻ & Đội hình trên trang, dán mã rồi bấm Tải.

## Chia sẻ & Đội hình

- Xem tướng, chiến pháp đang có: tìm theo tên (chiến pháp tìm được cả theo hiệu quả), lọc theo phe, phẩm chất,
  binh chủng, loại chiến pháp.
- Xếp đội: năm đội, mỗi đội ba tướng, mỗi tướng hai chiến pháp, chọn trận hình (hiện hiệu quả của trận hình và tỷ lệ bị đánh
  của từng vị trí); kéo tướng hoặc chiến pháp để đổi chỗ.
  "Sao chép liên kết đội hình" và "Sao chép dạng chữ" chỉ chia sẻ đội hình, không kèm danh sách của bạn.
- Bấm "Đặt là của tôi" để lưu mã của mình; khi xem đội hình người khác sẽ đánh dấu tướng, chiến pháp bạn chưa có.

## Dữ liệu game

- Đồ giám tướng và chiến pháp: toàn bộ tướng và chiến pháp, tìm và lọc như trên. Thẻ tướng hiện các binh chủng tướng dùng được;
  bản Đế và bản SP có biểu tượng giống trong trò chơi. Bấm vào để xem thuộc tính (ban đầu, tăng mỗi cấp)
  và hiệu quả chiến pháp, tính như trong trò chơi, chỉnh được cấp và sao; bấm vào từ khóa trong mô tả để xem giải thích.
- Công trình: tài nguyên, thời gian và điều kiện (cấp công trình, mùa, đại sự thiên hạ) cho từng cấp của mỗi công trình;
  chọn cấp hiện tại và cấp mục tiêu để tính tổng. Có cả hiệu quả và mục mở khóa của từng cấp, ví dụ giới hạn cấp tướng,
  giới hạn cấp chiến pháp, quân bị, nâng phẩm trang bị và công trình có thể xây của Phủ Sở.
- Kinh nghiệm tướng: kinh nghiệm mỗi cấp, cộng dồn, lãnh quân, và cấp Phủ Sở cần để lên cấp đó.
- Số liệu công trình và kinh nghiệm lấy từ dữ liệu game, chưa tính khoa học, tăng cường hay tăng tốc.

Trang có tiếng Trung phồn thể, giản thể, tiếng Anh và tiếng Việt, tự chọn theo ngôn ngữ trình duyệt; đổi ở góc trên bên phải.

## Riêng tư và an toàn

- Trang không kết nối máy chủ nào; mã được giải trong trình duyệt, mã "của tôi" và đội hình chỉ lưu trong trình duyệt này.
- Công cụ xuất chỉ chụp màn hình và chạm qua ADB: chỉ bấm Tướng, Chiến pháp, Đội hình, các thẻ đội và Quay lại;
  không đọc bộ nhớ, không chặn gói tin, không sửa tệp trò chơi.
- exe chưa được ký số nên Windows có thể cảnh báo "Windows protected your PC": chọn "More info" → "Run anyway".
- Mỗi exe trong Releases đều kèm SHA-256 (tệp `.sha256`); kiểm tra tệp đã tải bằng `certutil -hashfile sg-roster-export.exe SHA256`.

## Giới hạn

- Ngôn ngữ trò chơi: đã thử tiếng Trung giản thể và tiếng Anh; tiếng Trung phồn thể chắc được nhưng chưa thử;
  tiếng Việt, tiếng Hàn chưa hỗ trợ.
- Giả lập: mới thử trên MuMu. Chỉ hỗ trợ 1600×900.
- Khi trò chơi cập nhật thêm tướng, chiến pháp mới, cần chờ dự án này cập nhật mới nhận ra.

Hình ảnh và tên trong trò chơi thuộc về nhà phát hành. Thành phần bên thứ ba: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
