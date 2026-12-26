export const TEN_BUOC: { ten: string; ai: "may" | "nguoi" | "phoi_hop" }[] = [
  { ten: "Thu nhận", ai: "may" },
  { ten: "Kiểm tra", ai: "may" },
  { ten: "Tìm lỗi", ai: "may" },
  { ten: "Xem lỗi", ai: "nguoi" },
  { ten: "Chuẩn bị", ai: "phoi_hop" },
  { ten: "Phân công", ai: "nguoi" },
  { ten: "Gộp điểm", ai: "may" },
  { ten: "Quyết định", ai: "nguoi" },
  { ten: "Báo kết quả", ai: "phoi_hop" },
  { ten: "Theo dõi", ai: "phoi_hop" },
];

export const NHAN_MUC: Record<"ro" | "hoi" | "xem", { ten: string; mo_ta: string }> = {
  ro: { ten: "Lỗi rõ", mo_ta: "Cần xác nhận trước khi quyết" },
  hoi: { ten: "Cần hỏi", mo_ta: "Cần kiểm tra ngữ cảnh với đội" },
  xem: { ten: "Cần xem lại", mo_ta: "Máy đọc chưa chắc, người kiểm tra" },
};

export const NHAN_KET_QUA_XEM: Record<
  "dung_la_loi" | "hoi_doi" | "bao_nham" | "khong_cua_doi",
  { ten: string; phim: string; ngan: string }
> = {
  dung_la_loi: { ten: "Đúng là lỗi", phim: "1", ngan: "Đúng lỗi" },
  hoi_doi: { ten: "Hỏi đội", phim: "2", ngan: "Hỏi đội" },
  bao_nham: { ten: "Báo nhầm", phim: "3", ngan: "Báo nhầm" },
  khong_cua_doi: { ten: "Không phải số của đội", phim: "4", ngan: "Không của đội" },
};

export const NHAN_TRANG_THAI: Record<string, string> = {
  may_chua_xong: "Máy chưa đọc xong",
  chua_xem: "Chưa xem",
  dang_xem: "Đang xem",
  cho_quyet: "Chờ quyết định",
  can_quyet_lai: "Cần quyết lại",
  dat: "Đạt",
  yeu_cau_bo_sung: "Yêu cầu bổ sung",
  khong_dat: "Không đạt điều kiện",
  qua_han: "Quá hạn nộp",
  khong_dat_hoac_qua_han: "Không đạt hoặc quá hạn",
  bao_cao_sau_xet_chon: "Báo cáo sau xét chọn",
};

export function dinhDangLuc(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${hh}:${mm} · ${dd}/${mo}/${yyyy}`;
}

export function ghepThuNhac(
  hoSoMa: string,
  tenDoi: string,
  cacCau: string[]
): string {
  const danhSach =
    cacCau.length > 0
      ? cacCau.map((c) => `- ${c}`).join("\n")
      : "- (Chưa có mục nào được đưa vào thư. Hãy đánh dấu cảnh báo là “Đúng là lỗi” hoặc “Hỏi đội”.)";

  return [
    `Kính gửi đội ${tenDoi},`,
    "",
    `Ban tổ chức Hong Kong AI Agents Challenge đã rà soát hồ sơ ${hoSoMa}. Trước khi chuyển sang bước tiếp theo, đề nghị đội kiểm tra và bổ sung các điểm sau:`,
    "",
    danhSach,
    "",
    "Đề nghị đội gửi lại bản cập nhật trong vòng 5 ngày kể từ khi nhận được thư này.",
    "",
    "Trân trọng,",
    "Ban tổ chức",
  ].join("\n");
}
