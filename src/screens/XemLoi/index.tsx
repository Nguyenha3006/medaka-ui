import { useCallback, useEffect, useRef, useState } from "react";
import { PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import {
  ghiDanhGia,
  ghiQuyetDinh,
  layHoSo,
  LoiApi,
  rutLoiDaThem,
  themLoiBoSot,
} from "../../api";
import type { HoSo, KetQuaXem, MucDanhSach } from "../../kieu";
import {
  banNhapRong,
  type BanNhapHoSo,
  luuBanNhapHoSo,
} from "../../utils/drafts";
import { NHAN_TRANG_THAI } from "../../utils/format";
import { TaiLieuPanel } from "./TaiLieuPanel";
import { CanhBaoPanel } from "./CanhBaoPanel";
import { LiquidDivider } from "../../components/LiquidDivider";

interface XemLoiScreenProps {
  danhSach: MucDanhSach[];
  maDangChon: string;
  onChonHoSo: (ma: string) => void;
  tenNguoi: string;
  onNhacNhapTen: () => void;
  tatCaBanNhap: Record<string, BanNhapHoSo>;
  onCapNhatBanNhap: (ma: string, nhap: BanNhapHoSo) => void;
  onDongBoSauGhi: () => void;
  onMoTheoDoi?: (ma: string) => void;
  lamMoiKey: number;
}

const THOI_GIAN_CHO_BAM_NHAM_MS = 700;

export function XemLoiScreen({
  danhSach,
  maDangChon,
  onChonHoSo,
  tenNguoi,
  onNhacNhapTen,
  tatCaBanNhap,
  onCapNhatBanNhap,
  onDongBoSauGhi,
  onMoTheoDoi,
  lamMoiKey,
}: XemLoiScreenProps) {
  const [hoSo, setHoSo] = useState<HoSo | null>(null);
  const [dangTai, setDangTai] = useState(true);
  const [loiTai, setLoiTai] = useState<string | null>(null);

  const [thuGonTrai, setThuGonTrai] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 1100
  );
  const [canhBaoChonId, setCanhBaoChonId] = useState<string | null>(null);
  const [tabPhai, setTabPhai] = useState<"canh_bao" | "quyet_dinh">("canh_bao");

  const [cheDoMoCa, setCheDoMoCa] = useState(false);
  const [tepMoCa, setTepMoCa] = useState("slide.pptx");
  const [trangMoCa, setTrangMoCa] = useState(1);

  const [dangGhi, setDangGhi] = useState(false);
  const [loiDanhGia, setLoiDanhGia] = useState<string | null>(null);
  const [daDoiDanhGia, setDaDoiDanhGia] = useState(false);

  const [loiQuyetDinh, setLoiQuyetDinh] = useState<string | null>(null);
  const [daDoiQuyetDinh, setDaDoiQuyetDinh] = useState(false);
  const [canDocThu, setCanDocThu] = useState<string[]>([]);
  const [daDocThu, setDaDocThu] = useState(false);

  // 0.7s guard preventing double-click / held key from accidentally marking the next alert
  const [dangChoChuyenMuc, setDangChoChuyenMuc] = useState(false);
  const khoaChoRef = useRef<number>(0);

  // Modal for adding a missed error at the currently viewed file & page
  const [formThemLoi, setFormThemLoi] = useState<{
    tep: string;
    trang: number;
  } | null>(null);
  const [loiThemLoi, setLoiThemLoi] = useState<string | null>(null);

  const banNhap: BanNhapHoSo = tatCaBanNhap[maDangChon] ?? banNhapRong();

  const capNhatBanNhap = useCallback(
    (phanMoi: Partial<BanNhapHoSo>) => {
      const moi = { ...(tatCaBanNhap[maDangChon] ?? banNhapRong()), ...phanMoi };
      luuBanNhapHoSo(maDangChon, moi);
      onCapNhatBanNhap(maDangChon, moi);
    },
    [maDangChon, tatCaBanNhap, onCapNhatBanNhap]
  );

  // Auto-collapse left dossier list under 1100px
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 1100) {
        setThuGonTrai(true);
      }
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Load selected dossier
  useEffect(() => {
    let huy = false;
    async function tai() {
      if (!maDangChon) {
        setHoSo(null);
        setDangTai(false);
        return;
      }
      setDangTai(true);
      setLoiTai(null);
      setLoiDanhGia(null);
      setLoiQuyetDinh(null);
      setDaDoiDanhGia(false);
      setDaDoiQuyetDinh(false);
      setCanDocThu([]);
      setDaDocThu(false);
      setCheDoMoCa(false);
      try {
        const hs = await layHoSo(maDangChon);
        if (huy) return;
        setHoSo(hs);
        const dauTienChuaXem = hs.canh_bao.find((c) => c.danh_gia === null);
        const idMacDinh = dauTienChuaXem?.id ?? hs.canh_bao[0]?.id ?? null;
        setCanhBaoChonId(idMacDinh);
        setTepMoCa(hs.tep[0]?.ten ?? "slide.pptx");
        setTrangMoCa(1);
        setTabPhai("canh_bao");
      } catch (err) {
        if (huy) return;
        setLoiTai(err instanceof Error ? err.message : "Không tải được hồ sơ.");
      } finally {
        if (!huy) setDangTai(false);
      }
    }
    tai();
    return () => {
      huy = true;
    };
  }, [maDangChon, lamMoiKey]);

  const kichHoatChoChuyenMuc = useCallback(() => {
    const now = Date.now();
    khoaChoRef.current = now + THOI_GIAN_CHO_BAM_NHAM_MS;
    setDangChoChuyenMuc(true);
    window.setTimeout(() => {
      if (Date.now() >= khoaChoRef.current - 10) {
        setDangChoChuyenMuc(false);
      }
    }, THOI_GIAN_CHO_BAM_NHAM_MS);
  }, []);

  const chonCanhBaoCoCho = useCallback(
    (id: string) => {
      if (id === canhBaoChonId) return;
      setCanhBaoChonId(id);
      setCheDoMoCa(false);
      setLoiDanhGia(null);
      setDaDoiDanhGia(false);
      kichHoatChoChuyenMuc();
    },
    [canhBaoChonId, kichHoatChoChuyenMuc]
  );

  const xuLyDanhGia = useCallback(
    async (ketQua: KetQuaXem, soSai: string[]) => {
      if (!hoSo || !canhBaoChonId) return;
      if (Date.now() < khoaChoRef.current) return;
      if (!tenNguoi.trim()) {
        setLoiDanhGia("Chưa điền “Tên bạn” ở thanh trên cùng. Hãy nhập tên rồi chọn lại.");
        onNhacNhapTen();
        return;
      }

      const cbHienTai = hoSo.canh_bao.find((c) => c.id === canhBaoChonId);
      if (!cbHienTai) return;

      setDangGhi(true);
      setLoiDanhGia(null);
      setDaDoiDanhGia(false);
      try {
        const moi = await ghiDanhGia({
          ho_so: hoSo.ho_so,
          phien_ban: hoSo.phien_ban,
          nguoi: tenNguoi.trim(),
          canh_bao: cbHienTai.id,
          ket_qua: ketQua,
          so_sai: soSai,
          da_xem: cbHienTai.danh_gia?.id ?? null,
        });
        setHoSo(moi);
        onDongBoSauGhi();

        // Auto-advance to the next unreviewed alert
        const idxHien = moi.canh_bao.findIndex((c) => c.id === cbHienTai.id);
        const sauChuaXem =
          moi.canh_bao.slice(idxHien + 1).find((c) => c.danh_gia === null) ??
          moi.canh_bao.find((c) => c.danh_gia === null);

        if (sauChuaXem) {
          setCanhBaoChonId(sauChuaXem.id);
          setCheDoMoCa(false);
          kichHoatChoChuyenMuc();
        }
      } catch (err) {
        if (err instanceof LoiApi) {
          setLoiDanhGia(err.message);
          if (err.da_doi) {
            setDaDoiDanhGia(true);
            // Reload fresh version while preserving user's draft text
            const banMoi = await layHoSo(hoSo.ho_so).catch(() => null);
            if (banMoi) {
              setHoSo(banMoi);
              onDongBoSauGhi();
            }
          }
        } else {
          setLoiDanhGia("Không ghi được đánh giá. Hãy thử lại.");
        }
      } finally {
        setDangGhi(false);
      }
    },
    [hoSo, canhBaoChonId, tenNguoi, onNhacNhapTen, onDongBoSauGhi, kichHoatChoChuyenMuc]
  );

  // Keyboard shortcuts: Arrow keys switch alerts, 1–4 mark result (disabled when typing in inputs)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (!hoSo || tabPhai !== "canh_bao" || formThemLoi) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const ds = hoSo.canh_bao;
      if (ds.length === 0) return;

      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        const idx = ds.findIndex((c) => c.id === canhBaoChonId);
        const nextIdx = (idx + 1) % ds.length;
        chonCanhBaoCoCho(ds[nextIdx].id);
        return;
      }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        const idx = ds.findIndex((c) => c.id === canhBaoChonId);
        const prevIdx = (idx - 1 + ds.length) % ds.length;
        chonCanhBaoCoCho(ds[prevIdx].id);
        return;
      }

      if (e.repeat) return; // Never let holding a key mark multiple alerts
      if (Date.now() < khoaChoRef.current) return;

      if (e.key === "1") {
        e.preventDefault();
        xuLyDanhGia("dung_la_loi", []);
      } else if (e.key === "2") {
        e.preventDefault();
        xuLyDanhGia("hoi_doi", []);
      } else if (e.key === "3") {
        e.preventDefault();
        xuLyDanhGia("bao_nham", []);
      } else if (e.key === "4") {
        const cb = ds.find((c) => c.id === canhBaoChonId);
        if (cb && cb.chon_so.length > 0) {
          e.preventDefault();
          // Require selecting which number via UI checkbox
          setLoiDanhGia(
            "Với mục “Không phải số của đội”, hãy bấm nút 4 và tích chọn con số nào không phải của đội."
          );
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hoSo, tabPhai, formThemLoi, canhBaoChonId, chonCanhBaoCoCho, xuLyDanhGia]);

  const thuHienTai =
    banNhap.thu_da_sua && banNhap.thu_duyet
      ? banNhap.thu_duyet
      : hoSo?.thu ?? "";

  async function xuLyGhiQuyetDinh() {
    if (!hoSo) return;
    if (!tenNguoi.trim()) {
      setLoiQuyetDinh("Chưa điền “Tên bạn” ở thanh trên cùng. Hãy nhập tên trước khi ghi.");
      onNhacNhapTen();
      return;
    }

    setDangGhi(true);
    setLoiQuyetDinh(null);
    setDaDoiQuyetDinh(false);
    try {
      const moi = await ghiQuyetDinh({
        ho_so: hoSo.ho_so,
        phien_ban: hoSo.phien_ban,
        dau: hoSo.dau,
        nguoi: tenNguoi.trim(),
        huong: banNhap.huong,
        vi_sao: banNhap.huong === "khong_dat_hoac_qua_han" ? banNhap.vi_sao : null,
        ly_do: banNhap.ly_do,
        ly_do_cho_qua: banNhap.ly_do_cho_qua || null,
        thu_may: banNhap.huong === "yeu_cau_bo_sung" ? hoSo.thu : null,
        thu_duyet: banNhap.huong === "yeu_cau_bo_sung" ? thuHienTai : null,
        da_doc: daDocThu,
      });
      setHoSo(moi);
      setCanDocThu([]);
      setDaDocThu(false);
      onDongBoSauGhi();
      if (banNhap.huong === "bao_cao_sau_xet_chon" && onMoTheoDoi) {
        onMoTheoDoi(hoSo.ho_so);
      }
    } catch (err) {
      if (err instanceof LoiApi) {
        setLoiQuyetDinh(err.message);
        if (err.da_doi) {
          setDaDoiQuyetDinh(true);
          const banMoi = await layHoSo(hoSo.ho_so).catch(() => null);
          if (banMoi) {
            setHoSo(banMoi);
            onDongBoSauGhi();
          }
        }
        if (err.can_doc.length > 0) {
          setCanDocThu(err.can_doc);
          setDaDocThu(false);
        }
      } else {
        setLoiQuyetDinh("Không ghi được quyết định. Hãy thử lại.");
      }
    } finally {
      setDangGhi(false);
    }
  }

  async function xuLyThemLoi(e: React.FormEvent) {
    e.preventDefault();
    if (!hoSo || !formThemLoi) return;
    if (!tenNguoi.trim()) {
      setLoiThemLoi("Chưa điền “Tên bạn” ở thanh trên cùng.");
      onNhacNhapTen();
      return;
    }
    setDangGhi(true);
    setLoiThemLoi(null);
    try {
      const moi = await themLoiBoSot({
        ho_so: hoSo.ho_so,
        phien_ban: hoSo.phien_ban,
        nguoi: tenNguoi.trim(),
        tep: formThemLoi.tep,
        trang: formThemLoi.trang,
        noi_dung: banNhap.loi_them_noi_dung,
        xu_ly: banNhap.loi_them_xu_ly,
      });
      setHoSo(moi);
      capNhatBanNhap({ loi_them_noi_dung: "" });
      setFormThemLoi(null);
      onDongBoSauGhi();
    } catch (err) {
      setLoiThemLoi(err instanceof Error ? err.message : "Không thêm được lỗi.");
    } finally {
      setDangGhi(false);
    }
  }

  async function xuLyRutLoi(loiId: string) {
    if (!hoSo) return;
    if (!tenNguoi.trim()) {
      setLoiDanhGia("Chưa điền “Tên bạn” ở thanh trên cùng.");
      onNhacNhapTen();
      return;
    }
    try {
      const moi = await rutLoiDaThem({
        ho_so: hoSo.ho_so,
        phien_ban: hoSo.phien_ban,
        nguoi: tenNguoi.trim(),
        loi: loiId,
      });
      setHoSo(moi);
      onDongBoSauGhi();
    } catch (err) {
      setLoiDanhGia(err instanceof Error ? err.message : "Không rút được lỗi.");
    }
  }

  const canhBaoDangChon =
    hoSo?.canh_bao.find((c) => c.id === canhBaoChonId) ?? hoSo?.canh_bao[0] ?? null;

  return (
    <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden">
      {/* Left column: Collapsible Dossier List */}
      <aside
        className={`bg-white border-b md:border-b-0 md:border-r border-[var(--color-line)] flex flex-col shrink-0 transition-[width] duration-150 ${
          thuGonTrai ? "w-full md:w-12" : "w-full md:w-[235px]"
        } ${thuGonTrai ? "h-auto md:h-full" : "max-h-[220px] md:max-h-none md:h-full"}`}
      >
        <div className="h-12 px-3 border-b border-[var(--color-line)] flex items-center justify-between gap-2 shrink-0">
          {!thuGonTrai && (
            <span className="text-[13px] font-semibold text-[var(--color-ink)] truncate">
              Hồ sơ ({danhSach.length})
            </span>
          )}
          <button
            type="button"
            onClick={() => setThuGonTrai((v) => !v)}
            aria-label={thuGonTrai ? "Mở danh sách hồ sơ" : "Thu gọn danh sách hồ sơ"}
            className="w-7 h-7 flex items-center justify-center rounded-md text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)] cursor-pointer mx-auto md:mx-0"
          >
            {thuGonTrai ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {!thuGonTrai && (
          <ul className="flex-1 overflow-y-auto medaka-scroll p-2 flex flex-col gap-1">
            {danhSach.map((item) => {
              const active = item.ho_so === maDangChon;
              return (
                <li key={item.ho_so}>
                  <button
                    type="button"
                    onClick={() => onChonHoSo(item.ho_so)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors cursor-pointer flex flex-col gap-0.5 ${
                      active
                        ? "bg-[#3d2e6b] text-white"
                        : "hover:bg-[#f4f0fb] text-[var(--color-ink)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold truncate tabular-nums">
                        {item.ho_so} · {item.ten}
                      </span>
                      <span className={`text-[11.5px] tabular-nums shrink-0 ${active ? "text-[#d5cbed]" : "text-[var(--color-ink-muted)]"}`}>
                        {item.da_xem}/{item.so_canh_bao}
                      </span>
                    </div>
                    <div className={`text-[11.5px] flex items-center gap-1.5 tabular-nums ${active ? "text-[#e5defa]" : "text-[var(--color-ink-muted)]"}`}>
                      <span>{NHAN_TRANG_THAI[item.trang_thai] ?? item.trang_thai}</span>
                      <span>·</span>
                      <span>{item.so_muc.ro} rõ</span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </aside>

      <div className="hidden md:block relative w-0 shrink-0 z-30">
        <LiquidDivider
          orientation="vertical"
          color="#8b81c3"
          membraneFill="rgba(165, 149, 220, 0.34)"
          maxAmp={26}
          sigma={110}
          reach={72}
          className="absolute inset-y-0 left-0 -translate-x-1/2 w-4"
        />
      </div>

      {/* Center + Right */}
      {dangTai ? (
        <div className="flex-1 flex items-center justify-center p-10 text-[14px] text-[var(--color-ink-secondary)]">
          Đang tải hồ sơ {maDangChon}…
        </div>
      ) : loiTai || !hoSo ? (
        <div className="flex-1 flex flex-col items-center justify-center p-10 text-center gap-2">
          <p className="text-[15px] font-medium text-[var(--color-ink)]">
            {loiTai ?? "Chưa có hồ sơ để xem."}
          </p>
          <p className="text-[13.5px] text-[var(--color-ink-secondary)]">
            Hãy quay lại màn hình Việc cần làm để nộp hồ sơ hoặc chọn hồ sơ khác.
          </p>
        </div>
      ) : (
        <>
          <TaiLieuPanel
            hoSo={hoSo}
            canhBaoDangChon={canhBaoDangChon}
            cheDoThuNhac={
              tabPhai === "quyet_dinh" && banNhap.huong === "yeu_cau_bo_sung"
            }
            thuDraft={thuHienTai}
            onDoiThuDraft={(val) => {
              capNhatBanNhap({ thu_duyet: val, thu_da_sua: true });
              if (canDocThu.length > 0) setDaDocThu(false);
            }}
            onGhepLaiThu={() => {
              capNhatBanNhap({ thu_duyet: hoSo.thu ?? "", thu_da_sua: false });
              setCanDocThu([]);
              setDaDocThu(false);
            }}
            canDoc={canDocThu}
            daDocThu={daDocThu}
            onXacNhanDaDocThu={() => setDaDocThu(true)}
            tepMoCa={tepMoCa}
            trangMoCa={trangMoCa}
            cheDoMoCa={cheDoMoCa}
            onDoiCheDoMoCa={setCheDoMoCa}
            onDoiTepMoCa={setTepMoCa}
            onDoiTrangMoCa={setTrangMoCa}
            onMoFormThemLoi={(tep, trang) => {
              setLoiThemLoi(null);
              setFormThemLoi({ tep, trang });
            }}
          />

          <div className="hidden md:block relative w-0 shrink-0 z-30">
            <LiquidDivider
              orientation="vertical"
              color="#8b81c3"
              membraneFill="rgba(165, 149, 220, 0.34)"
              maxAmp={26}
              sigma={110}
              reach={72}
              className="absolute inset-y-0 left-0 -translate-x-1/2 w-4"
            />
          </div>

          <CanhBaoPanel
            hoSo={hoSo}
            canhBaoChonId={canhBaoChonId}
            onChonCanhBao={chonCanhBaoCoCho}
            tabPhai={tabPhai}
            onDoiTabPhai={setTabPhai}
            dangChoChuyenMuc={dangChoChuyenMuc}
            dangGhi={dangGhi}
            loiDanhGia={loiDanhGia}
            daDoiDanhGia={daDoiDanhGia}
            onDanhGia={xuLyDanhGia}
            onXacNhanDaDoiDanhGia={() => {
              setDaDoiDanhGia(false);
              setLoiDanhGia(null);
            }}
            banNhap={banNhap}
            onDoiBanNhap={(capNhat) => {
              capNhatBanNhap(capNhat);
              setLoiQuyetDinh(null);
            }}
            loiQuyetDinh={loiQuyetDinh}
            daDoiQuyetDinh={daDoiQuyetDinh}
            canDocThu={canDocThu}
            daDocThu={daDocThu}
            onGhiQuyetDinh={xuLyGhiQuyetDinh}
            onXacNhanDaDoiQuyetDinh={() => {
              setDaDoiQuyetDinh(false);
              setLoiQuyetDinh(null);
            }}
            onRutLoi={xuLyRutLoi}
          />
        </>
      )}

      {/* Modal: Add missed error directly at current file & page */}
      {formThemLoi && hoSo && (
        <div
          className="fixed inset-0 z-50 bg-[#1d1a2e]/35 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tieu-de-them-loi"
        >
          <div className="bg-white border border-[var(--color-line)] rounded-xl w-full max-w-md paper-sheet overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--color-line)]">
              <h3 id="tieu-de-them-loi" className="text-[16px] font-semibold text-[var(--color-ink)]">
                Thêm lỗi máy bỏ sót
              </h3>
              <button
                type="button"
                onClick={() => setFormThemLoi(null)}
                aria-label="Đóng"
                className="p-1.5 rounded-lg text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-muted)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={xuLyThemLoi} className="p-5 flex flex-col gap-3.5">
              <div className="text-[13px] text-[var(--color-ink-secondary)] tabular-nums">
                Tại hồ sơ <strong>{hoSo.ho_so}</strong> · tệp{" "}
                <strong>{formThemLoi.tep}</strong> · trang{" "}
                <strong>{formThemLoi.trang}</strong>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="noi-dung-loi-them" className="text-[13.5px] font-medium text-[var(--color-ink)]">
                  Mô tả chỗ sai hoặc cần hỏi
                </label>
                <textarea
                  id="noi-dung-loi-them"
                  rows={3}
                  value={banNhap.loi_them_noi_dung}
                  onChange={(e) =>
                    capNhatBanNhap({ loi_them_noi_dung: e.target.value })
                  }
                  placeholder="Ví dụ: Biểu đồ thiếu đơn vị tính ở trục dọc."
                  className="w-full px-3 py-2 rounded-lg border border-[var(--color-line-strong)] text-[14px] text-[var(--color-ink)] focus:border-[var(--color-accent)]"
                />
              </div>

              <fieldset className="flex items-center gap-4 text-[13.5px]">
                <legend className="text-[13px] font-medium text-[var(--color-ink)] mb-1">
                  Đưa vào mục:
                </legend>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="xu-ly-loi-them"
                    checked={banNhap.loi_them_xu_ly === "dung_la_loi"}
                    onChange={() => capNhatBanNhap({ loi_them_xu_ly: "dung_la_loi" })}
                    className="accent-[#6850a8]"
                  />
                  <span>Đúng là lỗi</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="xu-ly-loi-them"
                    checked={banNhap.loi_them_xu_ly === "hoi_doi"}
                    onChange={() => capNhatBanNhap({ loi_them_xu_ly: "hoi_doi" })}
                    className="accent-[#6850a8]"
                  />
                  <span>Hỏi đội</span>
                </label>
              </fieldset>

              {loiThemLoi && (
                <p role="alert" className="text-[13px] text-[var(--color-danger)] bg-[var(--color-danger-soft)] border border-[var(--color-danger-border)] rounded-lg px-3 py-2">
                  {loiThemLoi}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2 border-t border-[var(--color-line)]">
                <button
                  type="button"
                  onClick={() => setFormThemLoi(null)}
                  className="h-9 px-3.5 rounded-lg text-[13.5px] font-medium text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)] cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={dangGhi}
                  className="h-9 px-4 rounded-lg text-[13.5px] font-medium text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] disabled:opacity-55 cursor-pointer"
                >
                  {dangGhi ? "Đang lưu…" : "Thêm lỗi"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
