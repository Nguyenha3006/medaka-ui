import { useEffect, useState } from "react";
import { AlertTriangle, Check, Copy } from "lucide-react";
import type { ThongBao, Viec } from "../../kieu";
import { dinhDangLuc } from "../../utils/format";

interface BuocBaoKetQuaProps {
  thongBao: ThongBao;
  dangGhi: boolean;
  loiThu: string | null;
  canDoc: string[];
  onDuyetThu: (noiDung: string, daDoc: boolean) => void;
  onSuaViec: (viec: Viec, thayDoi: Partial<Pick<Viec, "nguoi_phu_trach" | "han" | "xong">>) => void;
}

export function BuocBaoKetQua({
  thongBao,
  dangGhi,
  loiThu,
  canDoc,
  onDuyetThu,
  onSuaViec,
}: BuocBaoKetQuaProps) {
  const [noiDungThu, setNoiDungThu] = useState(
    thongBao.thu?.duyet?.thu ?? thongBao.thu?.may ?? ""
  );
  const [daDoc, setDaDoc] = useState(false);
  const [daChep, setDaChep] = useState(false);

  useEffect(() => {
    setNoiDungThu(thongBao.thu?.duyet?.thu ?? thongBao.thu?.may ?? "");
  }, [thongBao.thu?.may, thongBao.thu?.duyet?.thu]);

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-lg border border-[var(--color-human-border)] bg-[var(--color-human-soft)] px-3.5 py-2 text-[13px] text-[var(--color-human-ink)]">
        <strong>Bản nháp</strong> — duyệt xong bạn tự chép và gửi thư.
      </div>

      {canDoc.length > 0 && !daDoc && (
        <div
          role="alert"
          className="rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] p-3.5 flex flex-col gap-2"
        >
          <div className="text-[13.5px] font-semibold text-[var(--color-danger)] flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Câu cần đọc kỹ trước khi duyệt:</span>
          </div>
          <ul className="list-disc pl-5 text-[13px] text-[var(--color-ink)]">
            {canDoc.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setDaDoc(true)}
            className="self-start h-8 px-3 rounded-md text-[12.5px] font-medium text-white bg-[var(--color-danger)] cursor-pointer"
          >
            Đã đọc, không câu nào lộ gì
          </button>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="bkq-thu" className="text-[13.5px] font-semibold text-[var(--color-ink)]">
            Thư báo kết quả (sửa được)
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(noiDungThu);
                  setDaChep(true);
                  setTimeout(() => setDaChep(false), 1800);
                } catch {
                  // ignore
                }
              }}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-[12.5px] font-medium text-[var(--color-accent-ink)] bg-[var(--color-accent-soft)] border border-[var(--color-accent-border)] cursor-pointer"
            >
              {daChep ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{daChep ? "Đã chép" : "Chép thư"}</span>
            </button>
            <button
              type="button"
              disabled={dangGhi}
              onClick={() => onDuyetThu(noiDungThu, daDoc)}
              className="h-8 px-3.5 rounded-lg text-[12.5px] font-medium text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] disabled:opacity-50 cursor-pointer"
            >
              {dangGhi ? "Đang duyệt…" : "Duyệt thư"}
            </button>
          </div>
        </div>

        <textarea
          id="bkq-thu"
          rows={11}
          value={noiDungThu}
          onChange={(e) => {
            setNoiDungThu(e.target.value);
            if (canDoc.length > 0) setDaDoc(false);
          }}
          className="w-full p-4 rounded-xl bg-white border border-[var(--color-line-strong)] text-[14px] leading-relaxed text-[var(--color-ink)]"
        />

        {thongBao.thu?.duyet && (
          <div className="text-[12.5px] text-[var(--color-ok)] flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5" />
            <span>
              Đã duyệt bởi <strong>{thongBao.thu.duyet.nguoi}</strong> ·{" "}
              <span className="tabular-nums">{dinhDangLuc(thongBao.thu.duyet.luc)}</span>
            </span>
          </div>
        )}

        {loiThu && (
          <p
            role="alert"
            className="text-[13px] text-[var(--color-danger)] bg-[var(--color-danger-soft)] border border-[var(--color-danger-border)] rounded-lg px-3 py-2"
          >
            {loiThu}
          </p>
        )}
      </div>

      {/* Checklist table */}
      <div className="flex flex-col gap-2">
        <h4 className="text-[14px] font-semibold text-[var(--color-ink)]">
          Việc cần làm ({thongBao.viec.filter((v) => v.xong).length}/{thongBao.viec.length})
        </h4>
        <div className="border border-[var(--color-line)] rounded-xl overflow-x-auto bg-white">
          <table className="w-full text-left border-collapse min-w-[580px]">
            <thead>
              <tr className="border-b border-[var(--color-line)] bg-[var(--color-canvas)]/70 text-[12.5px] font-medium text-[var(--color-ink-muted)]">
                <th className="py-2.5 pl-4 pr-2 w-12">Xong</th>
                <th className="py-2.5 px-2">Việc cần làm</th>
                <th className="py-2.5 px-2 w-44">Người phụ trách</th>
                <th className="py-2.5 pl-2 pr-4 w-36">Hạn</th>
              </tr>
            </thead>
            <tbody>
              {thongBao.viec.map((v) => (
                <tr
                  key={v.id}
                  className={`border-b border-[var(--color-line)] last:border-b-0 ${
                    v.xong ? "bg-[var(--color-canvas)]/45 text-[var(--color-ink-muted)]" : ""
                  }`}
                >
                  <td className="py-2.5 pl-4 pr-2 align-middle">
                    <input
                      type="checkbox"
                      aria-label={`Đánh dấu xong: ${v.noi_dung}`}
                      checked={v.xong}
                      onChange={(e) => onSuaViec(v, { xong: e.target.checked })}
                      className="w-4 h-4 accent-[#6850a8] cursor-pointer"
                    />
                  </td>
                  <td
                    className={`py-2.5 px-2 text-[13.5px] ${
                      v.xong ? "line-through" : "text-[var(--color-ink)]"
                    }`}
                  >
                    {v.noi_dung}
                  </td>
                  <td className="py-2.5 px-2">
                    <input
                      type="text"
                      aria-label={`Người phụ trách cho ${v.noi_dung}`}
                      defaultValue={v.nguoi_phu_trach}
                      onBlur={(e) => {
                        if (e.target.value !== v.nguoi_phu_trach) {
                          onSuaViec(v, { nguoi_phu_trach: e.target.value });
                        }
                      }}
                      className="w-full h-8 px-2 rounded-md border border-[var(--color-line)] bg-white text-[13px] text-[var(--color-ink)]"
                    />
                  </td>
                  <td className="py-2.5 pl-2 pr-4">
                    <input
                      type="text"
                      aria-label={`Hạn cho ${v.noi_dung}`}
                      defaultValue={v.han}
                      onBlur={(e) => {
                        if (e.target.value !== v.han) {
                          onSuaViec(v, { han: e.target.value });
                        }
                      }}
                      className="w-full h-8 px-2 rounded-md border border-[var(--color-line)] bg-white text-[13px] text-[var(--color-ink)] tabular-nums"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
