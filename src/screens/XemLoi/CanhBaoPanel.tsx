import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  History,
  Trash2,
} from "lucide-react";
import type { CanhBao, HoSo, Huong, KetQuaXem, Muc } from "../../kieu";
import type { BanNhapHoSo } from "../../utils/drafts";
import {
  dinhDangLuc,
  NHAN_KET_QUA_XEM,
  NHAN_MUC,
  NHAN_TRANG_THAI,
} from "../../utils/format";
import { MachineHumanTag } from "../../components/MachineHumanTag";
import { MedakaMiniIcon } from "../../components/JapaneseMotifs";
import { PuddingFrame } from "../../components/MedakaMotion";

interface CanhBaoPanelProps {
  hoSo: HoSo;
  canhBaoChonId: string | null;
  onChonCanhBao: (id: string) => void;
  tabPhai: "canh_bao" | "quyet_dinh";
  onDoiTabPhai: (tab: "canh_bao" | "quyet_dinh") => void;
  dangChoChuyenMuc: boolean;
  dangGhi: boolean;
  loiDanhGia: string | null;
  daDoiDanhGia: boolean;
  onDanhGia: (ketQua: KetQuaXem, soSai: string[]) => void;
  onXacNhanDaDoiDanhGia: () => void;
  banNhap: BanNhapHoSo;
  onDoiBanNhap: (capNhat: Partial<BanNhapHoSo>) => void;
  loiQuyetDinh: string | null;
  daDoiQuyetDinh: boolean;
  canDocThu: string[];
  daDocThu: boolean;
  onGhiQuyetDinh: () => void;
  onXacNhanDaDoiQuyetDinh: () => void;
  onRutLoi: (id: string) => void;
}

const THU_TU_MUC: Muc[] = ["ro", "hoi", "xem"];

