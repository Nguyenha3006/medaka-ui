import { useState } from "react";
import { Check } from "lucide-react";
import type { KetQuaHoiDong, ThongBao } from "../../kieu";
import { dinhDangLuc } from "../../utils/format";

interface BuocQuyetDinhProps {
  thongBao: ThongBao;
  dangGhi: boolean;
  loi: string | null;
  onGhi: (payload: {
    ket_qua: KetQuaHoiDong;
    ly_do: string;
    phan_hoi: string;
    nguoi_phu_trach: string;
  }) => void;
}

const NHAN_KQ: Record<KetQuaHoiDong, string> = {
  duoc_chon: "Được chọn",
  khong_duoc_chon: "Không được chọn",
  khong_dat: "Không đạt điều kiện",
  qua_han: "Quá hạn nộp",
};

export function BuocQuyetDinh({
  thongBao,
  dangGhi,
  loi,
  onGhi,
}: BuocQuyetDinhProps) {
  const [ketQua, setKetQua] = useState<KetQuaHoiDong>(
    thongBao.hoi_dong?.ket_qua ?? thongBao.chon_duoc[0] ?? "duoc_chon"
  );
  const [lyDo, setLyDo] = useState(thongBao.hoi_dong?.ly_do ?? "");
  const [phanHoi, setPhanHoi] = useState("");
  const [nguoiPhuTrach, setNguoiPhuTrach] = useState("Lan Anh");

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg bg-[var(--color-canvas)] border border-[var(--color-line)] px-3.5 py-2.5 text-[13.5px] text-[var(--color-ink-secondary)]">
        <strong className="text-[var(--color-ink)]">Căn cứ:</strong> {thongBao.can_cu}
      </div>

      <fieldset className="flex flex-wrap gap-2.5">
        <legend className="text-[13px] font-semibold text-[var(--color-ink)] mb-1.5">
          Kết quả hội đồng
        </legend>
        {thongBao.chon_duoc.map((kq) => {
          const active = ketQua === kq;
          return (
            <label
              key={kq}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-[14px] font-medium cursor-pointer transition-colors ${
                active
                  ? "bg-[var(--color-accent-soft)] border-[var(--color-accent)] text-[var(--color-accent-ink)]"
                  : "bg-white border-[var(--color-line-strong)] text-[var(--color-ink)] hover:bg-[var(--color-canvas)]"
              }`}
            >
              <input
                type="radio"
                name="kq-hoi-dong"
                checked={active}
                onChange={() => setKetQua(kq)}
                className="accent-[#6850a8]"
              />
              <span>{NHAN_KQ[kq]}</span>
            </label>
          );
        })}
      </fieldset>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="hd-ly-do" className="text-[13px] font-medium text-[var(--color-ink)]">
            Lý do nội bộ *
          </label>
          <textarea
            id="hd-ly-do"
            rows={3}
            value={lyDo}
            onChange={(e) => setLyDo(e.target.value)}
            placeholder="Căn cứ quyết định (không vào thư)…"
            className="w-full px-3 py-2 rounded-lg border border-[var(--color-line-strong)] text-[14px] text-[var(--color-ink)]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="hd-phan-hoi" className="text-[13px] font-medium text-[var(--color-ink)]">
            Phản hồi gửi đội (tùy chọn)
          </label>
          <textarea
            id="hd-phan-hoi"
            rows={3}
            value={phanHoi}
            onChange={(e) => setPhanHoi(e.target.value)}
            placeholder="Góp ý chuyên môn ngắn (không kèm điểm)…"
            className="w-full px-3 py-2 rounded-lg border border-[var(--color-line-strong)] text-[14px] text-[var(--color-ink)]"
          />
        </div>
      </div>

      <div className="max-w-xs flex flex-col gap-1.5">
        <label htmlFor="hd-phu-trach" className="text-[13px] font-medium text-[var(--color-ink)]">
          Người phụ trách
        </label>
        <input
          id="hd-phu-trach"
          type="text"
          value={nguoiPhuTrach}
          onChange={(e) => setNguoiPhuTrach(e.target.value)}
          className="h-10 px-3 rounded-lg border border-[var(--color-line-strong)] text-[14px]"
        />
      </div>

      {thongBao.hoi_dong && (
        <div className="rounded-lg border border-[var(--color-ok-border)] bg-[var(--color-ok-soft)] px-3.5 py-2.5 text-[13.5px] text-[var(--color-ok)] flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            Đã ghi <strong>{NHAN_KQ[thongBao.hoi_dong.ket_qua]}</strong> bởi{" "}
            <strong>{thongBao.hoi_dong.nguoi}</strong> ·{" "}
            <span className="tabular-nums">{dinhDangLuc(thongBao.hoi_dong.luc)}</span>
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

      <div>
        <button
          type="button"
          disabled={dangGhi}
          onClick={() =>
            onGhi({
              ket_qua: ketQua,
              ly_do: lyDo,
              phan_hoi: phanHoi,
              nguoi_phu_trach: nguoiPhuTrach,
            })
          }
          className="h-10 px-5 rounded-full text-[13.5px] font-semibold text-white bg-[#3d2e6b] hover:bg-[#523d90] disabled:opacity-55 cursor-pointer transition-colors"
        >
          {dangGhi ? "Đang ghi…" : "Ghi quyết định"}
        </button>
      </div>
    </div>
  );
}
