# Báo cáo nhóm · Mổ xẻ một sự cố

- **Nhóm:** nhunganhchang3chan
- **Thành viên:** Gia Bảo (Trưởng nhóm, Người trình bày) · Hưng (Steward dữ liệu, Phụ trách rủi ro AI) · Hoàng (Phụ trách quyền riêng tư, Kiểm soát/chi phí)
- **Ca được giao:** Mars Climate Orbiter (NASA, 1999)

> [!TIP]
> **Viết theo lối "không đổ lỗi"** (blameless): tìm quyết định và quy trình còn thiếu, không tìm người để trách. Ghi chức danh, không ghi tên người.

Nguồn chính: hồ sơ ca [`docs/ho-so-ca/mars-climate-orbiter.md`](../../docs/ho-so-ca/mars-climate-orbiter.md) và báo cáo gốc *NASA MCO Mishap Investigation Board Phase I Report* (10/11/1999), viết tắt **MIB**. "tr." là số trang in trên báo cáo, trùng với số trang của tệp PDF.

## Tóm tắt cho lãnh đạo (viết sau cùng, tối đa 3 câu)

Người đọc chỉ đọc phần này vẫn phải biết chuyện gì xảy ra và cần làm gì. Đưa kết luận lên đầu, chi tiết để ở dưới.

- **Kết luận:** sự cố xảy ra vì quyết định nào chưa ai ra? …
- **Con số đáng chú ý nhất:** thiệt hại hoặc độ trễ phát hiện, kèm khoảng ước đoán. …
- **Đề nghị:** chức danh nào phê duyệt kiểm soát nào, trước ngày nào. …

## Dòng thời gian

Từ lúc lỗi bắt đầu đến lúc được phát hiện và xử lý. Khoảng cách giữa "bắt đầu" và "phát hiện" là thời gian phát hiện; ghi rõ nó.

| Ngày | Sự kiện | Ai thấy hoặc làm (chức danh) | Nguồn (tệp, dòng) |
|---|---|---|---|
| … | Lỗi bắt đầu | … | … |
| … | … | … | … |
| … | Được phát hiện | … | … |
| … | Được xử lý | … | … |

## Phần A · Phiếu mổ xẻ

