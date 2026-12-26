import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, ChevronRight, Sparkles } from "lucide-react";
import {
  duyetBo,
  duyetThuThongBao,
  ghiHoiDong,
  layBo,
  layDiem,
  layPhanCong,
  layTheoDoi,
  layThongBao,
  LoiApi,
  luuPhanCong,
  napBangDiem,
  nopBaoCaoTheoDoi,
  suaViec,
} from "../../api";
import type {
  BoTaiLieu,
  Diem,
  KetQuaHoiDong,
  MucDanhSach,
  PhanCong,
  TheoDoi,
  ThongBao,
  Viec,
} from "../../kieu";
import { MachineHumanTag } from "../../components/MachineHumanTag";
import { MedakaMiniIcon, WoodPlaque } from "../../components/JapaneseMotifs";
import {
  GhibliDustSpriteIcon,
  GhibliLanternIcon,
  GhibliLilypadIcon,
  GhibliMailLeafIcon,
  GhibliOrigamiBoatIcon,
  GhibliScrollIcon,
} from "../../components/GhibliIcons";
import { MedakaLineArt, SeigaihaBackdrop } from "../TrangGioiThieu/EditorialArt";
import { PuddingFrame } from "../../components/MedakaMotion";
import { LiquidDivider } from "../../components/LiquidDivider";
import { FishSchool, JellyfishSchool } from "../../components/AquaticFriends";
import { dinhDangLuc } from "../../utils/format";
import { BuocChuanBi } from "./BuocChuanBi";
import { BuocPhanCong } from "./BuocPhanCong";
import { BuocGopDiem } from "./BuocGopDiem";
import { BuocQuyetDinh } from "./BuocQuyetDinh";
import { BuocBaoKetQua } from "./BuocBaoKetQua";
import { BuocTheoDoi } from "./BuocTheoDoi";

interface HoSoDiTiepProps {
  danhSach: MucDanhSach[];
  maDangChon: string;
  onChonHoSo: (ma: string) => void;
  buocMoDau: number;
  tenNguoi: string;
  onNhacNhapTen: () => void;
  lamMoiKey: number;
}

const CAC_BUOC = [
  { so: 5, ten: "Chuẩn bị", ai: "phoi_hop" as const },
  { so: 6, ten: "Phân công", ai: "nguoi" as const },
  { so: 7, ten: "Gộp điểm", ai: "may" as const },
  { so: 8, ten: "Quyết định", ai: "nguoi" as const },
  { so: 9, ten: "Báo kết quả", ai: "phoi_hop" as const },
  { so: 10, ten: "Theo dõi", ai: "phoi_hop" as const },
];

