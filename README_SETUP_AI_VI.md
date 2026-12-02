# N2 Bunpou Studio — Local AI (Ollama)

Phiên bản này thay toàn bộ Gemini API bằng Ollama chạy trên máy cá nhân. Không cần API key, không có quota theo ngày của nhà cung cấp cloud. Tốc độ và số lượng câu hỏi phụ thuộc CPU/GPU/RAM của máy.

## 1. Cấu hình khuyến nghị

- RAM: 16GB
- GPU: NVIDIA có ít nhất 4GB VRAM (Ollama có thể chia tải giữa GPU và RAM nếu model không vừa VRAM)
- Model mặc định: `qwen2.5:7b` (bản quantized mặc định trên Ollama)
- Node.js: 20 trở lên

## 2. Cài Ollama và model

1. Cài Ollama cho Windows: https://ollama.com/download
2. Mở PowerShell:

```powershell
ollama pull qwen2.5:7b
```

3. Kiểm tra model:

```powershell
ollama run qwen2.5:7b
```

Gõ một câu hỏi thử, sau đó gõ `/bye`. Ollama chạy API cục bộ tại `http://127.0.0.1:11434`.

## 3. Cài và chạy N2 Bunpou Studio

Trong thư mục project:

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Mở frontend bằng VS Code Live Server (mặc định `http://127.0.0.1:5500` hoặc `http://localhost:5500`). Backend chạy tại `http://localhost:3000`. Nếu Ollama chưa tự chạy nền, mở terminal khác và chạy `ollama serve`.

Không cần điền API key vào `.env`. Các biến có thể chỉnh:

```env
OLLAMA_URL=http://127.0.0.1:11434
OLLAMA_MODEL=qwen2.5:7b
OLLAMA_TIMEOUT_MS=480000
OLLAMA_NUM_CTX=8192
PORT=3000
```

Nếu Live Server dùng cổng khác, thêm origin đó vào `ALLOWED_ORIGINS` trong `.env` rồi khởi động lại backend.

## 4. Kiểm tra kết nối

Mở `http://localhost:3000/api/health`. Kết quả hợp lệ có `connected: true` và `modelAvailable: true`. Nếu `modelAvailable: false`, chạy `ollama pull qwen2.5:7b`.

## 5. Chức năng AI

- Sinh một câu hỏi theo cấu trúc ngữ pháp đang mở.
- Luyện tập chuyên đề: backend yêu cầu đúng một câu cho mỗi cấu trúc được gửi, xác minh tên và thứ tự; không xáo trộn.
- Đề thi thử AI: 10/20/30 câu, tự chấm và lưu lịch sử trong LocalStorage.
- Hàng đợi backend chỉ xử lý một lượt sinh tại một thời điểm để hạn chế tranh chấp VRAM.

## 6. Tinh chỉnh model

Model mặc định là `qwen2.5:7b`. Hiệu năng phụ thuộc CPU/GPU, RAM/VRAM và thiết lập context. Nếu máy thiếu bộ nhớ, có thể giảm `OLLAMA_NUM_CTX` trong `.env` (ví dụ 4096); nếu đổi model, bảo đảm model đã được `ollama pull` và tên trong `.env` khớp chính xác.

Kiểm tra phân bổ GPU/CPU bằng:

```powershell
ollama ps
```

Ollama hỗ trợ NVIDIA GPU trên Windows; khả năng tăng tốc cụ thể tùy dòng GPU, compute capability và driver. Tài liệu: https://docs.ollama.com/gpu

## 7. Lưu ý về nội dung đề thi

Mock test là đề luyện tập mới do model tạo dựa trên danh mục ngữ pháp N2 có sẵn trong ứng dụng; không phải đề JLPT chính thức, không được bảo đảm tương đương độ khó của đề thật. Nên rà soát câu hỏi/đáp án trước khi dùng như tài liệu giảng dạy.


## Sửa lỗi JSON không hợp lệ khi tạo Smart Practice

Qwen2.5:7b được dùng làm model mặc định. Backend chia nhỏ yêu cầu sinh, kiểm tra đầu ra và yêu cầu model viết lại khi có lỗi:
- Sinh từng câu theo thứ tự để dễ xác định cấu trúc cần dùng và giảm tải bộ nhớ.
- Tự thử lại tối đa 3 lần khi JSON hoặc nội dung không qua kiểm định.
- Chỉ trả kết quả khi mọi câu đều vượt qua các kiểm tra bắt buộc; nếu không, giao diện chuyển sang ngân hàng Offline khi có dữ liệu phù hợp.

