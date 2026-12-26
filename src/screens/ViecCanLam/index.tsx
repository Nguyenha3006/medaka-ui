import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  Info,
  RotateCcw,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import type { DongTong, May } from "../../kieu";
import { MachineHumanTag } from "../../components/MachineHumanTag";
import { TenBuocStrip } from "../../components/TenBuocStrip";
import { MedakaMiniIcon, MedakaPairArt, WoodPlaque } from "../../components/JapaneseMotifs";
import {
  GhibliCloudSprig,
  GhibliDustSpriteIcon,
  GhibliSproutIcon,
} from "../../components/GhibliIcons";
import { MedakaLineArt, SeigaihaBackdrop } from "../TrangGioiThieu/EditorialArt";
import { AnimatedCounter, PuddingFrame } from "../../components/MedakaMotion";
import { LiquidDivider } from "../../components/LiquidDivider";
import {
  FishSchool,
  JellyfishIcon,
  JellyfishSchool,
  PurpleFishIcon,
} from "../../components/AquaticFriends";

interface ViecCanLamProps {
  dong: DongTong[];
  may: May | null;
  dangTai: boolean;
  loi: string | null;
  onMoHoSo: (ma: string) => void;
  onMoNopHoSo: () => void;
  onMoVong: () => void;
  onMoHuongDan: () => void;
  onMoDiTiep: () => void;
  onTaiLai: () => void;
  onNapLaiMau: () => void;
}

const BO_LOC_AI = [
  "Tất cả",
  "Người xem lỗi",
  "Hội đồng",
  "Ban tổ chức",
  "Đội dự thi",
  "Máy",
] as const;

