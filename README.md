# 🎙️ Sophia Speaking & Fluency Studio — Lộ Trình Giao Tiếp Phản Xạ 1-on-1

> Ứng dụng web tĩnh (Zero-Build, 100% Client-Side, GitHub Pages ready) được thiết kế riêng cho học viên **Sophia** cùng **Thầy Mike (Phạm Bá Hồng Sơn)** — chuyển hóa nền tảng **nghe/đọc hiểu tốt** thành **giao tiếp tự nhiên, phản xạ nhanh và tư duy trực tiếp bằng tiếng Anh**.

---

## 🎯 Giải quyết 4 nút thắt của Sophia

1. **Thói quen dịch ngầm Việt → Anh** → Chữa bằng bộ đếm phản xạ 3 giây, sơ đồ ý từ khóa tiếng Anh (`Mermaid.js`) và bài luyện nghĩ ý bật cụm.
2. **"Bí từ" giữa câu** → Chữa bằng **9 bộ Cụm từ & Collocations giao tiếp** (72+ chunks chọn lọc) + **Trợ lý Thoát Bí Từ (phím `R`)** + kỹ thuật *Circumlocution* (nói vòng giữ nhịp).
3. **Khó sắp xếp câu mượt mà** → Chữa bằng **Kiến trúc câu AREA / PREP**, bài tập **Ghép khối mệnh đề (Clause Bricks)**, thang nâng cấp `A2 → B1 → B2`, và **Kiểm tra ngữ pháp & Lỗi dịch Việt–Anh**.
4. **Muốn nhiều thời gian thực hành trực tiếp 1-1** → Chuẩn hóa cấu trúc **15 phút tự khởi động trước buổi + 45 phút nói trực tiếp cùng giáo viên (mục tiêu ≥75% Sophia nói)** kèm bộ đếm tỉ lệ thời gian nói và Sổ Nâng Cấp Diễn Đạt.

---

## 🧩 7 Phân hệ Tương tác

| Phân hệ | Chức năng chính |
| :--- | :--- |
| **1. Lộ trình & Tổng quan** | Lộ trình 8 tuần (16 buổi), Biểu đồ Radar 5 trụ cột (`Chart.js`), Checklist chuẩn bị 15 phút & Tin nhắn phản hồi định hướng. |
| **2. Shadowing Nhịp điệu** | 8 bài thoại có đánh dấu ngắt cụm `/`, nhấn trọng âm, ngữ điệu `↗/↘`, tốc độ `0.75x–1.1x`, lặp A-B từng câu, ghi âm sóng âm, đối chiếu từng từ & trích xuất cụm từ. |
| **3. Cụm từ & Từ điển mở** | 9 chủ đề giao tiếp đời thực + Bài luyện bật cụm từ 5 giây + Từ điển Collocation mở gọi trực tiếp **Free Dictionary API**, **Datamuse API** và **MyMemory**. |
| **4. Kiến trúc câu & Ngữ pháp** | 5 khung câu phản xạ, 6 bài ghép khối mệnh đề có bẫy dịch, 4 thang nâng cấp `A2 → B2`, và phân tích lỗi kết hợp **LanguageTool Open API** + **VN-L1 Interference Guard**. |
| **5. Speaking Lab** | Chủ đề **Kể chuyện (Storytelling)** & **Trình bày quan điểm (Opinion)** kèm sơ đồ tư duy `Mermaid.js`, ghi âm sóng âm, đo tốc độ `WPM`, đếm filler words & nhận diện cụm từ mục tiêu. |
| **6. Phản xạ & Hội thoại 3s** | Vòng quay tình huống ngẫu nhiên đếm ngược 3 giây + 4 kịch bản nhập vai đa lượt có **Plot Twist** bất ngờ giữa cuộc trò chuyện. |
| **7. Sửa lỗi & Buổi học 1-1** | Bộ đếm tỉ lệ thời gian nói (Sophia vs Thầy Mike), ghi chú lỗi & nâng cấp trực tiếp, Quiz ôn lại lỗi cá nhân, copy báo cáo Zalo/Messenger và xuất **Excel `.xlsx`**. |

---

## 🌐 Tài nguyên & Thư viện mã nguồn mở sử dụng

- **Open APIs (CORS-ready, miễn phí, không cần API key):**
  - [Free Dictionary API](https://dictionaryapi.dev/) — Phiên âm IPA, định nghĩa, ví dụ & audio phát âm bản xứ.
  - [Datamuse API](https://www.datamuse.com/api/) — Truy vấn collocations (`rel_jjb`, `lc`), từ đồng nghĩa (`rel_syn`) và từ liên tưởng (`rel_trg`).
  - [LanguageTool Public API](https://languagetool.org/http-api/) — Kiểm tra ngữ pháp, chia thì, giới từ và cấu trúc câu tiếng Anh.
  - [MyMemory Translation API](https://mymemory.translated.net/doc/spec.php) — Hỗ trợ tra cứu song ngữ Việt ↔ Anh tức thì.
- **Open-Source JS & Browser Web APIs:**
  - `Web Speech API` (`speechSynthesis` & `SpeechRecognition`) + `Web Audio API` (`MediaRecorder`, `AnalyserNode`)
  - [Lucide Icons](https://lucide.dev/), [Chart.js](https://www.chartjs.org/), [Mermaid.js](https://mermaid.js.org/), [SheetJS (xlsx)](https://sheetjs.com/), [Canvas Confetti](https://www.kirilv.com/canvas-confetti/)

---

## 🚀 Chạy cục bộ hoặc triển khai GitHub Pages

Ứng dụng hoàn toàn tĩnh (Zero-Build):
```bash
python3 -m http.server 8080
```
Sau đó truy cập `http://localhost:8080` (hoặc bật **GitHub Pages** nhánh `main` thư mục `/ (root)` để dùng trực tiếp mọi lúc).