Sau khi thay source code, hãy dừng backend cũ bằng Ctrl+C rồi chạy lại `npm run dev`.


## Cập nhật tạo câu hỏi AI theo chuyên đề và dạng JLPT N2
- Bộ tạo AI đọc đồng thời chuyên đề, dạng bài (mixed / 文の文法1 / 文の文法2★ / 文章の文法), số lượng và độ khó đã chọn.
- `mixed` luân phiên Trắc nghiệm và Sắp xếp câu; các dạng còn lại sinh đúng định dạng đã chọn.
- Backend kiểm tra số lượng lựa chọn, tính duy nhất của lựa chọn, cấu trúc dữ liệu và câu hỏi trùng lặp trước khi trả kết quả.
- Câu hỏi được lưu trong Ngân hàng câu hỏi AI; có thể xóa từng câu hoặc xóa toàn bộ.


## Nâng cấp thi thử JLPT N2 rút gọn

- Chọn thời lượng 30, 35, 40 hoặc 45 phút (mặc định 40 phút).
- Đề gồm 18 câu: 4 文字・語彙, 5 文法, 4 読解, 5 聴解.
- AI tham chiếu blueprint dạng câu hỏi và mục tiêu đánh giá N2 trong tài liệu JLPT chính thức; toàn bộ câu hỏi được sáng tác mới, không sao chép nguyên văn.
- Phần 聴解 có lời thoại tiếng Nhật và nút đọc bằng giọng Nhật của trình duyệt (Speech Synthesis); giọng đọc phụ thuộc hệ điều hành/trình duyệt.
- Đồng hồ tự nộp khi hết giờ; kết quả được lưu trong lịch sử, có thể xóa từng lượt hoặc xóa toàn bộ.
- Đây là đề luyện tập rút gọn, không phải bài thi chính thức; điểm không quy đổi trực tiếp sang thang điểm JLPT.

Nguồn cấu trúc tham khảo: JLPT, *Composition of Test Sections and Items* https://www.jlpt.jp/e/guideline/testsections.html ; JLPT, *Official Practice Workbook* https://www.jlpt.jp/e/samples/sampleindex.html ; JLPT N2 *Purposes of Test Items* https://www.jlpt.jp/e/guideline/pdf/n2_e.pdf . Lưu ý bản quyền của tài liệu mẫu: không tái bản các câu hỏi/đoạn văn thuộc quyền bên thứ ba nếu không có sự cho phép.


## 8. Bộ kiểm định chất lượng cho 139 cấu trúc

Backend dùng `grammar-quality.js` làm lớp kiểm tra hình thức chung. Prompt sinh câu cũng nhận đủ `meaning`, `formation`, `nuance` và `commonMistake` của từng grammar card để model kiểm tra cách kết hợp từ, sắc thái, trợ từ, chia thể và ngữ cảnh theo từng mẫu.

- **文の文法1:** đúng một chỗ trống; bốn lựa chọn không trùng; mỗi lựa chọn khai báo `grammarPoint`; bốn cấu trúc phải khác nhau; chỉ một lựa chọn khớp cấu trúc trọng tâm; chỉ số đáp án phải trỏ đúng lựa chọn đó; `fullJp` phải khớp câu sau khi điền.
- **文の文法2:** đủ bốn mảnh, không trùng, ghép lại phải khớp `fullJp`; cấu trúc trọng tâm nằm trọn trong đúng một mảnh; vị trí ★ phải đúng mảnh đó.
- **文章の文法:** kiểm tra ba chỗ trống, bốn lựa chọn khác nhau ở mỗi vị trí và đoạn đã điền không còn marker, có tiếng Nhật hợp lệ.
- **Đề thi thử và luyện tập tổng hợp:** kiểm tra phân bố/type, câu/đoạn/lời thoại bắt buộc, đáp án và câu hỏi trùng gần đây.
- **Tự sửa và dự phòng:** backend thử lại tối đa ba lượt với lỗi kiểm định cụ thể; nếu AI không tạo được câu hợp lệ, giao diện luyện tập hoặc thi thử dùng ngân hàng Offline hiện có.

Kiểm định tự động không thể chứng minh tuyệt đối rằng một câu đúng sắc thái như người bản ngữ hoặc không có một đáp án thứ hai trong mọi ngữ cảnh. Các lỗi hình thức được chặn bằng quy tắc; ngữ nghĩa và độ tự nhiên được hướng dẫn bằng ngữ cảnh riêng của từng mẫu và vẫn nên được người biên soạn rà soát. Kiểm tra nhanh bằng `npm test` và `npm run check`.
