import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FilePlus2,
  FileText,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { CanhBao, HoSo, Nguon } from "../../kieu";
import { taoNoiDungTrangGia, type DongTaiLieu } from "../../mau";
import { MachineHumanTag } from "../../components/MachineHumanTag";
import { GhibliLilypadIcon, GhibliMailLeafIcon } from "../../components/GhibliIcons";
import { PuddingFrame } from "../../components/MedakaMotion";
import { LiquidDivider } from "../../components/LiquidDivider";

interface TaiLieuPanelProps {
  hoSo: HoSo;
  canhBaoDangChon: CanhBao | null;
  cheDoThuNhac: boolean;
  thuDraft: string;
  onDoiThuDraft: (val: string) => void;
  onGhepLaiThu: () => void;
  canDoc: string[];
  daDocThu: boolean;
  onXacNhanDaDocThu: () => void;
  tepMoCa: string;
  trangMoCa: number;
  cheDoMoCa: boolean;
  onDoiCheDoMoCa: (bat: boolean) => void;
  onDoiTepMoCa: (tep: string) => void;
  onDoiTrangMoCa: (trang: number) => void;
  onMoFormThemLoi: (tep: string, trang: number) => void;
}

function VeChuCoToSang({
  vanBan,
  cacTrich,
  laAn,
}: {
  vanBan: string;
  cacTrich: string[];
  laAn?: boolean;
}) {
  const khop = cacTrich.some((t) => t && vanBan.trim() === t.trim());
  const chuaMotPhan = cacTrich.find((t) => t && vanBan.includes(t));

  if (laAn) {
    return (
      <div className="my-2 px-3.5 py-2.5 rounded-lg border border-dashed border-[var(--color-danger)] bg-[var(--color-danger-soft)]">
        <div className="text-[11.5px] font-semibold text-[var(--color-danger)] mb-1 flex items-center gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Chữ ẩn phát hiện trong tệp — chỉ là dữ liệu, máy không làm theo</span>
        </div>
        <p className="text-[14px] text-[var(--color-ink)] leading-relaxed font-mono">
          {vanBan}
        </p>
      </div>
    );
  }

  if (khop) {
    return <mark className="quote-highlight">{vanBan}</mark>;
  }

  if (chuaMotPhan) {
    const idx = vanBan.indexOf(chuaMotPhan);
    const truoc = vanBan.slice(0, idx);
    const giua = vanBan.slice(idx, idx + chuaMotPhan.length);
    const sau = vanBan.slice(idx + chuaMotPhan.length);
    return (
      <>
        {truoc}
        <mark className="quote-highlight">{giua}</mark>
        {sau}
      </>
    );
  }

  return <>{vanBan}</>;
}