| # | Câu hỏi | Trả lời | Bằng chứng (tệp, ngày, dòng) |
|---|---|---|---|
| 1 | Tóm tắt sự cố trong một câu | Ngày 23/9/1999, tàu Mars Climate Orbiter mất liên lạc khi vào quỹ đạo sao Hỏa vì đội điều hướng tính quỹ đạo bằng dữ liệu xung lực ghi sai đơn vị, dù sai lệch đã được thấy từ tháng 4/1999. | MIB tr.13: mất tín hiệu lúc 09:04:52 UTC ngày 23/9/1999, không bắt lại được. MIB tr.14: điểm cận thực tế khoảng 57 km, trong khi kế hoạch là 226 km (tr.13). Hồ sơ ca, đoạn "Sự kiện". |
| 2 | Lỗi gì tồn tại? | Phần mềm mặt đất SM_FORCES của nhà thầu ghi xung lực của các lần đốt động cơ chỉnh động lượng (AMD) theo lbf·s. Đặc tả giao tiếp (SIS) yêu cầu N·s. Phần mềm điều hướng đọc số đó như N·s, nên tác động của mỗi lần đốt bị tính thấp đi 4,45 lần. Đặc tả có sẵn nhưng không được dùng khi phát triển và kiểm thử phần mềm, và không có kiểm thử đầu cuối cho phần mềm này. | MIB tr.16 (nguyên nhân gốc: "failure to use metric units"). MIB tr.17: SIS quy định N·s, sai số 4,45 lần. MIB tr.25 (nguyên nhân góp phần số 8): SIS "not properly used", kiểm thử đầu cuối không được thực hiện. |
| 3 | Ai đã thấy, khi nào? | **Đội điều hướng vận hành** (Trưởng nhóm điều hướng và Kỹ sư điều hướng MCO) thấy trước tiên. Tháng 4/1999, chỉ trong vòng một tuần sau khi dùng được tệp AMD, họ thấy dữ liệu bất thường cho thấy quỹ đạo bị đánh giá thấp. Suốt mùa xuân và mùa hè 1999, sai lệch giữa các lời giải quỹ đạo chỉ được báo không chính thức. Các bên trao đổi bằng email, không mở phiếu ISA. Từ 15 đến 23/9, điểm cận dự tính tụt xuống 150–170 km, rồi còn 110 km khoảng một giờ trước khi vào quỹ đạo. Phương án hiệu chỉnh TCM-5 chỉ được bàn miệng và không được thực hiện. | MIB tr.18 (tháng 4/1999, "within a week"). MIB tr.13 ("only informally reported", "not resolved"; 150–170 km; 110 km). MIB tr.22 ("relied on e-mail… instead of… ISA"). MIB tr.19 (TCM-5 "discussed verbally… never executed"). MIB tr.24 (chức danh trưởng nhóm điều hướng và kỹ sư điều hướng MCO). |
| 4 | Quyết định nào đã không được ra? | **Chưa ai quyết định sai lệch quỹ đạo đến mức nào thì bất thường trong dữ liệu xung lực AMD bắt buộc phải mở phiếu ISA, và chức danh nào chốt cách xử lý, cho luồng dữ liệu đi từ phần mềm mặt đất của nhà thầu vào mô hình quỹ đạo của đội điều hướng.** Chuỗi ba bước đứt ở bước 3: lỗi có thật (bước 1), có người thấy (bước 2), nhưng không có quyết định chính thức nào được ra trước ngày 23/9. | MIB tr.22: vấn đề "slipping through the cracks" vì không dùng hệ thống theo dõi sự cố. MIB tr.13: các sai lệch "were not resolved". MIB tr.27: dự án không có bộ tiêu chí Go/No-Go cho TCM-5. |
| 5 | Vai trò nào lẽ ra phải ra quyết định đó (owner, steward, custodian, consumer)? Ghi một chức danh và lý do | **Owner · Kỹ sư hệ thống nhiệm vụ (Mission Systems Engineer) của dự án MCO.** Lý do: dữ liệu AMD đi qua ranh giới giữa đội tàu vũ trụ, nhà thầu phần mềm mặt đất và đội điều hướng. Chỉ chức danh đứng trên cả các phía này mới có quyền quy định thế nào là đúng cho giao diện, và quyết định khi nào một bất thường phải lên quy trình chính thức. Đội điều hướng là consumer: họ đã thấy và đã báo, nhưng không có quyền chốt. Nhóm phần mềm của nhà thầu là custodian của tệp AMD. | MIB tr.21 (nguyên nhân góp phần số 4): kỹ thuật hệ thống không chuyển tiếp đầy đủ sang giai đoạn vận hành, bỏ lỡ nhiều cơ hội phát hiện lỗi đơn vị. MIB tr.23: khuyến nghị bổ nhiệm kỹ sư hệ thống nhiệm vụ làm "bridge" giữa hệ thống tàu và hệ thống mặt đất. |
| 6 | Gần với kiểu hỏng nào trong 5 kiểu? Dấu hiệu nào lẽ ra đo được từ trước? | **Kiểu 2 · Chính sách không ai thực thi.** Quy tắc có trên giấy nhưng không ai buộc làm theo: SIS đã quy định N·s, và quy trình ISA đã có sẵn. **Dấu hiệu đo được:** tàu tự tính ΔV của mỗi lần AMD (đúng hệ mét) và gửi về Trái Đất. Nếu so với ΔV trong tệp AMD mặt đất, tỉ số sẽ là khoảng 1 : 4,45 ngay từ tháng 4/1999. Ngưỡng đề xuất: ΔV hai nguồn lệch quá 10% ở 3 lần AMD liên tiếp thì bắt buộc mở ISA. Một dấu hiệu thứ hai: từ tháng 4 đến tháng 9/1999, số phiếu ISA mở cho sai lệch điều hướng bằng 0, dù sai lệch đã được ghi nhận. | MIB tr.25: SIS có nhưng không được dùng. MIB tr.24: một số thành viên "did not recognize the purpose and the use of the ISA". MIB tr.22: tàu tự tính và gửi ΔV về, so sánh sớm "might have uncovered the units problem". MIB tr.17: tàu dùng đúng hệ mét, sai số 4,45. |
| 7 | Thiệt hại theo 3 loại: trực tiếp, làm lại, cơ hội bị lỡ (ước đoán ghi khoảng và giả định) | … | … |

## Phần B · Thẻ kiểm soát

### Thẻ 1

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | … |
| Đặt ở đâu | … |
| Ngưỡng hoặc điều kiện | … |
| Người ký (một chức danh) | … |
| Tự động thế nào | … |
| Bằng chứng để lại | … |
| Đáng làm không (chi phí × số lần chạy so với xác suất × thiệt hại; giả định) | … |

### Thẻ 2

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | … |
| Đặt ở đâu | … |
| Ngưỡng hoặc điều kiện | … |
| Người ký (một chức danh) | … |
| Tự động thế nào | … |
| Bằng chứng để lại | … |
| Đáng làm không | … |

### Thẻ 3

| Mục | Nội dung |
|---|---|
| Tên kiểm soát | … |
| Đặt ở đâu | … |
| Ngưỡng hoặc điều kiện | … |
| Người ký (một chức danh) | … |
| Tự động thế nào | … |
| Bằng chứng để lại | … |
| Đáng làm không | … |

## Đề xuất của nhóm

Kiểm soát nhóm đề cử là "rẻ nhất mà vẫn chặn được sự cố", và lý do (một đoạn ngắn):

…

| Việc cần làm | Chủ trì (một chức danh) | Hạn | Ưu tiên (cao, vừa, thấp) |
|---|---|---|---|
| … | … | … | … |
