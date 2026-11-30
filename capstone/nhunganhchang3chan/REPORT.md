# Báo cáo nhóm · Mổ xẻ một sự cố

- **Nhóm:** nhunganhchang3chan
- **Thành viên:** Trần Gia Bảo (Trưởng nhóm, Người trình bày) · Hưng (Steward dữ liệu, Phụ trách rủi ro AI) · Hoàng (Phụ trách quyền riêng tư, Kiểm soát/chi phí)
- **Các ca phân tích:** Mars Climate Orbiter (1999), London Whale (2012) và Robodebt (2015–2019).

Các mục dưới đây tổng hợp dòng thời gian, tóm tắt và đề xuất của trưởng nhóm.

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

### Đề xuất của nhóm

**Ưu tiên Thẻ 2, chặn lập nợ thiếu bằng chứng theo kỳ.** Thẻ 1 tốn A$45.800 và vẫn cho phép tổng năm gắn nhãn đúng đi vào tập đầu mối rà soát. Thẻ 2 bắt trực tiếp lỗi dùng tổng năm làm bằng chứng từng kỳ, chi phí **A$132.000 năm đầu** so với A$238.000 của Thẻ 3. Kiểm thử bằng hai hồ sơ có cùng tổng hai kỳ, một người nhận toàn bộ thu nhập ở kỳ đầu và người kia nhận đều. Khi chỉ có tổng thì cả hai hồ sơ phải giữ ở xác minh, vì một tổng không xác định được thu nhập của mỗi kỳ. Điểm hòa vốn theo mô hình là **0,189%/năm** = A$132.000 ÷ (A$100 triệu × 70%), thấp hơn kịch bản giả định 1–4%.

Lịch dưới đây là phương án giả định trước khi mở rộng OCI tháng 07/2016.

| Việc cần làm | Chủ trì (một chức danh) | Hạn | Ưu tiên |
|---|---|---|---|
| Ghi rõ chứng cứ đủ căn cứ cho từng kỳ, nguồn gốc, xử lý thu nhập biến động và cách xét hồ sơ bị thiếu dữ liệu. | Cố vấn pháp lý trưởng của cơ quan vận hành | 10/06/2016 | Cao |
| Chạy thử ca cùng tổng khác phân bố, thiếu chứng cứ và có tranh chấp, xác nhận cả ba không tạo khoản nợ trên hệ thống. | Trưởng chương trình tuân thủ Centrelink | 20/06/2016 | Cao |
| Ký quy tắc, phê duyệt điều kiện triển khai và chỉ cho mở rộng khi toàn bộ ca kiểm thử đạt. | Thư ký Bộ Dịch vụ Nhân sinh | Trước 30/06/2016 | Cao |
| Kiểm thử thông báo và đường xét lại với người có thu nhập biến động, người thiếu hồ sơ và người khó dùng kênh số. | Trưởng bộ phận xét duyệt nợ Centrelink | Trước 30/06/2016 | Cao |
