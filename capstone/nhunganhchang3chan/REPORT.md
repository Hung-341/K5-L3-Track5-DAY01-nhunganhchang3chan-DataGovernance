# Báo cáo nhóm · Mổ xẻ một sự cố

- **Nhóm:** nhunganhchang3chan
- **Thành viên:** Trần Gia Bảo (Trưởng nhóm, Người trình bày) · Lê Gia Hưng (Steward dữ liệu, Phụ trách rủi ro AI) · Nguyễn Thế Hoàng (Phụ trách quyền riêng tư, Kiểm soát/chi phí)
- **Ca được giao:** Mars Climate Orbiter (NASA, 1999)

Nguồn chính của ca là [hồ sơ Mars Climate Orbiter](../../docs/ho-so-ca/mars-climate-orbiter.md) và [báo cáo điều tra giai đoạn I của NASA](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf), công bố ngày 10/11/1999 và viết tắt **MIB** bên dưới. Các số trang theo bản in của báo cáo.

## Tóm tắt cho lãnh đạo

- **Kết luận** — Qua ca Mars Climate Orbiter, nhóm xác định quyết định còn thiếu là quy tắc buộc đưa sai lệch dữ liệu dẫn đường vào quy trình xử lý chính thức và giao quyền chốt trước khi dùng lại kết quả.
- **Con số đáng chú ý nhất** — Từ tín hiệu đầu tiên đến khi xác định lỗi đơn vị là khoảng **152–181 ngày**, tùy ngày phát hiện ban đầu trong tháng 4/1999.
- **Đề nghị** — Trong kế hoạch khắc phục giả định sau điều tra, đề nghị **Kỹ sư hệ thống nhiệm vụ** ký duyệt phép đối chiếu biến thiên vận tốc với dữ liệu trên tàu trước **19/11/1999** để giữ dữ liệu sai ngoài mô hình điều hướng.

## Dòng thời gian

