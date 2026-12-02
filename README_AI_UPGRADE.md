# Local AI refactor

Gemini đã được thay bằng Ollama local. Xem `README_SETUP_AI_VI.md` để cài đặt.

Các file chính:
- `server.js`: Ollama provider, health check, question/batch/mock-test endpoints, hàng đợi sinh, kiểm định và tự thử lại tối đa 3 lượt.
- `js/ai-service.js`: frontend service gọi backend local.
- `js/app.js`: sinh câu hỏi đơn và luyện tập theo chuyên đề.
- `js/ai-smart-upgrade.js`: lọc chuyên đề và gloss/furigana.
- `js/ai-mock-exam.js`: tạo đề, chấm điểm, lưu lịch sử, gửi nội dung đã luyện để tránh lặp và dự phòng bằng ngân hàng Offline.
- `grammar-quality.js`: kiểm tra câu Nhật, phương án duy nhất, nhãn ngữ pháp, câu trùng và lỗi hình thức dùng chung.
- `scripts/test-quality.js`: kiểm tra dữ liệu 139 mẫu và các điều kiện chất lượng cơ bản.
- `.env.example`: cấu hình Ollama; không có API key.


## Nâng cấp kiểm định ngữ pháp
- `文の文法1`: đáp án không được tự ghi đè theo suy đoán; chỉ nhận khi đúng một lựa chọn dùng cấu trúc mục tiêu, bốn cấu trúc khác nhau và `answer/correctIndex` khớp.
- `文の文法2`: kiểm tra đủ bốn mảnh, `fullJp`, mẫu ngữ pháp trong một mảnh và vị trí ★.
- `文章の文法`: kiểm tra ba vị trí trống trong đoạn, tính duy nhất của lựa chọn và đoạn văn sau khi điền.
- Đề thi thử và luyện tập tổng hợp được kiểm tra theo loại câu, vị trí đáp án, đoạn văn/lời thoại và nội dung đã luyện gần đây.
- Dùng meaning, formation, nuance và commonMistake từ từng grammar card để hướng dẫn model; không áp một quy tắc ngữ nghĩa duy nhất cho mọi mẫu.
- Chạy `npm test` để kiểm tra 139 cấu trúc và các lỗi phổ biến; chạy `npm run check` để kiểm tra cú pháp JavaScript.


## Bản vá kiểm định cấu trúc có hậu tố trùng nhau
- So sánh `grammarPoint` theo danh tính cấu trúc/alias chính xác, không còn dùng tìm chuỗi con cho nhãn.
- Khi một phương án dùng cấu trúc dài hơn, khác biệt nhưng có chung hậu tố (ví dụ `〜んばかりに` so với `〜ばかりに`), bộ kiểm định đối chiếu nhãn đầy đủ trước khi kết luận trùng mẫu.
- Áp dụng đối chiếu này cho `文の文法1` và các vị trí chọn đáp án trong `文章の文法`; giữ phép tìm cấu trúc trong toàn câu cho các kiểm tra cần thiết.
- Các lần thử lại của batch tăng dần nhiệt độ để giảm khả năng Qwen2.5:7b lặp lại cùng bộ distractor sai.
- Regression test có ví dụ riêng cho `〜ばかりに` / `〜んばかりに`.

## V4 — phủ đủ 139 cấu trúc và chống lỗi render
- Thêm `js/grammar-matcher.js` làm bộ nhận diện dùng chung cho trình duyệt và backend; nhận dạng biến thể, cách viết thay thế, phần tùy chọn, đọc kana và các dạng chia thực tế trong ví dụ.
- Đã chạy đối chiếu toàn bộ 418 câu ví dụ của 139 thẻ; cả 418 câu đều được nhận diện đúng theo `grammar + formation`.
- Thêm chế độ **Tất cả cấu trúc trong bộ lọc (tối đa 139)**. Frontend chia yêu cầu thành batch tối đa 20 câu phù hợp giới hạn của backend.
- Một câu AI hoặc một batch Ollama lỗi không làm hỏng toàn bộ phiên. Câu không đạt kiểm định sẽ chuyển riêng sang ví dụ dự phòng đúng thẻ; batch tiếp theo vẫn tiếp tục.
- Mỗi cấu trúc có bộ dự phòng cho cả `文の文法1`, `文の文法2` và `文章の文法`, ở ba mức basic/intermediate/advanced.
- Bộ kiểm thử bao phủ 139 × 3 dạng × 3 mức độ, dữ liệu 418 ví dụ, các quy tắc đáp án/★ và 30 lượt đề thi thử Offline.
- Chạy kiểm tra bằng `npm run check` và `npm test` trước khi phát hành.

## V5 — khôi phục Furigana khi mở bản dịch
- Khi người học bấm vào câu/đáp án để xem tiếng Việt, Furigana vẫn hiển thị phía trên Kanji kể cả khi tùy chọn Furigana toàn cục đang TẮT; khi đóng phần dịch, thiết lập toàn cục vẫn được giữ nguyên.
- Sửa CSS ruby dùng `display: ruby-text` để trình duyệt giữ đúng bố cục cách đọc nằm phía trên Kanji.
- Backend yêu cầu `sentenceRuby` và `options[].ruby` giữ nguyên chữ gốc, bọc đủ Kanji bằng `<ruby><rt>`, và dùng cách đọc kana. Dữ liệu không hợp lệ sẽ bị từ chối và yêu cầu Ollama tạo lại.
- Câu hoàn chỉnh sau khi chọn đáp án được ghép lại từ câu có furigana và ruby của phương án đúng, không còn rơi furigana ở dòng đáp án.
- Bổ sung kiểm thử cho ruby thiếu, Kanji không được chú giải, text ruby không khớp và hành vi bật Furigana khi mở bản dịch.

## V6 — giữ Furigana cả ở câu hỏi gốc
- Sửa nguồn `promptRuby` của ngân hàng Offline: dựng câu có chỗ trống từ `examples[].rubyHtml`, không còn gán câu chữ thuần `promptJp` vào vùng Furigana.
- Furigana của phần câu nằm trước và sau chỗ trống được giữ nguyên; phần cấu trúc bị ẩn được thay bằng chỗ trống để không tiết lộ đáp án.
- Renderer tự khôi phục Furigana cho câu hỏi cũ/đã lưu từ V4-V5 nếu `promptRuby` chỉ là chữ thuần nhưng `rubyHtml` của câu hoàn chỉnh vẫn có ruby.
- Bổ sung regression test cho đúng ví dụ `2時間も迷った（　）、結局何も買わずに店を出てしまった。` và kiểm tra câu hỏi Furigana khớp với câu gốc ở toàn bộ 139 cấu trúc.
