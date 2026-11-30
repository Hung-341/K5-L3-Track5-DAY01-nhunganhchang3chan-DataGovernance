# Báo cáo nhóm · Mổ xẻ một sự cố

- **Nhóm:** nhunganhchang3chan
- **Thành viên:** Trần Gia Bảo (Trưởng nhóm, Người trình bày) · Lê Gia Hưng (Steward dữ liệu, Phụ trách rủi ro AI) · Nguyễn Thế Hoàng (Phụ trách quyền riêng tư, Kiểm soát/chi phí)
- **Các ca phân tích:** Mars Climate Orbiter (1999), London Whale (2012) và Robodebt (2015–2019).

- [Ca 1 · Mars Climate Orbiter](#ca-1--mars-climate-orbiter)
- [Ca 2 · London Whale](#ca-2--london-whale)
- [Ca 3 · Robodebt](#ca-3--robodebt)

## Ca 1 · Mars Climate Orbiter

Nguồn chính của ca là [hồ sơ Mars Climate Orbiter](../../docs/ho-so-ca/mars-climate-orbiter.md) và [báo cáo điều tra giai đoạn I của NASA](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf), công bố ngày 10/11/1999 và viết tắt **MIB** bên dưới. Các số trang theo bản in của báo cáo.

### Tóm tắt cho lãnh đạo

- **Kết luận** — Qua ca Mars Climate Orbiter, nhóm xác định quyết định còn thiếu là quy tắc buộc đưa sai lệch dữ liệu dẫn đường vào quy trình xử lý chính thức và giao quyền chốt trước khi dùng lại kết quả.
- **Con số đáng chú ý nhất** — Từ tín hiệu đầu tiên đến khi xác định lỗi đơn vị là khoảng **152–181 ngày**, tùy ngày phát hiện ban đầu trong tháng 4/1999.
- **Đề nghị** — Trong kế hoạch khắc phục giả định sau điều tra, đề nghị **Kỹ sư hệ thống nhiệm vụ** ký duyệt phép đối chiếu biến thiên vận tốc với dữ liệu trên tàu trước **19/11/1999** để giữ dữ liệu sai ngoài mô hình điều hướng.

### Dòng thời gian

| Ngày | Sự kiện | Ai thấy hoặc làm (chức danh) | Nguồn |
|---|---|---|---|
| Chậm nhất tháng 4/1999 khi tệp được đưa vào tính quỹ đạo | **Lỗi tồn tại.** Tệp AMD từ phần mềm mặt đất chứa giá trị xung lực khác đơn vị mà hệ thống nhận dự kiến. Báo cáo ghi tệp từng có các lỗi định dạng riêng trong bốn tháng đầu hành trình và chưa được dùng để tính quỹ đạo. Chưa xác định được ngày đầu phần mềm tạo giá trị sai đơn vị. | Kỹ sư phần mềm mặt đất của nhà thầu tạo tệp. | [MIB, 10/11/1999, tr. 16–18](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=16) |
| Tháng 4/1999 | **Có người thấy dấu hiệu.** Trong vòng một tuần sau khi dùng được tệp AMD, phía điều hướng thấy ảnh hưởng của các lần đốt lên quỹ đạo bị ước tính thấp. Các sai lệch trong mùa xuân và mùa hè được trao đổi không chính thức. | Trưởng nhóm điều hướng và Kỹ sư điều hướng MCO. | [MIB, 10/11/1999, tr. 18](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=18), [tr. 22 và 24](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=22) |
| 23/09/1999 | **Mất tàu.** Tín hiệu cuối ghi lúc 09:04:52 UTC khi tàu đi khuất sao Hỏa. Trạm theo dõi không bắt lại được tín hiệu trong khoảng dự kiến. | Nhân viên điều khiển bay. | [MIB, 10/11/1999, tr. 13](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=13), [JPL, thông cáo ngày 23/09](https://www.jpl.nasa.gov/news/nasas-mars-climate-orbiter-believed-to-be-lost/) |
| 29/09/1999 | **Xác định lỗi đơn vị.** Sau cuộc đối chiếu giữa phía điều hướng và kỹ sư tàu ngày 27/09, điều tra xác định tệp gửi lbf·s trong khi đặc tả yêu cầu N·s. JPL công bố kết quả sơ bộ ngày 30/09. | Kỹ sư điều hướng vận hành và Kỹ sư tàu tham gia đối chiếu. | [MIB, 10/11/1999, tr. 14](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=14), [JPL, thông cáo ngày 30/09](https://www.jpl.nasa.gov/news/mars-climate-orbiter-team-finds-likely-cause-of-loss/) |
| 15/10–10/11/1999 | **Xử lý hậu sự cố.** NASA thành lập ban điều tra ngày 15/10. Báo cáo công bố ngày 10/11, với khuyến nghị kiểm tra đơn vị và đối chiếu dữ liệu trao đổi theo đặc tả cho Mars Polar Lander. | Phó quản trị viên phụ trách Khoa học Không gian thành lập ban. Chủ tịch ban điều tra chịu trách nhiệm về báo cáo. | [MIB, bìa và tr. 3](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=1), [tr. 7](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=7), [tr. 15](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=15) |

**Thời gian phát hiện.** Từ tín hiệu đầu tiên trong tháng 4 đến chẩn đoán ngày 29/09 là **152–181 ngày** nếu mốc đầu nằm từ 30/04 đến 01/04. Vì chưa xác định được ngày đưa lỗi vào phần mềm, chỉ có thể nói lỗi đã tồn tại **ít nhất 152 ngày** trước chẩn đoán. Ngày 10/11 dùng làm mốc công bố báo cáo, còn 29/09 là mốc phát hiện lỗi đơn vị. [MIB, tr. 14 và 18](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=14)

### Phần A · Phiếu mổ xẻ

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

### Phần B · Thẻ kiểm soát

Các ngưỡng, chức danh ký và chi phí dưới đây là đề xuất cho bài lab. So sánh theo một năm vận hành có nhiệm vụ tương đương, với thiệt hại trực tiếp 80 triệu USD và xác suất giả định **0,05–0,20%/năm** xảy ra mất tàu do sai đơn vị dữ liệu dẫn đường nếu thiếu cả ba kiểm soát. Mỗi thẻ được so riêng với kịch bản đó. Xác suất tránh mất tàu của từng thẻ bằng xác suất cơ sở × tỷ lệ chặn giả định, nên lợi ích của ba thẻ có thể trùng nhau. Chi phí khởi tạo được tính toàn bộ vào năm đầu. Các ước tính vận hành gồm thời gian kiểm tra, xử lý cảnh báo và tài nguyên tính toán.

#### Thẻ 1 · Chặn tệp sai hoặc thiếu đơn vị khi nhập

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Chặn tệp xung lực AMD sai đơn vị khi nhập |
| Đặt ở đâu | Cổng tiếp nhận tệp AMD từ phần mềm mặt đất `SM_FORCES`, trước khi dữ liệu đi vào hệ thống dẫn đường. SIS là đặc tả giao tiếp dùng để kiểm tra. [NASA, Phase I, tr. 16–17](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=16) |
| Ngưỡng hoặc điều kiện | **100%** giá trị xung lực phải mang đơn vị **N·s** do bộ xuất sinh từ trường có kiểu đơn vị. Chặn cả tệp nếu có **≥ 1** giá trị khai sai hoặc thiếu đơn vị, hoặc nếu phiên bản bộ xuất chưa được gắn với phiên bản SIS đã duyệt. |
| Người ký (một chức danh) | **Trưởng nhóm dẫn đường** ký quy tắc tiếp nhận và duyệt phiên bản bộ xuất được phép sử dụng. |
| Tự động thế nào | Cổng tiếp nhận kiểm tra đơn vị, phiên bản và chữ ký của bản kê do bộ xuất tạo. Khi vi phạm, cổng cách ly tệp, mở phiếu sự cố và chỉ cho nhập lại sau khi nguồn gửi bản sửa qua cùng phép kiểm tra. |
| Bằng chứng để lại | Nhật ký tiếp nhận ghi mã tệp, phiên bản SIS và bộ xuất, đơn vị khai báo, số giá trị bị lỗi, quyết định tiếp nhận hoặc cách ly và mã phiếu. |
| Đáng làm không | **Có trong kịch bản giả định.** 5 USD/lần × 100 tệp/năm + 1.000 USD thiết lập = **1.500 USD/năm đầu**. Giả định chặn 40% tình huống mất tàu do sai đơn vị (có thể lọt nếu bộ xuất gắn nhãn sai). Lợi ích kỳ vọng = (0,05–0,20% × 40%) × 80 triệu USD = **16.000–64.000 USD/năm**. |

#### Thẻ 2 · Đối chiếu biến thiên vận tốc với dữ liệu tính trên tàu

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Đối chiếu biến thiên vận tốc với dữ liệu tính trên tàu |
| Đặt ở đâu | Bước biến đổi dữ liệu AMD thành biến thiên vận tốc (Δv) để tính quỹ đạo. Tàu cũng tính Δv cho các sự kiện AMD và truyền về Trái Đất. Dùng kết quả đó làm tham chiếu độc lập với phần mềm mặt đất. [NASA, Phase I, tr. 17](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=17) và [tr. 22](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=22) |
| Ngưỡng hoặc điều kiện | Với từng sự kiện AMD, ghép theo mã và khoảng thời gian, rồi đưa hai vectơ Δv về cùng hệ tọa độ và đơn vị mm/s. Giữ nghiệm nếu đến lúc phát hành còn thiếu đối chứng cho **≥ 1** sự kiện AMD đã dùng hoặc độ lớn của hiệu hai vectơ vượt giá trị lớn hơn giữa **5%** độ lớn Δv tham chiếu và **0,01 mm/s**. Ví dụ kiểm thử giả định cùng hướng với Δv mặt đất 1,00 mm/s và Δv từ tàu 4,45 mm/s: độ lớn hiệu 3,45 mm/s, lớn hơn ngưỡng 0,2225 mm/s. |
| Người ký (một chức danh) | **Kỹ sư hệ thống nhiệm vụ** ký nguồn tham chiếu, ngưỡng và điều kiện được dùng lại nghiệm sau khi hệ thống đối chiếu đạt. |
| Tự động thế nào | Trước khi đưa vào vận hành, ngưỡng được hiệu chỉnh trên dữ liệu thử. Tác vụ đối chiếu chạy hằng tuần và chạy lại khi có dữ liệu sửa, cập nhật nghiệm ngoài lịch hoặc trước khi phát hành nghiệm điều hướng mới. Khi thiếu tham chiếu hoặc vượt ngưỡng, hệ thống giữ nghiệm quỹ đạo ở trạng thái chưa duyệt, mở phiếu ISA (hệ thống theo dõi bất thường) và yêu cầu chạy lại. Ghi nhận trạng thái kiểm tra cho đúng phiên bản nghiệm trước khi dùng vào vận hành. |
| Bằng chứng để lại | Báo cáo so sánh ghi mã sự kiện AMD, hai giá trị và nguồn, sai lệch, ngưỡng, trạng thái nghiệm quỹ đạo, mã ISA và kết quả kiểm tra lại. |
| Đáng làm không | **Có trong kịch bản giả định.** 60 USD/lần × 60 lần/năm (52 lượt định kỳ và 8 lượt ngoài lịch) + 3.000 USD tích hợp = **6.600 USD/năm đầu**. Giả định chặn 50% tình huống mất tàu do sai đơn vị, kể cả trường hợp nhãn hợp lệ nhưng giá trị sai nếu có nguồn so độc lập. Lợi ích kỳ vọng = (0,05–0,20% × 50%) × 80 triệu USD = **20.000–80.000 USD/năm**. |

#### Thẻ 3 · Giữ trạng thái sẵn sàng khi quỹ đạo còn bất thường

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Khóa xác nhận sẵn sàng khi quỹ đạo còn bất thường |
| Đặt ở đâu | Trước quyết định đưa tàu vào quỹ đạo sao Hỏa. Báo cáo nêu mức cận điểm tối thiểu dự kiến sống sót là 80 km, và nêu thiếu tiêu chí quyết định chính thức cho phương án hiệu chỉnh TCM-5. [NASA, Phase I, tr. 13](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=13) và [tr. 27](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=27) |
| Ngưỡng hoặc điều kiện | Cần **0** phiếu ISA nghiêm trọng còn mở và **2** nghiệm quỹ đạo tính độc lập. Nghiệm đối chứng dùng dữ liệu AMD độc lập với `SM_FORCES`. Nếu hai dự báo dùng chung nguồn sai hoặc thiếu đối chứng, điều kiện độc lập không đạt. Hai dự báo cận điểm phải chênh **≤ 20 km** và cận dưới của khoảng dự báo 95% ở mỗi nghiệm phải **≥ 100 km**, tức cao hơn mức tối thiểu 20 km. |
| Người ký (một chức danh) | **Quản lý vận hành bay** ký bản ghi quyết định sau khi xem kết quả kiểm tra. |
| Tự động thế nào | Từ 7 ngày trước khi dự kiến vào quỹ đạo, hệ thống kiểm tra hằng ngày và kiểm tra lại khi nghiệm quỹ đạo hoặc phiếu ISA thay đổi. Khi có sai lệch vượt ngưỡng hoặc thiếu dữ liệu, hệ thống tạo hoặc cập nhật phiếu ISA nghiêm trọng, khóa trạng thái sẵn sàng của phương án hiện tại và báo người ký đánh giá phương án dự phòng theo lịch vận hành. |
| Bằng chứng để lại | Bản ghi thời điểm, phiên bản hai nghiệm quỹ đạo, giá trị và khoảng dự báo, mã ISA, lý do khóa hoặc mở khóa và quyết định có chữ ký. |
| Đáng làm không | **Có trong kịch bản giả định.** 300 USD/lần × 10 lần/năm (8 lượt theo lịch từ ngày −7 đến ngày 0 và 2 lượt sau cập nhật) + 4.000 USD tích hợp = **7.000 USD/năm đầu**. Giả định chặn 20% tình huống mất tàu do sai đơn vị vì cần phát hiện đủ sớm và còn phương án xử lý. Lợi ích kỳ vọng = (0,05–0,20% × 20%) × 80 triệu USD = **8.000–32.000 USD/năm**. Biên ở kịch bản thấp là 1.000 USD, nên kết quả nhạy với giả định. |

### Đề xuất của nhóm

**Ưu tiên Thẻ 2, đối chiếu biến thiên vận tốc với dữ liệu tính trên tàu.** Với chi phí **6.600 USD năm đầu**, đây là thẻ có chi phí thấp nhất trong các thẻ có thể phát hiện sai giá trị dù tệp khai đơn vị hợp lệ. Với mẫu thử giả định có kết quả 1,00 và 4,45 mm/s cho cùng một sự kiện, độ lệch khoảng 77,5%, nên sẽ giữ nghiệm và mở ISA theo ngưỡng đề xuất. Thẻ 1 có giá 1.500 USD và bao phủ lỗi ở đơn vị khai báo hoặc phiên bản giao diện. Thẻ 3 có giá 7.000 USD và bảo vệ quyết định vận hành ở điểm muộn hơn. [NASA, Phase I, tr. 17 và 22](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=22)

Trong mô hình, Thẻ 2 hòa vốn khi xác suất mất tàu do lỗi này trước kiểm soát là **0,0165%/năm**, tính bằng 6.600 ÷ (80 triệu × 50%). Với giả định thấp 0,05%, lợi ích kỳ vọng 20.000 USD so với 6.600 USD chi phí năm đầu. Cần thử tỷ lệ ghép cặp và nhiễu thực tế vì hai tham số đó ảnh hưởng khả năng phát hiện và số lần giữ nghiệm.

Các hạn bên dưới là kế hoạch khắc phục giả định sau ngày công bố báo cáo 10/11/1999.

| Việc cần làm | Chủ trì (một chức danh) | Hạn | Ưu tiên |
|---|---|---|---|
| Ghép thử sự kiện AMD giữa tệp mặt đất và dữ liệu trên tàu, chạy lại mẫu sai đơn vị, đo tỷ lệ thiếu cặp và chạy thử tạo ISA. | Kỹ sư trưởng hệ thống mặt đất | 15/11/1999 | Cao |
| Ký nguồn tham chiếu, quy tắc ghép, ngưỡng và điều kiện sử dụng lại nghiệm. | Kỹ sư hệ thống nhiệm vụ | Trước 19/11/1999 | Cao |
| Kiểm thử tiếp nhận tệp thiếu đơn vị, khai lbf·s và có phiên bản SIS hết hiệu lực. | Trưởng nhóm dẫn đường | 22/11/1999 | Vừa |
| Diễn tập một gói Go/No-Go có ISA mức nghiêm trọng chưa đóng và một nghiệm đối chứng không độc lập. | Quản lý vận hành bay | 25/11/1999 | Vừa |

## Ca 2 · London Whale

### Tóm tắt cho lãnh đạo

- **Kết luận** — JPMorgan Chase đưa mô hình VaR mới của danh mục tín dụng tổng hợp vào giám sát hạn mức khi các điều kiện kiểm định và tự động hóa dữ liệu còn mở. [PSI, tr. 180–181 và 186][london-psi]
- **Con số đáng chú ý nhất** — Ngày 27/01/2012, mô hình mới cho VaR của CIO thấp hơn 50% so với mô hình cũ, còn khoản lỗ giao dịch lũy kế của danh mục trong năm 2012 là **ít nhất 6,2 tỷ USD**. [PSI, tr. 182 và 94][london-psi]
- **Đề nghị** — Nhóm đề nghị **Giám đốc Rủi ro toàn ngân hàng** ký quy tắc chặn phát hành VaR khi thiếu bằng chứng đáp ứng điều kiện kiểm định trước ngày D+30 của kế hoạch triển khai. [PSI, tr. 180–181][london-psi]

### Dòng thời gian

VaR (*Value at Risk*) là thước đo mức lỗ tiềm tàng theo một kỳ và mức tin cậy xác định, dùng để theo dõi hạn mức. CIO là đơn vị đầu tư của ngân hàng, còn SCP là danh mục tín dụng tổng hợp thuộc CIO. Số trang dưới đây theo bản in báo cáo Tiểu ban Điều tra Thường trực Thượng viện Mỹ (PSI). [Hồ sơ ca trong repo](../../docs/ho-so-ca/london-whale.md) · [PSI, tr. 168 và 182][london-psi]

| Ngày | Sự kiện | Ai thấy hoặc làm (chức danh) | Nguồn (tệp, trang) |
|---|---|---|---|
| 16–20/01/2012 | **Tín hiệu danh mục.** Ngày 16/01, giao dịch của CIO góp phần làm vượt cả hạn mức VaR của CIO lẫn toàn ngân hàng theo phương pháp đang dùng. Ngày 20/01, Giám đốc Rủi ro CIO yêu cầu giải trình nguyên nhân, phương án và hạn xử lý. | Giám đốc Rủi ro CIO | [PSI, tr. 175, chú thích 981–985][london-psi] |
| 25–27/01/2012 | **Đã thấy điều kiện triển khai còn mở.** Khi rà mô hình mới, MRG phát hiện thiếu sót vận hành và toán học, yêu cầu kế hoạch khắc phục. Email 25/01 và 27/01 cho thấy các đầu việc được trao đổi trước ngày cho dùng mô hình. | Chuyên viên kiểm định mô hình thuộc MRG | [PSI, tr. 180, chú thích 1015–1018][london-psi] |
| 30/01/2012, hiệu lực hồi tố 27/01 | **Sai sót của mô hình mới đi vào giám sát chính thức.** Nhóm rủi ro mô hình thông báo cho phép sử dụng. Báo cáo nội bộ năm 2013 của ngân hàng ghi ngày phê duyệt chính thức là 01/02, sau thông báo ngày 30/01. | Chuyên viên quản trị rủi ro mô hình | [PSI, tr. 78, chú thích 494 và tr. 181, chú thích 1023][london-psi] |
| 23/03/2012 | **Quyết định xử lý giao dịch.** Người đứng đầu CIO ra lệnh dừng giao dịch SCP. Các vị thế hiện hữu vẫn có thể phát sinh lỗ. | Giám đốc Đầu tư | [PSI, tr. 85, mục Phones Down và tr. 123][london-psi] |
| 06/04/2012 | Báo chí đưa các giao dịch London Whale ra công chúng. | Phóng viên tài chính | [PSI, tr. 10][london-psi] |
| 10/05/2012 | **Công bố và xử lý mô hình.** Ngân hàng báo khoảng 2 tỷ USD lỗ từ sau 31/03 và cập nhật VaR trong hồ sơ quý. Trong cuộc gọi cùng ngày, lãnh đạo thông báo đã trở lại mô hình VaR cũ. | Tổng giám đốc JPMorgan Chase | [Form 10-Q ngày 10/05][london-10q] · [PSI, tr. 11, 182 và 186][london-psi] |
| 15/03/2013 | Điều trần và công bố báo cáo điều tra về mô hình, thực thi hạn mức và giám sát. | Chủ tịch Tiểu ban Điều tra Thường trực | [Trang điều trần PSI ngày 15/03/2013][london-hearing] |

**Thời gian tính theo ngày lịch.** Từ lần đưa mô hình mới vào vận hành 30/01 đến quyết định dừng giao dịch 23/03 là **53 ngày**, hoặc **56 ngày** nếu dùng ngày hiệu lực hồi tố 27/01. Từ hai điểm bắt đầu đó đến công bố việc đổi lại mô hình 10/05 là **101–104 ngày**. Đây là khoảng đến hai mốc xử lý xác định được. MRG đã nhận ra rủi ro triển khai ngay trước phát hành, còn ngày đầu tiên ngân hàng xác định từng lỗi tính sau phát hành chưa được xác nhận trong các nguồn trên. [PSI, tr. 78, 85, 180–182 và 186][london-psi]

### Phần A · Phiếu mổ xẻ

| # | Câu hỏi | Trả lời | Bằng chứng (tệp, trang, ngày) |
|---|---|---|---|
| 1 | Tóm tắt sự cố trong một câu | Tại JPMorgan Chase năm 2012, mô hình VaR mới được triển khai sớm và cho chỉ số CIO thấp đi mạnh trong lúc danh mục SCP đang chứa các vị thế rủi ro cao. | [PSI, tr. 184, nhận định về việc mô hình và hạn mức ảnh hưởng đến khả năng tăng rủi ro][london-psi]. |
| 2 | Lỗi gì tồn tại? | Dữ liệu được nạp thủ công thiếu kiểm tra chất lượng, bảng tính thay công thức hoặc mã thường xuyên, và một cấu phần chưa được kiểm định, phê duyệt. Lỗi tính cường độ vỡ nợ và ước lượng tương quan làm VaR thấp đi, theo tổng kết sau sự cố. | [PSI, tr. 186, dẫn báo cáo Management Task Force năm 2013 về vận hành, cấu phần chưa duyệt và lỗi tính][london-psi]. |
| 3 | Ai đã thấy, khi nào? | Ngày 20/01, **Giám đốc Rủi ro CIO** nhận các thông báo vượt hạn mức và yêu cầu giải trình. Đến 25/01, **chuyên viên kiểm định mô hình** đã nêu các vấn đề cần khắc phục trong quá trình rà soát. Hai tín hiệu lần lượt liên quan đến mức rủi ro của danh mục và độ sẵn sàng của mô hình mới. | [PSI, tr. 175, email 20/01 trong chú thích 983, và tr. 180, email 25/01 trong chú thích 1015][london-psi]. |
| 4 | Quyết định nào đã không được ra? | **Chưa ai chốt quy tắc giữ phiên bản VaR hiện hành để xét hạn mức SCP cho đến khi các điều kiện kiểm định bắt buộc, trong đó có nguồn nạp tự động, được xác nhận bằng bằng chứng.** | [PSI, tr. 181, email 27/01 và 30/01 trong chú thích 1022–1023 về việc cho triển khai trước khi khép rà soát][london-psi]. |
| 5 | Vai trò nào lẽ ra phải ra quyết định đó? | **Owner · Giám đốc Rủi ro toàn ngân hàng.** Đây là người nhóm đề xuất chịu trách nhiệm về việc dùng kết quả VaR cho quyết định hạn mức toàn ngân hàng, với kết luận kiểm định độc lập làm đầu vào cho phê duyệt. | [PSI, tr. 178, email 23/01 trong chú thích 993 cho thấy Giám đốc Rủi ro toàn ngân hàng có vai trò phê duyệt điều chỉnh hạn mức][london-psi]. |
| 6 | Gần với kiểu hỏng nào và đo gì từ trước? | **Kiểu 2 · Chính sách không ai thực thi.** Theo dõi tỷ lệ điều kiện bắt buộc đã đóng bằng bằng chứng, yêu cầu **100%** trước phát hành. Khi chạy song song trên cùng ảnh chụp danh mục, mức lệch VaR giữa hai mô hình trên **20%** kích hoạt kiểm định lại. Với số liệu ngày 27/01, mức chênh tương đối là (132 − 66) / 132 = 50%. | [PSI, tr. 182, phép so 66 với 132 triệu USD cho dữ liệu ngày 27/01][london-psi] · [Năm kiểu hỏng của lab](../../docs/lab/lab-ngay-1.html). |
| 7 | Thiệt hại theo 3 loại | **Trực tiếp:** ít nhất 6,2 tỷ USD lỗ giao dịch lũy kế SCP năm 2012, là thiệt hại của cả danh mục. **Làm lại, giả định:** 1.200–2.500 giờ tái chạy, đối soát và điều tra × 150–250 USD/giờ = **180.000–625.000 USD**. **Cơ hội bị lỡ, giả định:** 15–40 triệu USD vốn nội bộ có thể bố trí lại × suất sinh lợi 4–6%/năm × 2/12 năm = **100.000–400.000 USD**. Chỉ tổng hợp khi xác minh được ba hạng mục là các dòng chi phí độc lập. | [PSI, tr. 94, bảng lỗ và chú thích 599–603, tr. 92, chú thích 591 về rà từng vị thế, và tr. 64, chú thích 405 về mục đích giải phóng vốn][london-psi]. Mọi tham số nhân sự, vốn, suất sinh lợi và thời lượng là giả định của nhóm. |

### Phần B · Thẻ kiểm soát

Thẻ dùng đơn vị USD. Chi phí, xác suất hằng năm và phần tổn thất có thể tránh là giả định để so sánh, với ngân hàng quy mô tương đương đã có kho vị thế và hệ thống giám sát hạn mức. Các khoảng lợi ích được tính riêng cho từng thẻ vì chúng có thể cùng ngăn một sự cố. Con số 6,2 tỷ USD cung cấp bối cảnh về toàn bộ danh mục. [PSI, tr. 94][london-psi]

#### Thẻ 1 · Cổng phát hành VaR theo điều kiện MRG

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Cổng phát hành VaR theo điều kiện MRG. |
| Đặt ở đâu | Phê duyệt phiên bản mô hình trước khi đưa kết quả vào hệ thống xét hạn mức. |
| Ngưỡng hoặc điều kiện | Duyệt phiên bản mới khi **100%** điều kiện bắt buộc của MRG có bằng chứng đóng và **20 ngày giao dịch liên tiếp** kiểm thử nguồn nạp hoàn tất với **0 lần nhập tay** và **0 lô thiếu**. Phiên bản và hạn mức tương ứng phải được ký cùng gói. |
| Người ký | Giám đốc Rủi ro toàn ngân hàng. |
| Tự động thế nào | Hệ thống triển khai đối chiếu mã phiên bản mô hình, trạng thái từng điều kiện, báo cáo nạp dữ liệu và chữ ký. Thiếu một mục thì chặn chuyển phiên bản, giữ mô hình và hạn mức đang được phê duyệt, đồng thời tạo phiếu ngoại lệ. Khi nguồn của phiên bản hiện hành cũng không đạt, hệ thống giữ các lệnh tăng vị thế để xử lý. |
| Bằng chứng để lại | Mã băm bộ dữ liệu kiểm thử và phiên bản mô hình, kết quả từng điều kiện, 20 nhật ký nạp, lịch sử chữ ký, nhật ký quyết định phát hành và phiếu bị chặn. |
| Đáng làm không | Ước **45.000 USD** thiết lập + **2.000 USD × 12 lần đánh giá/năm** = **69.000 USD năm đầu**, sau đó **24.000 USD/năm**. Với xác suất 8–15%/năm và tổn thất tăng thêm có thể tránh 1–4 triệu USD/sự cố, lợi ích kỳ vọng **80.000–600.000 USD/năm**. Đầu thấp vẫn cao hơn chi phí năm đầu. Căn cứ kiểm soát là việc mô hình được phát hành khi kế hoạch tự động hóa còn mở. [PSI, tr. 181 và 186][london-psi] |

#### Thẻ 2 · Đối chiếu VaR chạy song song

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Đối chiếu VaR chạy song song. |
| Đặt ở đâu | Trong bước tính VaR và theo dõi hằng ngày sau triển khai, với bản chuẩn được quản lý độc lập. |
| Ngưỡng hoặc điều kiện | Giữ đầu ra mới ở trạng thái chưa đủ điều kiện sử dụng khi thiếu một kết quả, tỷ lệ chênh so với số lớn hơn giữa VaR chuẩn và 1 triệu USD **trên 20%** trong một lần chạy, hoặc hai phiên bản phân loại khác nhau về vượt hạn mức tương ứng đã được phê duyệt. |
| Người ký | Giám đốc Kiểm định mô hình. |
| Tự động thế nào | Tính hai VaR cho cùng phiên chốt vị thế, cùng dữ liệu thị trường, kỳ và mức tin cậy. Ghép theo mã ảnh chụp, so chênh lệch, lập phiếu khi vượt ngưỡng và chuyển số liệu chuẩn về bảng giám sát chờ duyệt lại. |
| Bằng chứng để lại | Mã ảnh chụp vị thế và thị trường, tham số, phiên bản hai mô hình, giá trị tính và cấu hình hạn mức, thời điểm cảnh báo, nhật ký chuyển đổi và chữ ký đóng phiếu. |
| Đáng làm không | Ước **80.000 USD** thiết lập + **350 USD × 250 phiên/năm** = **167.500 USD năm đầu**, sau đó **87.500 USD/năm**. Với xác suất 8–15%/năm và tổn thất tránh được 2,5–6 triệu USD/sự cố, lợi ích kỳ vọng **200.000–900.000 USD/năm**. Thẻ có thể phát hiện chênh lệch lớn cả khi nguồn đã tự động hóa. [PSI, tr. 181–183][london-psi] |

#### Thẻ 3 · Giữ lệnh tăng rủi ro khi vượt hạn mức

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Giữ lệnh tăng rủi ro khi vượt hạn mức. |
| Đặt ở đâu | Tại quyết định giao dịch trước khi phát lệnh ra thị trường. |
| Ngưỡng hoặc điều kiện | Chặn lệnh làm tăng chỉ số nếu VaR hoặc độ nhạy chênh lệch tín dụng CS01 dự kiến sau giao dịch **vượt 100% hạn mức** đã được ký. Khi dữ liệu rủi ro trễ **hơn một phiên giao dịch** hoặc thiếu, giữ lệnh tăng vị thế. Cho qua lệnh đã xác minh làm giảm các chỉ số đang vượt hạn mức và vẫn đạt các hạn mức còn lại. |
| Người ký | Giám đốc Rủi ro thị trường toàn ngân hàng. |
| Tự động thế nào | Hệ thống quản lý lệnh gọi dịch vụ hạn mức cho mỗi lệnh, kiểm tra mức trước và sau giao dịch, giữ lệnh hoặc phát lệnh theo kết quả. Hạn mức áp dụng lấy từ sổ phiên bản, có chữ ký và thời hạn hiệu lực. |
| Bằng chứng để lại | Mã lệnh, vị thế trước và sau, thời điểm tính, phiên bản hạn mức, quyết định hệ thống, phiếu ngoại lệ và mọi bản thay đổi hạn mức có dấu thời gian. |
| Đáng làm không | Ước **95.000 USD** thiết lập + **520 USD × 250 ngày giám sát/năm** = **225.000 USD năm đầu**, sau đó **130.000 USD/năm**. Với xác suất 6–12%/năm và tổn thất tránh được 4–10 triệu USD/sự cố, lợi ích kỳ vọng **240.000–1.200.000 USD/năm**. CS01 là một tín hiệu bổ sung khi VaR bị đánh giá thấp. [PSI, tr. 175 và 200][london-psi] |

### Đề xuất của nhóm

Nhóm chọn **Thẻ 1** vì chặn đúng thời điểm mô hình chưa đủ điều kiện được đưa vào kiểm soát hạn mức, với chi phí năm đầu **69.000 USD** so với **167.500 USD** và **225.000 USD** cho hai thẻ còn lại. Áp vào lần phát hành cuối tháng 1, nguồn nạp tay hoặc điều kiện chưa có bằng chứng sẽ khiến cổng giữ nguyên phiên bản VaR đã duyệt. Thẻ 2 bảo vệ thêm khi mô hình thay đổi hành vi sau phát hành, còn Thẻ 3 giới hạn lệnh tăng rủi ro khi các chỉ số đã phê duyệt chạm ngưỡng. [PSI, tr. 181–186][london-psi]

D là ngày ngân hàng giả định phê duyệt kế hoạch. Phiên bản mới chỉ được sử dụng sau khi đủ 20 phiên kiểm thử và chữ ký, kể cả khi vượt mốc D+30.

| Việc cần làm | Chủ trì (một chức danh) | Hạn | Ưu tiên |
|---|---|---|---|
| Chốt danh sách điều kiện bắt buộc, phạm vi danh mục và phiên bản hạn mức sẽ dùng. | Giám đốc Rủi ro toàn ngân hàng | D+5 | Cao |
| Kết nối nhật ký nạp dữ liệu và sổ kiểm định vào cổng phát hành, đánh dấu mọi lô nạp tay. | Kỹ sư Dữ liệu trưởng | D+10, rồi chạy đủ 20 phiên liên tiếp | Cao |
| Kiểm thử tình huống có lô nạp tay, thiếu chữ ký và sai mã phiên bản, rồi lưu kết quả từng lần chặn. | Giám đốc Kiểm định mô hình | D+20 | Cao |
| Ký quy tắc chặn trên môi trường vận hành. Mọi lần phát hành tiếp theo vẫn đi qua cổng. | Giám đốc Rủi ro toàn ngân hàng | Trước D+30 | Cao |

[london-psi]: https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/REPORT%20-%20JPMorgan%20Chase%20Whale%20Trades%20%283-15-13%29.pdf
[london-10q]: https://jpmorganchaseco.gcs-web.com/sec-filings/sec-filing/10-q/0000019617-12-000213/
[london-hearing]: https://www.hsgac.senate.gov/subcommittees/investigations/hearings/jpmorgan-chase-whale-trades-a-case-history-of-derivatives-risks-and-abuses/

## Ca 3 · Robodebt

### Tóm tắt cho lãnh đạo

- **Kết luận** — Robodebt thiếu quy tắc bắt buộc xác minh thu nhập của từng kỳ trợ cấp hai tuần trước khi dùng chênh lệch để xác lập nợ.
- **Con số đáng chú ý** — Từ đợt triển khai thủ công ngày 01/07/2015 đến thông báo ngày 19/11/2019 dừng lập nợ chỉ dựa vào thu nhập bình quân từ ATO là **1.602 ngày**.
- **Đề nghị** — Trong phương án giả định trước khi mở rộng hệ thống trực tuyến, đề nghị **Thư ký Bộ Dịch vụ Nhân sinh** ký duyệt Thẻ 2, chặn lập nợ thiếu bằng chứng theo kỳ, trước **30/06/2016**. [Commonwealth Ombudsman, 04/2017, mục 1.13–1.17](https://www.ombudsman.gov.au/__data/assets/pdf_file/0022/43528/Report-Centrelinks-automated-debt-raising-and-recovery-system-April-2017.pdf) · [Commonwealth Ombudsman, 04/2021, mục 2.8](https://www.ombudsman.gov.au/__data/assets/pdf_file/0014/112442/Services-Australias-Income-Compliance-Report.pdf)

### Dòng thời gian

| Ngày | Sự kiện | Ai thấy hoặc làm (chức danh) | Nguồn |
|---|---|---|---|
| 18/12/2014 | **Cảnh báo trước triển khai.** Ý kiến pháp lý nội bộ nêu vấn đề thẩm quyền dựa trên dữ liệu bình quân để lập nợ. | Chuyên viên pháp lý Bộ Dịch vụ Xã hội. | [Royal Commission, chứng cứ 1-0128, 18/12/2014](https://robodebt.royalcommission.gov.au/publications/exhibit-1-0128-cth300700200512-2014-december-18-internal-dss-advice-stating-not-within-legislation) |
| 01/07/2015 | **Bắt đầu áp dụng.** Đợt triển khai tạm thời dùng hồ sơ xét thủ công. Khi người nhận không trả lời hoặc cung cấp thiếu thông tin, cán bộ có thể tính nợ bằng cách trải thu nhập ATO qua các kỳ hai tuần. | Cán bộ tuân thủ thuộc Bộ Dịch vụ Nhân sinh. | [Commonwealth Ombudsman, 04/2017, mục 1.13–1.16](https://www.ombudsman.gov.au/__data/assets/pdf_file/0022/43528/Report-Centrelinks-automated-debt-raising-and-recovery-system-April-2017.pdf) |
| 07–09/2016 | **Mở rộng tự động hóa.** Hệ thống trực tuyến OCI bắt đầu triển khai giới hạn tháng 7, rồi mở rộng từ tháng 9/2016. | Cán bộ quản lý chương trình tuân thủ Centrelink. | [Commonwealth Ombudsman, 04/2017, mục 1.17](https://www.ombudsman.gov.au/__data/assets/pdf_file/0022/43528/Report-Centrelinks-automated-debt-raising-and-recovery-system-April-2017.pdf) |
| 11/2016–01/2017 | **Có người báo hệ quả.** Văn phòng Ombudsman ghi nhận 241 khiếu nại về nợ OCI trong khoảng ba tháng theo mã khiếu nại. | Người nhận trợ cấp gửi khiếu nại. Chuyên viên Ombudsman tiếp nhận. | [Commonwealth Ombudsman, 04/2017, mục 1.2 và chú thích 4](https://www.ombudsman.gov.au/__data/assets/pdf_file/0022/43528/Report-Centrelinks-automated-debt-raising-and-recovery-system-April-2017.pdf#page=4) |
| 10/04/2017 | **Phát hiện qua giám sát chính thức.** Báo cáo Ombudsman công bố thiếu sót về minh bạch, hỗ trợ và chất lượng quyết định trong triển khai OCI. Phạm vi báo cáo là cách triển khai hệ thống. | Quyền Thanh tra Liên bang. | [Commonwealth Ombudsman, thông cáo 10/04/2017](https://www.ombudsman.gov.au/publications-and-news-pages/news-pages/media-releases/commonwealth-ombudsman/10-april-2017-ombudsman-publishes-report-on-centrelinks-automated-debt-system) |
| 19 và 27/11/2019 | **Dừng cách lập nợ và có quyết định tư pháp.** Ngày 19/11, Chính phủ thông báo dừng dùng thu nhập ATO đã bình quân làm căn cứ duy nhất. Ngày 27/11 trong vụ Amato, Tòa Liên bang ra tuyên bố theo sự đồng thuận của Commonwealth rằng yêu cầu trả khoản nợ đang xét không được xác lập hợp lệ. | Bộ trưởng phụ trách dịch vụ chính phủ công bố thay đổi. Thẩm phán Tòa Liên bang ban hành tuyên bố. | [Commonwealth Ombudsman, 04/2021, mục 2.8](https://www.ombudsman.gov.au/__data/assets/pdf_file/0014/112442/Services-Australias-Income-Compliance-Report.pdf#page=11) · [Tòa Liên bang, Prygodicz, đoạn 58](https://www.judgments.fedcourt.gov.au/judgments/Judgments/fca/single/2021/2021fca0634) |
| 29/05/2020 | **Xử lý hành chính.** Chính phủ công bố hoàn tiền cho khoản nợ đủ điều kiện từng được lập toàn bộ hoặc một phần từ bình quân thu nhập. Số dư đủ điều kiện cũng được xét hủy về 0. | Thư ký cơ quan phụ trách xét lại quyết định nợ. | [Commonwealth Ombudsman, 04/2021, mục 2.9–2.11](https://www.ombudsman.gov.au/__data/assets/pdf_file/0014/112442/Services-Australias-Income-Compliance-Report.pdf#page=11) |
| 16/11/2020 và 11/06/2021 | **Xử lý qua vụ kiện tập thể.** Các bên đạt thỏa thuận nguyên tắc vào ngày đầu phiên xử tháng 11/2020. Tòa Liên bang phê duyệt thỏa thuận gốc vào tháng 6/2021. | Thẩm phán Tòa Liên bang phê duyệt thỏa thuận. | [Tòa Liên bang, Prygodicz, ngày phán quyết, lệnh 2 và đoạn 70](https://www.judgments.fedcourt.gov.au/judgments/Judgments/fca/single/2021/2021fca0634) |
| 07/07/2023 | **Rà soát hậu sự cố.** Ủy ban Hoàng gia trình báo cáo với 57 khuyến nghị, trong đó có kiểm toán quyết định tự động và đường xét lại cho người bị ảnh hưởng. | Ủy viên Hoàng gia. | [Royal Commission, 07/07/2023, khuyến nghị 17.1–17.2](https://robodebt.royalcommission.gov.au/publications/report) |

Tính theo ngày lịch từ **01/07/2015**, thời gian tới báo cáo giám sát chính thức **10/04/2017** là **649 ngày**, tới thông báo dừng căn cứ duy nhất **19/11/2019** là **1.602 ngày**, và tới tuyên bố trong vụ Amato **27/11/2019** là **1.610 ngày**. Các hiệu số dùng mốc triển khai tạm thời làm gốc. Ý kiến pháp lý trước đó cho thấy vấn đề đã được nêu từ trước khi chương trình bắt đầu. [Hồ sơ Robodebt của buổi học](../../docs/ho-so-ca/robodebt.md)

### Phần A · Phiếu mổ xẻ

| # | Câu hỏi | Trả lời | Bằng chứng |
|---|---|---|---|
| 1 | Tóm tắt sự cố trong một câu | Robodebt biến chênh lệch từ đối sánh thu nhập thành khoản nợ trợ cấp bằng cách bình quân hóa tổng thu nhập theo các kỳ, dù thiếu bằng chứng về thu nhập của từng kỳ quyết định quyền lợi. | [Royal Commission, Letters Patent, đoạn dẫn nhập 1–2, 18/08/2022](https://robodebt.royalcommission.gov.au/publications/letters-patent) mô tả các quy trình trong phạm vi và vai trò của bình quân hóa. |
| 2 | Lỗi gì tồn tại? | Tổng PAYG từ Cơ quan Thuế Úc (ATO) bao phủ một khoảng dài hơn kỳ trợ cấp. Cùng một tổng có thể tương ứng với nhiều phân bố thu nhập theo kỳ, đặc biệt khi giờ làm hoặc thời gian làm việc thay đổi. Có thể dùng chênh lệch để khởi tạo việc xác minh. Việc xác lập nợ cần chứng cứ có khả năng chứng minh thu nhập của các kỳ làm thay đổi quyền lợi. | [Tòa Liên bang, Prygodicz, 11/06/2021, Phụ lục C, đoạn 1(a)–(d)](https://www.judgments.fedcourt.gov.au/judgments/Judgments/fca/single/2021/2021fca0634) phân định các điều kiện làm quyết định thiếu hiệu lực, gồm chỉ dựa ATO và thiếu bằng chứng thu nhập đều hoặc bằng chứng khác. |
| 3 | Ai đã thấy, khi nào? | Người nhận khiếu nại về các khoản nợ sau khi OCI mở rộng. Văn phòng Ombudsman ghi nhận 241 khiếu nại theo mã OCI từ tháng 11/2016 đến tháng 01/2017, sau đó điều tra toàn hệ thống. Mốc này ghi nhận hậu quả tiếp cận và xử lý hồ sơ, còn cảnh báo pháp lý nội bộ đã có từ trước. | [Commonwealth Ombudsman, báo cáo 04/2017, mục 1.2 và chú thích 4](https://www.ombudsman.gov.au/__data/assets/pdf_file/0022/43528/Report-Centrelinks-automated-debt-raising-and-recovery-system-April-2017.pdf#page=4). |
| 4 | Quyết định nào đã không được ra? | **Chưa có quyết định bắt buộc giữ hồ sơ ở trạng thái xác minh khi còn kỳ trợ cấp làm tăng nợ mà thiếu chứng cứ thu nhập đủ căn cứ.** Quy trình cần chỉ rõ chênh lệch tổng ATO chỉ mở rà soát và tiêu chí nào cho phép chuyển sang xác lập nợ. | [Tòa Liên bang, Prygodicz, 11/06/2021, đoạn 9–11](https://www.judgments.fedcourt.gov.au/judgments/Judgments/fca/single/2021/2021fca0634) ghi nhận đã có các phán quyết của cơ quan xét lại hành chính nhưng vấn đề chưa được đưa lên tòa để phân xử và phương thức vẫn tiếp tục. |
| 5 | Vai trò nào lẽ ra giữ quyết định? | **Owner · Thư ký Bộ Dịch vụ Nhân sinh (Secretary, Department of Human Services)**, theo đề xuất phân quyền trong cấu trúc thời kỳ 2015–2019. Chức danh đứng đầu cơ quan vận hành có thể chịu trách nhiệm cho việc đóng hoặc mở cổng xác lập nợ của Centrelink, trên cơ sở căn cứ pháp lý và trách nhiệm chính sách của Bộ Dịch vụ Xã hội. | [Commonwealth Ombudsman, 04/2021, mục 2.10](https://www.ombudsman.gov.au/__data/assets/pdf_file/0014/112442/Services-Australias-Income-Compliance-Report.pdf#page=11) ghi nhận thẩm quyền xét lại của Secretary trong xử lý hành chính. [Commonwealth Ombudsman, thông cáo 10/04/2017](https://www.ombudsman.gov.au/publications-and-news-pages/news-pages/media-releases/commonwealth-ombudsman/10-april-2017-ombudsman-publishes-report-on-centrelinks-automated-debt-system) phân biệt cơ quan thực thi với cơ quan phụ trách chính sách và luật. |
| 6 | Kiểu hỏng và dấu hiệu đo được từ trước? | **Kiểu 2 · Chính sách không ai thực thi.** Đơn vị thời gian dùng để xét quyền lợi đã có, nhưng luồng lập nợ vẫn cho phép suy diễn thu nhập từng kỳ từ tổng dài kỳ. Chỉ số đề xuất là số hồ sơ trong lô dự kiến xác lập mà có ít nhất một kỳ làm tăng nợ không có chứng cứ đủ căn cứ, chia tổng số hồ sơ dự kiến xác lập. Ngưỡng chấp nhận **0%**, dừng ghi nợ ở hồ sơ vi phạm. | [Commonwealth Ombudsman, 04/2021, mục 3.4–3.6](https://www.ombudsman.gov.au/__data/assets/pdf_file/0030/286545/Services-Australias-Income-Compliance-Report.pdf#page=13) cho thấy hệ thống thiếu dấu nhận biết nợ dựa trên bình quân hóa và phải phân loại lại hồ sơ thủ công. |
| 7 | Thiệt hại theo ba loại | **Trực tiếp:** A$746 triệu hoàn cho khoảng 381.000 người. Khoản đó đã nằm trong tổng giá trị **A$1,751 tỷ** nợ dự kiến xóa hoặc hoàn theo số liệu DSS. Hoàn tiền là dòng tiền khắc phục, còn số dư hủy là khoản không tiếp tục thu. A$112 triệu của thỏa thuận tập thể gốc là khoản riêng gồm chi phí pháp lý theo thỏa thuận, ghi riêng khỏi hai số điều chỉnh nợ. **Làm lại:** ước khoảng **A$0,57–6,43 triệu** cho phân loại và kiểm tra thủ công trong một kịch bản minh họa, giả định 10–25% của 381.000 hồ sơ hoàn tiền cần thêm một lượt rà, 0,25–0,75 giờ/lượt, A$60–90/giờ. Phạm vi này chỉ tính công hành chính, bỏ chi phí kiện tụng. **Cơ hội bị lỡ:** người nhận có thể mất thời gian làm việc hoặc học vì phải tìm hồ sơ và liên hệ cơ quan. Minh họa **19.050–171.450 giờ** nếu 5–15% của 381.000 người phải bỏ 1–3 giờ, báo riêng theo giờ. | [Royal Commission, 07/07/2023, tập 1, tr. xxix](https://robodebt.royalcommission.gov.au/system/files/2023-07/robodebt_report_volume_1.pdf) · [tập 2, tr. 410](https://robodebt.royalcommission.gov.au/system/files/2023-07/robodebt_report_volume_2.pdf) · [Tòa Liên bang, Prygodicz, đoạn 8–11, 89](https://www.judgments.fedcourt.gov.au/judgments/Judgments/fca/single/2021/2021fca0634) · [Commonwealth Ombudsman, 04/2021, mục 3.5–3.6](https://www.ombudsman.gov.au/__data/assets/pdf_file/0030/286545/Services-Australias-Income-Compliance-Report.pdf#page=13) ghi công việc phân loại. Tỷ lệ, số giờ và đơn giá là giả định nhóm. |

Số lịch sử trên phản ánh tổng hợp của Ủy ban năm 2023 và thỏa thuận gốc được duyệt năm 2021. Sau phạm vi đó, Tòa Liên bang phê duyệt một thỏa thuận bổ sung ngày **23/06/2026**, với khoản bồi thường bổ sung **A$475 triệu**. Các giá trị hoàn, hủy số dư, bồi thường và giờ cơ hội được trình bày riêng theo bản chất để tránh cộng trùng. [Services Australia, thông báo về thỏa thuận bổ sung](https://www.servicesaustralia.gov.au/new-robodebt-class-action-settlement?context=60271)

### Phần B · Thẻ kiểm soát

So sánh chi phí năm đầu gồm chi phí thiết lập và xử lý **một lô mỗi tuần, 52 lô mỗi năm** trong một chương trình tương tự. Giả định nếu thiếu cả ba thẻ thì xác suất hằng năm của một sự cố lập nợ thiếu căn cứ trên diện rộng là **1–4%**, với **A$100 triệu** là mức phơi nhiễm giả định cho một sự cố. Mỗi thẻ được đánh giá độc lập. Lợi ích kỳ vọng bằng xác suất gốc × phơi nhiễm × tỷ lệ ngăn một sự cố thành diện rộng. Các tỷ lệ, đơn giá và phơi nhiễm là tham số minh họa, quyền có quyết định hợp lệ và được xét lại vẫn là điều kiện bắt buộc.

#### Thẻ 1 · Gắn nguồn và kỳ thu nhập khi nhập

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Gắn nguồn và kỳ thu nhập khi nhập |
| Đặt ở đâu | Cổng thu thập và nhập dữ liệu, trước khi kết hợp ATO PAYG với hồ sơ Centrelink. |
| Ngưỡng hoặc điều kiện | **100%** bản ghi có mã nguồn, ngày bắt đầu và kết thúc kỳ, loại bằng chứng, đơn vị và phiên bản. **0** tổng thu nhập năm được đưa vào tập dữ liệu có loại chứng cứ từng kỳ. |
| Người ký | **Trưởng bộ phận quản trị dữ liệu thu nhập** ký đặc tả và quy tắc tiếp nhận. |
| Tự động thế nào | Cổng kiểm tra trường, kỳ, đơn vị và nguồn. Cách ly bản ghi thiếu trường hoặc sai kiểu. Tổng năm hợp lệ được chuyển vào tập đầu mối rà soát có nhãn riêng. |
| Bằng chứng để lại | Phiên bản hợp đồng dữ liệu, mã lô và dòng, lý do cách ly, số bản ghi theo loại và nhật ký nhập lại. Kiểm soát dựa trên việc cần ghi rõ nguồn, mục đích và luồng đối sánh. [Royal Commission, khuyến nghị 16.1–16.2, 07/07/2023](https://robodebt.royalcommission.gov.au/publications/report) |
| Đáng làm không | Thiết lập **A$25.000** + **A$400 × 52** = **A$45.800** năm đầu. Với hiệu quả giả định **10%**, lợi ích kỳ vọng = 1–4% × A$100 triệu × 10% = **A$100.000–400.000/năm**. Sai lệch vẫn có thể xảy ra nếu lớp tính nợ dùng dữ liệu đã gắn nhãn tổng năm sai mục đích. |

#### Thẻ 2 · Chặn lập nợ thiếu bằng chứng theo kỳ

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Chặn lập nợ thiếu bằng chứng theo kỳ |
| Đặt ở đâu | Cổng biến đổi và xét dữ liệu, trước khi kết quả tính được ghi là khoản nợ trợ cấp. |
| Ngưỡng hoặc điều kiện | **100%** kỳ hai tuần làm tăng nợ phải có chứng cứ đủ căn cứ cho thời kỳ và người hưởng tương ứng, như hồ sơ lương đã đối chiếu. Cần **0** mâu thuẫn chứng cứ chưa xử lý. Tổng năm bình quân hoặc việc không phản hồi không đạt điều kiện chứng cứ theo kỳ. |
| Người ký | **Thư ký Bộ Dịch vụ Nhân sinh** ký danh mục chứng cứ, quy tắc sử dụng và điều kiện triển khai trên cơ sở rà soát pháp lý. |
| Tự động thế nào | Khi chạy lại một hồ sơ, cổng so các kỳ trong phép tính với chứng cứ gắn mã và phiên bản. Thiếu chứng cứ hoặc có tranh chấp thì giữ hồ sơ ở trạng thái xác minh, không ghi nợ, không gửi chỉ thị thu. Tác vụ mở phiếu có lý do, hướng dẫn cách bổ sung chứng cứ và chuyển hồ sơ cần hỗ trợ sang kênh có người tiếp nhận. |
| Bằng chứng để lại | Mã và phiên bản quy tắc, ID kỳ tính và chứng cứ, số kỳ đạt/chưa đạt, lý do giữ hồ sơ, nhật ký mở lại và thời điểm quyết định. Chỉ chuyển kết quả đủ căn cứ đến người có thẩm quyền theo quy trình. [Tòa Liên bang, Prygodicz, 11/06/2021, Phụ lục C, đoạn 1 và phần lý do, đoạn 89](https://www.judgments.fedcourt.gov.au/judgments/Judgments/fca/single/2021/2021fca0634) |
| Đáng làm không | Thiết lập **A$80.000** + **A$1.000 × 52** = **A$132.000** năm đầu. Với hiệu quả giả định **70%**, lợi ích kỳ vọng = 1–4% × A$100 triệu × 70% = **A$700.000–2,8 triệu/năm**. Hiệu quả phụ thuộc chất lượng đối chiếu chứng cứ và việc mọi luồng lập nợ đi qua cùng cổng. |

#### Thẻ 3 · Giữ phát hành và thu nợ khi còn tranh chấp

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | Giữ phát hành và thu nợ khi còn tranh chấp |
| Đặt ở đâu | Bước ra thông báo quyết định và thu nợ, kể cả khi hồ sơ đã có trong sổ nợ hoặc được chuyển sang hệ thống thu. |
| Ngưỡng hoặc điều kiện | **100%** thông báo nợ có bản giải thích dễ hiểu, bằng chứng có thể tra phù hợp quyền và đường yêu cầu xét lại. **0** chỉ thị thu mới hoặc thu tiếp cho hồ sơ đang bị giữ do thiếu chứng cứ hoặc tranh chấp đang chờ xét. |
| Người ký | **Trưởng bộ phận xét duyệt nợ Centrelink** ký bản ghi chấp thuận mở lại sau khi xét và trả lời người nhận. |
| Tự động thế nào | Mỗi lần phát hành thông báo hoặc lệnh thu, hệ thống đối chiếu phiên bản kết luận và trạng thái xét lại. Nếu vi phạm, hệ thống giữ gửi, dừng chuyển lệnh thu tiếp và mở phiếu để người có thẩm quyền đánh giá. Người nhận có thể yêu cầu xét lại qua cổng, điện thoại hoặc trực tiếp. |
| Bằng chứng để lại | Bản giải thích đã gửi, mã bằng chứng và hồ sơ xét lại, mốc giữ/mở, dấu nhận ngừng thu ở hệ thống nhận và bản ghi phê duyệt. [Royal Commission, khuyến nghị 17.1 và 18.1, 07/07/2023](https://robodebt.royalcommission.gov.au/publications/report) |
| Đáng làm không | Thiết lập **A$160.000** + **A$1.500 × 52** = **A$238.000** năm đầu. Với hiệu quả giả định **80%**, lợi ích kỳ vọng = 1–4% × A$100 triệu × 80% = **A$800.000–3,2 triệu/năm**. Tỷ lệ giả định phản ánh lớp rà cuối rộng hơn, nhưng việc phát hiện muộn vẫn tạo thêm chi phí sửa và thời gian chờ. |

### Đề xuất của nhóm

**Ưu tiên Thẻ 2, chặn lập nợ thiếu bằng chứng theo kỳ.** Thẻ 1 tốn A$45.800 và vẫn cho phép tổng năm gắn nhãn đúng đi vào tập đầu mối rà soát. Thẻ 2 bắt trực tiếp lỗi dùng tổng năm làm bằng chứng từng kỳ, chi phí **A$132.000 năm đầu** so với A$238.000 của Thẻ 3. Kiểm thử bằng hai hồ sơ có cùng tổng hai kỳ, một người nhận toàn bộ thu nhập ở kỳ đầu và người kia nhận đều. Khi chỉ có tổng thì cả hai hồ sơ phải giữ ở xác minh, vì một tổng không xác định được thu nhập của mỗi kỳ. Điểm hòa vốn theo mô hình là **0,189%/năm** = A$132.000 ÷ (A$100 triệu × 70%), thấp hơn kịch bản giả định 1–4%.

Lịch dưới đây là phương án giả định trước khi mở rộng OCI tháng 07/2016.

| Việc cần làm | Chủ trì (một chức danh) | Hạn | Ưu tiên |
|---|---|---|---|
| Ghi rõ chứng cứ đủ căn cứ cho từng kỳ, nguồn gốc, xử lý thu nhập biến động và cách xét hồ sơ bị thiếu dữ liệu. | Cố vấn pháp lý trưởng của cơ quan vận hành | 10/06/2016 | Cao |
| Chạy thử ca cùng tổng khác phân bố, thiếu chứng cứ và có tranh chấp, xác nhận cả ba không tạo khoản nợ trên hệ thống. | Trưởng chương trình tuân thủ Centrelink | 20/06/2016 | Cao |
| Ký quy tắc, phê duyệt điều kiện triển khai và chỉ cho mở rộng khi toàn bộ ca kiểm thử đạt. | Thư ký Bộ Dịch vụ Nhân sinh | Trước 30/06/2016 | Cao |
| Kiểm thử thông báo và đường xét lại với người có thu nhập biến động, người thiếu hồ sơ và người khó dùng kênh số. | Trưởng bộ phận xét duyệt nợ Centrelink | Trước 30/06/2016 | Cao |

## Đối chiếu ba ca

| Ca | Điều còn thiếu | Chuỗi bị đứt ở đâu | Bằng chứng chính |
|---|---|---|---|
| Mars Climate Orbiter | Quy tắc giữ kết quả tính quỹ đạo và mở hồ sơ bất thường khi hai nguồn dữ liệu dẫn đường không khớp. | Có dấu hiệu vào tháng 4/1999. Việc đưa sai lệch vào quy trình xử lý chính thức chưa được thực hiện đầy đủ. | Báo cáo nêu các bên dựa vào email khi thấy xung đột dữ liệu. [NASA, Phase I, tr. 22](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf#page=22) |
| London Whale | Bước xác nhận các điều kiện kiểm định và dữ liệu đầu vào trước khi mô hình VaR mới được dùng để giám sát giới hạn. | Đã có phê duyệt mô hình. Các điều kiện kỹ thuật vẫn chưa hoàn tất khi mô hình được đưa vào vận hành. | Bộ phận đầu tư được phép áp dụng mô hình mới cuối tháng 1/2012. Báo cáo giám sát sau đó nêu các thiếu sót trong quy trình rà soát mô hình. [Thượng viện Mỹ, mục V.C](https://www.hsgac.senate.gov/subcommittees/investigations/library/files/report-jpmorgan-chase-whale-trades-a-case-history-of-derivatives-risks-and-abuses-march-15-2013/) |
| Robodebt | Quy tắc ngăn hệ thống xác lập khoản nợ khi chỉ có số bình quân từ thu nhập năm và chưa có bằng chứng phù hợp theo kỳ. | Có dấu hiệu và các kết luận xem xét hồ sơ cá nhân. Dừng cơ chế xác lập nợ chỉ dựa vào bình quân thu nhập ở cấp chương trình đến muộn. | Cơ quan thanh tra giải thích khác biệt giữa tổng thu nhập theo năm và khoản thu nhập theo kỳ trợ cấp. [Commonwealth Ombudsman, mục 2.31–2.32](https://www.ombudsman.gov.au/__data/assets/pdf_file/0029/286463/Centrelinks-automated-debt-raising-and-recovery-system-investigation-report.pdf) |

Mỗi ca cần chốt quyết định trước một hành động khác nhau. NASA cần kiểm tra trước khi dùng kết quả tính quỹ đạo, London Whale trước khi đưa mô hình mới vào giám sát giới hạn, còn Robodebt trước khi xác lập và thu hồi một khoản nợ.
