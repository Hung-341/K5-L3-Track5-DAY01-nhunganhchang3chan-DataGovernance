# Ghi chú của Hưng · Vì sao ra các câu trả lời này

Tài liệu nội bộ để Hưng bảo vệ Phần A câu 1–6 và bản đồ vai trò. Không bắt buộc nộp. Số trang "tr." là trang in của báo cáo NASA MIB Phase I (10/11/1999), trùng số trang PDF.

Ghi chú giữ lập luận và ngưỡng sơ bộ của Hưng. Khi trình bày, dùng ngưỡng đã thống nhất từ [Thẻ 2 trong báo cáo nhóm](REPORT.md#thẻ-2--đối-chiếu-biến-thiên-vận-tốc-với-dữ-liệu-tính-trên-tàu). Hệ số 4,45 áp dụng cho quy đổi cùng một giá trị xung lực. Phép đối chiếu biến thiên vận tốc cần chuẩn hóa hai nguồn trước khi đánh giá sai lệch.

## Bước 0 · Đọc gì, theo thứ tự nào

1. Rubric trước, để biết mỗi câu được chấm thế nào. Câu 4 nặng nhất (20 điểm), và chỉ nêu lỗi kỹ thuật thì được 0.
2. Hồ sơ ca `docs/ho-so-ca/mars-climate-orbiter.md`. Hồ sơ dặn ghi trang của báo cáo gốc, nên nhóm mở báo cáo NASA và tra từng chi tiết.
3. Năm kiểu hỏng và định nghĩa bốn vai, lấy từ `docs/lab/lab-ngay-1.html` (bài 2 và bài 4).

## Câu 1 · Tóm tắt một câu

Câu tóm tắt cần nói đủ ba thứ: chuyện gì xảy ra (mất tàu, 23/9/1999), cơ chế (sai đơn vị dẫn tới tính sai quỹ đạo), và điều làm ca này thành chuyện governance (đã thấy từ tháng 4 mà không xử lý). Vế cuối là cầu nối sang câu 4, vì nó cho người đọc thấy đây không chỉ là một lỗi phần mềm.

## Câu 2 · Lỗi gì tồn tại

Tách lỗi thành hai lớp:

- **Lỗi dữ liệu:** tệp AMD ghi lbf·s, SIS yêu cầu N·s, nên tác động bị tính thấp đi 4,45 lần (tr.16–17).
- **Lỗi quy trình kiểm tra:** SIS có nhưng không được dùng khi phát triển và kiểm thử; không có kiểm thử đầu cuối (tr.25).

Lớp thứ hai cần có mặt vì nó cho thấy quy tắc đã có mà không ai thực thi. Câu 6 dựa vào chính điểm này.

## Câu 3 · Ai đã thấy, khi nào

Tìm trong báo cáo mọi chỗ có ngày đi kèm một người hoặc một nhóm nhận ra điều bất thường:

- tr.18: tháng 4/1999, trong vòng một tuần sau khi dùng được tệp AMD, đã thấy dữ liệu bất thường.
- tr.13: suốt mùa xuân và mùa hè, sai lệch "only informally reported"; tháng 9 điểm cận tụt từ 226 km dự kiến xuống 150–170 km rồi 110 km.
- tr.22: trao đổi bằng email thay vì phiếu ISA.
- tr.19: TCM-5 chỉ được bàn miệng.

Chức danh lấy ở tr.24, nơi báo cáo nói việc điều hướng MCO do trưởng nhóm điều hướng và kỹ sư điều hướng MCO đảm nhận. Bài ghi chức danh, không ghi tên người, đúng lối viết không đổ lỗi.

## Câu 4 · Quyết định bị thiếu (câu quan trọng nhất)

Cách làm: đi theo chuỗi ba bước *lỗi tồn tại → có người thấy → quyết định chính thức* và hỏi bước nào không có.

- Bước 1 có: lỗi đơn vị (tr.16).
- Bước 2 có: đội điều hướng thấy từ tháng 4 (tr.18).
- Bước 3 không có: không phiếu ISA, sai lệch "not resolved" (tr.13), không có tiêu chí Go/No-Go cho TCM-5 (tr.27).

Vậy chỗ đứt nằm ở bước 3. Sau đó viết theo khuôn *"Chưa ai quyết định [điều gì] cho [dữ liệu/quy trình nào]"*:

- **[điều gì]**: ngưỡng sai lệch nào thì bắt buộc mở ISA, và chức danh nào chốt cách xử lý. Nhóm gộp ngưỡng và người chốt vào cùng một câu, vì thiếu một trong hai thì bất thường vẫn trôi qua email như đã xảy ra.
- **[dữ liệu nào]**: luồng dữ liệu xung lực AMD đi từ phần mềm mặt đất của nhà thầu vào mô hình quỹ đạo. Phải nêu cụ thể luồng này, vì đó là ranh giới giữa hai tổ chức, nơi không ai đứng ra nhận.

Các phương án đã loại:

- "Phần mềm dùng sai đơn vị": đây là lỗi kỹ thuật, rubric cho 0 điểm.
- "Không kiểm thử phần mềm": vẫn là việc của management (thi hành), chưa phải quyết định governance (đặt ra điều phải làm).
- "Không thực hiện TCM-5": đây là hệ quả muộn ở tháng 9. Quyết định thiếu từ tháng 4 mới là chỗ chặn được sớm nhất.

## Câu 5 · Vai trò và chức danh

Đặt câu hỏi: *ai có quyền ký vào quyết định ở câu 4?* Rồi xét từng vai:

| Ứng viên | Vai | Vì sao không phải người chốt |
|---|---|---|
| Đội điều hướng (trưởng nhóm, kỹ sư) | Consumer | Dùng dữ liệu AMD và đã thấy lỗi, nhưng báo cáo nói họ "isolated" và không có quyền buộc bên kia sửa (tr.22). |
| Nhóm phần mềm mặt đất của nhà thầu | Custodian | Tạo và vận hành tệp, không quyết định thế nào là đúng. |
| Quản lý đảm bảo nhiệm vụ (mission assurance manager) | Steward | Báo cáo nói vị trí này lẽ ra kiểm tệp AMD đúng SIS và theo dõi ISA (tr.28–29). Đó là việc giữ quy tắc hằng ngày, không phải việc đặt ra quy tắc. |
| **Kỹ sư hệ thống nhiệm vụ** | **Owner** | Đứng trên cả phía tàu lẫn phía mặt đất. Báo cáo coi việc thiếu chức năng này là nguyên nhân góp phần (tr.21) và khuyến nghị bổ nhiệm làm "bridge" (tr.23). |

Có cân nhắc Giám đốc dự án MCO. Nhóm không chọn vì đây là chức danh quá rộng: quyết định ở câu 4 là quyết định về một giao diện dữ liệu, cần người hiểu cả hai phía kỹ thuật. Nếu bị hỏi khi trình bày, có thể nói Giám đốc dự án là người bổ nhiệm, còn kỹ sư hệ thống nhiệm vụ là người giữ quyết định.

Kiểm theo rubric: một vai, một chức danh, có lý do, không phải "IT", không phải một phòng ban.

## Câu 6 · Kiểu hỏng và dấu hiệu đo được

So với năm kiểu trong lab:

1. Mua công cụ trước khi có vai trò: không khớp, ca này không nói về mua công cụ.
2. **Chính sách không ai thực thi: khớp.** SIS và quy trình ISA đều có trên giấy (tr.25, tr.24) nhưng không ai buộc làm theo.
3. Steward kiêm nhiệm: có liên quan (tr.24, đội điều hướng thiếu người), nhưng đó là nguyên nhân phụ.
4. Không đo được: không khớp.
5. Chỉ biết nói không: không khớp. Báo cáo không nói ISA quá chậm khiến người ta đi đường vòng; nó nói một số người không biết ISA dùng để làm gì (tr.24).

Dấu hiệu đo được lấy từ tr.22: tàu tự tính ΔV và gửi về Trái Đất, và báo cáo nói nếu so sớm thì có thể đã phát hiện lỗi đơn vị. Vì tàu dùng đúng hệ mét (tr.17), tỉ số giữa hai nguồn sẽ là khoảng 1 : 4,45 ngay từ tháng 4/1999. Ngưỡng "lệch quá 10% ở 3 lần AMD liên tiếp" là **đề xuất của nhóm**, không có trong báo cáo. Nhóm chọn 10% vì sai số thật lên tới 345%, còn chọn 3 lần liên tiếp để một lần đo nhiễu không làm bật cảnh báo.

## Bản đồ vai trò · Cách chọn từng ô

- **Owner**: người bị gọi lên khi số sai và có quyền quyết định số đó nghĩa là gì. Với doanh thu là Giám đốc Tài chính, vì ban điều hành dùng số này để quyết ngân sách. Với chuyến đi là Trưởng khối Vận hành, vì đó là hoạt động cốt lõi của khối.
- **Steward**: người giữ định nghĩa. Với doanh thu là Trưởng nhóm Phân tích kinh doanh, vì nhóm này viết cách tổng hợp. Với chuyến đi, hồ sơ không có ai làm việc này, nên nhóm đề xuất lập vai mới và ghi rõ là đề xuất.
- **Custodian**: Data Engineering ở cả hai bảng. Checklist cấm Data Engineering làm owner.
- **Consumer**: lấy từ cột "Ai đọc và dùng" trong hồ sơ CaseCo. Đối tác bảo hiểm chỉ mới xin dữ liệu nên chưa tính là consumer. Hành khách là chủ thể dữ liệu, không phải một vai.
- **Thế nào là đúng?**: viết thành quy tắc kiểm được, có số (lệch ≤ 1% so với sổ cái, cập nhật trước 8:00, trong vòng 24 giờ). Các con số này là đề xuất của nhóm, hồ sơ CaseCo không nêu.
- **Hỏng thì ai sửa, ai ký?**: tách người sửa (custodian hoặc steward, tùy lỗi nằm ở đâu) khỏi người ký (owner).
