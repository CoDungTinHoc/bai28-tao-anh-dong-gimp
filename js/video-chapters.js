(function () {
  'use strict';
  window.Bai28 = window.Bai28 || {};
  window.Bai28.VIDEO_DURATION = 158.42;
  window.Bai28.VIDEO_CHAPTERS = [
  {
    "id": "ch1",
    "title": "1. Giới thiệu & Mục tiêu Bài 28",
    "summary": "Mục tiêu tạo ảnh động từ mô hình lớp ảnh, câu hỏi khởi động và Hoạt động 1.",
    "start": 0.0,
    "end": 21.36
  },
  {
    "id": "ch2",
    "title": "2. Các thao tác xử lí trên lớp ảnh",
    "summary": "Open as Layers, Khoá lớp 3 thuộc tính (Hình 28.1), Gom cụm dây xích và Merge Down (Hình 28.2).",
    "start": 21.36,
    "end": 48.57
  },
  {
    "id": "ch3",
    "title": "3. Thiết lập ảnh động & Xuất GIF",
    "summary": "Playback, đặt (Xms) trong tên lớp, Export GIF (Hình 28.3), Crop và hiệu ứng Blend (Hình 28.4).",
    "start": 48.57,
    "end": 82.84
  },
  {
    "id": "ch4",
    "title": "4. Thực hành NV1: Vẽ hình tròn 8 nét",
    "summary": "13 bước tạo 8 nét đồng tâm: nền 500x500, Rectangle Select Radius 30, Flip Vertical, Unified Transform 45° và 90°.",
    "start": 82.84,
    "end": 111.06
  },
  {
    "id": "ch5",
    "title": "5. Thực hành NV2: Tạo ảnh động Waiting.gif",
    "summary": "Duplicate 8 lớp từ Layer 1, dùng Fuzzy Select (U) và Shift+B tô màu nền lần lượt theo chiều kim đồng hồ, xuất Waiting.gif.",
    "start": 111.06,
    "end": 135.06
  },
  {
    "id": "ch6",
    "title": "6. Tổng kết, Luyện tập & Vận dụng",
    "summary": "Giải nhanh Luyện tập 1, Luyện tập 2 (Blend 5 lớp) và gợi ý Vận dụng quả bóng nảy.",
    "start": 135.06,
    "end": 158.42
  }
];
  window.Bai28.VIDEO_SUBTITLES = [
  {
    "chapterId": "ch1",
    "start": 0.0,
    "end": 7.15,
    "text": "Chào mừng các em đến với bài giảng Tin học 11 cùng cô Dung, Bài 28: Tạo ảnh động trong phần mềm GIMP."
  },
  {
    "chapterId": "ch1",
    "start": 7.15,
    "end": 12.74,
    "text": "Sau bài học này, các em sẽ thực hiện thành thạo các thao tác tạo ảnh động từ mô hình lớp ảnh."
  },
  {
    "chapterId": "ch1",
    "start": 12.74,
    "end": 21.36,
    "text": "Trong Hoạt động 1, những biểu tượng quen thuộc khi cài phần mềm như vòng tròn quay, đồng hồ cát hay thanh tiến trình đều gồm nhiều hình ảnh tĩnh thay đổi liên tiếp theo thời gian."
  },
  {
    "chapterId": "ch2",
    "start": 21.36,
    "end": 28.56,
    "text": "Trong GIMP, ảnh động GIF hiển thị tuần tự từ lớp dưới cùng lên trên cùng, mỗi lớp ảnh ứng với một khung hình."
  },
  {
    "chapterId": "ch2",
    "start": 28.56,
    "end": 40.1,
    "text": "Ta mở nhiều tệp làm lớp ảnh qua File rồi Open as Layers, dùng biểu tượng khoá ở Hình 28.1 để khoá điểm ảnh, vị trí kích thước hoặc kênh Alpha, và bấm biểu tượng dây xích để gom cụm nhiều lớp."
  },
  {
    "chapterId": "ch2",
    "start": 40.1,
    "end": 48.57,
    "text": "Với câu hỏi Hình 28.2, chỉ có lớp trên cùng FIG_11_5 là gộp xuống bằng lệnh Merge Down được, vì lớp này đang hiển thị và ngay bên dưới có lớp FIG_11_7 cũng đang hiển thị."
  },
  {
    "chapterId": "ch3",
    "start": 48.57,
    "end": 59.06,
    "text": "Để đặt thời gian xuất hiện riêng cho từng khung hình, em thêm cụm Xms vào cuối tên lớp, ví dụ 1000ms cho 1 giây, và xem trước qua Filters, Animation, Playback."
  },
  {
    "chapterId": "ch3",
    "start": 59.06,
    "end": 70.58,
    "text": "Khi xuất tệp qua File, Export As với đuôi gif, em nhớ tích chọn As animation, Loop forever nếu muốn lặp vô hạn, và nhập mili giây mặc định vào ô Delay ở Hình 28.3."
  },
  {
    "chapterId": "ch3",
    "start": 70.58,
    "end": 82.84,
    "text": "Nếu có lớp vượt kích thước khung hình, hãy bấm nút Crop để cắt vừa khung. Ngoài ra hiệu ứng Blend cần ít nhất 3 lớp và với Hình 28.4 khi Delay bằng 2000 thì các khung chưa ghi thời gian sẽ hiện 2 giây."
  },
  {
    "chapterId": "ch4",
    "start": 82.84,
    "end": 92.49,
    "text": "Ở Nhiệm vụ 1, ta tạo ảnh mới 500 nhân 500 nền trắng, thêm lớp Layer 1, đặt màu nổi xám nhạt dcdcdc và màu nền xám đậm 7f7f7f."
  },
  {
    "chapterId": "ch4",
    "start": 92.49,
    "end": 99.85,
    "text": "Dùng Rectangle Select tích Rounded corners đặt Radius 30, Position 235 và 0, Size 30 và 90 để vẽ nét trên cùng, rồi nhấn Shift B tô màu nổi."
  },
  {
    "chapterId": "ch4",
    "start": 99.85,
    "end": 111.06,
    "text": "Tiếp theo nhân bản Layer 1, lật dọc Flip Vertical rồi Merge Down để có hai nét đối xứng; sau đó nhân bản và dùng Unified Transform Shift T xoay 45 độ rồi 90 độ là thu được đủ 8 nét."
  },
  {
    "chapterId": "ch5",
    "start": 111.06,
    "end": 120.92,
    "text": "Ở Nhiệm vụ 2, ta nhân bản Layer 1 rồi dùng công cụ Fuzzy Select phím U chọn nét ở vị trí 12 giờ, nhấn Shift B chọn BG color fill để tô đậm bằng màu nền."
  },
  {
    "chapterId": "ch5",
    "start": 120.92,
    "end": 127.41,
    "text": "Lặp lại thao tác nhân bản, kéo lên trên cùng, chọn và tô lần lượt từng nét tiếp theo theo chiều kim đồng hồ cho đến khi có đủ 8 lớp ảnh như Hình 28.7."
  },
  {
    "chapterId": "ch5",
    "start": 127.41,
    "end": 135.06,
    "text": "Cuối cùng xoá lớp Layer 1 thừa, chọn File, Export As xuất ra tệp Waiting chấm gif và kiểm tra chuyển động bằng lệnh Playback."
  },
  {
    "chapterId": "ch6",
    "start": 135.06,
    "end": 140.96,
    "text": "Giải nhanh Luyện tập 1: để đổi thời gian khung hình, em có thể sửa cụm Xms trong tên từng lớp hoặc đặt lại giá trị Delay và tích dùng chung khi xuất GIF."
  },
  {
    "chapterId": "ch6",
    "start": 140.96,
    "end": 149.16,
    "text": "Với Luyện tập 2, ảnh có 5 lớp gồm 1 lớp nền và 4 lớp nội dung tạo thành 3 cặp chuyển tiếp; với 5 khung trung gian mỗi cặp, GIMP tạo ra 15 khung trung gian, hoặc 20 khung nếu bật chế độ lặp."
  },
  {
    "chapterId": "ch6",
    "start": 149.16,
    "end": 158.42,
    "text": "Ở phần Vận dụng, em hãy vẽ 6 đến 8 lớp biểu diễn quỹ đạo quả bóng nảy xuống mặt đất và bật lên rồi xuất GIF nhé. Chúc các em học tốt!"
  }
];
})();
