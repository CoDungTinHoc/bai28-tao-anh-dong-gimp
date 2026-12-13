import asyncio
import subprocess
import sys
from pathlib import Path
import edge_tts
from gtts import gTTS
import imageio_ffmpeg

VOICE = "vi-VN-HoaiMyNeural"
OUT_DIR = Path(__file__).resolve().parent.parent / "assets" / "voice"

CLIPS = {
    "welcome": "Chào em! Cô là Dung, sẽ đồng hành cùng em học Bài 28: Tạo ảnh động môn Tin học 11. Hãy xem video hoặc hỏi cô bất kì lúc nào nhé!",

    "ch1": "Ở chương mở đầu, em hãy quan sát biểu tượng vòng tròn xoay và thanh tiến trình: tất cả đều được ghép từ nhiều khung hình tĩnh thay đổi liên tiếp.",
    "ch2": "Nhớ quy tắc Merge Down trong GIMP: chỉ lớp đang hiển thị mà ngay dưới nó có một lớp cũng đang hiển thị thì mới gộp xuống được!",
    "ch3": "Khi xuất GIF, nhớ tích chọn As animation để thành ảnh động, Loop forever để lặp vô hạn, và nhấn Crop nếu lớp ảnh vượt quá khung hình.",
    "ch4": "Ở Nhiệm vụ 1, chỉ cần vẽ 1 nét bo góc Radius 30 rồi kết hợp Duplicate, Flip Vertical, Merge Down và xoay 45 độ, 90 độ là có đủ 8 nét.",
    "ch5": "Ở Nhiệm vụ 2, em hãy tô lần lượt từng nét theo chiều kim đồng hồ trên 8 lớp từ dưới lên, và đừng quên xoá lớp Layer 1 gốc trước khi xuất Waiting chấm gif nhé.",
    "ch6": "Nhớ công thức Luyện tập 2: 5 lớp gồm 1 lớp nền và 4 lớp nội dung tạo ra 3 cặp chuyển tiếp, nhân 5 khung trung gian được 15 khung hoặc 20 khung khi lặp!",

    "faq_0": "GIMP phát ảnh động GIF theo thứ tự từ lớp dưới cùng lên lớp trên cùng, mỗi lớp tương ứng với một khung hình.",
    "faq_1": "Trong Hình 28 chấm 2, chỉ có lớp trên cùng FIG_11_5 là dùng được Merge Down vì lớp này đang hiện và ngay bên dưới nó có lớp FIG_11_7 cũng đang hiện.",
    "faq_2": "Để đặt thời gian cho khung hình, em thêm cụm Xms vào cuối tên lớp, ví dụ 1000ms cho 1 giây, hoặc nhập giá trị Delay khi xuất tệp GIF.",
    "faq_3": "Khi gặp cảnh báo kích thước lớp vượt khung hình ảnh động, em chỉ cần nhấn nút Crop để GIMP tự cắt các lớp cho vừa khung.",
    "faq_4": "Trong Luyện tập 2, 5 lớp gồm 1 lớp nền và 4 lớp nội dung sẽ có 3 cặp chuyển, mỗi cặp 5 khung trung gian nên tạo ra 15 khung; nếu bật chế độ lặp thì thêm 1 cặp quay về đầu thành 20 khung.",
    "faq_5": "Ba phím tắt vàng trong Bài 28: Shift cộng B để tô màu, Shift cộng T để mở Unified Transform xoay lớp, và phím U để chọn Fuzzy Select.",

    "tip_theory": "Ở mục Lý thuyết, em hãy thử bấm vào các câu hỏi tương tác ở Hình 28 chấm 2 và nhập thử Delay cho Hình 28 chấm 4 nhé!",
    "tip_practice": "Chào mừng em tới 4 tình huống thực hành! Em có thể thử Merge Down, chạy thử Playback khung hình và tự dựng ảnh động Waiting chấm gif ngay tại đây.",
    "tip_games": "Cùng ôn tập kiến thức Bài 28 qua 5 thử thách: Trắc nghiệm, Tự luận tình huống, Nối ô, Ô chữ ANHDONG và Lật hình trí nhớ nhé!"
}


async def gen_all():
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    edge_cnt = 0
    gtts_cnt = 0
    for key, text in CLIPS.items():
        out_path = OUT_DIR / f"{key}.mp3"
        if out_path.exists() and out_path.stat().st_size > 500:
            edge_cnt += 1
            print(f"CACHED {key}.mp3", flush=True)
            continue
        success = False
        for attempt in range(4):
            try:
                comm = edge_tts.Communicate(text, VOICE, rate="+4%")
                await comm.save(str(out_path))
                if out_path.exists() and out_path.stat().st_size > 500:
                    success = True
                    edge_cnt += 1
                    print(f"OK {key}.mp3 ({out_path.stat().st_size}B)", flush=True)
                    break
            except Exception as exc:
                wait_s = 3.0 * (attempt + 1)
                print(f"Retry {attempt + 1}/4 for {key}: {exc}", flush=True)
                await asyncio.sleep(wait_s)
        if not success:
            gtts_cnt += 1
            raw_mp3 = OUT_DIR / f"_raw_{key}.mp3"
            gTTS(text, lang="vi").save(str(raw_mp3))
            subprocess.run(
                [
                    ffmpeg_exe, "-y", "-i", str(raw_mp3),
                    "-filter:a", "asetrate=44100*1.12,aresample=44100,atempo=0.98",
                    "-b:a", "96k", str(out_path)
                ],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                check=True
            )
            raw_mp3.unlink(missing_ok=True)
            print(f"GTTS_FEMALE {key}.mp3 ({out_path.stat().st_size}B)", flush=True)
        await asyncio.sleep(1.5)
    print(f"DONE_VOICES: EDGE_FEMALE={edge_cnt} GTTS_FEMALE={gtts_cnt}", flush=True)


if __name__ == "__main__":
    asyncio.run(gen_all())
