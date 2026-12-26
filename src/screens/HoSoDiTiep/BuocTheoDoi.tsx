import { useState } from "react";
import { AlertTriangle, FileBarChart2, Upload, X } from "lucide-react";
import type { TheoDoi } from "../../kieu";
import { MedakaMiniIcon } from "../../components/JapaneseMotifs";

interface BuocTheoDoiProps {
  maHoSo: string;
  tenHoSo: string;
  theoDoi: TheoDoi;
  dangGhi: boolean;
  loi: string | null;
  onNopBaoCao: (payload: {
    ky: string;
    ngay_xet: string;
    tep: File[];
  }) => Promise<boolean>;
}

export function BuocTheoDoi({
  maHoSo,
  tenHoSo,
  theoDoi,
  dangGhi,
  loi,
  onNopBaoCao,
}: BuocTheoDoiProps) {
  const [moBaoCaoQuanLy, setMoBaoCaoQuanLy] = useState(false);
  const [moNopMoi, setMoNopMoi] = useState(false);
  const [ky, setKy] = useState("Quý 3/2027");
  const [ngayXet, setNgayXet] = useState("15/12/2027");
  const [tepChon, setTepChon] = useState<File[]>([]);

  const kq = theoDoi.ket_qua;
  const canXuLy = kq?.canh_bao.filter((c) => c.muc === "can_xu_ly") ?? [];
  const luuY = kq?.canh_bao.filter((c) => c.muc === "luu_y") ?? [];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="rounded-lg border border-[var(--color-human-border)] bg-[var(--color-human-soft)] px-3.5 py-2 text-[13px] text-[var(--color-human-ink)]">
          Không tự duyệt hay dừng giải ngân.
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMoNopMoi(true)}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[13px] font-medium text-[var(--color-accent-ink)] bg-[var(--color-accent-soft)] border border-[var(--color-accent-border)] cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Nộp báo cáo</span>
          </button>
          <button
            type="button"
            onClick={() => setMoBaoCaoQuanLy(true)}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-[13px] font-semibold text-white bg-[#3d2e6b] hover:bg-[#523d90] cursor-pointer whitespace-nowrap transition-colors"
          >
            <FileBarChart2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Báo cáo 1 trang</span>
          </button>
        </div>
      </div>

      {!kq ? (
        <div className="rounded-xl border border-dashed border-[var(--color-line-strong)] bg-[var(--color-canvas)] p-6 text-center text-[13.5px] text-[var(--color-ink-muted)]">
          Chưa có báo cáo theo dõi.
        </div>
      ) : (
        <>
          <div className="text-[13px] text-[var(--color-ink-muted)] tabular-nums">
            Báo cáo quý 2/2027 · Xét tới ngày {kq.ngay_xet}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {[
              { nhan: "Mốc đã xong", gia_tri: kq.chu.moc },
              { nhan: "Báo cáo đã nộp", gia_tri: kq.chu.bao_cao },
              { nhan: "Ngân sách", gia_tri: kq.chu.ngan_sach },
              { nhan: "Đã chuyển", gia_tri: kq.chu.da_chuyen },
              { nhan: "Đã chi", gia_tri: kq.chu.da_chi, canh: true },
            ].map((o) => (
              <div
                key={o.nhan}
                className={`rounded-xl border p-3.5 ${
                  o.canh
                    ? "border-[var(--color-warn-border)] bg-[var(--color-warn-soft)]"
                    : "border-[var(--color-line)] bg-[var(--color-canvas)]"
                }`}
              >
                <div className="text-[12px] text-[var(--color-ink-muted)]">{o.nhan}</div>
                <div
                  className={`text-[18px] font-semibold tabular-nums mt-0.5 ${
                    o.canh ? "text-[var(--color-warn)]" : "text-[var(--color-ink)]"
                  }`}
                >
                  {o.gia_tri}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-[14.5px] font-semibold text-[var(--color-danger)] flex items-center gap-2">
              <MedakaMiniIcon size={22} mood="alert" />
              <span>Cần xử lý ({canXuLy.length})</span>
            </h4>
            <div className="flex flex-col gap-2.5">
              {canXuLy.map((cb, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)]/55 p-4 flex flex-col gap-1.5"
                >
                  <div className="text-[14px] font-semibold text-[var(--color-ink)] flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[var(--color-danger)] shrink-0" />
                    <span>{cb.ten}</span>
                  </div>
                  <p className="text-[13.5px] text-[var(--color-ink)]">{cb.noi_dung}</p>
                  <div className="text-[12.5px] text-[var(--color-ink-secondary)] flex flex-col gap-1 pt-1">
                    {cb.nguon.map((n, ni) => (
                      <div key={ni}>
                        <span>Nguồn: {n.noi}</span>
                        {n.trich && (
                          <span className="ml-1.5">
                            <mark className="quote-highlight">“{n.trich}”</mark>
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <h4 className="text-[14.5px] font-semibold text-[var(--color-ink)]">
              Lưu ý ({luuY.length})
            </h4>
            <div className="flex flex-col gap-2.5">
              {luuY.map((cb, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--color-warn-border)] bg-[var(--color-warn-soft)]/55 p-4 flex flex-col gap-1.5"
                >
                  <div className="text-[14px] font-semibold text-[var(--color-ink)]">
                    {cb.ten}
                  </div>
                  <p className="text-[13.5px] text-[var(--color-ink)]">{cb.noi_dung}</p>
                  <div className="text-[12.5px] text-[var(--color-ink-secondary)] flex flex-col gap-1 pt-1">
                    {cb.nguon.map((n, ni) => (
                      <div key={ni}>
                        <span>Nguồn: {n.noi}</span>
                        {n.trich && (
                          <span className="ml-1.5">
                            <mark className="quote-highlight">“{n.trich}”</mark>
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {theoDoi.cac_bao_cao.length > 0 && (
            <div className="pt-2 border-t border-[var(--color-line)] flex flex-col gap-1.5">
              <h4 className="text-[13px] font-semibold text-[var(--color-ink-muted)]">
                Các kỳ báo cáo đã nhận
              </h4>
              <ul className="text-[13px] text-[var(--color-ink-secondary)] flex flex-col gap-1">
                {theoDoi.cac_bao_cao.map((bc) => (
                  <li key={bc.ma} className="tabular-nums">
                    <strong>{bc.ky}</strong> · {bc.trang_thai}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      {/* Modal: Nhận báo cáo mới */}
      {moNopMoi && (
        <div
          className="fixed inset-0 z-50 bg-[#221d33]/35 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-[var(--color-line)] rounded-xl w-full max-w-md paper-sheet overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--color-line)]">
              <h3 className="text-[16px] font-semibold text-[var(--color-ink)]">
                Nhận báo cáo mới · {maHoSo}
              </h3>
              <button
                type="button"
                onClick={() => setMoNopMoi(false)}
                aria-label="Đóng"
                className="p-1.5 rounded-lg text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-muted)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              className="p-5 flex flex-col gap-3.5"
              onSubmit={async (e) => {
                e.preventDefault();
                const ok = await onNopBaoCao({ ky, ngay_xet: ngayXet, tep: tepChon });
                if (ok) {
                  setTepChon([]);
                  setMoNopMoi(false);
                }
              }}
            >
              <div className="flex flex-col gap-1">
                <label htmlFor="td-ky" className="text-[13px] font-medium">
                  Kỳ báo cáo
                </label>
                <input
                  id="td-ky"
                  type="text"
                  value={ky}
                  onChange={(e) => setKy(e.target.value)}
                  className="h-9 px-3 rounded-lg border border-[var(--color-line-strong)] text-[14px]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="td-ngay" className="text-[13px] font-medium">
                  Ngày xét
                </label>
                <input
                  id="td-ngay"
                  type="text"
                  value={ngayXet}
                  onChange={(e) => setNgayXet(e.target.value)}
                  className="h-9 px-3 rounded-lg border border-[var(--color-line-strong)] text-[14px] tabular-nums"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="td-tep" className="text-[13px] font-medium">
                  Tệp báo cáo (.xlsx, .pdf)
                </label>
                <input
                  id="td-tep"
                  type="file"
                  multiple
                  accept=".xlsx,.pdf,.pptx"
                  onChange={(e) =>
                    setTepChon(e.target.files ? Array.from(e.target.files) : [])
                  }
                  className="text-[13px]"
                />
              </div>
              {loi && (
                <p
                  role="alert"
                  className="text-[13px] text-[var(--color-danger)] bg-[var(--color-danger-soft)] border border-[var(--color-danger-border)] rounded-lg px-3 py-2"
                >
                  {loi}
                </p>
              )}
              <div className="flex justify-end gap-2 pt-2 border-t border-[var(--color-line)]">
                <button
                  type="button"
                  onClick={() => setMoNopMoi(false)}
                  className="h-9 px-3.5 rounded-lg text-[13.5px] font-medium text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)] cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={dangGhi}
                  className="h-9 px-4 rounded-lg text-[13.5px] font-medium text-white bg-[var(--color-accent)] cursor-pointer"
                >
                  {dangGhi ? "Đang lưu…" : "Nhận báo cáo"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Báo cáo quản lý 1 trang */}
      {moBaoCaoQuanLy && kq && (
        <div
          className="fixed inset-0 z-50 bg-[#221d33]/35 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-[var(--color-line)] rounded-xl w-full max-w-2xl paper-sheet overflow-hidden flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--color-line)]">
              <h3 className="text-[16px] font-semibold text-[var(--color-ink)]">
                Báo cáo quản lý 1 trang · {maHoSo} ({tenHoSo})
              </h3>
              <button
                type="button"
                onClick={() => setMoBaoCaoQuanLy(false)}
                aria-label="Đóng"
                className="p-1.5 rounded-lg text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-muted)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto medaka-scroll flex flex-col gap-4 text-[14px]">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-[var(--color-canvas)] border border-[var(--color-line)] p-3">
                  <div className="text-[12px] text-[var(--color-ink-muted)]">Ngân sách</div>
                  <div className="font-semibold tabular-nums">{kq.chu.ngan_sach}</div>
                </div>
                <div className="rounded-lg bg-[var(--color-canvas)] border border-[var(--color-line)] p-3">
                  <div className="text-[12px] text-[var(--color-ink-muted)]">Đã chuyển</div>
                  <div className="font-semibold tabular-nums">{kq.chu.da_chuyen}</div>
                </div>
                <div className="rounded-lg bg-[var(--color-warn-soft)] border border-[var(--color-warn-border)] p-3">
                  <div className="text-[12px] text-[var(--color-ink-muted)]">Đã chi</div>
                  <div className="font-semibold tabular-nums text-[var(--color-warn)]">
                    {kq.chu.da_chi}
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-1.5">Tóm tắt điểm cần người quyết</h4>
                <ul className="list-disc pl-5 flex flex-col gap-1 text-[var(--color-ink-secondary)]">
                  {kq.cho_quyet.map((c, i) => (
                    <li key={i}>{c.noi_dung}</li>
                  ))}
                </ul>
              </div>
              <p className="text-[12.5px] text-[var(--color-ink-muted)] border-t border-[var(--color-line)] pt-3">
                Medaka không duyệt và không dừng giải ngân. Tài liệu này tổng hợp nguồn đối chiếu để người quản lý xem và quyết định.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
