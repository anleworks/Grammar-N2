# N2 Bunpou Studio

Ứng dụng học và luyện ngữ pháp JLPT N2 với 139 cấu trúc, thẻ học, luyện tập chuyên sâu, đề thi thử và thống kê tiến độ.

## Local AI

Phiên bản này dùng Ollama + Qwen2.5 7B chạy trực tiếp trên máy tính. Không cần Gemini API key hoặc dịch vụ AI trả phí theo lượt.

Bắt đầu nhanh: xem [`README_SETUP_AI_VI.md`](README_SETUP_AI_VI.md).

### Thi thử JLPT N2 rút gọn bằng AI
Xem `README_SETUP_AI_VI.md` để biết cấu trúc 18 câu, thời lượng 30–45 phút, nguồn tham khảo chính thức, phần nghe bằng Speech Synthesis và cách quản lý lịch sử.


### Kiểm định chất lượng câu hỏi AI
- Bộ kiểm định dùng chung nằm trong `grammar-quality.js` và được áp dụng cho câu hỏi đơn, luyện tập theo chuyên đề, đề ngữ pháp AI và đề thi thử rút gọn.
- `文の文法1`: yêu cầu đúng một chỗ trống, bốn lựa chọn khác nhau, bốn nhãn cấu trúc riêng, đúng một cấu trúc trọng tâm và chỉ số đáp án phải khớp.
- `文の文法2`: kiểm tra ghép đủ bốn mảnh, câu hoàn chỉnh khớp `fullJp`, cấu trúc trọng tâm nằm trong đúng một mảnh và vị trí ★ trùng với mảnh đó.
- `文章の文法`: kiểm tra đủ vị trí trống, lựa chọn không trùng, đoạn đã điền có nội dung tiếng Nhật và khớp toàn đoạn.
- Backend tự thử lại tối đa ba lần khi dữ liệu không qua kiểm định; luyện tập và thi thử có thể chuyển sang ngân hàng Offline khi AI không khả dụng.
- Kiểm tra nhanh bằng `npm test` và `npm run check`.

Các kiểm tra hình thức có thể phát hiện lỗi cấu trúc, chỗ trống, lựa chọn trùng, trợ từ lặp rõ ràng và câu đã ghép không khớp. Sắc thái/ngữ nghĩa và tính tự nhiên vẫn phụ thuộc vào chất lượng Qwen2.5:7b cùng dữ liệu meaning/formation/nuance của từng mẫu; nên rà soát thủ công câu mới trước khi đưa vào tài liệu giảng dạy.
