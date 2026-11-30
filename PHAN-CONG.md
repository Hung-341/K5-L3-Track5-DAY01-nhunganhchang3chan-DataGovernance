# Phân công & spec · Track 5 · Day 01

> Nhóm 3 người, gộp 5 vai của [handout 06](docs/handouts/06-capstone-lam-quen-caseco.md) thành 3. Mỗi phần việc ghi kèm **tiêu chí rubric** nó gánh, để biết làm tới đâu là đủ điểm.
> Agent không điền thay phiếu/thẻ (xem [AGENTS.md](AGENTS.md)): nhóm tự viết, agent chỉ review.

## 1. Vai trò

| # | Thành viên | Vai (handout 06) | Gánh tiêu chí rubric | Điểm |
|---:|---|---|---|---:|
| 1 | **Gia Bảo** | Trưởng nhóm + Người trình bày | Bằng chứng (timeline), tóm tắt lãnh đạo, đề xuất, ráp bài, demo | 15 + review toàn bộ |
| 2 | **Hưng** | Steward dữ liệu + Phụ trách rủi ro AI | Quyết định bị thiếu · Vai trò · Kiểu hỏng | 20 + 15 + 10 |
| 3 | **Hoàng** | Phụ trách quyền riêng tư + Kiểm soát/chi phí | Chi phí · Thẻ kiểm soát · Đáng làm không | 10 + 20 + 10 |

## 2. Spec từng người

### Gia Bảo · Trưởng nhóm (A của nhóm)

**Sản phẩm**
- `capstone/<ten-nhom>/REPORT.md`: mục **Dòng thời gian**, **Tóm tắt cho lãnh đạo** (viết cuối, ≤ 3 câu), **Đề xuất của nhóm** + bảng việc cần làm.
- `capstone/<ten-nhom>/cam-ket-nhom.md`: 5 dòng của handout 06 bước 2.
- `TEAM.md`: tên nhóm, lớp, ca được giao, bảng phân công.
- Demo trực quan + slide/A1 trình bày 2 phút.

**Definition of Done**
- [ ] Timeline có đủ 4 mốc: *lỗi bắt đầu → có người thấy → được phát hiện chính thức → được xử lý*, và ghi rõ **thời gian phát hiện** (số ngày giữa "bắt đầu" và "phát hiện").
- [ ] Mỗi dòng timeline có cột Nguồn ghi **tên tệp + ngày/dòng** (vd. `docs/ho-so-ca/xxx.md`, đoạn "…").
- [ ] Cột "Ai thấy" ghi **chức danh**, không ghi tên người, không ghi phòng ban.
- [ ] Tóm tắt lãnh đạo: kết luận (quyết định nào thiếu) · con số đáng chú ý có **khoảng** · đề nghị *chức danh nào duyệt kiểm soát nào, trước ngày nào*.
- [ ] Chạy `python -c "import labkit as L; L.check_submission('capstone/<ten-nhom>')"` sạch, không còn "…".
- [ ] Rà bài theo checklist §4 trước khi nộp.

### Hưng · Steward dữ liệu + Rủi ro AI

**Sản phẩm**
- `REPORT.md` Phần A câu **1–6** (cột Bằng chứng bắt buộc).
- `ban-do-vai-tro.md`: các dòng **Owner / Steward / Custodian / Consumer**, "Dữ liệu này của ai?", "Thế nào là đúng?", "Hỏng thì ai sửa, ai ký?" cho 2 bảng (doanh thu theo kênh, chuyến đi).

**Definition of Done**
- [ ] Câu 4 viết dạng **một quyết định**: *"Chưa ai quyết định [điều gì] cho [dữ liệu/quy trình nào]"*. Không được chỉ là lỗi kỹ thuật ("job lỗi", "sai đơn vị") → mất 10–20 điểm.
- [ ] Câu 5: **một** vai (owner/steward/custodian/consumer) + **một chức danh** + **một câu lý do**. Không ghi "IT", "phòng X", "cả nhóm".
- [ ] Câu 6: chọn 1 trong 5 kiểu hỏng (handout 04 / video 4) + **một dấu hiệu đo được** từ trước (chỉ số nào, ngưỡng nào). Nếu không khớp kiểu nào thì lập luận vì sao.
- [ ] Mỗi câu 1–6 có bằng chứng riêng (rubric: một bằng chứng chỉ tính cho một tiêu chí).
- [ ] Bản đồ vai trò qua checklist cuối handout 06 (không owner nào là phòng ban; Data Engineering không làm owner; hành khách không phải vai quản trị).

