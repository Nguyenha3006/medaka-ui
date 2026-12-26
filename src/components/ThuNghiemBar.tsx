import { mauDangBatGiaLap, mauDatCheDoXemThu } from "../mau";
import { resetMoRong } from "../mau_mo_rong";
import { GhibliSproutIcon } from "./GhibliIcons";

export type CheDoXemThu =
  | "b04_chua_xem"
  | "b04_buoc_5"
  | "b04_buoc_6"
  | "b04_buoc_7"
  | "b04_buoc_8"
  | "b04_buoc_9"
  | "b04_buoc_10"
  | "b03_buoc_8"
  | "mo_vong"
  | "b04_may_loi"
  | "so_trong"
  | "bat_da_doi"
  | "bat_can_doc"
  | "doi_khoa_ai";

interface ThuNghiemBarProps {
  onApDung: (cheDo: CheDoXemThu) => void;
  phienBanGiaLap: number;
}

/**
 * Ô chọn nhỏ để xem thử nhanh các trạng thái của B04, B03 và Mở vòng.
 * Đặt riêng trong tệp này để sau này dễ gỡ bỏ.
 */
export function ThuNghiemBar({ onApDung, phienBanGiaLap }: ThuNghiemBarProps) {
  void phienBanGiaLap;
  const co = mauDangBatGiaLap();

  return (
    <div className="flex items-center gap-2 text-[12px] text-[var(--color-ink-muted)] bg-[var(--color-surface)] border-t border-[var(--color-line)] px-4 md:px-6 py-1.5 shrink-0 flex-wrap">
      <GhibliSproutIcon size={17} />
      <label htmlFor="medaka-xem-thu" className="font-medium whitespace-nowrap">
        Xem thử B04 ở bước…
      </label>
      <select
        id="medaka-xem-thu"
        defaultValue=""
        onChange={(e) => {
          const val = e.target.value as "" | CheDoXemThu;
          if (!val) return;
          if (val === "b04_chua_xem") {
            mauDatCheDoXemThu("b04_chua_xem");
            resetMoRong();
          } else if (
            val === "b04_may_loi" ||
            val === "so_trong" ||
            val === "bat_da_doi" ||
            val === "bat_can_doc" ||
            val === "doi_khoa_ai"
          ) {
            mauDatCheDoXemThu(val);
          }
          onApDung(val);
          e.target.value = "";
        }}
        className="h-7 px-2 rounded-md border border-[var(--color-line-strong)] bg-[var(--color-canvas)] text-[var(--color-ink)] text-[12px] cursor-pointer"
      >
        <option value="">Chọn bước hoặc trạng thái…</option>
        <option value="b04_chua_xem">Đặt lại mẫu ban đầu · B04 bước 4 (Xem lỗi)</option>
        <option value="b04_buoc_5">B04 · Bước 5 (Chuẩn bị)</option>
        <option value="b04_buoc_6">B04 · Bước 6 (Phân công)</option>
        <option value="b04_buoc_7">B04 · Bước 7 (Gộp điểm — cần bàn)</option>
        <option value="b04_buoc_8">B04 · Bước 8 (Quyết định hội đồng)</option>
        <option value="b04_buoc_9">B04 · Bước 9 (Báo kết quả & bảng việc)</option>
        <option value="b04_buoc_10">B04 · Bước 10 (Theo dõi quý 2/2027)</option>
        <option value="b03_buoc_8">B03 · Bước 8 (Chờ hội đồng — 77/100)</option>
        <option value="mo_vong">Màn hình D · Mở vòng (Bộ luật & Giám khảo)</option>
        <option value="b04_may_loi">B04 · Máy chưa đọc được tệp</option>
        <option value="so_trong">Sổ chưa có hồ sơ (trạng thái trống)</option>
        <option value="bat_da_doi">Giả lập người khác vừa đổi ở lần ghi tới</option>
        <option value="bat_can_doc">Giả lập thư có câu đáng ngờ khi duyệt</option>
        <option value="doi_khoa_ai">
          {co.co_khoa ? "Chuyển sang: Chưa có khóa AI" : "Chuyển sang: Có khóa AI"}
        </option>
      </select>

      {(co.bat_da_doi || co.bat_can_doc || co.co_khoa) && (
        <span className="text-[var(--color-accent-ink)] tabular-nums">
          {[
            co.co_khoa ? "Đang giả lập có khóa AI" : null,
            co.bat_da_doi ? "Lần ghi tới sẽ báo da_doi" : null,
            co.bat_can_doc ? "Lần duyệt thư tới sẽ báo can_doc" : null,
          ]
            .filter(Boolean)
            .join(" · ")}
        </span>
      )}
    </div>
  );
}
