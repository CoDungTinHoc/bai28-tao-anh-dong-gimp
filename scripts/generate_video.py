import asyncio
import json
import math
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import edge_tts
from gtts import gTTS
import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont

ROOT_DIR = Path(__file__).resolve().parent.parent
OUT_VIDEO = ROOT_DIR / "assets" / "video_bai_28.mp4"
OUT_CHAPTERS_JS = ROOT_DIR / "js" / "video-chapters.js"

WIDTH = 1280
HEIGHT = 720
FPS = 20
VOICE = "vi-VN-HoaiMyNeural"

FONT_BOLD = "C:/Windows/Fonts/segoeuib.ttf"
FONT_REG = "C:/Windows/Fonts/segoeui.ttf"
FONT_MONO = "C:/Windows/Fonts/consola.ttf"

CHAPTERS = [
    {
        "id": "ch1",
        "title": "1. Giới thiệu & Mục tiêu Bài 28",
        "summary": "Mục tiêu tạo ảnh động từ mô hình lớp ảnh, câu hỏi khởi động và Hoạt động 1.",
        "segments": [
            "Chào mừng các em đến với bài giảng Tin học 11 cùng cô Dung, Bài 28: Tạo ảnh động trong phần mềm GIMP.",
            "Sau bài học này, các em sẽ thực hiện thành thạo các thao tác tạo ảnh động từ mô hình lớp ảnh.",
            "Trong Hoạt động 1, những biểu tượng quen thuộc khi cài phần mềm như vòng tròn quay, đồng hồ cát hay thanh tiến trình đều gồm nhiều hình ảnh tĩnh thay đổi liên tiếp theo thời gian."
        ]
    },
    {
        "id": "ch2",
        "title": "2. Các thao tác xử lí trên lớp ảnh",
        "summary": "Open as Layers, Khoá lớp 3 thuộc tính (Hình 28.1), Gom cụm dây xích và Merge Down (Hình 28.2).",
        "segments": [
            "Trong GIMP, ảnh động GIF hiển thị tuần tự từ lớp dưới cùng lên trên cùng, mỗi lớp ảnh ứng với một khung hình.",
            "Ta mở nhiều tệp làm lớp ảnh qua File rồi Open as Layers, dùng biểu tượng khoá ở Hình 28.1 để khoá điểm ảnh, vị trí kích thước hoặc kênh Alpha, và bấm biểu tượng dây xích để gom cụm nhiều lớp.",
            "Với câu hỏi Hình 28.2, chỉ có lớp trên cùng FIG_11_5 là gộp xuống bằng lệnh Merge Down được, vì lớp này đang hiển thị và ngay bên dưới có lớp FIG_11_7 cũng đang hiển thị."
        ]
    },
    {
        "id": "ch3",
        "title": "3. Thiết lập ảnh động & Xuất GIF",
        "summary": "Playback, đặt (Xms) trong tên lớp, Export GIF (Hình 28.3), Crop và hiệu ứng Blend (Hình 28.4).",
        "segments": [
            "Để đặt thời gian xuất hiện riêng cho từng khung hình, em thêm cụm Xms vào cuối tên lớp, ví dụ 1000ms cho 1 giây, và xem trước qua Filters, Animation, Playback.",
            "Khi xuất tệp qua File, Export As với đuôi gif, em nhớ tích chọn As animation, Loop forever nếu muốn lặp vô hạn, và nhập mili giây mặc định vào ô Delay ở Hình 28.3.",
            "Nếu có lớp vượt kích thước khung hình, hãy bấm nút Crop để cắt vừa khung. Ngoài ra hiệu ứng Blend cần ít nhất 3 lớp và với Hình 28.4 khi Delay bằng 2000 thì các khung chưa ghi thời gian sẽ hiện 2 giây."
        ]
    },
    {
        "id": "ch4",
        "title": "4. Thực hành NV1: Vẽ hình tròn 8 nét",
        "summary": "13 bước tạo 8 nét đồng tâm: nền 500x500, Rectangle Select Radius 30, Flip Vertical, Unified Transform 45° và 90°.",
        "segments": [
            "Ở Nhiệm vụ 1, ta tạo ảnh mới 500 nhân 500 nền trắng, thêm lớp Layer 1, đặt màu nổi xám nhạt dcdcdc và màu nền xám đậm 7f7f7f.",
            "Dùng Rectangle Select tích Rounded corners đặt Radius 30, Position 235 và 0, Size 30 và 90 để vẽ nét trên cùng, rồi nhấn Shift B tô màu nổi.",
            "Tiếp theo nhân bản Layer 1, lật dọc Flip Vertical rồi Merge Down để có hai nét đối xứng; sau đó nhân bản và dùng Unified Transform Shift T xoay 45 độ rồi 90 độ là thu được đủ 8 nét."
        ]
    },
    {
        "id": "ch5",
        "title": "5. Thực hành NV2: Tạo ảnh động Waiting.gif",
        "summary": "Duplicate 8 lớp từ Layer 1, dùng Fuzzy Select (U) và Shift+B tô màu nền lần lượt theo chiều kim đồng hồ, xuất Waiting.gif.",
        "segments": [
            "Ở Nhiệm vụ 2, ta nhân bản Layer 1 rồi dùng công cụ Fuzzy Select phím U chọn nét ở vị trí 12 giờ, nhấn Shift B chọn BG color fill để tô đậm bằng màu nền.",
            "Lặp lại thao tác nhân bản, kéo lên trên cùng, chọn và tô lần lượt từng nét tiếp theo theo chiều kim đồng hồ cho đến khi có đủ 8 lớp ảnh như Hình 28.7.",
            "Cuối cùng xoá lớp Layer 1 thừa, chọn File, Export As xuất ra tệp Waiting chấm gif và kiểm tra chuyển động bằng lệnh Playback."
        ]
    },
    {
        "id": "ch6",
        "title": "6. Tổng kết, Luyện tập & Vận dụng",
        "summary": "Giải nhanh Luyện tập 1, Luyện tập 2 (Blend 5 lớp) và gợi ý Vận dụng quả bóng nảy.",
        "segments": [
            "Giải nhanh Luyện tập 1: để đổi thời gian khung hình, em có thể sửa cụm Xms trong tên từng lớp hoặc đặt lại giá trị Delay và tích dùng chung khi xuất GIF.",
            "Với Luyện tập 2, ảnh có 5 lớp gồm 1 lớp nền và 4 lớp nội dung tạo thành 3 cặp chuyển tiếp; với 5 khung trung gian mỗi cặp, GIMP tạo ra 15 khung trung gian, hoặc 20 khung nếu bật chế độ lặp.",
            "Ở phần Vận dụng, em hãy vẽ 6 đến 8 lớp biểu diễn quỹ đạo quả bóng nảy xuống mặt đất và bật lên rồi xuất GIF nhé. Chúc các em học tốt!"
        ]
    }
]