### Hoàng · Quyền riêng tư + Kiểm soát/chi phí

**Sản phẩm**
- `REPORT.md` Phần A câu **7** (chi phí) và **Phần B · 3 thẻ kiểm soát**.
- `ban-do-vai-tro.md`: dòng **thuật ngữ Luật 60/2024**, **vai trò theo Luật 91/2025** (bảng chuyến đi), "Ai được dùng, vào mục đích gì?", "Câu nào nhóm chưa trả lời được?".

**Definition of Done**
- [ ] Câu 7 xếp đúng **3 loại**: trực tiếp · làm lại · cơ hội bị lỡ. Số ước đoán ghi **khoảng (min–max) + giả định + nguồn**.
- [ ] Mỗi thẻ đủ **4 tiêu chí**: ngưỡng kiểm tra được (có số) · **một** người ký (chức danh) · chạy tự động trong hệ thống (không phải họp) · bằng chứng để lại (log/bản ghi duyệt/phiếu).
- [ ] 3 thẻ đặt ở **3 điểm khác nhau** của vòng đời dữ liệu (vd. lúc nhập · lúc biến đổi · lúc công bố/ra quyết định) để chặn nhiều lớp.
- [ ] Mỗi thẻ có dòng "Đáng làm không": so `chi phí × số lần chạy/năm` với `xác suất × thiệt hại`, ghi giả định từng tham số.
- [ ] Không dùng "nâng cao nhận thức", "chú ý hơn", "đào tạo" làm kiểm soát.

## 3. Lịch làm (gợi ý)

| Bước | Ai | Việc | Đầu ra |
|---|---|---|---|
| 1 | Cả nhóm | Đọc hồ sơ ca được giao + handout 02–05 | Mỗi người highlight chi tiết có ngày |
| 2 | Gia Bảo | Dựng timeline thô từ highlight | Bảng timeline |
| 3 | Hưng | Phần A câu 1–6 dựa trên timeline | Nháp Phần A |
| 4 | Hoàng | Câu 7 + 3 thẻ (song song bước 3, dùng timeline) | Nháp Phần B |
| 5 | Hưng + Hoàng | Bản đồ vai trò 2 bảng | `ban-do-vai-tro.md` |
| 6 | Gia Bảo | Ráp, viết tóm tắt + đề xuất, cam kết nhóm, chạy `check_submission` | Bài hoàn chỉnh |
| 7 | Cả nhóm | Tập trình bày 2 phút + demo | Sẵn sàng nộp |

## 4. Checklist chấm thử trước khi nộp (Gia Bảo rà)

| Tiêu chí | Điểm | Câu hỏi tự kiểm |
|---|---:|---|
| Quyết định bị thiếu | 20 | Câu 4 đọc lên có phải một *quyết định* (ai đó lẽ ra phải chốt điều gì) không, hay chỉ là lỗi kỹ thuật? |
| Bằng chứng | 15 | Mọi kết luận đều trỏ tới tệp + ngày/dòng? |
| Vai trò | 15 | Một vai, một chức danh, có lý do, không phải IT? |
| Kiểu hỏng | 10 | Có kiểu + dấu hiệu đo được? |
| Chi phí | 10 | Đủ 3 loại, có khoảng + giả định? |
| Thẻ kiểm soát | 20 | Cả 3 thẻ đủ ngưỡng · người ký · tự động · bằng chứng? |
| Đáng làm không | 10 | So chi phí với rủi ro, có giả định? |
| Phiếu ra lớp (cá nhân) | 0/1/2 | Quyết định cụ thể + người giữ là chức danh nghiệp vụ + một câu lý do |
