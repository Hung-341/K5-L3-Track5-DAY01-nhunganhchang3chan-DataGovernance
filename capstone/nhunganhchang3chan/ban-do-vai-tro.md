# Bản đồ vai trò · CaseCo

> **Ví dụ hư cấu.** CaseCo là công ty giả lập. Nguồn: [Hồ sơ CaseCo](../../docs/handouts/01-ho-so-caseco.md), mục "Ba bảng dữ liệu dùng trong ngày" và "Các bên trong công ty".

Phân công: Hưng viết các dòng Owner, Steward, Custodian, Consumer, "Dữ liệu này của ai?", "Thế nào là đúng?", "Hỏng thì ai sửa, ai ký?". Hoàng viết các dòng về Luật 60/2024, Luật 91/2025, "Ai được dùng, vào mục đích gì?" và "Câu nào nhóm chưa trả lời được?".

| | Bảng doanh thu theo kênh | Bảng dữ liệu chuyến đi |
|---|---|---|
| Owner (một chức danh) | **Giám đốc Tài chính (CFO).** Số doanh thu là số tài chính, và Khối Tài chính là nơi làm ra dashboard. Khi ban điều hành cắt ngân sách vì một con số sai, người bị gọi lên để giải trình phải là người chịu trách nhiệm về số doanh thu. | **Trưởng khối Vận hành.** Mỗi dòng là một chuyến xe do khối Vận hành điều phối. Khối này dùng bảng hằng ngày và chịu hậu quả khi dữ liệu chuyến sai: báo giá, đối soát tài xế, khiếu nại của khách. |
| Steward | **Trưởng nhóm Phân tích kinh doanh.** Nhóm này viết cách tổng hợp doanh thu theo kênh, nên là nơi giữ định nghĩa "kênh", "doanh thu" và quy tắc chất lượng hằng ngày. | **Chuyên viên quản lý dữ liệu vận hành** (vai trò cần lập trong khối Vận hành). Hồ sơ hiện không có ai giữ định nghĩa các trường của bảng chuyến đi, nên nhóm đề xuất lập chức danh này và giao giờ làm thật cho việc đó. |
| Custodian | **Trưởng nhóm Data Engineering.** Nhóm này chạy khâu xử lý tổng hợp, có quyền trên hệ thống nhưng không quyết định con số nghĩa là gì. | **Trưởng nhóm Data Engineering** (lưu bảng trong kho dữ liệu). Phía ghi dữ liệu là **Trưởng nhóm kỹ thuật ứng dụng đặt xe**, vì ứng dụng ghi mỗi chuyến tự động khi chuyến kết thúc. |
| Consumer | **Tổng giám đốc** (ban điều hành, dùng để quyết ngân sách) và **Giám đốc Marketing** (dùng để phân bổ chi tiêu theo kênh). | **Trưởng nhóm Phân tích kinh doanh** (phân tích) và **Trưởng nhóm Định giá** (dùng dữ liệu chuyến để huấn luyện mô hình giá giờ cao điểm). Đối tác bảo hiểm mới chỉ đang xin dữ liệu, chưa phải consumer. |
| Thuật ngữ Luật Dữ liệu tương ứng (chủ sở hữu, chủ quản; xem [trích luật](../../docs/handouts/08-trich-luat-du-lieu-60-2024.md)) | … | … |
| Vai trò theo Luật 91/2025, nếu là dữ liệu cá nhân (xem [trích luật](../../docs/handouts/09-trich-luat-bao-ve-du-lieu-ca-nhan-91-2025.md)) | … | … |
| Dữ liệu này của ai? | Của CaseCo. Bên quyết định thay công ty là Giám đốc Tài chính. | Của CaseCo, do Trưởng khối Vận hành quyết định thay công ty. Hành khách là người được dữ liệu phản ánh (chủ thể dữ liệu), không phải một vai quản trị. |
| Ai được dùng, vào mục đích gì? | … | … |
| Thế nào là đúng? | Tổng doanh thu các kênh của một tháng khớp với doanh thu trên sổ cái tháng đó, lệch không quá 1%. Mỗi giao dịch thuộc đúng một kênh, không giao dịch nào bị đếm hai lần hay bị bỏ sót. Mọi kênh dùng cùng đơn vị (VND) và cùng cách ghi nhận (trước hay sau hoàn tiền, chiết khấu). Số của ngày D có trên dashboard trước 8:00 ngày D+1. | Mỗi chuyến có một mã duy nhất. Giờ kết thúc sau giờ bắt đầu. Giá lớn hơn 0 và bằng giá tính theo bảng giá cước có hiệu lực tại thời điểm đặt. Điểm đón và trả có tọa độ hợp lệ. Số điện thoại đúng định dạng. Bản ghi xuất hiện trong kho chậm nhất 24 giờ sau khi chuyến kết thúc. |
| Hỏng thì ai sửa, ai ký? | Trưởng nhóm Data Engineering sửa khâu xử lý nếu lỗi nằm ở tác vụ nạp. Trưởng nhóm Phân tích kinh doanh sửa nếu lỗi nằm ở cách tổng hợp. Giám đốc Tài chính ký cho công bố lại số và báo ban điều hành nếu số sai đã được dùng để quyết định. | Trưởng nhóm kỹ thuật ứng dụng sửa nếu ứng dụng ghi sai. Trưởng nhóm Data Engineering sửa nếu lỗi nằm ở khâu lưu. Trưởng khối Vận hành ký xác nhận dữ liệu đã đúng trở lại trước khi các nhóm dùng tiếp. |
| Câu nào nhóm chưa trả lời được? | … | … |

### Tự kiểm trước khi nộp

- [x] Không ô owner nào ghi tên một phòng ban: hai owner là Giám đốc Tài chính và Trưởng khối Vận hành.
- [x] Data Engineering không là owner của bảng nào: chỉ là custodian.
- [ ] Bảng chuyến đi có ghi vai trò theo Luật 91/2025 (phần của Hoàng).
- [x] Hành khách (chủ thể dữ liệu) không bị ghi là một vai trò quản trị.
- [ ] Dòng cuối có ít nhất một câu chưa trả lời được (phần của Hoàng).
