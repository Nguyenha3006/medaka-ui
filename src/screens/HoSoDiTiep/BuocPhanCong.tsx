import { useEffect, useState } from "react";
import { AlertTriangle, Check } from "lucide-react";
import type { PhanCong } from "../../kieu";
import { dinhDangLuc } from "../../utils/format";
import { MedakaMiniIcon } from "../../components/JapaneseMotifs";

interface BuocPhanCongProps {
  pc: PhanCong;
  dangGhi: boolean;
  loi: string | null;
  onLuu: (chon: Record<string, string | null>) => void;
}

export function BuocPhanCong({ pc, dangGhi, loi, onLuu }: BuocPhanCongProps) {
  const [chonMap, setChonMap] = useState<Record<string, boolean>>({});
  const [lyDoMap, setLyDoMap] = useState<Record<string, string>>({});

  useEffect(() => {
    const c: Record<string, boolean> = {};
    const l: Record<string, string> = {};
    for (const g of pc.giam_khao) {
      c[g.khoa] = g.chon;
      l[g.khoa] = g.ly_do ?? "";
    }
    setChonMap(c);
    setLyDoMap(l);
  }, [pc]);

  const soDangChon = Object.values(chonMap).filter(Boolean).length;

  function guiLuu() {
    const payload: Record<string, string | null> = {};
    for (const g of pc.giam_khao) {
      if (chonMap[g.khoa]) {
        payload[g.khoa] = lyDoMap[g.khoa]?.trim() || null;
      }
    }
    onLuu(payload);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[var(--color-ink-secondary)]">
        <span className="tabular-nums">
          Tối thiểu <strong className="text-[var(--color-ink)]">{pc.toi_thieu}</strong> · Đã chọn{" "}
          <strong className="text-[var(--color-accent-ink)]">{soDangChon}</strong>
        </span>
        <span className="text-[12px] text-[var(--color-ink-muted)]">
          Có cảnh báo liên quan → bắt buộc ghi lý do
        </span>
      </div>

      <div className="border border-[var(--color-line)] rounded-xl overflow-hidden bg-white">
        {pc.giam_khao.map((g) => {
          const daChon = Boolean(chonMap[g.khoa]);
          const coLienQuan = g.lien_quan.length > 0;
          return (
            <div
              key={g.khoa}
              className={`p-4 border-b border-[var(--color-line)] last:border-b-0 flex flex-col gap-2.5 transition-colors ${
                daChon ? "bg-[var(--color-accent-soft)]/45" : ""
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  id={`gk-chon-${g.khoa}`}
                  type="checkbox"
                  checked={daChon}
                  onChange={(e) =>
                    setChonMap((prev) => ({ ...prev, [g.khoa]: e.target.checked }))
                  }
                  className="mt-1 w-4 h-4 accent-[#6850a8] cursor-pointer"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <label
                      htmlFor={`gk-chon-${g.khoa}`}
                      className="text-[14.5px] font-semibold text-[var(--color-ink)] cursor-pointer"
                    >
                      {g.ten}
                    </label>
                    <span className="text-[12.5px] text-[var(--color-ink-muted)] tabular-nums">
                      Đang giữ {g.dang_giao.length} hồ sơ
                      {g.dang_giao.length > 0 ? ` (${g.dang_giao.join(", ")})` : ""}
                    </span>
                  </div>
                  <div className="text-[13px] text-[var(--color-ink-secondary)]">
                    {g.don_vi} · Từ khóa trùng:{" "}
                    <span className="font-medium text-[var(--color-ink)]">
                      {g.hop.join(", ")}
                    </span>
                  </div>

                  {coLienQuan ? (
                    <div className="mt-1 rounded-lg border border-[var(--color-warn-border)] bg-[var(--color-warn-soft)] px-3 py-2 text-[13px] text-[var(--color-warn)] flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 font-semibold">
                        <MedakaMiniIcon size={20} mood="alert" />
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Nghi ngờ liên quan tới đội</span>
                      </div>
                      {g.lien_quan.map((lq, i) => (
                        <div key={i} className="text-[var(--color-ink)]">
                          <span>{lq.chu}</span>
                          {lq.trich && (
                            <span className="block mt-0.5 italic text-[var(--color-ink-secondary)]">
                              “{lq.trich}”
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-[12px] text-[var(--color-ink-muted)]">
                      Không xung đột
                    </div>
                  )}

                  {daChon && coLienQuan && (
                    <div className="mt-1.5 flex flex-col gap-1">
                      <label
                        htmlFor={`gk-lydo-${g.khoa}`}
                        className="text-[12.5px] font-medium text-[var(--color-danger)]"
                      >
                        Lý do vẫn chọn {g.ten} *
                      </label>
                      <input
                        id={`gk-lydo-${g.khoa}`}
                        type="text"
                        value={lyDoMap[g.khoa] ?? ""}
                        onChange={(e) =>
                          setLyDoMap((prev) => ({ ...prev, [g.khoa]: e.target.value }))
                        }
                        placeholder="Ghi rõ vì sao vẫn phân công giám khảo này…"
                        className="h-9 px-3 rounded-lg border border-[var(--color-danger-border)] bg-white text-[13.5px] text-[var(--color-ink)]"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {pc.giao && (
        <div className="rounded-lg border border-[var(--color-ok-border)] bg-[var(--color-ok-soft)] px-3.5 py-2.5 text-[13px] text-[var(--color-ok)] flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            Đã phân công bởi <strong>{pc.giao.nguoi}</strong> ·{" "}
            <span className="tabular-nums">{dinhDangLuc(pc.giao.luc)}</span> ·{" "}
            {pc.giao.ds.map((x) => x.ten).join(", ")}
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
          onClick={guiLuu}
          className="h-10 px-5 rounded-full text-[13.5px] font-semibold text-white bg-[#3d2e6b] hover:bg-[#523d90] disabled:opacity-55 cursor-pointer transition-colors"
        >
          {dangGhi ? "Đang lưu…" : "Lưu phân công"}
        </button>
      </div>
    </div>
  );
}