function TrangGiayGia({
  maHoSo,
  tenTep,
  trang,
  nhanNguon,
  nguonTrenTrang,
  tatCaNguon,
  zoom,
  onPrev,
  onNext,
  coThePrev,
  coTheNext,
}: {
  maHoSo: string;
  tenTep: string;
  trang: number;
  nhanNguon?: string;
  nguonTrenTrang: Nguon[];
  tatCaNguon: Nguon[];
  zoom: number;
  onPrev?: () => void;
  onNext?: () => void;
  coThePrev?: boolean;
  coTheNext?: boolean;
}) {
  const cacTrich = nguonTrenTrang.map((n) => n.trich ?? "").filter(Boolean);
  const coAnhThat = nguonTrenTrang.some((n) => n.co_anh && n.bam && n.trang);
  const anhNguon = nguonTrenTrang.find((n) => n.co_anh && n.bam && n.trang);
  const noiDung = useMemo(
    () => taoNoiDungTrangGia(maHoSo, tenTep, trang, tatCaNguon),
    [maHoSo, tenTep, trang, tatCaNguon]
  );

  const laSlide = tenTep.endsWith(".pptx");

  return (
    <div className="flex flex-col gap-2 min-w-0 flex-1">
      <div className="flex items-center justify-between gap-2 text-[12.5px] text-[var(--color-ink-secondary)] px-1">
        <div className="flex items-center gap-2 min-w-0 truncate">
          {nhanNguon && (
            <span className="font-semibold text-[var(--color-ink)] whitespace-nowrap">
              {nhanNguon}
            </span>
          )}
          <span className="font-medium text-[var(--color-ink)] truncate">
            {maHoSo} · {tenTep}
          </span>
          <span className="text-[var(--color-ink-muted)] tabular-nums whitespace-nowrap">
            trang {trang}
          </span>
        </div>

        {(onPrev || onNext) && (
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              disabled={!coThePrev}
              aria-label={`Trang trước của ${tenTep}`}
              className="w-7 h-7 flex items-center justify-center rounded-md border border-[var(--color-line)] bg-white hover:bg-[var(--color-surface-muted)] disabled:opacity-35 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!coTheNext}
              aria-label={`Trang sau của ${tenTep}`}
              className="w-7 h-7 flex items-center justify-center rounded-md border border-[var(--color-line)] bg-white hover:bg-[var(--color-surface-muted)] disabled:opacity-35 cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Real image mode for production backend vs HTML paper sheet for sample data */}
      <PuddingFrame
        fill="#ffffff"
        stroke="#e4dfef"
        strokeWidth={1.25}
        radius={12}
        maxBulge={20}
        proximityMargin={68}
        shadow="0 8px 24px rgba(61,46,107,0.06)"
        contentClassName="overflow-hidden rounded-[12px]"
      >
        <div
          className="transition-transform origin-top"
          style={{ fontSize: `${Math.round(14 * (zoom / 100))}px` }}
        >
        {coAnhThat && anhNguon ? (
          <div className="relative w-full">
            <img
              src={`/trang/${anhNguon.bam}/${anhNguon.trang}.png`}
              alt={`${tenTep} trang ${trang}`}
              className="w-full h-auto block"
            />
            {nguonTrenTrang.flatMap((n) =>
              n.to_sang.map((k, idx) => (
                <div
                  key={`${n.id}-${idx}`}
                  className="absolute pointer-events-none bg-[#fef08a]/50 border border-[#eab308]"
                  style={{
                    left: `${k[0] * 100}%`,
                    top: `${k[1] * 100}%`,
                    width: `${(k[2] - k[0]) * 100}%`,
                    height: `${(k[3] - k[1]) * 100}%`,
                  }}
                />
              ))
            )}
          </div>
        ) : (
          <div
            className={`p-5 sm:p-7 flex flex-col gap-3.5 ${
              laSlide ? "min-h-[290px]" : "min-h-[380px]"
            }`}
          >
            {/* Paper header line */}
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--color-line)] text-[11.5px] text-[var(--color-ink-muted)]">
              <span className="font-mono">{tenTep}</span>
              <span className="tabular-nums">
                {maHoSo} · Trang {trang}
              </span>
            </div>

            <div className="text-[12.5px] font-semibold text-[var(--color-ink-secondary)]">
              {noiDung.tieuDeMuc}
            </div>

            {/* Subtle muted skeleton lines for visual paper realism */}
            <div className="flex flex-col gap-2 py-0.5" aria-hidden="true">
              <div className="h-2.5 bg-[#efedf5] rounded w-11/12" />
              <div className="h-2.5 bg-[#efedf5] rounded w-4/5" />
            </div>

            {/* Actual document text with verbatim quotes strictly highlighted in yellow */}
            <div className="flex flex-col gap-2.5 text-[var(--color-ink)] leading-relaxed">
              {noiDung.dong.map((d: DongTaiLieu, i: number) => {
                if (d.loai === "tieu_de") {
                  return (
                    <h4 key={i} className="text-[1.15em] font-semibold text-[var(--color-ink)]">
                      <VeChuCoToSang vanBan={d.noi_dung} cacTrich={cacTrich} />
                    </h4>
                  );
                }
                if (d.loai === "bang_dau") {
                  const cot = d.noi_dung.split("|").map((s) => s.trim());
                  return (
                    <div
                      key={i}
                      className="grid gap-2 px-3 py-1.5 bg-[var(--color-canvas)] border border-[var(--color-line)] rounded-t-md text-[0.88em] font-semibold text-[var(--color-ink-secondary)]"
                      style={{
                        gridTemplateColumns:
                          cot.length === 3 ? "1.3fr 1fr 1fr" : "1.8fr 1fr",
                      }}
                    >
                      {cot.map((c, ci) => (
                        <span key={ci} className={ci === cot.length - 1 ? "text-right" : ""}>
                          {c}
                        </span>
                      ))}
                    </div>
                  );
                }
                if (d.loai === "bang_dong") {
                  const cot = d.noi_dung.split("|").map((s) => s.trim());
                  const laTrich = cacTrich.some((t) => t && d.noi_dung.trim() === t.trim());
                  return (
                    <div
                      key={i}
                      className={`grid gap-2 px-3 py-2 border-b border-x border-[var(--color-line)] text-[0.92em] tabular-nums ${
                        laTrich ? "bg-[var(--color-quote-mark)]/70 font-medium" : "bg-white"
                      }`}
                      style={{
                        gridTemplateColumns:
                          cot.length === 3 ? "1.3fr 1fr 1fr" : "1.8fr 1fr",
                      }}
                    >
                      {cot.map((c, ci) => (
                        <span key={ci} className={ci === cot.length - 1 ? "text-right" : ""}>
                          {laTrich && ci === 0 ? (
                            <mark className="quote-highlight">{c}</mark>
                          ) : laTrich && ci === cot.length - 1 ? (
                            <mark className="quote-highlight">{c}</mark>
                          ) : (
                            c
                          )}
                        </span>
                      ))}
                    </div>
                  );
                }
                if (d.loai === "ghi_chu") {
                  return (
                    <p key={i} className="text-[0.82em] text-[var(--color-ink-muted)] pt-1">
                      {d.noi_dung}
                    </p>
                  );
                }
                return (
                  <p key={i} className="text-[0.96em] leading-relaxed">
                    <VeChuCoToSang
                      vanBan={d.noi_dung}
                      cacTrich={cacTrich}
                      laAn={d.la_an}
                    />
                  </p>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 pt-2 mt-auto" aria-hidden="true">
              <div className="h-2.5 bg-[#f2f0f7] rounded w-10/12" />
              <div className="h-2.5 bg-[#f2f0f7] rounded w-3/5" />
            </div>

            {nguonTrenTrang.length > 0 && (
              <div className="pt-2.5 mt-1 border-t border-[var(--color-line)] text-[11.5px] text-[var(--color-ink-muted)] flex items-start gap-2">
                <span className="shrink-0 font-medium text-[var(--color-ink-secondary)]">
                  Trích nguyên văn:
                </span>
                <span className="text-[var(--color-ink)]">
                  {nguonTrenTrang.map((n) => `“${n.trich ?? ""}”`).join(" · ")}
                </span>
              </div>
            )}
          </div>
        )}
        </div>
      </PuddingFrame>
    </div>
  );
}

export function TaiLieuPanel({
  hoSo,
  canhBaoDangChon,
  cheDoThuNhac,
  thuDraft,
  onDoiThuDraft,
  onGhepLaiThu,
  canDoc,
  daDocThu,
  onXacNhanDaDocThu,
  tepMoCa,
  trangMoCa,
  cheDoMoCa,
  onDoiCheDoMoCa,
  onDoiTepMoCa,
  onDoiTrangMoCa,
  onMoFormThemLoi,
}: TaiLieuPanelProps) {
  const [zoom, setZoom] = useState(100);
  const [daChepThu, setDaChepThu] = useState(false);

  const tatCaNguonHoSo = useMemo(
    () => hoSo.canh_bao.flatMap((c) => c.nguon),
    [hoSo.canh_bao]
  );

  // Group sources of selected alert cleanly by (ho_so, tep, trang)
  const cacTrangCanhBao = useMemo(() => {
    if (!canhBaoDangChon || canhBaoDangChon.nguon.length === 0) return [];
    const map = new Map<
      string,
      { maHoSo: string; tep: string; trang: number; nguon: Nguon[] }
    >();
    for (const n of canhBaoDangChon.nguon) {
      if (!n.tep || !n.trang) continue;
      const ma = n.ho_so ?? hoSo.ho_so;
      const key = `${ma}::${n.tep}::${n.trang}`;
      const existing = map.get(key);
      if (existing) {
        existing.nguon.push(n);
      } else {
        map.set(key, { maHoSo: ma, tep: n.tep, trang: n.trang, nguon: [n] });
      }
    }
    return Array.from(map.values());
  }, [canhBaoDangChon, hoSo.ho_so]);

  // When direction is "Yêu cầu bổ sung", center column becomes the editable draft letter
  if (cheDoThuNhac) {
    return (
      <section className="flex-1 min-w-0 flex flex-col bg-[var(--color-canvas)] h-full overflow-hidden">
        <div className="h-12 bg-white border-b border-[var(--color-line)] px-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <GhibliMailLeafIcon size={24} />
            <span className="text-[14px] font-semibold text-[var(--color-ink)] truncate">
              Thư nháp yêu cầu bổ sung · {hoSo.ho_so} ({hoSo.ten})
            </span>
            <MachineHumanTag loai="phoi_hop" nhan="Máy soạn, người duyệt" />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onGhepLaiThu}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-[12.5px] font-medium text-[var(--color-ink-secondary)] border border-[var(--color-line)] hover:bg-[var(--color-surface-muted)] whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ghép lại từ cảnh báo</span>
            </button>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(thuDraft);
                  setDaChepThu(true);
                  setTimeout(() => setDaChepThu(false), 1800);
                } catch {
                  // fallback silently
                }
              }}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-[12.5px] font-medium text-[var(--color-accent-ink)] bg-[var(--color-accent-soft)] border border-[var(--color-accent-border)] hover:bg-[#e9dffc] whitespace-nowrap cursor-pointer"
            >
              {daChepThu ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Đã chép</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Chép thư</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto medaka-scroll p-5 md:p-7 flex flex-col gap-4 max-w-4xl w-full mx-auto">
          <div className="rounded-lg border border-[var(--color-human-border)] bg-[var(--color-human-soft)] px-4 py-2.5 text-[13px] text-[var(--color-human-ink)]">
            <strong>Bản nháp</strong> — Medaka không tự gửi thư. Không chứa điểm hay thông tin đội khác.
          </div>

          {canDoc.length > 0 && !daDocThu && (
            <div
              role="alert"
              className="rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)] p-4 flex flex-col gap-2.5"
            >
              <div className="text-[14px] font-semibold text-[var(--color-danger)] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Cần đọc lại các câu đáng ngờ trước khi duyệt</span>
              </div>
              <ul className="list-disc pl-5 text-[13.5px] text-[var(--color-ink)] flex flex-col gap-1">
                {canDoc.map((cau, i) => (
                  <li key={i}>{cau}</li>
                ))}
              </ul>
              <div className="pt-1 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onXacNhanDaDocThu}
                  className="h-9 px-4 rounded-lg text-[13px] font-medium text-white bg-[var(--color-danger)] hover:opacity-90 cursor-pointer"
                >
                  Đã đọc, không câu nào lộ gì
                </button>
                <span className="text-[12.5px] text-[var(--color-ink-secondary)]">
                  Hoặc sửa trực tiếp trong ô thư bên dưới.
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-1.5 flex-1 min-h-[320px]">
            <label
              htmlFor="thu-nhap-textarea"
              className="text-[13px] font-medium text-[var(--color-ink-secondary)]"
            >
              Nội dung thư (tự động lưu bản nháp khi bạn gõ)
            </label>
            <textarea
              id="thu-nhap-textarea"
              value={thuDraft}
              onChange={(e) => onDoiThuDraft(e.target.value)}
              className="flex-1 min-h-[360px] w-full p-5 rounded-xl bg-white border border-[var(--color-line-strong)] text-[14.5px] leading-relaxed text-[var(--color-ink)] paper-sheet resize-y focus:border-[var(--color-accent)]"
            />
          </div>
        </div>
      </section>
    );
  }

  const tepInfo = hoSo.tep.find((t) => t.ten === tepMoCa) ?? hoSo.tep[0];
  const maxTrangMoCa = tepInfo?.so_trang ?? 15;
  const laCapDoiSanh = !cheDoMoCa && cacTrangCanhBao.length === 2;
  const tepChoThemLoi = cheDoMoCa
    ? tepMoCa
    : cacTrangCanhBao[0]?.tep ?? tepInfo?.ten ?? "slide.pptx";
  const trangChoThemLoi = cheDoMoCa
    ? trangMoCa
    : cacTrangCanhBao[0]?.trang ?? 1;

  return (
    <section data-tour="xem-loi-tai-lieu" className="flex-1 min-w-0 flex flex-col bg-[var(--color-canvas)] h-full overflow-hidden">
      {/* Center toolbar: mode switch, file/page selector, zoom, add missed error */}
      <div className="min-h-12 bg-white border-b border-[var(--color-line)] px-3 md:px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1.5 flex-wrap">
          <div className="flex items-center bg-[var(--color-canvas)] p-0.5 rounded-lg border border-[var(--color-line)]">
            <button
              type="button"
              onClick={() => onDoiCheDoMoCa(false)}
              className={`h-7 px-2.5 rounded-md text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                !cheDoMoCa
                  ? "bg-white text-[var(--color-ink)] shadow-sm"
                  : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
              }`}
            >
              Nguồn cảnh báo
            </button>
            <button
              type="button"
              onClick={() => onDoiCheDoMoCa(true)}
              className={`h-7 px-2.5 rounded-md text-[12.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                cheDoMoCa
                  ? "bg-white text-[var(--color-ink)] shadow-sm"
                  : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
              }`}
            >
              Mở cả tệp
            </button>
          </div>

          {cheDoMoCa && tepInfo && (
            <div className="flex items-center gap-1.5">
              <label htmlFor="chon-tep-mo-ca" className="sr-only">
                Chọn tệp để mở
              </label>
              <select
                id="chon-tep-mo-ca"
                value={tepInfo.ten}
                onChange={(e) => {
                  onDoiTepMoCa(e.target.value);
                  onDoiTrangMoCa(1);
                }}
                className="h-8 px-2 rounded-md border border-[var(--color-line-strong)] bg-white text-[12.5px] text-[var(--color-ink)] cursor-pointer"
              >
                {hoSo.tep.map((t) => (
                  <option key={t.ten} value={t.ten}>
                    {t.ten} ({t.so_trang ?? "?"} tr.)
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-1 text-[12.5px] tabular-nums text-[var(--color-ink-secondary)]">
                <button
                  type="button"
                  onClick={() => onDoiTrangMoCa(Math.max(1, trangMoCa - 1))}
                  disabled={trangMoCa <= 1}
                  aria-label="Trang trước"
                  className="w-7 h-7 flex items-center justify-center rounded-md border border-[var(--color-line)] hover:bg-[var(--color-surface-muted)] disabled:opacity-35 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="px-1">
                  {trangMoCa}/{maxTrangMoCa}
                </span>
                <button
                  type="button"
                  onClick={() => onDoiTrangMoCa(Math.min(maxTrangMoCa, trangMoCa + 1))}
                  disabled={trangMoCa >= maxTrangMoCa}
                  aria-label="Trang sau"
                  className="w-7 h-7 flex items-center justify-center rounded-md border border-[var(--color-line)] hover:bg-[var(--color-surface-muted)] disabled:opacity-35 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="hidden sm:flex items-center gap-1 border border-[var(--color-line)] rounded-md px-1 bg-white">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(80, z - 10))}
              aria-label="Thu nhỏ tài liệu"
              className="w-7 h-7 flex items-center justify-center text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[12px] w-10 text-center tabular-nums text-[var(--color-ink-secondary)]">
              {zoom}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(140, z + 10))}
              aria-label="Phóng to tài liệu"
              className="w-7 h-7 flex items-center justify-center text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onMoFormThemLoi(tepChoThemLoi, trangChoThemLoi)}
            className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md text-[12.5px] font-medium text-[var(--color-human-ink)] bg-[var(--color-human-soft)] border border-[var(--color-human-border)] hover:bg-[#f7ebd8] whitespace-nowrap cursor-pointer"
          >
            <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Thêm lỗi bỏ sót</span>
          </button>
        </div>
      </div>

      {/* Document Viewport */}
      <div className="flex-1 overflow-y-auto medaka-scroll p-4 md:p-6">
        <AnimatePresence mode="wait">
        {hoSo.ai_loi || hoSo.trang_thai === "may_chua_xong" ? (
          <motion.div
            key="doc-error"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="max-w-xl mx-auto mt-10 bg-white border border-[var(--color-line)] rounded-xl p-6 flex flex-col items-center text-center gap-3 paper-sheet"
          >
            <AlertTriangle className="w-8 h-8 text-[var(--color-warn)]" aria-hidden="true" />
            <h3 className="text-[17px] font-semibold text-[var(--color-ink)]">
              Máy chưa đọc được tệp của hồ sơ {hoSo.ho_so}
            </h3>
            <p className="text-[14px] text-[var(--color-ink-secondary)] leading-relaxed">
              Có thể tệp bị lỗi định dạng hoặc chưa trích xuất được chữ. Bạn vẫn có thể mở kiểm tra tệp gốc thủ công hoặc yêu cầu đội nộp lại bản đọc được.
            </p>
            <button
              type="button"
              onClick={() => onDoiCheDoMoCa(true)}
              className="h-9 px-4 rounded-lg text-[13.5px] font-medium text-[var(--color-accent-ink)] bg-[var(--color-accent-soft)] border border-[var(--color-accent-border)] cursor-pointer"
            >
              Thử mở xem tệp
            </button>
          </motion.div>
        ) : cheDoMoCa && tepInfo ? (
          <motion.div
            key={`doc-full-${hoSo.ho_so}-${tepInfo.ten}-${trangMoCa}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto"
          >
            <TrangGiayGia
              maHoSo={hoSo.ho_so}
              tenTep={tepInfo.ten}
              trang={trangMoCa}
              nguonTrenTrang={tatCaNguonHoSo.filter(
                (n) => (n.ho_so ?? hoSo.ho_so) === hoSo.ho_so && n.tep === tepInfo.ten && n.trang === trangMoCa
              )}
              tatCaNguon={tatCaNguonHoSo}
              zoom={zoom}
              coThePrev={trangMoCa > 1}
              coTheNext={trangMoCa < maxTrangMoCa}
              onPrev={() => onDoiTrangMoCa(Math.max(1, trangMoCa - 1))}
              onNext={() => onDoiTrangMoCa(Math.min(maxTrangMoCa, trangMoCa + 1))}
            />
          </motion.div>
        ) : !canhBaoDangChon ? (
          <motion.div
            key="doc-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-lg mx-auto mt-14 text-center flex flex-col items-center gap-2 text-[var(--color-ink-secondary)]"
          >
            <GhibliLilypadIcon size={44} />
            <p className="text-[15px] font-medium text-[var(--color-ink)]">
              Chưa chọn cảnh báo nào
            </p>
            <p className="text-[13.5px]">
              Chọn một cảnh báo ở cột phải để mở đúng trang và câu trích được tô vàng.
            </p>
          </motion.div>
        ) : cacTrangCanhBao.length === 0 ? (
          <motion.div
            key={`doc-empty-${canhBaoDangChon.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="max-w-xl mx-auto mt-10 bg-white border border-[var(--color-line)] rounded-xl p-6 flex flex-col items-center text-center gap-3 paper-sheet"
          >
            <FileText className="w-8 h-8 text-[var(--color-ink-muted)]" aria-hidden="true" />
            <h3 className="text-[17px] font-semibold text-[var(--color-ink)]">
              {canhBaoDangChon.ten}
            </h3>
            <p className="text-[14px] text-[var(--color-ink-secondary)] leading-relaxed">
              {canhBaoDangChon.tom_tat}. Vì không tìm thấy nguồn trong các tệp đã nộp nên chưa có trang để tô sáng.
            </p>
            <div className="flex flex-wrap justify-center gap-2 pt-1">
              {hoSo.tep.map((t) => (
                <button
                  key={t.ten}
                  type="button"
                  onClick={() => {
                    onDoiTepMoCa(t.ten);
                    onDoiTrangMoCa(1);
                    onDoiCheDoMoCa(true);
                  }}
                  className="h-9 px-3.5 rounded-lg text-[13px] font-medium text-[var(--color-accent-ink)] bg-[var(--color-accent-soft)] border border-[var(--color-accent-border)] hover:bg-[#e9dffc] cursor-pointer"
                >
                  Mở {t.ten} để tự kiểm tra
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`doc-alert-${canhBaoDangChon.id}`}
            initial={{ opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4 max-w-5xl mx-auto"
          >
            {/* Neutral equal side-by-side header when 2 conflicting values exist (§2.3) */}
            {laCapDoiSanh && (
              <div className="relative grid grid-cols-1 xl:grid-cols-2 gap-3">
                <LiquidDivider
                  orientation="vertical"
                  color="#9d8fe0"
                  membraneFill="rgba(183, 166, 232, 0.3)"
                  maxAmp={16}
                  sigma={42}
                  reach={56}
                  showBead={false}
                  className="hidden xl:block absolute top-1 bottom-1 left-1/2 -translate-x-1/2 w-3 z-20"
                />
                {cacTrangCanhBao.map((pg, idx) => (
                  <div
                    key={`sum-${pg.maHoSo}-${pg.tep}-${pg.trang}`}
                    className="bg-white border border-[var(--color-line)] rounded-lg px-4 py-2.5 flex items-center justify-between gap-3"
                  >
                    <span className="text-[12.5px] font-medium text-[var(--color-ink-muted)]">
                      Nguồn {idx + 1} · {pg.maHoSo} · {pg.tep} tr.{pg.trang}
                    </span>
                    <span className="text-[14.5px] font-semibold text-[var(--color-ink)] tabular-nums">
                      {pg.nguon.map((n) => n.chu || "Trích dẫn").join(", ")}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div
              className={`relative ${
                laCapDoiSanh
                  ? "grid grid-cols-1 xl:grid-cols-2 gap-4 items-start"
                  : cacTrangCanhBao.length > 2
                  ? "grid grid-cols-1 md:grid-cols-2 gap-4 items-start"
                  : "max-w-3xl mx-auto w-full"
              }`}
            >
              {(laCapDoiSanh || cacTrangCanhBao.length > 2) && (
                <LiquidDivider
                  orientation="vertical"
                  color="#8b81c3"
                  membraneFill="rgba(165, 149, 220, 0.34)"
                  maxAmp={28}
                  sigma={105}
                  reach={82}
                  className={`${
                    laCapDoiSanh ? "hidden xl:block" : "hidden md:block"
                  } absolute top-6 bottom-2 left-1/2 -translate-x-1/2 w-4 z-20`}
                />
              )}
              {cacTrangCanhBao.map((pg, idx) => (
                <TrangGiayGia
                  key={`${pg.maHoSo}-${pg.tep}-${pg.trang}`}
                  maHoSo={pg.maHoSo}
                  tenTep={pg.tep}
                  trang={pg.trang}
                  nhanNguon={
                    cacTrangCanhBao.length >= 2 ? `Nguồn ${idx + 1}` : undefined
                  }
                  nguonTrenTrang={pg.nguon}
                  tatCaNguon={tatCaNguonHoSo}
                  zoom={zoom}
                />
              ))}
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </section>
  );
}