| Ngày | Sự kiện | Ai thấy hoặc làm (chức danh) | Nguồn |
|---|---|---|---|
| Chậm nhất tháng 4/1999 khi tệp được đưa vào tính quỹ đạo | **Lỗi tồn tại.** Tệp AMD từ phần mềm mặt đất chứa giá trị xung lực khác đơn vị mà hệ thống nhận dự kiến. Báo cáo ghi tệp từng có các lỗi định dạng riêng trong bốn tháng đầu hành trình và chưa được dùng để tính quỹ đạo. Chưa xác định được ngày đầu phần mềm tạo giá trị sai đơn vị. | Kỹ sư phần mềm mặt đất của nhà thầu tạo tệp. | [MIB, 10/11/1999, tr. 16–18](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=16) |
| Tháng 4/1999 | **Có người thấy dấu hiệu.** Trong vòng một tuần sau khi dùng được tệp AMD, phía điều hướng thấy ảnh hưởng của các lần đốt lên quỹ đạo bị ước tính thấp. Các sai lệch trong mùa xuân và mùa hè được trao đổi không chính thức. | Trưởng nhóm điều hướng và Kỹ sư điều hướng MCO. | [MIB, 10/11/1999, tr. 18](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=18), [tr. 22 và 24](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=22) |
| 23/09/1999 | **Mất tàu.** Tín hiệu cuối ghi lúc 09:04:52 UTC khi tàu đi khuất sao Hỏa. Trạm theo dõi không bắt lại được tín hiệu trong khoảng dự kiến. | Nhân viên điều khiển bay. | [MIB, 10/11/1999, tr. 13](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=13), [JPL, thông cáo ngày 23/09](https://www.jpl.nasa.gov/news/nasas-mars-climate-orbiter-believed-to-be-lost/) |
| 29/09/1999 | **Xác định lỗi đơn vị.** Sau cuộc đối chiếu giữa phía điều hướng và kỹ sư tàu ngày 27/09, điều tra xác định tệp gửi lbf·s trong khi đặc tả yêu cầu N·s. JPL công bố kết quả sơ bộ ngày 30/09. | Kỹ sư điều hướng vận hành và Kỹ sư tàu tham gia đối chiếu. | [MIB, 10/11/1999, tr. 14](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=14), [JPL, thông cáo ngày 30/09](https://www.jpl.nasa.gov/news/mars-climate-orbiter-team-finds-likely-cause-of-loss/) |
| 15/10–10/11/1999 | **Xử lý hậu sự cố.** NASA thành lập ban điều tra ngày 15/10. Báo cáo công bố ngày 10/11, với khuyến nghị kiểm tra đơn vị và đối chiếu dữ liệu trao đổi theo đặc tả cho Mars Polar Lander. | Phó quản trị viên phụ trách Khoa học Không gian thành lập ban. Chủ tịch ban điều tra chịu trách nhiệm về báo cáo. | [MIB, bìa và tr. 3](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=1), [tr. 7](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=7), [tr. 15](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=15) |

**Thời gian phát hiện.** Từ tín hiệu đầu tiên trong tháng 4 đến chẩn đoán ngày 29/09 là **152–181 ngày** nếu mốc đầu nằm từ 30/04 đến 01/04. Vì chưa xác định được ngày đưa lỗi vào phần mềm, chỉ có thể nói lỗi đã tồn tại **ít nhất 152 ngày** trước chẩn đoán. Ngày 10/11 dùng làm mốc công bố báo cáo, còn 29/09 là mốc phát hiện lỗi đơn vị. [MIB, tr. 14 và 18](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=14)

## Phần A · Phiếu mổ xẻ

| # | Câu hỏi | Trả lời | Bằng chứng (tệp, ngày, dòng) |
|---|---|---|---|
| 1 | Tóm tắt sự cố trong một câu | Ngày 23/09/1999, tàu Mars Climate Orbiter mất liên lạc trong thao tác vào quỹ đạo sao Hỏa sau khi mô hình điều hướng dùng dữ liệu xung lực sai đơn vị, dù đã có dấu hiệu bất thường từ tháng 4. | Ghi nhận tín hiệu cuối ngày 23/09. Quỹ đạo dựng lại sau sự cố có điểm cận ước tính 57 km, dưới mốc sống sót 80 km dùng trong báo cáo. [MIB, tr. 13–14](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=13), [tr. 18](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=18) |
| 2 | Lỗi gì tồn tại? | Phần mềm mặt đất SM_FORCES ghi xung lực của các lần đốt để giảm động lượng (AMD) theo lbf·s. Đặc tả giao diện phần mềm (SIS) yêu cầu N·s. Hệ thống điều hướng đọc số đã xuất như N·s, nên phần đóng góp tương ứng của các lần đốt bị ước tính thấp hơn khoảng 4,45 lần. Báo cáo nhận thấy SIS chưa được áp dụng đầy đủ trong phát triển và kiểm thử. | Đối chiếu nhánh tính trên tàu và nhánh tính trên mặt đất, yêu cầu đơn vị trong SIS và đánh giá khâu kiểm chứng. [MIB, tr. 16–17](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=16), [tr. 25](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=25) |
| 3 | Ai đã thấy, khi nào? | **Trưởng nhóm điều hướng và Kỹ sư điều hướng MCO** thấy dấu hiệu khi bắt đầu dùng được tệp AMD vào tháng 4/1999. Các chênh lệch trong mùa xuân và hè vẫn được báo không chính thức. Từ 15 đến 23/09, điểm cận dự tính còn 150–170 km rồi xuống khoảng 110 km trước khi vào quỹ đạo. Phương án hiệu chỉnh cuối TCM-5 được bàn miệng và không được thực hiện. | Mốc một tuần sau khi dùng được tệp tháng 4, các lần cập nhật dự tính tháng 9 và hai chức danh phụ trách điều hướng. [MIB, tr. 18–19](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=18), [tr. 13](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=13), [tr. 24](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=24) |
| 4 | Quyết định nào đã không được ra? | **Nhóm xác định quyết định còn thiếu là phê duyệt quy tắc giữ kết quả tính quỹ đạo và mở phiếu bất thường chính thức (ISA) khi dữ liệu AMD vượt ngưỡng sai lệch hoặc thiếu đối chứng, đồng thời giao một chức danh quyền chốt trước khi dùng lại kết quả.** Chuỗi đứt ở bước ra quyết định chính thức. | Báo cáo ghi quy trình ISA đã tồn tại và phía điều hướng dựa vào email khi thấy xung đột dữ liệu. Quy tắc về ngưỡng, tạm giữ kết quả và người chốt là kết luận quản trị của nhóm từ ghi nhận này. [MIB, tr. 22, mục nguyên nhân góp phần số 5](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=22) |
| 5 | Ai giữ quyết định đó, và vì sao? | **Owner · Kỹ sư hệ thống nhiệm vụ (Mission Systems Engineer)**, theo phân quyền nhóm đề xuất. Chức danh này có thể được giao quyền phê duyệt giao diện và xử lý ngoại lệ vì vị trí kết nối hệ thống tàu với phần mềm mặt đất và vận hành điều hướng. | Ban điều tra khuyến nghị bổ nhiệm chức danh này cho nhiệm vụ Mars Polar Lander để nối hệ thống tàu với hệ thống mặt đất và vận hành. Nhóm dùng khuyến nghị làm cơ sở đề xuất quyền cho vai owner. [MIB, tr. 23, phần khuyến nghị](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=23) |
| 6 | Kiểu hỏng và dấu hiệu đo được từ trước? | **Kiểu 2 · Chính sách không ai thực thi.** SIS có chuẩn đơn vị và ISA có quy trình báo lỗi. Đề xuất ghép từng mã sự kiện AMD và so Δv mặt đất với Δv do tàu gửi về, sau khi cùng đơn vị, hệ trục và cửa sổ sự kiện. Mở ISA và giữ nghiệm nếu độ lớn hiệu hai vectơ vượt **giá trị lớn hơn giữa 5% độ lớn Δv tham chiếu và 0,01 mm/s**, hoặc thiếu đối chứng cho một sự kiện cần dùng. Hệ số 4,45 mô tả lỗi đổi đơn vị của cùng một giá trị xung lực. Độ lệch Δv đo được có thể khác do nhiễu, chiếu trục và cách ghép mẫu. | Báo cáo ghi tàu đã truyền Δv để có nguồn đối chiếu và khả năng quan sát từ Doppler bị giới hạn theo đường ngắm. Một số thành viên chưa nắm cách dùng ISA. Ngưỡng 5% với sàn 0,01 mm/s là đề xuất để chạy thử. [MIB, tr. 18](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=18), [tr. 22](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=22), [tr. 24](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=24) |
| 7 | Thiệt hại theo ba loại | **Trực tiếp** — dùng **80 triệu USD** chi phí phát triển tàu làm đại diện cho phần đầu tư vào tàu bị mất. Đây là phần chi phí có số riêng cho Orbiter. Phạm vi này loại tên lửa phóng và 5 triệu USD vận hành mà JPL liệt kê riêng.<br>**Làm lại** — Ước tính **24.000–150.000 USD** cho việc tái dựng quỹ đạo với dữ liệu đã sửa và rà lại giao diện giữa hai hệ thống. Giả định 8–12 người × 40–100 giờ/người × 75–125 USD/giờ. Báo cáo điều tra mô tả công việc thực tế, còn nhân sự, giờ công và đơn giá là giả định bài lab.<br>**Cơ hội bị lỡ** — Mất chuỗi quan sát khí hậu theo mùa bằng thiết bị của Orbiter. Kế hoạch là 687 ngày Trái Đất. Nếu tàu còn hoạt động và hoàn thành 50–100% thời lượng dự kiến thì mất cơ hội thu dữ liệu trong khoảng **344–687 ngày**, làm tròn theo ngày. Giá trị khoa học chưa được định giá bằng USD. Phương án Mars Global Surveyor có thể thay MCO chuyển tiếp liên lạc cho Mars Polar Lander. | **Trực tiếp** [NASA/JPL, Mars Polar Lander & Deep Space 2 Press Kit, tháng 12/1999, tr. 6](https://www.jpl.nasa.gov/news/press_kits/mplds2hq.pdf#page=8).<br>**Làm lại** [NASA, Phase I, 10/11/1999, tr. 14–15](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=14).<br>**Cơ hội** [NASA, Phase I, tr. 11](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=11) và [JPL, kế hoạch quan sát trong 687 ngày, 20/09/1999](https://www.jpl.nasa.gov/news/nasas-mars-climate-orbiter-first-martian-weather-satellite/), [NASA, phương án chuyển tiếp thay thế](https://nssdc.gsfc.nasa.gov/planetary/news/mco_19990923.html). |

**Tổng phạm vi tiền tệ đã lượng hóa:** 80,024–80,150 triệu USD, gồm chi phí phát triển dùng làm đại diện và ước lượng làm lại. Chi phí làm lại chỉ tính hoạt động hậu sự cố, tách khỏi đầu tư phát triển. Cơ hội khoa học báo riêng, vì tài liệu chưa có căn cứ định giá và Mars Global Surveyor có thể đảm nhiệm một phần vai trò chuyển tiếp cho tàu đổ bộ.

## Phần B · Thẻ kiểm soát

Các ngưỡng, chức danh ký và chi phí dưới đây là đề xuất cho bài lab. So sánh theo một năm vận hành có nhiệm vụ tương đương, với thiệt hại trực tiếp 80 triệu USD và xác suất giả định **0,05–0,20%/năm** xảy ra mất tàu do sai đơn vị dữ liệu dẫn đường nếu thiếu cả ba kiểm soát. Mỗi thẻ được so riêng với kịch bản đó. Xác suất tránh mất tàu của từng thẻ bằng xác suất cơ sở × tỷ lệ chặn giả định, nên lợi ích của ba thẻ có thể trùng nhau. Chi phí khởi tạo được tính toàn bộ vào năm đầu. Các ước tính vận hành gồm thời gian kiểm tra, xử lý cảnh báo và tài nguyên tính toán.

### Thẻ 1 · Chặn tệp sai hoặc thiếu đơn vị khi nhập

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Chặn tệp xung lực AMD sai đơn vị khi nhập |
| Đặt ở đâu | Cổng tiếp nhận tệp AMD từ phần mềm mặt đất `SM_FORCES`, trước khi dữ liệu đi vào hệ thống dẫn đường. SIS là đặc tả giao tiếp dùng để kiểm tra. [NASA, Phase I, tr. 16–17](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=16) |
| Ngưỡng hoặc điều kiện | **100%** giá trị xung lực phải mang đơn vị **N·s** do bộ xuất sinh từ trường có kiểu đơn vị. Chặn cả tệp nếu có **≥ 1** giá trị khai sai hoặc thiếu đơn vị, hoặc nếu phiên bản bộ xuất chưa được gắn với phiên bản SIS đã duyệt. |
| Người ký (một chức danh) | **Trưởng nhóm dẫn đường** ký quy tắc tiếp nhận và duyệt phiên bản bộ xuất được phép sử dụng. |
| Tự động thế nào | Cổng tiếp nhận kiểm tra đơn vị, phiên bản và chữ ký của bản kê do bộ xuất tạo. Khi vi phạm, cổng cách ly tệp, mở phiếu sự cố và chỉ cho nhập lại sau khi nguồn gửi bản sửa qua cùng phép kiểm tra. |
| Bằng chứng để lại | Nhật ký tiếp nhận ghi mã tệp, phiên bản SIS và bộ xuất, đơn vị khai báo, số giá trị bị lỗi, quyết định tiếp nhận hoặc cách ly và mã phiếu. |
| Đáng làm không | **Có trong kịch bản giả định.** 5 USD/lần × 100 tệp/năm + 1.000 USD thiết lập = **1.500 USD/năm đầu**. Giả định chặn 40% tình huống mất tàu do sai đơn vị (có thể lọt nếu bộ xuất gắn nhãn sai). Lợi ích kỳ vọng = (0,05–0,20% × 40%) × 80 triệu USD = **16.000–64.000 USD/năm**. |

### Thẻ 2 · Đối chiếu biến thiên vận tốc với dữ liệu tính trên tàu

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Đối chiếu biến thiên vận tốc với dữ liệu tính trên tàu |
| Đặt ở đâu | Bước biến đổi dữ liệu AMD thành biến thiên vận tốc (Δv) để tính quỹ đạo. Tàu cũng tính Δv cho các sự kiện AMD và truyền về Trái Đất. Dùng kết quả đó làm tham chiếu độc lập với phần mềm mặt đất. [NASA, Phase I, tr. 17](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=17) và [tr. 22](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=22) |
| Ngưỡng hoặc điều kiện | Với từng sự kiện AMD, ghép theo mã và khoảng thời gian, rồi đưa hai vectơ Δv về cùng hệ tọa độ và đơn vị mm/s. Giữ nghiệm nếu đến lúc phát hành còn thiếu đối chứng cho **≥ 1** sự kiện AMD đã dùng hoặc độ lớn của hiệu hai vectơ vượt giá trị lớn hơn giữa **5%** độ lớn Δv tham chiếu và **0,01 mm/s**. Ví dụ kiểm thử giả định cùng hướng với Δv mặt đất 1,00 mm/s và Δv từ tàu 4,45 mm/s: độ lớn hiệu 3,45 mm/s, lớn hơn ngưỡng 0,2225 mm/s. |
| Người ký (một chức danh) | **Kỹ sư hệ thống nhiệm vụ** ký nguồn tham chiếu, ngưỡng và điều kiện được dùng lại nghiệm sau khi hệ thống đối chiếu đạt. Kỹ sư trưởng hệ thống mặt đất thực hiện hiệu chỉnh trên dữ liệu thử. |
| Tự động thế nào | Tác vụ đối chiếu chạy hằng tuần và chạy lại khi có dữ liệu sửa, cập nhật nghiệm ngoài lịch hoặc trước khi phát hành nghiệm điều hướng mới. Khi thiếu tham chiếu hoặc vượt ngưỡng, hệ thống giữ nghiệm quỹ đạo ở trạng thái chưa duyệt, mở phiếu ISA (hệ thống theo dõi bất thường) và yêu cầu chạy lại. Ghi nhận trạng thái kiểm tra cho đúng phiên bản nghiệm trước khi dùng vào vận hành. |
| Bằng chứng để lại | Báo cáo so sánh ghi mã sự kiện AMD, hai giá trị và nguồn, sai lệch, ngưỡng, trạng thái nghiệm quỹ đạo, mã ISA và kết quả kiểm tra lại. |
| Đáng làm không | **Có trong kịch bản giả định.** 60 USD/lần × 60 lần/năm (52 lượt định kỳ và 8 lượt ngoài lịch) + 3.000 USD tích hợp = **6.600 USD/năm đầu**. Giả định chặn 50% tình huống mất tàu do sai đơn vị, kể cả trường hợp nhãn hợp lệ nhưng giá trị sai nếu có nguồn so độc lập. Lợi ích kỳ vọng = (0,05–0,20% × 50%) × 80 triệu USD = **20.000–80.000 USD/năm**. |

### Thẻ 3 · Giữ trạng thái sẵn sàng khi quỹ đạo còn bất thường

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Khóa xác nhận sẵn sàng khi quỹ đạo còn bất thường |
| Đặt ở đâu | Trước quyết định đưa tàu vào quỹ đạo sao Hỏa. Báo cáo nêu mức cận điểm tối thiểu dự kiến sống sót là 80 km, và nêu thiếu tiêu chí quyết định chính thức cho phương án hiệu chỉnh TCM-5. [NASA, Phase I, tr. 13](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=13) và [tr. 27](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=27) |
| Ngưỡng hoặc điều kiện | Cần **0** phiếu ISA nghiêm trọng còn mở và **2** nghiệm quỹ đạo tính độc lập. Nghiệm đối chứng dùng dữ liệu AMD độc lập với `SM_FORCES`. Nếu hai dự báo dùng chung nguồn sai hoặc thiếu đối chứng, điều kiện độc lập không đạt. Hai dự báo cận điểm phải chênh **≤ 20 km** và cận dưới của khoảng dự báo 95% ở mỗi nghiệm phải **≥ 100 km**, tức cao hơn mức tối thiểu 20 km. |
| Người ký (một chức danh) | **Quản lý vận hành bay** ký bản ghi quyết định sau khi xem kết quả kiểm tra. |
| Tự động thế nào | Từ 7 ngày trước khi dự kiến vào quỹ đạo, hệ thống kiểm tra hằng ngày và kiểm tra lại khi nghiệm quỹ đạo hoặc phiếu ISA thay đổi. Khi có sai lệch vượt ngưỡng hoặc thiếu dữ liệu, hệ thống tạo hoặc cập nhật phiếu ISA nghiêm trọng, khóa trạng thái sẵn sàng của phương án hiện tại và báo người ký đánh giá phương án dự phòng theo lịch vận hành. |
| Bằng chứng để lại | Bản ghi thời điểm, phiên bản hai nghiệm quỹ đạo, giá trị và khoảng dự báo, mã ISA, lý do khóa hoặc mở khóa và quyết định có chữ ký. |
| Đáng làm không | **Có trong kịch bản giả định.** 300 USD/lần × 10 lần/năm (8 lượt theo lịch từ ngày −7 đến ngày 0 và 2 lượt sau cập nhật) + 4.000 USD tích hợp = **7.000 USD/năm đầu**. Giả định chặn 20% tình huống mất tàu do sai đơn vị vì cần phát hiện đủ sớm và còn phương án xử lý. Lợi ích kỳ vọng = (0,05–0,20% × 20%) × 80 triệu USD = **8.000–32.000 USD/năm**. Biên ở kịch bản thấp là 1.000 USD, nên kết quả nhạy với giả định. |

## Đề xuất của nhóm

**Ưu tiên Thẻ 2, đối chiếu biến thiên vận tốc với dữ liệu tính trên tàu.** Với chi phí **6.600 USD năm đầu**, đây là thẻ có chi phí thấp nhất trong các thẻ có thể phát hiện sai giá trị dù tệp khai đơn vị hợp lệ. Với mẫu thử giả định có kết quả 1,00 và 4,45 mm/s cho cùng một sự kiện, độ lệch khoảng 77,5%, nên sẽ giữ nghiệm và mở ISA theo ngưỡng đề xuất. Thẻ 1 có giá 1.500 USD và bao phủ lỗi ở đơn vị khai báo hoặc phiên bản giao diện. Thẻ 3 có giá 7.000 USD và bảo vệ quyết định vận hành ở điểm muộn hơn. [NASA, Phase I, tr. 17 và 22](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=22)

Trong mô hình, Thẻ 2 hòa vốn khi xác suất mất tàu do lỗi này trước kiểm soát là **0,0165%/năm**, tính bằng 6.600 ÷ (80 triệu × 50%). Với giả định thấp 0,05%, lợi ích kỳ vọng 20.000 USD so với 6.600 USD chi phí năm đầu. Cần thử tỷ lệ ghép cặp và nhiễu thực tế vì hai tham số đó ảnh hưởng khả năng phát hiện và số lần giữ nghiệm.

Các hạn bên dưới là kế hoạch khắc phục giả định sau ngày công bố báo cáo 10/11/1999.

| Việc cần làm | Chủ trì (một chức danh) | Hạn | Ưu tiên |
|---|---|---|---|
| Ghép thử sự kiện AMD giữa tệp mặt đất và dữ liệu trên tàu, chạy lại mẫu sai đơn vị, đo tỷ lệ thiếu cặp và chạy thử tạo ISA. | Kỹ sư trưởng hệ thống mặt đất | 15/11/1999 | Cao |
| Ký nguồn tham chiếu, quy tắc ghép, ngưỡng và điều kiện sử dụng lại nghiệm. | Kỹ sư hệ thống nhiệm vụ | Trước 19/11/1999 | Cao |
| Kiểm thử tiếp nhận tệp thiếu đơn vị, khai lbf·s và có phiên bản SIS hết hiệu lực. | Trưởng nhóm dẫn đường | 22/11/1999 | Vừa |
| Diễn tập một gói Go/No-Go có ISA mức nghiêm trọng chưa đóng và một nghiệm đối chứng không độc lập. | Quản lý vận hành bay | 25/11/1999 | Vừa |