def fnt(path, size):
    return ImageFont.truetype(path, size)


FONT_H2 = fnt(FONT_BOLD, 28)
FONT_BODY = fnt(FONT_REG, 21)
FONT_BODY_B = fnt(FONT_BOLD, 21)
FONT_SMALL = fnt(FONT_REG, 18)
FONT_CODE = fnt(FONT_MONO, 19)
FONT_CAP = fnt(FONT_BOLD, 23)


def wrap_text(draw, text, font, max_width):
    words = text.split()
    lines = []
    cur = []
    for w in words:
        trial = " ".join(cur + [w])
        bbox = draw.textbbox((0, 0), trial, font=font)
        if bbox[2] - bbox[0] <= max_width or not cur:
            cur.append(w)
        else:
            lines.append(" ".join(cur))
            cur = [w]
    if cur:
        lines.append(" ".join(cur))
    return lines


def draw_base_frame(chapter_idx, chapter_title, total_progress, sub_text):
    img = Image.new("RGB", (WIDTH, HEIGHT), (20, 27, 32))
    draw = ImageDraw.Draw(img)

    # Top bar
    draw.rectangle([0, 0, WIDTH, 78], fill=(11, 122, 117))
    draw.rounded_rectangle([24, 17, 132, 61], radius=8, fill=(217, 119, 6))
    draw.text((40, 26), "BÀI 28", font=fnt(FONT_BOLD, 22), fill=(255, 255, 255))
    draw.text((152, 16), chapter_title, font=fnt(FONT_BOLD, 26), fill=(255, 255, 255))
    draw.text((152, 47), "Tin học 11 • Cô Dung • Tạo ảnh động trong GIMP", font=fnt(FONT_REG, 16), fill=(218, 244, 242))

    for i in range(len(CHAPTERS)):
        px = WIDTH - 190 + i * 26
        col = (254, 243, 199) if i == chapter_idx else (8, 88, 84)
        draw.ellipse([px, 31, px + 16, 47], fill=col)

    draw.rounded_rectangle([32, 98, WIDTH - 32, HEIGHT - 122], radius=16, fill=(246, 248, 249))

    # Bottom subtitle bar
    draw.rectangle([0, HEIGHT - 106, WIDTH, HEIGHT], fill=(15, 21, 26))
    draw.rectangle([0, HEIGHT - 106, WIDTH, HEIGHT - 100], fill=(42, 54, 64))
    draw.rectangle([0, HEIGHT - 106, int(WIDTH * total_progress), HEIGHT - 100], fill=(20, 184, 166))

    sub_lines = wrap_text(draw, sub_text, FONT_CAP, WIDTH - 100)
    y_sub = HEIGHT - 92 if len(sub_lines) >= 2 else HEIGHT - 74
    for line in sub_lines[:2]:
        bbox = draw.textbbox((0, 0), line, font=FONT_CAP)
        lw = bbox[2] - bbox[0]
        draw.text(((WIDTH - lw) // 2, y_sub), line, font=FONT_CAP, fill=(248, 250, 252))
        y_sub += 35

    return img, draw


def draw_spinner(draw, cx, cy, r_inner, r_outer, active_idx, count=8, dark_col=(100, 116, 139), light_col=(210, 218, 226)):
    for i in range(count):
        ang = -math.pi / 2 + i * (2 * math.pi / count)
        x1 = cx + math.cos(ang) * r_inner
        y1 = cy + math.sin(ang) * r_inner
        x2 = cx + math.cos(ang) * r_outer
        y2 = cy + math.sin(ang) * r_outer
        col = dark_col if i == active_idx else light_col
        draw.line([(x1, y1), (x2, y2)], fill=col, width=14)


def render_chapter_visual(img, draw, ch_idx, p):
    if ch_idx == 0:
        draw.text((64, 124), "Mục tiêu & Hoạt động 1: Biểu tượng chuyển động", font=FONT_H2, fill=(7, 89, 85))
        draw.rounded_rectangle([64, 185, 650, 325], radius=12, fill=(230, 244, 243), outline=(11, 122, 117), width=2)
        draw.text((86, 206), "Mục tiêu cần đạt:", font=FONT_BODY_B, fill=(7, 89, 85))
        draw.text((86, 244), "Thực hiện được các thao tác tạo ảnh động", font=FONT_BODY, fill=(16, 32, 39))
        draw.text((86, 276), "từ mô hình lớp ảnh (Layer) trong GIMP.", font=FONT_BODY, fill=(16, 32, 39))

        draw.rounded_rectangle([64, 355, 650, 535], radius=12, fill=(254, 243, 199), outline=(217, 119, 6), width=2)
        draw.text((86, 376), "Hoạt động 1: Ảnh động chờ tải (Loading)", font=FONT_BODY_B, fill=(146, 64, 14))
        draw.text((86, 414), "• Vòng tròn xoay gồm 8 ảnh vị trí nét đậm khác nhau", font=FONT_SMALL, fill=(16, 32, 39))
        draw.text((86, 448), "• Thanh tiến trình gồm các ảnh độ dài tăng dần", font=FONT_SMALL, fill=(16, 32, 39))
        draw.text((86, 482), "• Hiển thị nối tiếp theo thời gian → cảm giác chuyển động", font=FONT_SMALL, fill=(16, 32, 39))

        # Right live animation demo
        draw.rounded_rectangle([690, 185, 1210, 535], radius=14, fill=(255, 255, 255), outline=(203, 213, 225), width=2)
        draw.text((720, 206), "Minh hoạ ảnh động nhiều khung hình:", font=FONT_BODY_B, fill=(7, 89, 85))
        active = int(p * 16) % 8
        draw_spinner(draw, 835, 355, 42, 76, active, 8, dark_col=(11, 122, 117), light_col=(203, 213, 225))
        draw.text((765, 465), f"Khung #{active + 1}", font=FONT_BODY_B, fill=(7, 89, 85))

        # Progress bar animation
        bar_pct = (p * 2.0) % 1.0
        draw.rounded_rectangle([960, 330, 1175, 368], radius=10, fill=(226, 232, 240))
        draw.rounded_rectangle([960, 330, 960 + int(215 * max(0.12, bar_pct)), 368], radius=10, fill=(217, 119, 6))
        draw.text((988, 388), f"Đang tải {int(bar_pct * 100)}%", font=FONT_SMALL, fill=(51, 65, 85))

    elif ch_idx == 1:
        draw.text((64, 124), "1. Các thao tác xử lí trên lớp ảnh (Hình 28.1 & 28.2)", font=FONT_H2, fill=(7, 89, 85))
        # Left: Hình 28.1 Lock & Link explanation
        ops = [
            ("File → Open as Layers", "Mở nhiều tệp ảnh làm các lớp xếp chồng từ dưới lên."),
            ("Khoá lớp (Lock - Hình 28.1)", "Khoá Điểm ảnh, Vị trí & kích thước, hoặc Kênh Alpha."),
            ("Gom cụm (Biểu tượng dây xích)", "Liên kết nhiều lớp để thao tác di chuyển/xoay cùng lúc."),
            ("Gộp lớp (Merge Down)", "Gộp lớp đang chọn xuống lớp hiển thị ngay bên dưới.")
        ]
        for idx, (t, d) in enumerate(ops):
            y0 = 182 + idx * 92
            hi = int(p * 4) == idx
            draw.rounded_rectangle([64, y0, 690, y0 + 78], radius=10,
                                   fill=(230, 244, 243) if hi else (255, 255, 255),
                                   outline=(11, 122, 117) if hi else (203, 213, 225), width=2)
            draw.text((82, y0 + 11), t, font=FONT_BODY_B, fill=(7, 89, 85))
            draw.text((82, y0 + 42), d, font=FONT_SMALL, fill=(51, 65, 85))

        # Right: Hình 28.2 4-layer panel
        draw.rounded_rectangle([725, 182, 1212, 548], radius=12, fill=(44, 52, 59), outline=(71, 85, 105), width=2)
        draw.text((748, 200), "Hình 28.2: Thử Merge Down lớp nào?", font=FONT_BODY_B, fill=(254, 243, 199))
        h282 = [
            ("1. FIG_11_5.jpg", True, True, "GỘP ĐƯỢC ↓"),
            ("2. FIG_11_7.jpg #1", False, False, "Bị ẩn"),
            ("3. FIG_11_7.jpg", True, False, "Dưới là lớp ẩn"),
            ("4. layer 1", False, False, "Đáy & bị ẩn")
        ]
        for i, (nm, vis, can_merge, note) in enumerate(h282):
            ry = 248 + i * 70
            bg = (23, 73, 79) if can_merge else (35, 42, 48)
            bd = (38, 184, 176) if can_merge else (68, 82, 94)
            draw.rounded_rectangle([748, ry, 1188, ry + 56], radius=8, fill=bg, outline=bd, width=2)
            draw.text((762, ry + 15), ("👁" if vis else "—") + "  " + nm, font=FONT_SMALL, fill=(255, 255, 255))
            draw.text((1038, ry + 16), note, font=fnt(FONT_BOLD, 15), fill=(134, 239, 172) if can_merge else (148, 163, 184))

    elif ch_idx == 2:
        draw.text((64, 124), "2. Thiết lập ảnh động & Xuất tệp GIF (Hình 28.3 & 28.4)", font=FONT_H2, fill=(7, 89, 85))
        # Left: Hình 28.3 Export GIF options
        draw.rounded_rectangle([64, 182, 660, 548], radius=12, fill=(255, 255, 255), outline=(11, 122, 117), width=2)
        draw.text((86, 200), "Hộp thoại Export Image as GIF (Hình 28.3):", font=FONT_BODY_B, fill=(7, 89, 85))
        checks = [
            ("☑ As animation", "Bắt buộc tích chọn để tạo tệp ảnh động"),
            ("☑ Loop forever", "Lặp lại vô hạn (không tích → chạy 1 lần)"),
            ("Delay: [ 2000 ] ms", "Thời gian cho các khung chưa ghi (Xms)"),
            ("Nút Crop (khi cảnh báo)", "Cắt bỏ phần lớp vượt kích thước khung"),
            ("Filters → Animation → Blend", "Tạo khung hình trung gian chuyển mờ dần")
        ]
        for idx, (k, v) in enumerate(checks):
            cy = 246 + idx * 58
            draw.rounded_rectangle([86, cy, 636, cy + 48], radius=8, fill=(241, 245, 249))
            draw.text((100, cy + 12), k, font=fnt(FONT_BOLD, 17), fill=(11, 122, 117))
            draw.text((312, cy + 12), v, font=fnt(FONT_REG, 16), fill=(15, 23, 42))

        # Right: Hình 28.4 Frame Timing Bars
        draw.rounded_rectangle([690, 182, 1212, 548], radius=12, fill=(230, 244, 243), outline=(11, 122, 117), width=2)
        draw.text((712, 200), "Hình 28.4 (khi Delay mặc định = 2000ms):", font=FONT_BODY_B, fill=(7, 89, 85))
        frames = [
            ("Frame 6", "2000 ms (mặc định)"),
            ("Frame 5 (10000ms)", "10000 ms (10 giây)"),
            ("Frame 4", "2000 ms (mặc định)"),
            ("Frame 3 (500ms)", "500 ms (0,5 giây)"),
            ("Frame 2 (1000ms)", "1000 ms (1 giây)"),
            ("Frame 1", "2000 ms (mặc định)")
        ]
        hi_f = int(p * 6) % 6
        for i, (fn, dur) in enumerate(frames):
            fy = 246 + i * 48
            active = (5 - i == hi_f)
            draw.rounded_rectangle([712, fy, 1188, fy + 40], radius=7,
                                   fill=(254, 243, 199) if active else (255, 255, 255),
                                   outline=(217, 119, 6) if active else (186, 212, 210), width=2)
            draw.text((726, fy + 9), fn, font=fnt(FONT_BOLD, 17), fill=(16, 32, 39))
            draw.text((965, fy + 9), dur, font=fnt(FONT_REG, 17), fill=(7, 89, 85))

    elif ch_idx == 3:
        draw.text((64, 124), "3. Thực hành NV1: Vẽ hình tròn bằng 8 nét (Hình 28.5 & 28.6)", font=FONT_H2, fill=(7, 89, 85))
        stage = min(3, int(p * 4))
        steps_nv1 = [
            "Bước 1–6: Khung 500×500 trắng, Layer 1, Rect Radius 30, Position 235,0, Size 30×90 → 1 nét",
            "Bước 7–9: Duplicate → Flip Vertical → Merge Down → 2 nét đối xứng (Hình 28.6b)",
            "Bước 10–12: Duplicate → Unified Transform (Shift+T) xoay 45° → Merge Down → 4 nét",
            "Bước 13: Lặp lại xoay góc 90° → Merge Down → hoàn thiện đủ 8 nét (Hình 28.6d)"
        ]
        for i, s in enumerate(steps_nv1):
            sy = 185 + i * 90
            on = (i == stage)
            draw.rounded_rectangle([64, sy, 760, sy + 76], radius=10,
                                   fill=(230, 244, 243) if on else (255, 255, 255),
                                   outline=(11, 122, 117) if on else (203, 213, 225), width=2)
            draw.text((82, sy + 24), s, font=fnt(FONT_BOLD if on else FONT_REG, 17), fill=(16, 32, 39))

        # Right: Animated progressive construction of 8 dashes
        draw.rounded_rectangle([790, 185, 1212, 545], radius=14, fill=(255, 255, 255), outline=(203, 213, 225), width=2)
        cx, cy = 1001, 355
        if stage == 0:
            indices = [0]
        elif stage == 1:
            indices = [0, 4]
        elif stage == 2:
            indices = [0, 1, 4, 5]
        else:
            indices = list(range(8))
        for i in indices:
            ang = -math.pi / 2 + i * (2 * math.pi / 8)
            x1 = cx + math.cos(ang) * 58
            y1 = cy + math.sin(ang) * 58
            x2 = cx + math.cos(ang) * 102
            y2 = cy + math.sin(ang) * 102
            draw.line([(x1, y1), (x2, y2)], fill=(120, 130, 140), width=16)
        draw.text((905, 495), f"Đang có {len(indices)} / 8 nét", font=FONT_BODY_B, fill=(7, 89, 85))

    elif ch_idx == 4:
        draw.text((64, 124), "3. Thực hành NV2: Tạo ảnh động Waiting.gif (Hình 28.7)", font=FONT_H2, fill=(7, 89, 85))
        active_idx = int(p * 16) % 8
        # Left: 8-frame horizontal filmstrip preview
        draw.text((64, 182), "8 lớp ảnh động xoay tròn theo chiều kim đồng hồ:", font=FONT_BODY_B, fill=(16, 32, 39))
        for f in range(8):
            col_i = f % 4
            row_i = f // 4
            bx = 64 + col_i * 195
            by = 225 + row_i * 155
            hi = (f == active_idx)
            draw.rounded_rectangle([bx, by, bx + 180, by + 140], radius=10,
                                   fill=(230, 244, 243) if hi else (255, 255, 255),
                                   outline=(11, 122, 117) if hi else (203, 213, 225), width=3 if hi else 1)
            draw_spinner(draw, bx + 90, by + 62, 22, 42, f, 8, dark_col=(15, 23, 42), light_col=(205, 213, 222))
            draw.text((bx + 54, by + 112), f"Lớp #{f + 1}", font=fnt(FONT_BOLD, 16), fill=(7, 89, 85))

        # Right: Large live Waiting.gif playback + checklist
        draw.rounded_rectangle([858, 182, 1212, 545], radius=14, fill=(255, 255, 255), outline=(11, 122, 117), width=2)
        draw.text((925, 200), "Xem thử Waiting.gif", font=FONT_BODY_B, fill=(7, 89, 85))
        draw_spinner(draw, 1035, 345, 48, 86, active_idx, 8, dark_col=(15, 23, 42), light_col=(205, 213, 222))
        draw.text((884, 462), "• Fuzzy Select (U) + Shift+B tô nền", font=fnt(FONT_REG, 16), fill=(51, 65, 85))
        draw.text((884, 492), "• Xoá Layer 1 → Export Waiting.gif", font=fnt(FONT_REG, 16), fill=(51, 65, 85))

    else:
        draw.text((64, 124), "Tổng kết: Luyện tập 1, 2 & Vận dụng (Trang 136)", font=FONT_H2, fill=(7, 89, 85))
        cards = [
            ("Luyện tập 1", "Đổi thời gian khung hình: sửa cụm (Xms) ở tên lớp hoặc đặt Delay khi Export GIF."),
            ("Luyện tập 2", "5 lớp (1 nền + 4 nội dung) + Blend 5 khung trung gian → 15 khung (hoặc 20 nếu bật Looped)."),
            ("Vận dụng", "Vẽ nhiều lớp theo quỹ đạo parabol của quả bóng rơi xuống mặt đất và nảy lên rồi xuất GIF.")
        ]
        for i, (tag, txt) in enumerate(cards):
            y0 = 186 + i * 116
            draw.rounded_rectangle([64, y0, 825, y0 + 96], radius=12, fill=(255, 255, 255), outline=(11, 122, 117), width=2)
            draw.rounded_rectangle([82, y0 + 28, 224, y0 + 66], radius=8, fill=(217, 119, 6) if i == 1 else (11, 122, 117))
            draw.text((98, y0 + 35), tag, font=fnt(FONT_BOLD, 17), fill=(255, 255, 255))
            lines = wrap_text(draw, txt, FONT_SMALL, 560)
            ty = y0 + 20 if len(lines) > 1 else y0 + 35
            for ln in lines[:2]:
                draw.text((244, ty), ln, font=FONT_SMALL, fill=(16, 32, 39))
                ty += 28

        # Right: Animated bouncing ball demo
        draw.rounded_rectangle([855, 186, 1212, 535], radius=14, fill=(230, 244, 243), outline=(11, 122, 117), width=2)
        draw.text((905, 206), "Vận dụng: Quả bóng nảy", font=FONT_BODY_B, fill=(7, 89, 85))
        draw.line([(885, 485), (1182, 485)], fill=(51, 65, 85), width=4)
        bounce_t = (p * 3.0) % 1.0
        # Parabolic bounce height
        h_norm = 4.0 * bounce_t * (1.0 - bounce_t)
        cy = int(455 - h_norm * 195)
        squash = 1.18 if h_norm < 0.08 else 1.0
        rx = int(32 * squash)
        ry = int(32 / squash)
        draw.ellipse([1033 - rx, cy - ry, 1033 + rx, cy + ry], fill=(217, 119, 6), outline=(146, 64, 14), width=3)


async def synthesize_segments(cache_dir: Path, ffmpeg_exe: str):
    cache_dir.mkdir(parents=True, exist_ok=True)
    seg_records = []
    edge_cnt = 0
    gtts_cnt = 0
    for ch_idx, ch in enumerate(CHAPTERS):
        for s_idx, text in enumerate(ch["segments"]):
            mp3_path = cache_dir / f"seg_{ch_idx}_{s_idx}.mp3"
            wav_path = cache_dir / f"seg_{ch_idx}_{s_idx}.wav"
            if wav_path.exists() and wav_path.stat().st_size > 1000:
                with wave.open(str(wav_path), "rb") as wf:
                    dur = wf.getnframes() / float(wf.getframerate())
                seg_records.append({"ch_idx": ch_idx, "s_idx": s_idx, "text": text, "wav": wav_path, "duration": dur})
                print(f"CACHED {ch['id']} seg {s_idx}: {dur:.2f}s", flush=True)
                continue

            ok = False
            for attempt in range(4):
                try:
                    comm = edge_tts.Communicate(text, VOICE, rate="+4%")
                    await comm.save(str(mp3_path))
                    if mp3_path.exists() and mp3_path.stat().st_size > 500:
                        ok = True
                        break
                except Exception as exc:
                    wait_s = 3.0 * (attempt + 1)
                    print(f"Retry {attempt + 1}/4 for {ch['id']} seg {s_idx}: {exc}", flush=True)
                    await asyncio.sleep(wait_s)
            if ok:
                edge_cnt += 1
                subprocess.run(
                    [ffmpeg_exe, "-y", "-i", str(mp3_path), "-ar", "44100", "-ac", "1", str(wav_path)],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    check=True
                )
            else:
                gtts_cnt += 1
                print(f"Female-pitched gTTS fallback for {ch['id']} seg {s_idx}", flush=True)
                gTTS(text, lang="vi").save(str(mp3_path))
                subprocess.run(
                    [
                        ffmpeg_exe, "-y", "-i", str(mp3_path),
                        "-filter:a", "asetrate=44100*1.12,aresample=44100,atempo=0.98",
                        "-ar", "44100", "-ac", "1", str(wav_path)
                    ],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    check=True
                )
            with wave.open(str(wav_path), "rb") as wf:
                dur = wf.getnframes() / float(wf.getframerate())
            seg_records.append({
                "ch_idx": ch_idx,
                "s_idx": s_idx,
                "text": text,
                "wav": wav_path,
                "duration": dur
            })
            print(f"Synthesized {ch['id']} seg {s_idx}: {dur:.2f}s", flush=True)
            await asyncio.sleep(2.0)
    print(f"VOICE_SUMMARY: EDGE_FEMALE_OK={edge_cnt} GTTS_FEMALE={gtts_cnt}", flush=True)
    return seg_records


def concat_wavs(seg_records, out_wav: Path):
    with wave.open(str(out_wav), "wb") as out_wf:
        out_wf.setnchannels(1)
        out_wf.setsampwidth(2)
        out_wf.setframerate(44100)
        for rec in seg_records:
            with wave.open(str(rec["wav"]), "rb") as in_wf:
                out_wf.writeframes(in_wf.readframes(in_wf.getnframes()))


def main():
    import shutil
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    OUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)
    cache_dir = ROOT_DIR / "assets" / ".cache_audio"

    seg_records = asyncio.run(synthesize_segments(cache_dir, ffmpeg_exe))
    combined_wav = cache_dir / "lecture_audio.wav"
    concat_wavs(seg_records, combined_wav)

    t_cursor = 0.0
    subtitles_js = []
    chapter_ranges = [{"start": None, "end": 0.0} for _ in CHAPTERS]
    for rec in seg_records:
        start = t_cursor
        end = t_cursor + rec["duration"]
        t_cursor = end
        ci = rec["ch_idx"]
        if chapter_ranges[ci]["start"] is None:
            chapter_ranges[ci]["start"] = start
        chapter_ranges[ci]["end"] = end
        subtitles_js.append({
            "chapterId": CHAPTERS[ci]["id"],
            "start": round(start, 2),
            "end": round(end, 2),
            "text": rec["text"]
        })

    total_duration = t_cursor
    total_frames = int(math.ceil(total_duration * FPS))
    print(f"Total audio duration: {total_duration:.2f}s ({total_frames} frames @ {FPS}fps)", flush=True)

    chapters_js = []
    for idx, ch in enumerate(CHAPTERS):
        chapters_js.append({
            "id": ch["id"],
            "title": ch["title"],
            "summary": ch["summary"],
            "start": round(chapter_ranges[idx]["start"] or 0.0, 2),
            "end": round(chapter_ranges[idx]["end"], 2)
        })

    js_content = (
        "(function () {\n"
        "  'use strict';\n"
        "  window.Bai28 = window.Bai28 || {};\n"
        f"  window.Bai28.VIDEO_DURATION = {round(total_duration, 2)};\n"
        f"  window.Bai28.VIDEO_CHAPTERS = {json.dumps(chapters_js, ensure_ascii=False, indent=2)};\n"
        f"  window.Bai28.VIDEO_SUBTITLES = {json.dumps(subtitles_js, ensure_ascii=False, indent=2)};\n"
        "})();\n"
    )
    OUT_CHAPTERS_JS.write_text(js_content, encoding="utf-8")
    print(f"Wrote {OUT_CHAPTERS_JS}", flush=True)

    cmd = [
        ffmpeg_exe, "-y",
        "-f", "rawvideo",
        "-vcodec", "rawvideo",
        "-pix_fmt", "rgb24",
        "-s", f"{WIDTH}x{HEIGHT}",
        "-r", str(FPS),
        "-i", "-",
        "-i", str(combined_wav),
        "-c:v", "libx264",
        "-preset", "fast",
        "-crf", "23",
        "-pix_fmt", "yuv420p",
        "-c:a", "aac",
        "-b:a", "128k",
        "-shortest",
        "-movflags", "+faststart",
        str(OUT_VIDEO)
    ]

    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    seg_idx = 0
    for f_idx in range(total_frames):
        t = f_idx / float(FPS)
        while seg_idx + 1 < len(subtitles_js) and t >= subtitles_js[seg_idx]["end"]:
            seg_idx += 1
        sub = subtitles_js[seg_idx]
        ch_idx = int(sub["chapterId"].replace("ch", "")) - 1
        ch_start = chapter_ranges[ch_idx]["start"]
        ch_end = max(ch_start + 0.1, chapter_ranges[ch_idx]["end"])
        ch_p = min(1.0, max(0.0, (t - ch_start) / (ch_end - ch_start)))

        img, draw = draw_base_frame(
            ch_idx,
            CHAPTERS[ch_idx]["title"],
            min(1.0, t / max(0.1, total_duration)),
            sub["text"]
        )
        render_chapter_visual(img, draw, ch_idx, ch_p)
        proc.stdin.write(img.tobytes())

    proc.stdin.close()
    stderr_out = proc.stderr.read().decode("utf-8", errors="ignore")
    ret = proc.wait()
    if ret != 0:
        print("FFMPEG ERROR:", stderr_out, file=sys.stderr)
        sys.exit(ret)

    shutil.rmtree(cache_dir, ignore_errors=True)
    print(f"SUCCESS: Generated {OUT_VIDEO} ({OUT_VIDEO.stat().st_size} bytes)", flush=True)


if __name__ == "__main__":
    main()
