import { useState } from "react";
import { FileText, Upload, X } from "lucide-react";
import { LoiApi, nopHoSo } from "../api";
import type { HoSo, May } from "../kieu";

interface NopHoSoModalProps {
  mo: boolean;
  may: May | null;
  onDong: () => void;
  onNopXong: (hs: HoSo) => void;
}

export function NopHoSoModal({ mo, may, onDong, onNopXong }: NopHoSoModalProps) {
  const [ma, setMa] = useState("B06");
  const [giuTepCu, setGiuTepCu] = useState(false);
  const [tepChon, setTepChon] = useState<File[]>([]);
  const [dangNop, setDangNop] = useState(false);
  const [loi, setLoi] = useState<string | null>(null);

  if (!mo) return null;

  const thongBaoAi = may?.co_khoa
    ? "Nội dung hồ sơ sẽ được gửi tới Google Gemini để AI đọc. Email và số điện thoại được che, trừ ở trang chỉ có ảnh. Tên người không che."
    : "Chưa có khóa AI, nên chỉ có phần máy kiểm. Không gửi gì ra ngoài.";

  async function xuLyNop(e: React.FormEvent) {
    e.preventDefault();
    setLoi(null);
    if (!ma.trim()) {
      setLoi("Chưa nhập mã hồ sơ. Hãy điền mã ví dụ B06 rồi bấm nộp lại.");
      return;
    }
    if (tepChon.length === 0) {
      setLoi("Chưa chọn tệp nào. Hãy chọn ít nhất một tệp .pdf, .pptx hoặc .xlsx.");
      return;
    }
    setDangNop(true);
    try {
      const tepPayload = await Promise.all(
        tepChon.map(async (f) => {
          const buf = await f.arrayBuffer();
          let binary = "";
          const bytes = new Uint8Array(buf.slice(0, 2048));
          for (let i = 0; i < bytes.length; i++) {
            binary += String.fromCharCode(bytes[i]);
          }
          return { ten: f.name, b64: btoa(binary) };
        })
      );
      const hs = await nopHoSo({
        ma: ma.trim().toUpperCase(),
        tep: tepPayload,
        giu_tep_cu: giuTepCu,
      });
      setTepChon([]);
      onNopXong(hs);
    } catch (err) {
      if (err instanceof LoiApi) {
        setLoi(err.message);
      } else {
        setLoi("Không nộp được hồ sơ. Hãy thử lại.");
      }
    } finally {
      setDangNop(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1d1a2e]/35 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tieu-de-nop-ho-so"
    >
      <div className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-xl w-full max-w-lg paper-sheet overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-line)]">
          <h2 id="tieu-de-nop-ho-so" className="text-[17px] font-semibold text-[var(--color-ink)]">
            Nộp hồ sơ mới
          </h2>
          <button
            type="button"
            onClick={onDong}
            aria-label="Đóng hộp thoại nộp hồ sơ"
            className="p-1.5 rounded-lg text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-muted)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={xuLyNop} className="p-5 flex flex-col gap-4">
          <div className="text-[13px] leading-relaxed px-3.5 py-2.5 rounded-lg bg-[var(--color-machine-soft)] border border-[var(--color-machine-border)] text-[var(--color-machine-ink)]">
            {thongBaoAi}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="nop-ma-ho-so" className="text-[14px] font-medium text-[var(--color-ink)]">
              Mã hồ sơ
            </label>
            <input
              id="nop-ma-ho-so"
              type="text"
              value={ma}
              onChange={(e) => setMa(e.target.value)}
              placeholder="Ví dụ: B06"
              className="h-10 px-3 rounded-lg border border-[var(--color-line-strong)] text-[14px] text-[var(--color-ink)] focus:border-[var(--color-accent)]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="nop-tep-ho-so" className="text-[14px] font-medium text-[var(--color-ink)]">
              Chọn tệp (.pdf, .pptx, .xlsx)
            </label>
            <label
              htmlFor="nop-tep-ho-so"
              className="flex flex-col items-center justify-center gap-2 border border-dashed border-[var(--color-line-strong)] rounded-lg py-5 px-4 bg-[var(--color-canvas)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-soft)] transition-colors cursor-pointer text-center"
            >
              <Upload className="w-5 h-5 text-[var(--color-accent)]" aria-hidden="true" />
              <span className="text-[14px] text-[var(--color-ink)] font-medium">
                Bấm để chọn một hoặc nhiều tệp
              </span>
              <span className="text-[12px] text-[var(--color-ink-muted)]">
                Hỗ trợ slide (.pptx), thuyết minh (.pdf) và bảng tính (.xlsx)
              </span>
              <input
                id="nop-tep-ho-so"
                type="file"
                multiple
                accept=".pdf,.pptx,.xlsx"
                className="sr-only"
                onChange={(e) => {
                  const files = e.target.files ? Array.from(e.target.files) : [];
                  setTepChon(files);
                  setLoi(null);
                }}
              />
            </label>

            {tepChon.length > 0 && (
              <ul className="mt-1 flex flex-col gap-1">
                {tepChon.map((f, i) => (
                  <li
                    key={`${f.name}-${i}`}
                    className="flex items-center justify-between text-[13px] px-3 py-1.5 rounded-md bg-[var(--color-surface-muted)] text-[var(--color-ink)]"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <FileText className="w-3.5 h-3.5 text-[var(--color-ink-muted)] shrink-0" aria-hidden="true" />
                      <span className="truncate">{f.name}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setTepChon((prev) => prev.filter((_, idx) => idx !== i))}
                      className="text-[12px] text-[var(--color-ink-muted)] hover:text-[var(--color-danger)] ml-2 cursor-pointer"
                    >
                      Bỏ
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <label className="flex items-center gap-2 text-[14px] text-[var(--color-ink-secondary)] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={giuTepCu}
              onChange={(e) => setGiuTepCu(e.target.checked)}
              className="w-4 h-4 accent-[#6850a8]"
            />
            <span>Giữ lại tệp cũ nếu mã hồ sơ đã tồn tại (nộp bổ sung)</span>
          </label>

          {loi && (
            <p role="alert" className="text-[13px] text-[var(--color-danger)] bg-[var(--color-danger-soft)] border border-[var(--color-danger-border)] rounded-lg px-3 py-2">
              {loi}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[var(--color-line)]">
            <button
              type="button"
              onClick={onDong}
              className="h-10 px-4 rounded-lg text-[14px] font-medium text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)] cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={dangNop}
              className="h-10 px-5 rounded-lg text-[14px] font-medium text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {dangNop ? "Đang nộp…" : "Nộp hồ sơ"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
