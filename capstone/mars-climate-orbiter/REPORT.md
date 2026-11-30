# Báo cáo nhóm · Mars Climate Orbiter

Bản nháp phần Hoàng phụ trách theo [phân công nhóm](../../PHAN-CONG.md#hoàng--quyền-riêng-tư--kiểm-soátchi-phí).

## Phần A · Phiếu mổ xẻ

| # | Câu hỏi | Trả lời | Bằng chứng (tệp, ngày, trang) |
|---|---|---|---|
| 7 | Thiệt hại theo ba loại | **Trực tiếp** — 80 triệu USD chi phí phát triển tàu đã mất. Đây là phần chi phí có số riêng cho Orbiter. Press kit ghi thêm 5 triệu USD vận hành và chưa tính tên lửa phóng.<br>**Làm lại** — Ước tính **24.000–150.000 USD** cho việc tái dựng quỹ đạo với dữ liệu đã sửa và rà lại giao diện giữa hai hệ thống. Giả định 8–12 người × 40–100 giờ/người × 75–125 USD/giờ. Báo cáo điều tra mô tả công việc thực tế, còn nhân sự, giờ công và đơn giá là giả định bài lab.<br>**Cơ hội bị lỡ** — Mất chuỗi quan sát khí hậu theo mùa bằng thiết bị của Orbiter. Kế hoạch là 687 ngày Trái Đất. Nếu tàu còn hoạt động và hoàn thành 50–100% thời lượng dự kiến thì mất cơ hội thu dữ liệu trong khoảng **344–687 ngày**, làm tròn theo ngày. Giá trị khoa học chưa được định giá bằng USD. Mars Global Surveyor được bố trí thay Orbiter làm trạm chuyển tiếp cho Mars Polar Lander. | **Trực tiếp** [NASA/JPL, Mars Polar Lander & Deep Space 2 Press Kit, 30/11/1999, tr. 6](https://www.jpl.nasa.gov/news/press_kits/mplds2hq.pdf).<br>**Làm lại** [NASA, Phase I, 10/11/1999, tr. 14–15](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=14).<br>**Cơ hội** [NASA, Phase I, tr. 11](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=11) và [JPL, kế hoạch quan sát trong 687 ngày, 20/09/1999](https://www.jpl.nasa.gov/news/nasas-mars-climate-orbiter-first-martian-weather-satellite/). |

## Phần B · Thẻ kiểm soát

Các ngưỡng, chức danh ký và chi phí dưới đây là đề xuất cho bài lab. So sánh theo một năm vận hành có nhiệm vụ tương đương, với thiệt hại trực tiếp 80 triệu USD và xác suất giả định **0,05–0,20%/năm** xảy ra mất tàu do sai đơn vị dữ liệu dẫn đường nếu thiếu cả ba kiểm soát. Mỗi thẻ được so riêng với kịch bản đó. Xác suất tránh mất tàu của từng thẻ bằng xác suất cơ sở × tỷ lệ chặn giả định, nên lợi ích của ba thẻ có thể trùng nhau. Chi phí khởi tạo được tính toàn bộ vào năm đầu. Các ước tính vận hành gồm thời gian kiểm tra, xử lý cảnh báo và tài nguyên tính toán.

### Thẻ 1

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Chặn tệp xung lực AMD sai đơn vị khi nhập |
| Đặt ở đâu | Cổng tiếp nhận tệp AMD từ phần mềm mặt đất `SM_FORCES`, trước khi dữ liệu đi vào hệ thống dẫn đường. SIS là đặc tả giao tiếp dùng để kiểm tra. [NASA, Phase I, tr. 16–17](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=16) |
| Ngưỡng hoặc điều kiện | **100%** giá trị xung lực phải mang đơn vị **N·s** do bộ xuất sinh từ trường có kiểu đơn vị. Chặn cả tệp nếu có **≥ 1** giá trị sai hoặc thiếu đơn vị, hoặc nếu phiên bản bộ xuất chưa được gắn với phiên bản SIS đã duyệt. |
| Người ký (một chức danh) | Trưởng nhóm dẫn đường. Ký quy tắc tiếp nhận và duyệt phiên bản bộ xuất được phép sử dụng. |
| Tự động thế nào | Cổng tiếp nhận kiểm tra đơn vị, phiên bản và chữ ký của bản kê do bộ xuất tạo. Khi vi phạm, cổng cách ly tệp, mở phiếu sự cố và chỉ cho nhập lại sau khi nguồn gửi bản sửa qua cùng phép kiểm tra. |
| Bằng chứng để lại | Nhật ký tiếp nhận ghi mã tệp, phiên bản SIS và bộ xuất, đơn vị khai báo, số giá trị bị lỗi, quyết định tiếp nhận hoặc cách ly và mã phiếu. |
| Đáng làm không | **Có trong kịch bản giả định.** 5 USD/lần × 100 tệp/năm + 1.000 USD thiết lập = **1.500 USD/năm đầu**. Giả định chặn 40% tình huống mất tàu do sai đơn vị (có thể lọt nếu bộ xuất gắn nhãn sai). Lợi ích kỳ vọng = (0,05–0,20% × 40%) × 80 triệu USD = **16.000–64.000 USD/năm**. |

### Thẻ 2

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Đối chiếu biến thiên vận tốc với dữ liệu tính trên tàu |
| Đặt ở đâu | Bước biến đổi dữ liệu AMD thành biến thiên vận tốc (Δv) để tính quỹ đạo. Tàu cũng tính Δv cho các sự kiện AMD và truyền về Trái Đất. Dùng kết quả đó làm tham chiếu độc lập với phần mềm mặt đất. [NASA, Phase I, tr. 17](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=17) và [tr. 22](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=22) |
| Ngưỡng hoặc điều kiện | Với từng sự kiện AMD, ghép theo mã và khoảng thời gian, rồi đưa hai vectơ Δv về cùng hệ tọa độ và đơn vị mm/s. Chặn nếu thiếu **≥ 1** sự kiện tham chiếu hoặc độ lớn của hiệu hai vectơ vượt giá trị lớn hơn giữa **5%** độ lớn Δv tham chiếu và **0,01 mm/s**. Ví dụ, nếu hai vectơ cùng hướng nhưng kết quả mặt đất là 1,00 mm/s và tham chiếu là 4,45 mm/s, sai lệch khoảng 77,5%, vượt ngưỡng. |
| Người ký (một chức danh) | Kỹ sư trưởng hệ thống mặt đất. Ký nguồn tham chiếu và ngưỡng, sau khi hiệu chỉnh ngưỡng theo dữ liệu thử. |
| Tự động thế nào | Tác vụ đối chiếu chạy hằng tuần và chạy lại khi có dữ liệu sửa hoặc cập nhật nghiệm ngoài lịch. Khi thiếu tham chiếu hoặc vượt ngưỡng, hệ thống giữ nghiệm quỹ đạo ở trạng thái chưa duyệt, mở phiếu ISA (hệ thống theo dõi bất thường) và yêu cầu chạy lại. |
| Bằng chứng để lại | Báo cáo so sánh ghi mã sự kiện AMD, hai giá trị và nguồn, sai lệch, ngưỡng, trạng thái nghiệm quỹ đạo, mã ISA và kết quả kiểm tra lại. |
| Đáng làm không | **Có trong kịch bản giả định.** 60 USD/lần × 60 lần/năm (52 lượt định kỳ và 8 lượt ngoài lịch) + 3.000 USD tích hợp = **6.600 USD/năm đầu**. Giả định chặn 50% tình huống mất tàu do sai đơn vị, kể cả trường hợp nhãn hợp lệ nhưng giá trị sai nếu có nguồn so độc lập. Lợi ích kỳ vọng = (0,05–0,20% × 50%) × 80 triệu USD = **20.000–80.000 USD/năm**. |

### Thẻ 3

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Khóa xác nhận sẵn sàng khi quỹ đạo còn bất thường |
| Đặt ở đâu | Trước quyết định đưa tàu vào quỹ đạo sao Hỏa. Báo cáo nêu mức cận điểm tối thiểu để tàu có thể sống sót là 80 km và ghi nhận nhóm đã xử lý xung đột dữ liệu qua email. [NASA, Phase I, tr. 13–14](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=13) và [tr. 22](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=22) |
| Ngưỡng hoặc điều kiện | Cần **0** phiếu ISA nghiêm trọng còn mở và **2** nghiệm quỹ đạo tính độc lập. Nghiệm đối chứng dùng nguồn AMD độc lập với `SM_FORCES`. Hai dự báo cận điểm phải chênh **≤ 20 km** và cận dưới của khoảng dự báo 95% ở mỗi nghiệm phải **≥ 100 km**, tức cao hơn mức tối thiểu 20 km. |
| Người ký (một chức danh) | Giám đốc vận hành bay. Ký bản ghi quyết định sau khi xem kết quả kiểm tra. |
| Tự động thế nào | Từ 7 ngày trước khi dự kiến vào quỹ đạo, hệ thống kiểm tra hằng ngày và kiểm tra lại khi nghiệm quỹ đạo hoặc phiếu ISA thay đổi. Khi có sai lệch vượt ngưỡng hoặc thiếu dữ liệu, hệ thống tạo hoặc cập nhật phiếu ISA nghiêm trọng, khóa trạng thái sẵn sàng của phương án hiện tại và báo kích hoạt phương án dự phòng đủ sớm. |
| Bằng chứng để lại | Bản ghi thời điểm, phiên bản hai nghiệm quỹ đạo, giá trị và khoảng dự báo, mã ISA, lý do khóa hoặc mở khóa và quyết định có chữ ký. |
| Đáng làm không | **Có trong kịch bản giả định.** 300 USD/lần × 10 lần/năm (8 lượt theo lịch từ ngày −7 đến ngày 0 và 2 lượt sau cập nhật) + 4.000 USD tích hợp = **7.000 USD/năm đầu**. Giả định chặn 20% tình huống mất tàu do sai đơn vị vì cần phát hiện đủ sớm và còn phương án xử lý. Lợi ích kỳ vọng = (0,05–0,20% × 20%) × 80 triệu USD = **8.000–32.000 USD/năm**. Biên ở kịch bản thấp là 1.000 USD, nên kết quả nhạy với giả định. |