export function ViecCanLamScreen({
  dong,
  may,
  dangTai,
  loi,
  onMoHoSo,
  onMoNopHoSo,
  onMoVong,
  onMoHuongDan,
  onMoDiTiep,
  onTaiLai,
  onNapLaiMau,
}: ViecCanLamProps) {
  const [locAi, setLocAi] = useState<string>("Tất cả");
  const [moChiTietAi, setMoChiTietAi] = useState(false);
  const [hienGoiY, setHienGoiY] = useState<boolean>(() => {
    try {
      return localStorage.getItem("medaka_an_goi_y_bat_dau") !== "1";
    } catch {
      return true;
    }
  });

  const demTheoAi = useMemo(() => {
    const map: Record<string, number> = { "Tất cả": dong.length };
    for (const d of dong) {
      map[d.ai] = (map[d.ai] ?? 0) + 1;
    }
    return map;
  }, [dong]);

  const danhSachLoc = useMemo(() => {
    if (locAi === "Tất cả") return dong;
    return dong.filter((d) => d.ai === locAi);
  }, [dong, locAi]);

  const soTre = useMemo(() => dong.filter((d) => d.tre).length, [dong]);
  const soChoXem = useMemo(
    () => dong.filter((d) => d.ai === "Người xem lỗi").length,
    [dong]
  );
  const soMayLam = demTheoAi["Máy"] ?? 0;
  const hoSoTreDau = useMemo(() => dong.find((d) => d.tre) ?? null, [dong]);
  const hoSoUuTien = useMemo(() => {
    return (
      dong.find((d) => d.tre) ??
      dong.find((d) => d.ai === "Người xem lỗi" && d.ho_so === "B04") ??
      dong.find((d) => d.ai === "Người xem lỗi") ??
      dong[0] ??
      null
    );
  }, [dong]);

  const thongBaoAi = may?.co_khoa
    ? "Nội dung hồ sơ sẽ được gửi tới Google Gemini để AI đọc. Email và số điện thoại được che, trừ ở trang chỉ có ảnh. Tên người không che."
    : "Chưa có khóa AI, nên chỉ có phần máy kiểm. Không gửi gì ra ngoài.";

  return (
    <main className="flex-1 overflow-y-auto medaka-scroll medaka-pond-bg">
      <div className="max-w-[1260px] mx-auto px-4 md:px-8 py-6 md:py-7 flex flex-col gap-5">
        {/* Editorial Sumire-indigo Seigaiha banner framing the Hinoki WoodPlaque */}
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
                  <SeigaihaBackdrop id="vcl-seigaiha" stroke="#a595dc" opacity={0.26} />
                </motion.div>
                <div className="hidden md:block absolute right-36 top-1 opacity-75 pointer-events-none">
                  <FishSchool density="compact" scale={0.72} flip />
                </div>
                <div className="hidden lg:block absolute right-4 -bottom-2 opacity-70 pointer-events-none">
                  <JellyfishSchool density="compact" scale={0.68} />
                </div>
                <motion.div
                  animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="hidden md:block absolute -right-4 -bottom-4 opacity-20 pointer-events-none"
                  aria-hidden="true"
                >
                  <MedakaLineArt width={160} color="#ffffff" fillAccent="#6850a8" flip />
                </motion.div>
              </>
            }
          >
            <WoodPlaque
              icon={<MedakaMiniIcon size={38} mood="happy" />}
              subtitle={
                <span className="tabular-nums">
                  <AnimatedCounter to={dong.length} duration={0.6} /> hồ sơ
                  {" · "}
                  <AnimatedCounter to={soChoXem} duration={0.6} /> chờ xem lỗi
                  {soTre > 0 ? ` · ${soTre} trễ hạn` : ""}
                </span>
              }
              rightSlot={
                <motion.button
                  type="button"
                  data-tour="nut-nop-ho-so"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onMoNopHoSo}
                  className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full text-[14px] font-semibold text-white bg-[#3d2e6b] hover:bg-[#523d90] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>Nộp hồ sơ</span>
                </motion.button>
              }
            >
              Việc cần làm
            </WoodPlaque>
          </PuddingFrame>
        </motion.div>

        {/* Sumire Action Spotlight + 3 Soft-Pastel KPI Tiles */}
        {!dangTai && dong.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.03 }}
            aria-label="Tóm tắt việc cần làm"
            data-tour="the-de-xuat"
            className="relative grid grid-cols-1 lg:grid-cols-12 gap-3.5"
          >
            {hoSoUuTien && (
              <LiquidDivider
                orientation="vertical"
                color="#8b81c3"
                membraneFill="rgba(165, 149, 220, 0.34)"
                maxAmp={22}
                sigma={62}
                reach={72}
                className="hidden lg:block absolute top-2 bottom-2 left-1/2 -translate-x-1/2 w-3.5 z-20"
              />
            )}
            {hoSoUuTien && (
              <div className="lg:col-span-6">
                <PuddingFrame
                  fill="#3d2e6b"
                  stroke="#5b4599"
                  strokeWidth={1.35}
                  radius={22}
                  maxBulge={22}
                  proximityMargin={72}
                  shadow="0 10px 24px rgba(61,46,107,0.12)"
                  className="h-full"
                  contentClassName="p-4 sm:p-5 h-full flex flex-col justify-between gap-3 relative"
                  backdrop={
                    <div
                      className="absolute right-3 -bottom-2 opacity-22 pointer-events-none"
                      aria-hidden="true"
                    >
                      <JellyfishIcon size={92} />
                    </div>
                  }
                >
                  <div className="flex flex-col gap-1.5 relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#d8cff5]">
                        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Đề xuất bước tiếp theo</span>
                      </span>
                      {hoSoUuTien.tre && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#fde68a]/20 border border-[#fde68a]/40 text-[#fef3c7] text-[11px] font-semibold">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          <span>Trễ hạn</span>
                        </span>
                      )}
                    </div>
                    <h2 className="text-[19px] sm:text-[21px] font-bold text-white leading-snug tabular-nums">
                      {hoSoUuTien.ho_so} · {hoSoUuTien.ten}
                    </h2>
                    <p className="text-[13.5px] text-[#e5defa] leading-relaxed line-clamp-2">
                      {hoSoUuTien.viec}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 relative z-10">
                    <span className="text-[12px] text-[#c8bdf0] tabular-nums">
                      Phụ trách: <strong className="text-white font-semibold">{hoSoUuTien.ai}</strong>
                      {hoSoUuTien.han ? ` · Hạn ${hoSoUuTien.han}` : ""}
                    </span>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onMoHoSo(hoSoUuTien.ho_so)}
                      className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white text-[#2b2147] text-[13px] font-semibold hover:bg-[#ebe6f8] transition-colors cursor-pointer shrink-0 shadow-sm"
                    >
                      <span>Mở {hoSoUuTien.ho_so} ngay</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </motion.button>
                  </div>
                </PuddingFrame>
              </div>
            )}

            <div className={`${hoSoUuTien ? "lg:col-span-6" : "lg:col-span-12"} relative grid grid-cols-1 sm:grid-cols-3 gap-3`}>
              <LiquidDivider
                orientation="vertical"
                color="#9d8fe0"
                membraneFill="rgba(183, 166, 232, 0.28)"
                maxAmp={18}
                sigma={54}
                reach={60}
                className="hidden sm:block absolute top-2 bottom-2 left-1/3 -translate-x-1/2 w-3 z-20"
              />
              <LiquidDivider
                orientation="vertical"
                color="#5fb2a7"
                membraneFill="rgba(15, 118, 110, 0.16)"
                maxAmp={18}
                sigma={54}
                reach={60}
                className="hidden sm:block absolute top-2 bottom-2 left-2/3 -translate-x-1/2 w-3 z-20"
              />
              <PuddingFrame
                fill="#ebe6f8"
                stroke={locAi === "Người xem lỗi" ? "#3d2e6b" : "#d5cbed"}
                strokeWidth={locAi === "Người xem lỗi" ? 2 : 1.2}
                radius={22}
                maxBulge={18}
                proximityMargin={68}
                shadow="0 6px 16px rgba(61,46,107,0.05)"
                contentClassName="h-full"
              >
                <button
                  type="button"
                  onClick={() =>
                    setLocAi((cur) => (cur === "Người xem lỗi" ? "Tất cả" : "Người xem lỗi"))
                  }
                  className="w-full h-full p-4 text-left flex flex-col justify-between gap-2 cursor-pointer"
                >
                  <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5a4598]">
                    Chờ xem lỗi
                  </span>
                  <div className="text-[32px] font-bold text-[#2b2147] leading-none tabular-nums">
                    <AnimatedCounter to={soChoXem} duration={0.55} />
                  </div>
                  <span className="text-[12px] text-[#534b6b]">
                    {locAi === "Người xem lỗi" ? "Đang lọc · bấm để bỏ" : "Lọc việc người duyệt"}
                  </span>
                </button>
              </PuddingFrame>

              <PuddingFrame
                fill="#e6f7f4"
                stroke={locAi === "Máy" ? "#0f766e" : "#bde5dd"}
                strokeWidth={locAi === "Máy" ? 2 : 1.2}
                radius={22}
                maxBulge={18}
                proximityMargin={68}
                shadow="0 6px 16px rgba(15,118,110,0.05)"
                contentClassName="h-full"
              >
                <button
                  type="button"
                  onClick={() => setLocAi((cur) => (cur === "Máy" ? "Tất cả" : "Máy"))}
                  className="w-full h-full p-4 text-left flex flex-col justify-between gap-2 cursor-pointer"
                >
                  <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#0f766e]">
                    Máy đang xử lý
                  </span>
                  <div className="text-[32px] font-bold text-[#115e59] leading-none tabular-nums">
                    <AnimatedCounter to={soMayLam} duration={0.55} />
                  </div>
                  <span className="text-[12px] text-[#1f6a63]">
                    {soMayLam > 0 ? "Lọc việc tự động" : "Máy đã kiểm xong"}
                  </span>
                </button>
              </PuddingFrame>

              <PuddingFrame
                fill={soTre > 0 ? "#fcf1f2" : "#f6f3fc"}
                stroke={soTre > 0 ? "#e8b4bc" : "#dcd3ef"}
                strokeWidth={1.25}
                radius={22}
                maxBulge={18}
                proximityMargin={68}
                shadow="0 6px 16px rgba(61,46,107,0.05)"
                contentClassName="h-full"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (hoSoTreDau) onMoHoSo(hoSoTreDau.ho_so);
                    else setLocAi("Tất cả");
                  }}
                  className="w-full h-full p-4 text-left flex flex-col justify-between gap-2 cursor-pointer"
                >
                  <span
                    className={`text-[11px] font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-1 ${
                      soTre > 0 ? "text-[#9f1239]" : "text-[#6850a8]"
                    }`}
                  >
                    {soTre > 0 ? (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Trễ hạn</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0f766e]" aria-hidden="true" />
                        <span>Đúng tiến độ</span>
                      </>
                    )}
                  </span>
                  <div
                    className={`text-[32px] font-bold leading-none tabular-nums ${
                      soTre > 0 ? "text-[#881337]" : "text-[#2b2147]"
                    }`}
                  >
                    <AnimatedCounter to={soTre} duration={0.55} />
                  </div>
                  <span
                    className={`text-[12px] ${
                      soTre > 0 ? "text-[#9f1239]" : "text-[#72698c]"
                    }`}
                  >
                    {hoSoTreDau ? `Mở nhanh ${hoSoTreDau.ho_so} →` : "Chưa có hồ sơ trễ hạn"}
                  </span>
                </button>
              </PuddingFrame>
            </div>
          </motion.section>
        )}

        {/* Friendly 3-step quick-start guide bar for first-time users */}
        {hienGoiY && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.04 }}
          >
            <PuddingFrame
              fill="#f3effc"
              stroke="#cfc5ec"
              strokeWidth={1.3}
              radius={20}
              maxBulge={22}
              proximityMargin={72}
              shadow="0 6px 18px rgba(61,46,107,0.05)"
              contentClassName="px-4 py-3.5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <PurpleFishIcon size={28} tint="violet" />
                  <span className="text-[13.5px] font-bold text-[#2b2147]">
                    Mới vào Medaka? Bắt đầu theo 3 bước đơn giản:
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={onMoHuongDan}
                    className="inline-flex items-center gap-1 h-7 px-3 rounded-full bg-white border border-[#c8bdf0] text-[12px] font-semibold text-[#4a357f] hover:border-[#6850a8] cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Xem hướng dẫn</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Ẩn gợi ý bắt đầu"
                    onClick={() => {
                      setHienGoiY(false);
                      try {
                        localStorage.setItem("medaka_an_goi_y_bat_dau", "1");
                      } catch {
                        // ignore
                      }
                    }}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[#72698c] hover:bg-white/80 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="relative grid grid-cols-1 md:grid-cols-3 gap-2.5">
                <LiquidDivider
                  orientation="vertical"
                  color="#9d8fe0"
                  membraneFill="rgba(183, 166, 232, 0.28)"
                  maxAmp={16}
                  sigma={42}
                  reach={56}
                  className="hidden md:block absolute top-1 bottom-1 left-1/3 -translate-x-1/2 w-3 z-20"
                />
                <LiquidDivider
                  orientation="vertical"
                  color="#9d8fe0"
                  membraneFill="rgba(183, 166, 232, 0.28)"
                  maxAmp={16}
                  sigma={42}
                  reach={56}
                  className="hidden md:block absolute top-1 bottom-1 left-2/3 -translate-x-1/2 w-3 z-20"
                />
                {[
                  {
                    so: "1",
                    tieuDe: "Xem bộ luật vòng thi",
                    phu: "Mở vòng & duyệt trước khi chấm",
                    action: onMoVong,
                  },
                  {
                    so: "2",
                    tieuDe: "Kiểm tra lỗi hồ sơ B04",
                    phu: "Xem trích dẫn tô vàng & chốt 1–4",
                    action: () => onMoHoSo("B04"),
                  },
                  {
                    so: "3",
                    tieuDe: "Đi tiếp bước 5 → 10",
                    phu: "Phân công, gộp điểm & báo kết quả",
                    action: onMoDiTiep,
                  },
                ].map((s) => (
                  <button
                    key={s.so}
                    type="button"
                    onClick={s.action}
                    className="group text-left rounded-2xl bg-white/95 hover:bg-white border border-[#dfd8f0] hover:border-[#6850a8] px-3.5 py-2.5 flex items-center gap-3 transition-colors cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#3d2e6b] text-white text-[12.5px] font-bold flex items-center justify-center shrink-0">
                      {s.so}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-semibold text-[#2b2147] truncate">
                        {s.tieuDe}
                      </div>
                      <div className="text-[11.5px] text-[#72698c] truncate">
                        {s.phu}
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8b81c3] group-hover:text-[#3d2e6b] shrink-0" />
                  </button>
                ))}
              </div>
            </PuddingFrame>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
        >
          <PuddingFrame
            fill="#ffffff"
            stroke="#dfd8f0"
            strokeWidth={1.25}
            radius={16}
            maxBulge={22}
            proximityMargin={72}
            shadow="0 4px 14px rgba(61,46,107,0.04)"
            contentClassName="px-4 py-2.5 text-[13px] text-[var(--color-ink-secondary)] flex flex-col gap-1.5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <GhibliCloudSprig size={24} />
                <span className="font-medium text-[#2b2147] truncate">
                  {may?.co_khoa
                    ? "Đang bật Gemini · Tự che email & SĐT"
                    : "Chế độ máy kiểm · Không gửi dữ liệu ra ngoài"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMoChiTietAi((v) => !v)}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#6850a8] hover:text-[#3d2e6b] shrink-0 cursor-pointer"
              >
                <Info className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{moChiTietAi ? "Ẩn" : "Chi tiết"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${moChiTietAi ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </div>
            {moChiTietAi && (
              <p className="text-[12.5px] leading-relaxed text-[var(--color-ink-muted)] pl-8 pb-0.5">
                {thongBaoAi}
              </p>
            )}
          </PuddingFrame>
        </motion.div>

        {/* Legend reminding machine vs human distinction (§2.7) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--color-line)] pb-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white border border-[#dfd8f0]" role="group" aria-label="Lọc theo người cần làm">
            {BO_LOC_AI.map((ai) => {
              const count = demTheoAi[ai] ?? 0;
              if (ai !== "Tất cả" && count === 0) return null;
              const dangChon = locAi === ai;
              return (
                <button
                  key={ai}
                  type="button"
                  onClick={() => setLocAi(ai)}
                  className={`relative z-10 h-8.5 px-3.5 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                    dangChon
                      ? "text-white"
                      : "text-[var(--color-ink-secondary)] hover:text-[#2b2147]"
                  }`}
                >
                  {dangChon && (
                    <motion.span
                      layoutId="vcl-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#3d2e6b] -z-10"
                    />
                  )}
                  {ai} <span className="text-[11.5px] opacity-80 ml-0.5">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-[12px] text-[var(--color-ink-muted)] shrink-0">
            <MachineHumanTag loai="may" nhan="Máy làm" />
            <MachineHumanTag loai="nguoi" nhan="Người quyết" />
          </div>
        </div>

        {/* Content states: error, loading, empty, populated */}
        {loi && (
          <div
            role="alert"
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--color-danger-soft)] border border-[var(--color-danger-border)] text-[var(--color-danger)] rounded-xl px-4 py-3.5 text-[14px]"
          >
            <span>{loi}</span>
            <button
              type="button"
              onClick={onTaiLai}
              className="h-9 px-3.5 rounded-lg border border-[var(--color-danger-border)] bg-white text-[var(--color-danger)] font-medium hover:bg-[var(--color-danger-soft)] whitespace-nowrap cursor-pointer"
            >
              Thử tải lại
            </button>
          </div>
        )}

        {dangTai ? (
          <div className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-xl overflow-hidden">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-[68px] px-5 flex items-center justify-between gap-6 border-b border-[var(--color-line)] last:border-b-0 animate-pulse"
              >
                <div className="w-40 h-4 bg-[var(--color-surface-muted)] rounded" />
                <div className="w-48 h-3 bg-[var(--color-surface-muted)] rounded hidden md:block" />
                <div className="flex-1 h-4 bg-[var(--color-surface-muted)] rounded" />
                <div className="w-24 h-4 bg-[var(--color-surface-muted)] rounded" />
              </div>
            ))}
          </div>
        ) : dong.length === 0 ? (
          <div className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-xl px-6 py-12 flex flex-col items-center text-center gap-4">
            <MedakaPairArt size={92} />
            <div className="flex flex-col gap-1 max-w-md">
              <h2 className="text-[18px] font-semibold text-[var(--color-ink)]">
                Sổ chưa có hồ sơ
              </h2>
              <p className="text-[14px] text-[var(--color-ink-secondary)]">
                Trước khi nhận hồ sơ đầu tiên, bạn có thể mở vòng duyệt bộ luật hoặc nộp ngay hồ sơ đầu tiên.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={onMoVong}
                className="h-10 px-5 rounded-lg text-[14px] font-medium text-[var(--color-accent-ink)] bg-[var(--color-accent-soft)] border border-[var(--color-accent-border)] hover:bg-[#e7ddfa] cursor-pointer"
              >
                Mở vòng
              </button>
              <button
                type="button"
                onClick={onMoNopHoSo}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-lg text-[14px] font-medium text-white bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] cursor-pointer"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>Nộp hồ sơ</span>
              </button>
              <button
                type="button"
                onClick={onNapLaiMau}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-lg text-[13.5px] font-medium text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Nạp lại mẫu</span>
              </button>
            </div>
          </div>
        ) : danhSachLoc.length === 0 ? (
          <div className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-xl px-6 py-10 text-center text-[14px] text-[var(--color-ink-secondary)]">
            Không có hồ sơ nào đang chờ “{locAi}”.
          </div>
        ) : (
          <div className="relative">
            <LiquidDivider
              orientation="horizontal"
              color="#b7a6e8"
              membraneFill="rgba(183, 166, 232, 0.24)"
              maxAmp={16}
              sigma={130}
              reach={56}
              showBead={false}
              className="relative h-3 -mt-2 mb-0.5 w-full z-20"
            />
          <PuddingFrame
            fill="#ffffff"
            stroke="#d8cff0"
            strokeWidth={1.3}
            radius={24}
            maxBulge={26}
            proximityMargin={80}
            shadow="0 10px 28px rgba(61,46,107,0.06)"
            contentClassName="overflow-x-auto rounded-[24px]"
          >
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b border-[#e4dfef] text-[12.5px] font-semibold text-[#6850a8] bg-[#f4f0fb]">
                  <th className="py-3 pl-5 pr-3 w-[195px]">Hồ sơ</th>
                  <th className="py-3 px-3 w-[225px]">Tiến độ</th>
                  <th className="py-3 px-3 w-[145px]">Phụ trách</th>
                  <th className="py-3 px-3">Việc tiếp theo</th>
                  <th className="py-3 px-3 w-[125px] text-right">Hạn</th>
                  <th className="py-3 pl-3 pr-5 w-[96px] text-right" />
                </tr>
              </thead>
              <tbody>
                {danhSachLoc.map((row, idx) => {
                  const laMay = row.ai === "Máy";
                  const laB04 = row.ho_so === "B04";
                  return (
                    <motion.tr
                      key={row.ho_so}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.24) }}
                      onClick={() => onMoHoSo(row.ho_so)}
                      className={`border-b border-[var(--color-line)] last:border-b-0 transition-colors cursor-pointer group ${
                        laB04
                          ? "bg-[var(--color-accent-soft)]/55 hover:bg-[var(--color-accent-soft)]"
                          : "hover:bg-[var(--color-canvas)]"
                      }`}
                    >
                      <td className="py-3.5 pl-5 pr-3 align-middle">
                        <div className="flex flex-col">
                          <span className="text-[14.5px] font-semibold text-[var(--color-ink)] tabular-nums">
                            {row.ho_so} · {row.ten}
                          </span>
                          {row.phien_ban > 1 && (
                            <span className="text-[11.5px] text-[var(--color-ink-muted)] tabular-nums">
                              Bản {row.phien_ban}
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-3 align-middle">
                        <TenBuocStrip tienDo={row.tien_do} />
                      </td>

                      <td className="py-3.5 px-3 align-middle">
                        <MachineHumanTag
                          loai={laMay ? "may" : "nguoi"}
                          nhan={row.ai}
                        />
                      </td>

                      <td className="py-3.5 px-3 align-middle text-[14px] text-[var(--color-ink)]">
                        {row.viec}
                      </td>

                      <td className="py-3.5 px-3 align-middle text-right tabular-nums">
                        <div className="flex flex-col items-end">
                          <span
                            className={`text-[13.5px] font-medium ${
                              row.tre
                                ? "text-[var(--color-danger)]"
                                : "text-[var(--color-ink-secondary)]"
                            }`}
                          >
                            {row.han ?? "—"}
                          </span>
                          {row.tre && (
                            <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--color-danger)]">
                              <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                              <span>Trễ hạn</span>
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 pl-3 pr-5 align-middle text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onMoHoSo(row.ho_so);
                          }}
                          className={`inline-flex items-center gap-1 h-8 px-3.5 rounded-full text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                            laB04
                              ? "bg-[#3d2e6b] text-white hover:bg-[#523d90]"
                              : "text-[#6850a8] bg-transparent group-hover:bg-[#f2eefb]"
                          }`}
                        >
                          <span>Mở</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </PuddingFrame>
          </div>
        )}

        <footer className="pt-1 text-[12px] text-[var(--color-ink-muted)] flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2">
            <GhibliDustSpriteIcon size={18} />
            <span>Máy gợi ý kèm nguồn · Người chốt quyết định.</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <GhibliSproutIcon size={16} />
            <span>Lịch sử chỉ thêm, không sửa đè.</span>
          </span>
        </footer>
      </div>
    </main>
  );
}
