import { useState } from "react";
import { AlertTriangle, ChevronDown, ChevronRight, Upload } from "lucide-react";
import type { Diem } from "../../kieu";
import { dinhDangLuc } from "../../utils/format";

interface BuocGopDiemProps {
  diem: Diem | null;
  dangGhi: boolean;
  loi: string | null;
  onNapBang: (file: File) => void;
}

function dinhDangSo(n: number): string {
  return String(n).replace(".", ",");
}

export function BuocGopDiem({ diem, dangGhi, loi, onNapBang }: BuocGopDiemProps) {
  const [moTieuChi, setMoTieuChi] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-[var(--color-ink-muted)]">
          Gộp điểm & gắn cờ độ lệch · Không xếp hạng đội.
        </p>
        <label className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg text-[13px] font-medium text-[var(--color-accent-ink)] bg-[var(--color-accent-soft)] border border-[var(--color-accent-border)] hover:bg-[#e8dffb] cursor-pointer whitespace-nowrap">
          <Upload className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{dangGhi ? "Đang nạp…" : "Nạp bảng điểm Excel"}</span>
          <input
            type="file"
            accept=".xlsx,.xls,.csv"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onNapBang(f);
              e.target.value = "";
            }}
          />
        </label>
      </div>

      {loi && (
        <p
          role="alert"
          className="text-[13px] text-[var(--color-danger)] bg-[var(--color-danger-soft)] border border-[var(--color-danger-border)] rounded-lg px-3 py-2"
        >
          {loi}
        </p>
      )}

      {!diem || !diem.ket_qua ? (
        <div className="rounded-xl border border-dashed border-[var(--color-line-strong)] bg-[var(--color-canvas)] p-6 text-center text-[13.5px] text-[var(--color-ink-muted)]">
          Chưa có bảng điểm.
        </div>
      ) : (
        <>
          {/* Summary row — neutral facts, no ranking */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-canvas)] p-3.5">
              <div className="text-[12px] text-[var(--color-ink-muted)]">Trung bình</div>
              <div className="text-[21px] font-semibold text-[var(--color-ink)] tabular-nums mt-0.5">
                {dinhDangSo(diem.ket_qua.tong)}/100
              </div>
            </div>
            <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-canvas)] p-3.5">
              <div className="text-[12px] text-[var(--color-ink-muted)]">Thấp nhất</div>
              <div className="text-[21px] font-semibold text-[var(--color-ink)] tabular-nums mt-0.5">
                {dinhDangSo(diem.ket_qua.tong_thap)}
              </div>
            </div>
            <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-canvas)] p-3.5">
              <div className="text-[12px] text-[var(--color-ink-muted)]">Cao nhất</div>
              <div className="text-[21px] font-semibold text-[var(--color-ink)] tabular-nums mt-0.5">
                {dinhDangSo(diem.ket_qua.tong_cao)}
              </div>
            </div>
            <div
              className={`rounded-xl border p-3.5 ${
                diem.ket_qua.can_ban_tong
                  ? "border-[var(--color-warn-border)] bg-[var(--color-warn-soft)]"
                  : "border-[var(--color-line)] bg-[var(--color-canvas)]"
              }`}
            >
              <div className="text-[12px] text-[var(--color-ink-muted)]">
                Chênh ({diem.ket_qua.so_giam_khao} giám khảo)
              </div>
              <div
                className={`text-[21px] font-semibold tabular-nums mt-0.5 ${
                  diem.ket_qua.can_ban_tong
                    ? "text-[var(--color-warn)]"
                    : "text-[var(--color-ink)]"
                }`}
              >
                {dinhDangSo(diem.ket_qua.chenh_tong)}
                {diem.ket_qua.can_ban_tong ? " · Cần bàn" : ""}
              </div>
            </div>
          </div>

          <div className="text-[12.5px] text-[var(--color-ink-muted)] tabular-nums">
            Tệp: {diem.tep} · Nạp bởi {diem.nguoi} ({dinhDangLuc(diem.luc)})
            {diem.ket_qua.can_ban_tong ? " · Mức cho phép lệch tổng là 15 điểm." : ""}
          </div>

          <div className="border border-[var(--color-line)] rounded-xl overflow-x-auto bg-white">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[var(--color-line)] bg-[var(--color-canvas)]/70 text-[12.5px] font-medium text-[var(--color-ink-muted)]">
                  <th className="py-2.5 pl-4 pr-2">Tiêu chí</th>
                  <th className="py-2.5 px-2 text-right">Tối đa</th>
                  <th className="py-2.5 px-2 text-right">Trung bình</th>
                  <th className="py-2.5 px-2 text-right">Thấp</th>
                  <th className="py-2.5 px-2 text-right">Cao</th>
                  <th className="py-2.5 px-2 text-right">Chênh</th>
                  <th className="py-2.5 pl-2 pr-4 text-right">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {diem.ket_qua.tieu_chi.map((tc) => {
                  const dangMo = moTieuChi === tc.ten;
                  return (
                    <tr
                      key={tc.ten}
                      onClick={() => setMoTieuChi(dangMo ? null : tc.ten)}
                      className={`border-b border-[var(--color-line)] last:border-b-0 cursor-pointer hover:bg-[var(--color-canvas)] ${
                        tc.can_ban ? "bg-[var(--color-warn-soft)]/55" : ""
                      }`}
                    >
                      <td className="py-3 pl-4 pr-2 text-[14px] font-medium text-[var(--color-ink)]">
                        <span className="inline-flex items-center gap-1.5">
                          {dangMo ? (
                            <ChevronDown className="w-3.5 h-3.5 text-[var(--color-ink-muted)]" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5 text-[var(--color-ink-muted)]" />
                          )}
                          <span>{tc.ten}</span>
                        </span>
                        {dangMo && (
                          <div
                            className="mt-2.5 pl-5 pr-2 pb-1 flex flex-col gap-2 text-[13px] font-normal text-[var(--color-ink-secondary)]"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {tc.nhan_xet.map((nx, i) => (
                              <p key={i}>{nx}</p>
                            ))}
                            {tc.bang_chung.length > 0 && (
                              <div className="flex flex-col gap-1.5 pt-1">
                                <span className="text-[12px] font-semibold text-[var(--color-ink)]">
                                  Bằng chứng liên quan:
                                </span>
                                {tc.bang_chung.map((bc, bi) => (
                                  <div
                                    key={bi}
                                    className="px-2.5 py-1.5 rounded-md bg-white border border-[var(--color-line)]"
                                  >
                                    <span className="quote-highlight">“{bc.trich}”</span>
                                    <span className="text-[12px] text-[var(--color-ink-muted)] ml-2">
                                      ({bc.noi})
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-2 text-right tabular-nums align-top text-[13.5px]">
                        {tc.toi_da}
                      </td>
                      <td className="py-3 px-2 text-right tabular-nums align-top text-[13.5px] font-semibold">
                        {dinhDangSo(tc.trung_binh)}
                      </td>
                      <td className="py-3 px-2 text-right tabular-nums align-top text-[13.5px]">
                        {dinhDangSo(tc.thap)}
                      </td>
                      <td className="py-3 px-2 text-right tabular-nums align-top text-[13.5px]">
                        {dinhDangSo(tc.cao)}
                      </td>
                      <td className="py-3 px-2 text-right tabular-nums align-top text-[13.5px]">
                        {dinhDangSo(tc.chenh)}
                      </td>
                      <td className="py-3 pl-2 pr-4 text-right align-top text-[13px] whitespace-nowrap">
                        {tc.can_ban ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-warn)]">
                            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Cần bàn</span>
                          </span>
                        ) : (
                          <span className="text-[var(--color-ink-muted)]">Đồng đều</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
