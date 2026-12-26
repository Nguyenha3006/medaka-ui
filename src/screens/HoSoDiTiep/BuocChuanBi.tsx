import { useState } from "react";
import { Check, Eye, X } from "lucide-react";
import type { BoTaiLieu } from "../../kieu";
import { dinhDangLuc } from "../../utils/format";

interface BuocChuanBiProps {
  maHoSo: string;
  tenHoSo: string;
  bo: BoTaiLieu;
  dangGhi: boolean;
  loi: string | null;
  onDuyet: () => void;
}

export function BuocChuanBi({
  maHoSo,
  tenHoSo,
  bo,
  dangGhi,
  loi,
  onDuyet,
}: BuocChuanBiProps) {
  const [xemBan, setXemBan] = useState<"ban_1_trang" | "bo_tai_lieu" | null>(null);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-canvas)] p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h4 className="text-[14.5px] font-semibold text-[var(--color-ink)]">
              Bản 1 trang
            </h4>
            <p className="text-[12.5px] text-[var(--color-ink-muted)] truncate">
              Tóm tắt · {maHoSo} ({tenHoSo})
            </p>
          </div>
          <button
            type="button"
            onClick={() => setXemBan("ban_1_trang")}
            className="shrink-0 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[13px] font-medium text-[var(--color-accent-ink)] bg-white border border-[var(--color-accent-border)] hover:bg-[var(--color-accent-soft)] cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Xem</span>
          </button>
        </div>

        <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-canvas)] p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h4 className="text-[14.5px] font-semibold text-[var(--color-ink)]">
              Bộ tài liệu chấm
            </h4>
            <p className="text-[12.5px] text-[var(--color-ink-muted)] truncate">
              Slide, thuyết minh & rubric
            </p>
          </div>
          <button
            type="button"
            onClick={() => setXemBan("bo_tai_lieu")}
            className="shrink-0 inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[13px] font-medium text-[var(--color-accent-ink)] bg-white border border-[var(--color-accent-border)] hover:bg-[var(--color-accent-soft)] cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Xem</span>
          </button>
        </div>
      </div>

      {bo.duyet && (
        <div className="rounded-lg border border-[var(--color-ok-border)] bg-[var(--color-ok-soft)] px-3.5 py-2 text-[13px] text-[var(--color-ok)] flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {bo.duyet.nguoi} đã duyệt ·{" "}
            <span className="tabular-nums">{dinhDangLuc(bo.duyet.luc)}</span>
          </span>
        </div>
      )}

      {loi && (
        <p
          role="alert"
          className="text-[13px] text-[var(--color-danger)] bg-[var(--color-danger-soft)] border border-[var(--color-danger-border)] rounded-lg px-3 py-2"
        >
          {loi}
        </p>
      )}

      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={dangGhi || bo.trang_thai === "da_duyet"}
          onClick={onDuyet}
          className="h-10 px-5 rounded-full text-[13.5px] font-semibold text-white bg-[#3d2e6b] hover:bg-[#523d90] disabled:opacity-50 cursor-pointer transition-colors"
        >
          {bo.trang_thai === "da_duyet"
            ? "Đã duyệt 2 bản"
            : dangGhi
            ? "Đang duyệt…"
            : "Duyệt 2 bản"}
        </button>
      </div>

      {xemBan && (
        <div
          className="fixed inset-0 z-50 bg-[#221d33]/35 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-[var(--color-line)] rounded-xl w-full max-w-2xl paper-sheet overflow-hidden flex flex-col max-h-[82vh]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--color-line)]">
              <h3 className="text-[16px] font-semibold text-[var(--color-ink)]">
                {xemBan === "ban_1_trang"
                  ? `Bản giới thiệu 1 trang · ${maHoSo} (${tenHoSo})`
                  : `Bộ tài liệu chấm · ${maHoSo} (${tenHoSo})`}
              </h3>
              <button
                type="button"
                onClick={() => setXemBan(null)}
                aria-label="Đóng bản xem trước"
                className="p-1.5 rounded-lg text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-muted)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto medaka-scroll flex flex-col gap-3 text-[14px] leading-relaxed text-[var(--color-ink)]">
              {xemBan === "ban_1_trang" ? (
                <>
                  <p className="text-[12.5px] text-[var(--color-ink-muted)]">
                    Bản tóm tắt do máy ghép từ nguồn gốc (chỉ để xem trước trong chế độ dữ liệu mẫu; bản thật dùng iframe /ban-nhap/{maHoSo}/ban_1_trang).
                  </p>
                  <div className="rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] p-4 flex flex-col gap-2">
                    <h4 className="font-semibold text-[15px]">
                      {maHoSo} — {tenHoSo}
                    </h4>
                    <p>
                      Mục tiêu: hỗ trợ học sinh tiểu học tiếp cận và thực hành nội dung học tập theo bối cảnh thực tế tại địa phương.
                    </p>
                    <p>
                      Lưu ý đối chiếu: mọi con số mâu thuẫn đã được đặt cạnh nhau trong hồ sơ nguồn để giám khảo tự kiểm tra khi chấm.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-[12.5px] text-[var(--color-ink-muted)]">
                    Gói tệp gửi giám khảo (bản thật dùng iframe /ban-nhap/{maHoSo}/bo_tai_lieu).
                  </p>
                  <ul className="list-disc pl-5 flex flex-col gap-1.5">
                    <li>slide.pptx — Bản thuyết trình gốc của đội</li>
                    <li>thuyet-minh.pdf — Bản thuyết minh chi tiết</li>
                    <li>phieu-cham-rubric.xlsx — Bảng điểm 4 tiêu chí (tổng 100 điểm)</li>
                    <li>tom-tat-doi-chieu.pdf — Các điểm cần lưu ý kèm trang và câu trích</li>
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