export function CanhBaoPanel({
  hoSo,
  canhBaoChonId,
  onChonCanhBao,
  tabPhai,
  onDoiTabPhai,
  dangChoChuyenMuc,
  dangGhi,
  loiDanhGia,
  daDoiDanhGia,
  onDanhGia,
  onXacNhanDaDoiDanhGia,
  banNhap,
  onDoiBanNhap,
  loiQuyetDinh,
  daDoiQuyetDinh,
  canDocThu,
  daDocThu,
  onGhiQuyetDinh,
  onXacNhanDaDoiQuyetDinh,
  onRutLoi,
}: CanhBaoPanelProps) {
  const [moChonSo, setMoChonSo] = useState<string | null>(null);
  const [soChon, setSoChon] = useState<string[]>([]);
  const [moLichSu, setMoLichSu] = useState(false);

  const tongCb = hoSo.canh_bao.length;
  const daXem = hoSo.da_xem;
  const conChuaXem = tongCb - daXem;
  const cbChon: CanhBao | null =
    hoSo.canh_bao.find((c) => c.id === canhBaoChonId) ?? hoSo.canh_bao[0] ?? null;

  const laQuaHan =
    banNhap.huong === "khong_dat_hoac_qua_han" && banNhap.vi_sao === "qua_han";
  const canLyDoChoQua = banNhap.huong === "dat" && hoSo.con_loi.length > 0;

  return (
    <aside data-tour="xem-loi-canh-bao" className="w-full md:w-[390px] xl:w-[420px] shrink-0 bg-white border-t md:border-t-0 md:border-l border-[var(--color-line)] flex flex-col h-full overflow-hidden">
      {/* Top tab switch so reviewer sees all 7 alerts cleanly AND reaches Decision without scrolling hunts */}
      <div className="px-4 pt-3 pb-2.5 border-b border-[var(--color-line)] flex flex-col gap-2.5 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-[15px] font-semibold text-[var(--color-ink)] truncate tabular-nums">
              {hoSo.ho_so} · {hoSo.ten}
            </h2>
            <p className="text-[12px] text-[var(--color-ink-muted)] tabular-nums">
              {daXem}/{tongCb} cảnh báo đã xem
              {hoSo.nguoi_them.length > 0
                ? ` · ${hoSo.nguoi_them.length} lỗi tự thêm`
                : ""}
            </p>
          </div>
          <MachineHumanTag loai="nguoi" nhan="Người quyết" />
        </div>

        <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[#f4f0fb] border border-[#dfd8f0]">
          {(
            [
              { id: "canh_bao", label: `Cảnh báo (${daXem}/${tongCb})` },
              { id: "quyet_dinh", label: "Quyết định" },
            ] as const
          ).map((item) => {
            const active = tabPhai === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onDoiTabPhai(item.id)}
                className={`relative z-10 h-8 rounded-full text-[13px] font-semibold transition-colors tabular-nums cursor-pointer ${
                  active
                    ? "text-white"
                    : "text-[var(--color-ink-secondary)] hover:text-[#2b2147]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="cb-tab-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#3d2e6b] -z-10"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto medaka-scroll">
        <AnimatePresence mode="wait">
        {tabPhai === "canh_bao" ? (
          <motion.div
            key="panel-cb"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.18 }}
            className="flex flex-col"
          >
            {tongCb === 0 ? (
              <div className="p-6 text-center flex flex-col items-center gap-2">
                <MedakaMiniIcon size={52} mood="sleepy" />
                <CheckCircle2 className="w-5 h-5 text-[var(--color-ok)]" aria-hidden="true" />
                <p className="text-[14.5px] font-medium text-[var(--color-ink)]">
                  Không còn cảnh báo nào
                </p>
                <p className="text-[13px] text-[var(--color-ink-secondary)]">
                  Máy không gắn cảnh báo nào cho hồ sơ này. Bạn có thể chuyển sang quyết định.
                </p>
                <button
                  type="button"
                  onClick={() => onDoiTabPhai("quyet_dinh")}
                  className="mt-2 h-9 px-4 rounded-lg text-[13.5px] font-medium text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] cursor-pointer"
                >
                  Chuyển sang Quyết định
                </button>
              </div>
            ) : (
              <>
                {/* Compact grouped alert list — all 7 alerts of B04 visible cleanly */}
                <div className="px-3 py-2 border-b border-[var(--color-line)]">
                  {THU_TU_MUC.map((muc) => {
                    const nhom = hoSo.canh_bao.filter((c) => c.muc === muc);
                    if (nhom.length === 0) return null;
                    return (
                      <div key={muc} className="mb-2 last:mb-0">
                        <div className="px-2 py-1 text-[11.5px] font-semibold text-[var(--color-ink-muted)] flex items-center justify-between">
                          <span>{NHAN_MUC[muc].ten}</span>
                          <span className="tabular-nums">{nhom.length}</span>
                        </div>
                        <ul className="flex flex-col gap-0.5">
                          {nhom.map((cb) => {
                            const dangChon = cbChon?.id === cb.id;
                            const dg = cb.danh_gia;
                            return (
                              <li key={cb.id}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onChonCanhBao(cb.id);
                                    setMoChonSo(null);
                                  }}
                                  className={`w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                    dangChon
                                      ? "bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)]"
                                      : "hover:bg-[var(--color-canvas)] text-[var(--color-ink)]"
                                  }`}
                                >
                                  <span
                                    className={`text-[13.5px] truncate ${
                                      dangChon ? "font-semibold" : "font-medium"
                                    }`}
                                  >
                                    {cb.ten}
                                  </span>
                                  <span className="text-[11.5px] shrink-0 whitespace-nowrap tabular-nums">
                                    {dg ? (
                                      <span className="text-[var(--color-ok)] font-medium">
                                        {NHAN_KET_QUA_XEM[dg.ket_qua].ngan}
                                      </span>
                                    ) : (
                                      <span className="text-[var(--color-ink-muted)]">
                                        Chưa xem
                                      </span>
                                    )}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                {/* Done banner */}
                {conChuaXem === 0 && (
                  <div className="mx-4 mt-3 p-3 rounded-lg bg-[var(--color-ok-soft)] border border-[var(--color-ok-border)] flex items-center justify-between gap-2">
                    <span className="text-[13px] font-medium text-[var(--color-ok)]">
                      Đã xem hết {tongCb}/{tongCb} cảnh báo
                    </span>
                    <button
                      type="button"
                      onClick={() => onDoiTabPhai("quyet_dinh")}
                      className="h-8 px-3 rounded-md text-[12.5px] font-medium text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] whitespace-nowrap cursor-pointer"
                    >
                      Ghi quyết định
                    </button>
                  </div>
                )}

                {/* Active alert detail & 1–4 keyboard decision buttons */}
                <AnimatePresence mode="wait">
                {cbChon && (
                  <motion.div
                    key={cbChon.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="p-3"
                  >
                    <PuddingFrame
                      fill="#faf8fe"
                      stroke="#dfd8f0"
                      strokeWidth={1.25}
                      radius={18}
                      maxBulge={15}
                      proximityMargin={60}
                      shadow="0 6px 16px rgba(61,46,107,0.05)"
                      contentClassName="p-3.5 flex flex-col gap-3"
                    >
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--color-ink-muted)]">
                        <span>{NHAN_MUC[cbChon.muc].ten}</span>
                        <span className="tabular-nums">
                          ↑↓ · 1–{cbChon.chon_so.length > 0 ? "4" : "3"}
                        </span>
                      </div>
                      <h3 className="text-[16px] font-semibold text-[var(--color-ink)] leading-snug">
                        {cbChon.ten}
                      </h3>
                      <p className="text-[13.5px] text-[var(--color-ink-secondary)] leading-relaxed">
                        {cbChon.tom_tat}
                      </p>
                      {!cbChon.vao_thu && (
                        <p className="text-[12px] font-medium text-[var(--color-warn)] bg-[var(--color-warn-soft)] border border-[var(--color-warn-border)] rounded-md px-2.5 py-1 mt-0.5 self-start">
                          Chỉ lưu nội bộ · không vào thư
                        </p>
                      )}
                    </div>

                    {/* 0.7s guard notice */}
                    {dangChoChuyenMuc && (
                      <p className="text-[11.5px] text-[var(--color-ink-muted)]">
                        Đợi 0,7s chống bấm nhầm…
                      </p>
                    )}

                    {/* Action Buttons */}
                    <div
                      className="grid grid-cols-1 gap-1.5"
                      aria-busy={dangChoChuyenMuc || dangGhi}
                    >
                      {(["dung_la_loi", "hoi_doi", "bao_nham"] as KetQuaXem[]).map(
                        (kq) => {
                          const info = NHAN_KET_QUA_XEM[kq];
                          const daChon = cbChon.danh_gia?.ket_qua === kq;
                          return (
                            <button
                              key={kq}
                              type="button"
                              disabled={dangChoChuyenMuc || dangGhi}
                              onClick={() => {
                                setMoChonSo(null);
                                onDanhGia(kq, []);
                              }}
                              className={`h-10 px-3.5 rounded-lg border text-[13.5px] font-medium flex items-center justify-between transition-colors cursor-pointer disabled:opacity-60 ${
                                daChon
                                  ? "bg-[var(--color-accent)] text-white border-[var(--color-accent)]"
                                  : "bg-white text-[var(--color-ink)] border-[var(--color-line-strong)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-soft)]"
                              }`}
                            >
                              <span>{info.ten}</span>
                              <kbd
                                className={`text-[11.5px] font-mono px-1.5 py-0.5 rounded ${
                                  daChon
                                    ? "bg-white/20 text-white"
                                    : "bg-[var(--color-canvas)] text-[var(--color-ink-muted)]"
                                }`}
                              >
                                {info.phim}
                              </kbd>
                            </button>
                          );
                        }
                      )}

                      {cbChon.chon_so.length > 0 && (
                        <button
                          type="button"
                          disabled={dangChoChuyenMuc || dangGhi}
                          onClick={() => {
                            if (moChonSo === cbChon.id) {
                              setMoChonSo(null);
                            } else {
                              setMoChonSo(cbChon.id);
                              setSoChon(cbChon.danh_gia?.so_sai ?? []);
                            }
                          }}
                          className={`h-10 px-3.5 rounded-lg border text-[13.5px] font-medium flex items-center justify-between transition-colors cursor-pointer disabled:opacity-60 ${
                            cbChon.danh_gia?.ket_qua === "khong_cua_doi" ||
                            moChonSo === cbChon.id
                              ? "bg-[var(--color-accent)] text-white border-[var(--color-accent)]"
                              : "bg-white text-[var(--color-ink)] border-[var(--color-line-strong)] hover:border-[var(--color-accent)] hover:bg-[var(--color-accent-soft)]"
                          }`}
                        >
                          <span>Không phải số của đội</span>
                          <kbd
                            className={`text-[11.5px] font-mono px-1.5 py-0.5 rounded ${
                              cbChon.danh_gia?.ket_qua === "khong_cua_doi" ||
                              moChonSo === cbChon.id
                                ? "bg-white/20 text-white"
                                : "bg-[var(--color-canvas)] text-[var(--color-ink-muted)]"
                            }`}
                          >
                            4
                          </kbd>
                        </button>
                      )}
                    </div>

                    {/* Picker when option 4 ("Không phải số của đội") is expanded */}
                    {moChonSo === cbChon.id && cbChon.chon_so.length > 0 && (
                      <div className="p-3 rounded-lg bg-[var(--color-canvas)] border border-[var(--color-accent-border)] flex flex-col gap-2">
                        <p className="text-[12.5px] font-medium text-[var(--color-ink)]">
                          Chọn số nào không phải của đội:
                        </p>
                        {cbChon.chon_so.map((srcId) => {
                          const nguon = cbChon.nguon.find((n) => n.id === srcId);
                          const checked = soChon.includes(srcId);
                          return (
                            <label
                              key={srcId}
                              className="flex items-start gap-2 text-[13px] text-[var(--color-ink)] cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  setSoChon((prev) =>
                                    prev.includes(srcId)
                                      ? prev.filter((x) => x !== srcId)
                                      : [...prev, srcId]
                                  )
                                }
                                className="mt-0.5 w-4 h-4 accent-[#6850a8]"
                              />
                              <span>
                                <strong>{nguon?.chu ?? srcId}</strong>
                                {nguon?.tep && (
                                  <span className="text-[var(--color-ink-muted)]">
                                    {" "}
                                    — {nguon.tep} tr.{nguon.trang}
                                  </span>
                                )}
                              </span>
                            </label>
                          );
                        })}
                        <button
                          type="button"
                          disabled={soChon.length === 0 || dangGhi}
                          onClick={() => {
                            onDanhGia("khong_cua_doi", soChon);
                            setMoChonSo(null);
                          }}
                          className="h-9 mt-1 px-3 rounded-lg text-[13px] font-medium text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] disabled:opacity-45 cursor-pointer"
                        >
                          Xác nhận không phải số của đội
                        </button>
                      </div>
                    )}

                    {/* Inline error right next to action buttons */}
                    {loiDanhGia && (
                      <div
                        role="alert"
                        className="text-[13px] text-[var(--color-danger)] bg-[var(--color-danger-soft)] border border-[var(--color-danger-border)] rounded-lg px-3 py-2 flex flex-col gap-2"
                      >
                        <span>{loiDanhGia}</span>
                        {daDoiDanhGia && (
                          <button
                            type="button"
                            onClick={onXacNhanDaDoiDanhGia}
                            className="self-start h-8 px-3 rounded-md text-[12.5px] font-medium text-white bg-[var(--color-danger)] hover:opacity-90 cursor-pointer"
                          >
                            Đã đọc, cho ghi lại
                          </button>
                        )}
                      </div>
                    )}

                    {/* Show sentence that will enter the letter when marked "Đúng là lỗi" or "Hỏi đội" */}
                    {cbChon.danh_gia && (
                      <div className="rounded-lg bg-[var(--color-surface-muted)] border border-[var(--color-line)] px-3 py-2.5 flex flex-col gap-1.5 text-[12.5px]">
                        <div className="text-[var(--color-ink-secondary)]">
                          Đã ghi bởi <strong>{cbChon.danh_gia.nguoi}</strong> ·{" "}
                          <span className="tabular-nums">
                            {dinhDangLuc(cbChon.danh_gia.luc)}
                          </span>
                        </div>
                        {(cbChon.danh_gia.ket_qua === "dung_la_loi" ||
                          cbChon.danh_gia.ket_qua === "hoi_doi") &&
                          (cbChon.vao_thu ? (
                            <div className="text-[var(--color-ink)] leading-relaxed pt-1 border-t border-[var(--color-line)]">
                              <span className="font-medium text-[var(--color-ink-secondary)] block mb-0.5">
                                Câu sẽ vào thư:
                              </span>
                              {cbChon.danh_gia.ket_qua === "dung_la_loi"
                                ? cbChon.sua
                                : cbChon.hoi}
                            </div>
                          ) : (
                            <div className="text-[var(--color-ink-muted)] pt-1 border-t border-[var(--color-line)]">
                              Không đưa vào thư gửi đội.
                            </div>
                          ))}
                      </div>
                    )}
                    </PuddingFrame>
                  </motion.div>
                )}
                </AnimatePresence>

                {/* User-added missed errors */}
                {hoSo.nguoi_them.length > 0 && (
                  <div className="px-4 pb-4 border-t border-[var(--color-line)] pt-3">
                    <h4 className="text-[12.5px] font-semibold text-[var(--color-ink-muted)] mb-2">
                      Lỗi máy bỏ sót đã thêm ({hoSo.nguoi_them.length})
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {hoSo.nguoi_them.map((lt) => (
                        <li
                          key={lt.id}
                          className="rounded-lg bg-[var(--color-human-soft)] border border-[var(--color-human-border)] px-3 py-2 text-[12.5px] flex items-start justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-[var(--color-ink)] font-medium">
                              {lt.noi_dung}
                            </p>
                            <p className="text-[var(--color-ink-muted)] mt-0.5 tabular-nums">
                              {lt.tep} tr.{lt.trang} ·{" "}
                              {lt.xu_ly === "dung_la_loi" ? "Đúng là lỗi" : "Hỏi đội"} ·{" "}
                              {lt.nguoi}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRutLoi(lt.id)}
                            aria-label="Rút lỗi đã thêm"
                            className="p-1 text-[var(--color-ink-muted)] hover:text-[var(--color-danger)] shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </motion.div>
        ) : (
          /* Decision Panel */
          <motion.div
            key="panel-qd"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.18 }}
            className="p-4 flex flex-col gap-4"
          >
            {conChuaXem > 0 && !laQuaHan && (
              <div className="rounded-lg border border-[var(--color-warn-border)] bg-[var(--color-warn-soft)] px-3 py-2 text-[12.5px] text-[var(--color-warn)] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Còn <strong>{conChuaXem}</strong> cảnh báo chưa xem (trừ Quá hạn).
                </span>
              </div>
            )}

            <fieldset className="flex flex-col gap-2">
              <legend className="text-[13px] font-semibold text-[var(--color-ink)] mb-1">
                Hướng xử lý · {hoSo.ho_so}
              </legend>
              {(
                [
                  {
                    id: "dat" as Huong,
                    ten: "Đạt",
                    mo_ta: "Đi bước 5 · Chuẩn bị tài liệu",
                  },
                  {
                    id: "yeu_cau_bo_sung" as Huong,
                    ten: "Yêu cầu bổ sung",
                    mo_ta: "Soạn thư nháp ở cột giữa",
                  },
                  {
                    id: "khong_dat_hoac_qua_han" as Huong,
                    ten: "Không đạt / quá hạn",
                    mo_ta: "Chuyển bước 8 xác nhận",
                  },
                  {
                    id: "bao_cao_sau_xet_chon" as Huong,
                    ten: "Báo cáo sau xét chọn",
                    mo_ta: "Đi thẳng bước 10 · Theo dõi",
                  },
                ]
              ).map((opt) => {
                const active = banNhap.huong === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors ${
                      active
                        ? "bg-[var(--color-accent-soft)] border-[var(--color-accent)]"
                        : "bg-white border-[var(--color-line)] hover:border-[var(--color-line-strong)]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="huong-quyet-dinh"
                      checked={active}
                      onChange={() =>
                        onDoiBanNhap({
                          huong: opt.id,
                          vi_sao:
                            opt.id === "khong_dat_hoac_qua_han"
                              ? banNhap.vi_sao ?? "khong_dat"
                              : null,
                        })
                      }
                      className="mt-0.5 accent-[#6850a8]"
                    />
                    <span className="flex flex-col gap-0.5">
                      <span className="text-[14px] font-semibold text-[var(--color-ink)]">
                        {opt.ten}
                      </span>
                      <span className="text-[12.5px] text-[var(--color-ink-secondary)]">
                        {opt.mo_ta}
                      </span>
                    </span>
                  </label>
                );
              })}
            </fieldset>

            {banNhap.huong === "khong_dat_hoac_qua_han" && (
              <fieldset className="p-3 rounded-lg bg-[var(--color-canvas)] border border-[var(--color-line)] flex flex-col gap-2">
                <legend className="text-[12.5px] font-semibold text-[var(--color-ink)]">
                  Chọn lý do dừng hồ sơ
                </legend>
                <label className="flex items-center gap-2 text-[13.5px] cursor-pointer">
                  <input
                    type="radio"
                    name="vi-sao-dung"
                    checked={banNhap.vi_sao === "qua_han"}
                    onChange={() => onDoiBanNhap({ vi_sao: "qua_han" })}
                    className="accent-[#6850a8]"
                  />
                  <span>Quá hạn nộp (được quyết kể cả khi chưa xem hết cảnh báo)</span>
                </label>
                <label className="flex items-center gap-2 text-[13.5px] cursor-pointer">
                  <input
                    type="radio"
                    name="vi-sao-dung"
                    checked={banNhap.vi_sao === "khong_dat"}
                    onChange={() => onDoiBanNhap({ vi_sao: "khong_dat" })}
                    className="accent-[#6850a8]"
                  />
                  <span>Không đạt điều kiện</span>
                </label>
              </fieldset>
            )}

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="ly-do-quyet-dinh"
                className="text-[13px] font-medium text-[var(--color-ink)]"
              >
                Lý do quyết định <span className="text-[var(--color-danger)]">*</span>
              </label>
              <textarea
                id="ly-do-quyet-dinh"
                rows={3}
                value={banNhap.ly_do}
                onChange={(e) => onDoiBanNhap({ ly_do: e.target.value })}
                placeholder="Ghi ngắn gọn căn cứ quyết định (tự lưu nháp)…"
                className="w-full px-3 py-2 rounded-lg border border-[var(--color-line-strong)] text-[13.5px] text-[var(--color-ink)] focus:border-[var(--color-accent)] resize-y"
              />
            </div>

            {canLyDoChoQua && (
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="ly-do-cho-qua"
                  className="text-[13px] font-medium text-[var(--color-danger)]"
                >
                  Lý do cho qua dù còn {hoSo.con_loi.length} lỗi đã xác nhận *
                </label>
                <textarea
                  id="ly-do-cho-qua"
                  rows={2}
                  value={banNhap.ly_do_cho_qua}
                  onChange={(e) => onDoiBanNhap({ ly_do_cho_qua: e.target.value })}
                  placeholder={`Các lỗi còn mở: ${hoSo.con_loi.join(", ")}`}
                  className="w-full px-3 py-2 rounded-lg border border-[var(--color-danger-border)] bg-[var(--color-danger-soft)]/40 text-[13.5px] text-[var(--color-ink)] focus:border-[var(--color-accent)] resize-y"
                />
              </div>
            )}

            {banNhap.huong === "yeu_cau_bo_sung" && (
              <p className="text-[12px] text-[var(--color-ink-secondary)] bg-[var(--color-canvas)] border border-[var(--color-line)] rounded-lg px-3 py-2">
                Medaka chỉ tạo nháp — bạn tự chép và gửi đội.
              </p>
            )}

            {loiQuyetDinh && (
              <div
                role="alert"
                className="text-[13px] text-[var(--color-danger)] bg-[var(--color-danger-soft)] border border-[var(--color-danger-border)] rounded-lg px-3 py-2.5 flex flex-col gap-2"
              >
                <span>{loiQuyetDinh}</span>
                {daDoiQuyetDinh && (
                  <button
                    type="button"
                    onClick={onXacNhanDaDoiQuyetDinh}
                    className="self-start h-8 px-3 rounded-md text-[12.5px] font-medium text-white bg-[var(--color-danger)] hover:opacity-90 cursor-pointer"
                  >
                    Đã đọc, ghi lại
                  </button>
                )}
              </div>
            )}

            <button
              type="button"
              disabled={dangGhi}
              onClick={onGhiQuyetDinh}
              className="h-11 px-5 rounded-full text-[14px] font-semibold text-white bg-[#3d2e6b] hover:bg-[#523d90] disabled:opacity-55 transition-colors cursor-pointer"
            >
              {dangGhi
                ? "Đang ghi…"
                : banNhap.huong === "yeu_cau_bo_sung"
                ? canDocThu.length > 0 && !daDocThu
                  ? "Đọc lại thư trước khi duyệt"
                  : "Duyệt thư & ghi quyết định"
                : "Ghi quyết định"}
            </button>

            {/* Append-only history */}
            <div className="pt-3 border-t border-[var(--color-line)]">
              <button
                type="button"
                onClick={() => setMoLichSu((v) => !v)}
                className="w-full flex items-center justify-between text-[13px] font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] py-1 cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <History className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Lịch sử quyết định ({hoSo.quyet_dinh.length})</span>
                </span>
                {moLichSu ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>

              {moLichSu && (
                <div className="mt-2 flex flex-col gap-2">
                  {hoSo.quyet_dinh.length === 0 ? (
                    <p className="text-[12.5px] text-[var(--color-ink-muted)]">
                      Chưa có quyết định nào được ghi cho hồ sơ này.
                    </p>
                  ) : (
                    [...hoSo.quyet_dinh].reverse().map((qd, idx) => (
                      <div
                        key={qd.id}
                        className="rounded-lg bg-[var(--color-canvas)] border border-[var(--color-line)] px-3 py-2 text-[12.5px] flex flex-col gap-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[var(--color-ink)]">
                            {idx === 0 ? "Mới nhất · " : ""}
                            {NHAN_TRANG_THAI[qd.vi_sao ?? qd.huong] ?? qd.huong}
                          </span>
                          <span className="text-[var(--color-ink-muted)] tabular-nums">
                            {dinhDangLuc(qd.luc)}
                          </span>
                        </div>
                        <div className="text-[var(--color-ink-secondary)]">
                          Người quyết: <strong>{qd.nguoi}</strong>
                        </div>
                        <p className="text-[var(--color-ink)]">{qd.ly_do}</p>
                        {qd.ly_do_cho_qua && (
                          <p className="text-[var(--color-warn)]">
                            Lý do cho qua: {qd.ly_do_cho_qua}
                          </p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </aside>
  );
}