export function HoSoDiTiepScreen({
  danhSach,
  maDangChon,
  onChonHoSo,
  buocMoDau,
  tenNguoi,
  onNhacNhapTen,
  lamMoiKey,
}: HoSoDiTiepProps) {
  const [buocMo, setBuocMo] = useState<number>(buocMoDau || 5);
  const [dangTai, setDangTai] = useState(true);
  const [dangGhi, setDangGhi] = useState(false);

  const [bo, setBo] = useState<BoTaiLieu | null>(null);
  const [pc, setPc] = useState<PhanCong | null>(null);
  const [diem, setDiem] = useState<Diem | null>(null);
  const [thongBao, setThongBao] = useState<ThongBao | null>(null);
  const [theoDoi, setTheoDoi] = useState<TheoDoi | null>(null);

  const [loiTheoBuoc, setLoiTheoBuoc] = useState<Record<number, string | null>>({});
  const [canDocThu, setCanDocThu] = useState<string[]>([]);

  useEffect(() => {
    if (buocMoDau >= 5 && buocMoDau <= 10) {
      setBuocMo(buocMoDau);
    }
  }, [buocMoDau]);

  const taiTatCa = useCallback(async () => {
    if (!maDangChon) return;
    setDangTai(true);
    setLoiTheoBuoc({});
    try {
      const [b, p, d, tb, td] = await Promise.all([
        layBo(maDangChon),
        layPhanCong(maDangChon),
        layDiem(maDangChon),
        layThongBao(maDangChon),
        layTheoDoi(maDangChon),
      ]);
      setBo(b);
      setPc(p);
      setDiem(d);
      setThongBao(tb);
      setTheoDoi(td);
    } finally {
      setDangTai(false);
    }
  }, [maDangChon]);

  useEffect(() => {
    taiTatCa();
  }, [taiTatCa, lamMoiKey]);

  const infoHoSo = danhSach.find((x) => x.ho_so === maDangChon);
  const tenHoSo = infoHoSo?.ten ?? maDangChon;

  function baoLoi(buoc: number, err: unknown) {
    const msg = err instanceof Error ? err.message : "Không ghi được thao tác. Hãy thử lại.";
    setLoiTheoBuoc((prev) => ({ ...prev, [buoc]: msg }));
    if (err instanceof Error && msg.includes("Tên bạn")) {
      onNhacNhapTen();
    }
  }

  function layTrangThaiBuoc(so: number): {
    loai: "xong" | "dang" | "chua";
    tomTat?: string;
  } {
    if (so === 5 && bo?.duyet) {
      return {
        loai: "xong",
        tomTat: `${bo.duyet.nguoi} duyệt · ${dinhDangLuc(bo.duyet.luc)}`,
      };
    }
    if (so === 6 && pc?.giao) {
      return {
        loai: "xong",
        tomTat: `${pc.giao.nguoi} giao ${pc.giao.ds.length} giám khảo · ${dinhDangLuc(pc.giao.luc)}`,
      };
    }
    if (so === 7 && diem?.ket_qua) {
      return {
        loai: "xong",
        tomTat: `TB ${String(diem.ket_qua.tong).replace(".", ",")}/100 · ${diem.ket_qua.can_ban_tong ? "Cần bàn" : "Đồng đều"}`,
      };
    }
    if (so === 8 && thongBao?.hoi_dong) {
      return {
        loai: "xong",
        tomTat: `${thongBao.hoi_dong.nguoi} · ${dinhDangLuc(thongBao.hoi_dong.luc)}`,
      };
    }
    if (so === 9 && thongBao?.thu?.duyet) {
      return {
        loai: "xong",
        tomTat: `Đã duyệt thư · ${thongBao.thu.duyet.nguoi}`,
      };
    }
    if (so === 10 && theoDoi?.ket_qua) {
      return {
        loai: "dang",
        tomTat: `Mốc ${theoDoi.ket_qua.chu.moc} · Đã chi ${theoDoi.ket_qua.chu.da_chi}`,
      };
    }
    return { loai: buocMo === so ? "dang" : "chua" };
  }

  return (
    <main className="flex-1 overflow-y-auto medaka-scroll medaka-pond-bg">
      <div className="max-w-[1140px] mx-auto px-4 md:px-8 py-6 flex flex-col gap-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <PuddingFrame
            fill="#3d2e6b"
            stroke="#5a4598"
            strokeWidth={1.4}
            radius={28}
            maxBulge={30}
            proximityMargin={80}
            shadow="0 14px 32px rgba(61,46,107,0.14)"
            contentClassName="p-5 sm:p-6"
            backdrop={
              <>
                <motion.div
                  animate={{ x: [0, -14, 0] }}
                  transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -inset-6"
                >
                  <SeigaihaBackdrop id="hsdt-seigaiha" stroke="#a595dc" opacity={0.26} />
                </motion.div>
                <div className="hidden md:block absolute right-44 top-1 opacity-75 pointer-events-none">
                  <FishSchool density="compact" scale={0.66} flip />
                </div>
                <div className="hidden lg:block absolute right-4 -bottom-2 opacity-70 pointer-events-none">
                  <JellyfishSchool density="compact" scale={0.62} />
                </div>
                <motion.div
                  animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="hidden md:block absolute -right-4 -bottom-4 opacity-15 pointer-events-none"
                  aria-hidden="true"
                >
                  <MedakaLineArt width={150} color="#ffffff" fillAccent="#6850a8" flip />
                </motion.div>
              </>
            }
          >
            <WoodPlaque
              icon={<MedakaMiniIcon size={34} mood="happy" />}
              subtitle={`${tenHoSo} · Bước 5 → 10`}
              rightSlot={
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(["B04", "B03"] as const).map((ma) => (
                    <button
                      key={ma}
                      type="button"
                      onClick={() => onChonHoSo(ma)}
                      className={`h-8 px-3.5 rounded-full text-[13px] font-semibold cursor-pointer transition-colors ${
                        maDangChon === ma
                          ? "bg-[#3d2e6b] text-white"
                          : "bg-white/90 text-[#3a2413] border border-[#b68d60] hover:bg-white"
                      }`}
                    >
                      {ma}
                    </button>
                  ))}
                  {danhSach.length > 0 && (
                    <select
                      aria-label="Chọn hồ sơ khác"
                      value={maDangChon}
                      onChange={(e) => onChonHoSo(e.target.value)}
                      className="h-8 px-2.5 rounded-full border border-[#b68d60] bg-white/95 text-[13px] text-[#3a2413] cursor-pointer"
                    >
                      {danhSach.map((x) => (
                        <option key={x.ho_so} value={x.ho_so}>
                          {x.ho_so} · {x.ten}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              }
            >
              Hồ sơ đi tiếp · {maDangChon}
            </WoodPlaque>
          </PuddingFrame>
        </motion.div>

        {dangTai ? (
          <div className="bg-white border border-[var(--color-line)] rounded-xl p-10 text-center text-[14px] text-[var(--color-ink-secondary)]">
            Đang tải dữ liệu bước 5–10 của hồ sơ {maDangChon}…
          </div>
        ) : (() => {
          const trangThaiList = CAC_BUOC.map((b) => ({
            buoc: b,
            tt: layTrangThaiBuoc(b.so),
          }));
          const soBuocXong = trangThaiList.filter((x) => x.tt.loai === "xong").length;
          const buocTiepTheo =
            trangThaiList.find((x) => x.tt.loai !== "xong")?.buoc ?? null;
          const phanTram = Math.round((soBuocXong / CAC_BUOC.length) * 100);

          return (
            <div className="flex flex-col gap-4">
              {/* Calm Sumire Roadmap summary & next-step CTA bar */}
              <motion.div
                data-tour="ho-so-lo-trinh"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <PuddingFrame
                  fill="#ffffff"
                  stroke="#d5cbed"
                  strokeWidth={1.35}
                  radius={22}
                  maxBulge={22}
                  proximityMargin={72}
                  shadow="0 8px 22px rgba(61,46,107,0.06)"
                  contentClassName="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex-1 min-w-0 flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#6850a8]">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Lộ trình bước 5 → 10</span>
                      </span>
                      <span className="text-[13px] font-semibold text-[#2b2147] tabular-nums">
                        Đã chốt {soBuocXong}/{CAC_BUOC.length} bước ({phanTram}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#ebe6f8] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(phanTram, 4)}%` }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[#6850a8] to-[#0f766e]"
                      />
                    </div>
                  </div>

                  {buocTiepTheo && (
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setBuocMo(buocTiepTheo.so)}
                      className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-full bg-[#3d2e6b] text-white text-[13px] font-semibold hover:bg-[#523d90] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Mở bước {buocTiepTheo.so}: {buocTiepTheo.ten}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </motion.button>
                  )}
                </PuddingFrame>
              </motion.div>

              <div className="flex flex-col">
                {trangThaiList.map(({ buoc: b, tt }, idx) => {
                  const dangMo = buocMo === b.so;
                  const laUuTien = buocTiepTheo?.so === b.so;
                  const laXong = tt.loai === "xong";
                  const laCuoi = idx === trangThaiList.length - 1;
                  return (
                    <motion.section
                      key={b.so}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, delay: idx * 0.04 }}
                      className="flex items-stretch gap-3 sm:gap-4"
                    >
                      {/* Connected vertical step node rail */}
                      <div className="hidden sm:flex flex-col items-center w-9 shrink-0 pt-3.5" aria-hidden="true">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold tabular-nums shrink-0 transition-all ${
                            laXong
                              ? "bg-[#0f766e] text-white shadow-sm"
                              : dangMo || laUuTien
                              ? "bg-[#3d2e6b] text-white ring-4 ring-[#ebe6f8]"
                              : "bg-white border-2 border-[#d5cbed] text-[#72698c]"
                          }`}
                        >
                          {laXong ? <Check className="w-4 h-4" /> : b.so}
                        </div>
                        {!laCuoi && (
                          <div
                            className={`w-[2px] flex-1 my-1 rounded-full ${
                              laXong ? "bg-[#0f766e]/45" : "bg-[#dcd3ef]"
                            }`}
                          />
                        )}
                      </div>

                      <div className={`flex-1 min-w-0 ${laCuoi ? "" : "pb-3"}`}>
                        <PuddingFrame
                          fill="#ffffff"
                          stroke={dangMo ? "#b9ace4" : laUuTien ? "#cfc2f0" : "#dfd8f0"}
                          strokeWidth={dangMo ? 1.5 : 1.25}
                          radius={22}
                          maxBulge={26}
                          proximityMargin={76}
                          shadow={
                            dangMo
                              ? "0 12px 28px rgba(61,46,107,0.08)"
                              : "0 4px 14px rgba(61,46,107,0.03)"
                          }
                          contentClassName="overflow-hidden rounded-[22px]"
                        >
                          <button
                            type="button"
                            onClick={() => setBuocMo(dangMo ? 0 : b.so)}
                            className={`w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors ${
                              dangMo
                                ? "bg-[var(--color-accent-soft)]/55 border-b border-[var(--color-line)]"
                                : "hover:bg-[var(--color-canvas)]"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-wrap sm:flex-nowrap">
                              {dangMo ? (
                                <ChevronDown className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                              ) : (
                                <ChevronRight className="w-4 h-4 text-[var(--color-ink-muted)] shrink-0" />
                              )}
                              <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--color-ink)] tabular-nums whitespace-nowrap">
                                {b.so === 5 && <GhibliOrigamiBoatIcon size={22} />}
                                {b.so === 6 && <GhibliScrollIcon size={22} />}
                                {b.so === 7 && <GhibliDustSpriteIcon size={20} />}
                                {b.so === 8 && <GhibliLanternIcon size={22} />}
                                {b.so === 9 && <GhibliMailLeafIcon size={22} />}
                                {b.so === 10 && <GhibliLilypadIcon size={22} />}
                                <span>
                                  Bước {b.so}. {b.ten}
                                </span>
                              </span>
                              <MachineHumanTag loai={b.ai} />
                              {laUuTien && !laXong && (
                                <span className="inline-flex items-center h-5.5 px-2 rounded-full bg-[#fcf6ec] border border-[#e7cba1] text-[#9a5b13] text-[11px] font-semibold whitespace-nowrap">
                                  Ưu tiên
                                </span>
                              )}
                            </div>
                            <div className="text-[12.5px] text-[var(--color-ink-muted)] truncate tabular-nums shrink-0 max-w-[42%]">
                              {tt.tomTat ?? (tt.loai === "dang" ? "Đang mở" : "Chưa tới")}
                            </div>
                          </button>

                  <AnimatePresence initial={false}>
                    {dangMo && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="p-5">
                      {b.so === 5 && bo && (
                        <BuocChuanBi
                          maHoSo={maDangChon}
                          tenHoSo={tenHoSo}
                          bo={bo}
                          dangGhi={dangGhi}
                          loi={loiTheoBuoc[5] ?? null}
                          onDuyet={async () => {
                            setDangGhi(true);
                            setLoiTheoBuoc((p) => ({ ...p, 5: null }));
                            try {
                              const moi = await duyetBo({
                                ho_so: maDangChon,
                                phien_ban: bo.phien_ban,
                                bam: bo.bam,
                                nguoi: tenNguoi,
                              });
                              setBo(moi);
                            } catch (err) {
                              baoLoi(5, err);
                            } finally {
                              setDangGhi(false);
                            }
                          }}
                        />
                      )}

                      {b.so === 6 && pc && (
                        <BuocPhanCong
                          pc={pc}
                          dangGhi={dangGhi}
                          loi={loiTheoBuoc[6] ?? null}
                          onLuu={async (chon) => {
                            setDangGhi(true);
                            setLoiTheoBuoc((p) => ({ ...p, 6: null }));
                            try {
                              const moi = await luuPhanCong({
                                ho_so: maDangChon,
                                phien_ban: pc.phien_ban,
                                bam: pc.bam,
                                giao_da_xem: pc.giao?.id ?? null,
                                nguoi: tenNguoi,
                                chon,
                              });
                              setPc(moi);
                            } catch (err) {
                              baoLoi(6, err);
                            } finally {
                              setDangGhi(false);
                            }
                          }}
                        />
                      )}

                      {b.so === 7 && (
                        <BuocGopDiem
                          diem={diem}
                          dangGhi={dangGhi}
                          loi={loiTheoBuoc[7] ?? null}
                          onNapBang={async (file) => {
                            setDangGhi(true);
                            setLoiTheoBuoc((p) => ({ ...p, 7: null }));
                            try {
                              const moi = await napBangDiem({
                                ho_so: maDangChon,
                                ten: file.name,
                                b64: "",
                                nguoi: tenNguoi,
                                du_lieu_thu: true,
                              });
                              setDiem(moi);
                            } catch (err) {
                              baoLoi(7, err);
                            } finally {
                              setDangGhi(false);
                            }
                          }}
                        />
                      )}

                      {b.so === 8 && thongBao && (
                        <BuocQuyetDinh
                          thongBao={thongBao}
                          dangGhi={dangGhi}
                          loi={loiTheoBuoc[8] ?? null}
                          onGhi={async (payload: {
                            ket_qua: KetQuaHoiDong;
                            ly_do: string;
                            phan_hoi: string;
                            nguoi_phu_trach: string;
                          }) => {
                            setDangGhi(true);
                            setLoiTheoBuoc((p) => ({ ...p, 8: null }));
                            try {
                              const moi = await ghiHoiDong({
                                ho_so: maDangChon,
                                phien_ban: thongBao.phien_ban,
                                nguoi: tenNguoi,
                                ket_qua: payload.ket_qua,
                                ly_do: payload.ly_do,
                                phan_hoi: payload.phan_hoi,
                                nguoi_phu_trach: payload.nguoi_phu_trach,
                                du_lieu_thu: true,
                                can_cu_da_xem: null,
                                quyet_da_xem: thongBao.hoi_dong?.id ?? null,
                              });
                              setThongBao(moi);
                            } catch (err) {
                              baoLoi(8, err);
                            } finally {
                              setDangGhi(false);
                            }
                          }}
                        />
                      )}

                      {b.so === 9 && thongBao && (
                        <BuocBaoKetQua
                          thongBao={thongBao}
                          dangGhi={dangGhi}
                          loiThu={loiTheoBuoc[9] ?? null}
                          canDoc={canDocThu}
                          onDuyetThu={async (noiDung, daDoc) => {
                            setDangGhi(true);
                            setLoiTheoBuoc((p) => ({ ...p, 9: null }));
                            try {
                              const moi = await duyetThuThongBao({
                                ho_so: maDangChon,
                                hoi_dong: thongBao.hoi_dong?.id ?? "",
                                thu_may: thongBao.thu?.may ?? "",
                                noi_dung: noiDung,
                                duyet_da_xem: thongBao.thu?.duyet?.id ?? null,
                                da_doc: daDoc,
                                nguoi: tenNguoi,
                              });
                              setThongBao(moi);
                              setCanDocThu([]);
                            } catch (err) {
                              if (err instanceof LoiApi && err.can_doc.length > 0) {
                                setCanDocThu(err.can_doc);
                              }
                              baoLoi(9, err);
                            } finally {
                              setDangGhi(false);
                            }
                          }}
                          onSuaViec={async (
                            viec: Viec,
                            thayDoi: Partial<Pick<Viec, "nguoi_phu_trach" | "han" | "xong">>
                          ) => {
                            try {
                              const moi = await suaViec({
                                ho_so: maDangChon,
                                viec: viec.id,
                                nguoi: tenNguoi,
                                nguoi_phu_trach: thayDoi.nguoi_phu_trach ?? viec.nguoi_phu_trach,
                                han: thayDoi.han ?? viec.han,
                                xong: thayDoi.xong ?? viec.xong,
                              });
                              setThongBao(moi);
                            } catch (err) {
                              baoLoi(9, err);
                            }
                          }}
                        />
                      )}

                      {b.so === 10 && theoDoi && (
                        <BuocTheoDoi
                          maHoSo={maDangChon}
                          tenHoSo={tenHoSo}
                          theoDoi={theoDoi}
                          dangGhi={dangGhi}
                          loi={loiTheoBuoc[10] ?? null}
                          onNopBaoCao={async (payload) => {
                            setDangGhi(true);
                            setLoiTheoBuoc((p) => ({ ...p, 10: null }));
                            try {
                              const moi = await nopBaoCaoTheoDoi({
                                ho_so: maDangChon,
                                ky: payload.ky,
                                nguoi: tenNguoi,
                                ngay_xet: payload.ngay_xet,
                                du_lieu_thu: true,
                                tep: payload.tep.map((f) => ({ ten: f.name, b64: "" })),
                              });
                              setTheoDoi(moi);
                              return true;
                            } catch (err) {
                              baoLoi(10, err);
                              return false;
                            } finally {
                              setDangGhi(false);
                            }
                          }}
                        />
                      )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                        </PuddingFrame>
                        {!laCuoi && (
                          <LiquidDivider
                            orientation="horizontal"
                            color="#b7a6e8"
                            membraneFill="rgba(183, 166, 232, 0.22)"
                            maxAmp={16}
                            sigma={120}
                            reach={56}
                            showBead={false}
                            className="relative h-3 -mb-3 w-full z-20"
                          />
                        )}
                      </div>
                    </motion.section>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </div>
    </main>
  );
}
