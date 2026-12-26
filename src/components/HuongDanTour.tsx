import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles, X } from "lucide-react";
import type { ManHinh } from "./TopBar";
import { PuddingFrame } from "./MedakaMotion";
import { JellyfishIcon, PurpleFishIcon } from "./AquaticFriends";

export interface BuocTour {
  id: string;
  selector: string;
  manHinh: ManHinh;
  tieuDe: string;
  moTa: string;
  meo?: string;
  viTriUuTien: "bottom" | "top" | "left" | "right";
  padding?: number;
  chuyenHoSoMau?: boolean;
}

const CAC_BUOC_TOUR: BuocTour[] = [
  {
    id: "nav-tabs",
    selector: '[data-tour="nav-tabs"]',
    manHinh: "viec_can_lam",
    tieuDe: "Thanh 4 màn hình làm việc",
    moTa: "Chuyển nhanh giữa Việc cần làm, Xem lỗi, Hồ sơ đi tiếp và Mở vòng ngay trên thanh này.",
    meo: "Bạn có thể rê chuột vào từng mục để xem gợi ý ngắn.",
    viTriUuTien: "bottom",
    padding: 8,
  },
  {
    id: "ten-ban",
    selector: '[data-tour="ten-ban"]',
    manHinh: "viec_can_lam",
    tieuDe: "Ô “Tên bạn”",
    moTa: "Mọi thao tác duyệt lỗi hay ghi quyết định đều lưu kèm tên ở ô này để cả nhóm rõ ai đã chốt.",
    viTriUuTien: "bottom",
    padding: 8,
  },
  {
    id: "nut-nop-ho-so",
    selector: '[data-tour="nut-nop-ho-so"]',
    manHinh: "viec_can_lam",
    tieuDe: "Nộp hồ sơ mới",
    moTa: "Bấm vào đây để thêm hồ sơ mới vào sổ chung — máy sẽ đọc và gắn cờ lỗi tự động.",
    viTriUuTien: "bottom",
    padding: 8,
  },
  {
    id: "the-de-xuat",
    selector: '[data-tour="the-de-xuat"]',
    manHinh: "viec_can_lam",
    tieuDe: "Việc đề xuất & 3 ô lọc nhanh",
    moTa: "Khung tím đậm tự chỉ ra hồ sơ ưu tiên nhất. Bấm 3 ô màu bên cạnh để lọc theo người phụ trách.",
    viTriUuTien: "bottom",
    padding: 10,
  },
  {
    id: "xem-loi-tai-lieu",
    selector: '[data-tour="xem-loi-tai-lieu"]',
    manHinh: "xem_loi",
    tieuDe: "Tài liệu gốc có tô vàng",
    moTa: "Câu trích nguyên văn tự được tô màu vàng ngay trên trang giấy để bạn đối chiếu tận mắt.",
    meo: "Nếu 2 nguồn lệch nhau, 2 trang sẽ mở song song cạnh nhau.",
    viTriUuTien: "right",
    padding: 6,
    chuyenHoSoMau: true,
  },
  {
    id: "xem-loi-canh-bao",
    selector: '[data-tour="xem-loi-canh-bao"]',
    manHinh: "xem_loi",
    tieuDe: "Cảnh báo & nút chốt nhanh",
    moTa: "Duyệt từng mục rồi chuyển sang tab Quyết định. Máy không bao giờ tự loại hồ sơ thay bạn.",
    meo: "Dùng phím ↑ ↓ đổi cảnh báo và 1–4 để đánh giá nhanh.",
    viTriUuTien: "left",
    padding: 6,
    chuyenHoSoMau: true,
  },
  {
    id: "ho-so-lo-trinh",
    selector: '[data-tour="ho-so-lo-trinh"]',
    manHinh: "ho_so_di_tiep",
    tieuDe: "Lộ trình bước 5 → 10",
    moTa: "Theo dõi hồ sơ đi tiếp từ chuẩn bị, phân công, gộp điểm tới báo kết quả. Bước kế tiếp luôn được gợi ý sẵn.",
    viTriUuTien: "bottom",
    padding: 10,
    chuyenHoSoMau: true,
  },
  {
    id: "mo-vong-duyet",
    selector: '[data-tour="mo-vong-duyet"]',
    manHinh: "mo_vong",
    tieuDe: "Khóa bộ luật trước khi mở vòng",
    moTa: "Duyệt bộ tiêu chí và danh sách giám khảo ở đây. Đã duyệt rồi thì luật được khóa chặt suốt vòng thi.",
    viTriUuTien: "bottom",
    padding: 10,
  },
];

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface HuongDanTourProps {
  mo: boolean;
  onDong: () => void;
  onChuyenMan: (m: ManHinh) => void;
  onMoHoSoMau: () => void;
}

const TOOLTIP_W = 336;
const TOOLTIP_H_EST = 212;
const MARGIN = 14;
const GAP = 18;

export function HuongDanTour({
  mo,
  onDong,
  onChuyenMan,
  onMoHoSoMau,
}: HuongDanTourProps) {
  const [buocIdx, setBuocIdx] = useState(0);
  const [targetRect, setTargetRect] = useState<Rect | null>(null);
  const [vp, setVp] = useState({ w: 1280, h: 800 });
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [cardSize, setCardSize] = useState({ w: TOOLTIP_W, h: TOOLTIP_H_EST });

  const buoc = CAC_BUOC_TOUR[buocIdx];
  const laCuoi = buocIdx === CAC_BUOC_TOUR.length - 1;

  const onChuyenManRef = useRef(onChuyenMan);
  const onMoHoSoMauRef = useRef(onMoHoSoMau);
  useEffect(() => {
    onChuyenManRef.current = onChuyenMan;
    onMoHoSoMauRef.current = onMoHoSoMau;
  }, [onChuyenMan, onMoHoSoMau]);

  // Reset to step 0 each time tour opens
  useEffect(() => {
    if (mo) {
      setBuocIdx(0);
      setTargetRect(null);
    }
  }, [mo]);

  // Measure target element & track viewport resize/scroll
  const doViTri = useCallback(() => {
    if (!mo || !buoc) return;
    setVp({ w: window.innerWidth, h: window.innerHeight });

    const el = document.querySelector<HTMLElement>(buoc.selector);
    if (!el) {
      setTargetRect(null);
      return;
    }

    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) {
      setTargetRect(null);
      return;
    }

    const pad = buoc.padding ?? 8;
    const top = Math.max(4, r.top - pad);
    const left = Math.max(4, r.left - pad);
    const right = Math.min(window.innerWidth - 4, r.right + pad);
    const bottom = Math.min(window.innerHeight - 4, r.bottom + pad);
    setTargetRect({
      top,
      left,
      width: Math.max(24, right - left),
      height: Math.max(24, bottom - top),
    });
  }, [mo, buoc]);

  // Switch screens automatically & scroll element into view when step changes
  useEffect(() => {
    if (!mo || !buoc) return;
    if (buoc.chuyenHoSoMau) {
      onMoHoSoMauRef.current();
    }
    onChuyenManRef.current(buoc.manHinh);

    let cancelled = false;
    const tryLocate = (attempt = 0) => {
      if (cancelled) return;
      const el = document.querySelector<HTMLElement>(buoc.selector);
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.top < 16 || r.bottom > window.innerHeight - 16) {
          el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
        }
        window.setTimeout(() => {
          if (!cancelled) doViTri();
        }, attempt === 0 ? 180 : 90);
      } else if (attempt < 14) {
        window.setTimeout(() => tryLocate(attempt + 1), 90);
      } else {
        setTargetRect(null);
      }
    };

    const t = window.setTimeout(() => tryLocate(0), 210);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [mo, buocIdx, buoc, doViTri]);

  // Re-measure on resize or any scrolling container
  useEffect(() => {
    if (!mo) return;
    const onResize = () => doViTri();
    const onScroll = () => doViTri();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [mo, doViTri]);

  // Measure rendered tooltip card size for crisp arrow targeting
  useLayoutEffect(() => {
    if (!mo || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      setCardSize({ w: r.width, h: r.height });
    }
  }, [mo, buocIdx, targetRect]);

  // Keyboard shortcuts: Esc closes, ArrowRight/Enter advances, ArrowLeft goes back
  useEffect(() => {
    if (!mo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onDong();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (buocIdx < CAC_BUOC_TOUR.length - 1) setBuocIdx((i) => i + 1);
        else onDong();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (buocIdx > 0) setBuocIdx((i) => i - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mo, buocIdx, onDong]);

  // Compute smart clamped tooltip position & curved pointer arrow
  const computeLayout = () => {
    const cw = Math.min(cardSize.w || TOOLTIP_W, vp.w - MARGIN * 2);
    const ch = cardSize.h || TOOLTIP_H_EST;

    if (!targetRect) {
      return {
        left: Math.max(MARGIN, (vp.w - cw) / 2),
        top: Math.max(MARGIN, (vp.h - ch) / 2),
        placement: "center" as const,
        arrow: null as null | { d: string; tipX: number; tipY: number },
      };
    }

    const t = targetRect;
    const tcx = t.left + t.width / 2;
    const tcy = t.top + t.height / 2;

    const spaceBottom = vp.h - (t.top + t.height) - MARGIN;
    const spaceTop = t.top - MARGIN;
    const spaceRight = vp.w - (t.left + t.width) - MARGIN;
    const spaceLeft = t.left - MARGIN;

    let placement: "bottom" | "top" | "left" | "right" = buoc.viTriUuTien;
    const fits = (p: typeof placement) => {
      if (p === "bottom") return spaceBottom >= ch + GAP;
      if (p === "top") return spaceTop >= ch + GAP;
      if (p === "right") return spaceRight >= cw + GAP && vp.w >= 760;
      return spaceLeft >= cw + GAP && vp.w >= 760;
    };

    if (!fits(placement)) {
      if (fits("bottom")) placement = "bottom";
      else if (fits("top")) placement = "top";
      else if (fits("left")) placement = "left";
      else if (fits("right")) placement = "right";
      else placement = spaceBottom >= spaceTop ? "bottom" : "top";
    }

    let left = 0;
    let top = 0;
    if (placement === "bottom") {
      left = tcx - cw / 2;
      top = t.top + t.height + GAP;
    } else if (placement === "top") {
      left = tcx - cw / 2;
      top = t.top - ch - GAP;
    } else if (placement === "right") {
      left = t.left + t.width + GAP;
      top = Math.min(vp.h - ch - MARGIN, Math.max(MARGIN, t.top + Math.min(120, t.height * 0.25) - ch * 0.25));
    } else {
      left = t.left - cw - GAP;
      top = Math.min(vp.h - ch - MARGIN, Math.max(MARGIN, t.top + Math.min(120, t.height * 0.25) - ch * 0.25));
    }

    left = Math.max(MARGIN, Math.min(vp.w - cw - MARGIN, left));
    top = Math.max(MARGIN, Math.min(vp.h - ch - MARGIN, top));

    // Curved pointer arrow from tooltip edge straight toward the highlighted box!
    let sx = left + cw / 2;
    let sy = top;
    let ex = tcx;
    let ey = t.top + t.height;
    let cx = (sx + ex) / 2;
    let cy = (sy + ey) / 2;

    if (placement === "bottom") {
      sx = Math.max(left + 32, Math.min(left + cw - 32, tcx));
      sy = top - 2;
      ex = Math.max(t.left + 12, Math.min(t.left + t.width - 12, tcx));
      ey = t.top + t.height + 5;
      cx = sx + (ex - sx) * 0.25 + (sx < vp.w / 2 ? 12 : -12);
      cy = (sy + ey) / 2;
    } else if (placement === "top") {
      sx = Math.max(left + 32, Math.min(left + cw - 32, tcx));
      sy = top + ch + 2;
      ex = Math.max(t.left + 12, Math.min(t.left + t.width - 12, tcx));
      ey = t.top - 5;
      cx = sx + (ex - sx) * 0.25 + (sx < vp.w / 2 ? 12 : -12);
      cy = (sy + ey) / 2;
    } else if (placement === "right") {
      sx = left - 2;
      sy = Math.max(top + 32, Math.min(top + ch - 32, tcy));
      ex = t.left + t.width + 5;
      ey = Math.max(t.top + 24, Math.min(t.top + t.height - 24, sy));
      cx = (sx + ex) / 2;
      cy = sy - 10;
    } else {
      sx = left + cw + 2;
      sy = Math.max(top + 32, Math.min(top + ch - 32, tcy));
      ex = t.left - 5;
      ey = Math.max(t.top + 24, Math.min(t.top + t.height - 24, sy));
      cx = (sx + ex) / 2;
      cy = sy - 10;
    }

    const dist = Math.hypot(ex - sx, ey - sy);
    const arrow =
      dist >= 10 && dist <= 260
        ? {
            d: `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
            tipX: ex,
            tipY: ey,
          }
        : null;

    return { left, top, placement, arrow };
  };

  const layout = computeLayout();

  return (
    <AnimatePresence>
      {mo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] pointer-events-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Hướng dẫn chỉ trực tiếp từng ô"
        >
          {/* SVG Spotlight backdrop with live rounded cutout */}
          <svg
            className="absolute inset-0 w-full h-full cursor-pointer"
            onClick={onDong}
            aria-hidden="true"
          >
            <defs>
              <mask id="medaka-tour-cutout">
                <rect x="0" y="0" width="100%" height="100%" fill="white" />
                {targetRect && (
                  <motion.rect
                    initial={false}
                    animate={{
                      x: targetRect.left,
                      y: targetRect.top,
                      width: targetRect.width,
                      height: targetRect.height,
                    }}
                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                    rx={16}
                    ry={16}
                    fill="black"
                  />
                )}
              </mask>
              <marker
                id="medaka-tour-arrowhead"
                viewBox="0 0 12 12"
                refX="9"
                refY="6"
                markerWidth="8"
                markerHeight="8"
                orient="auto"
              >
                <path
                  d="M 1 2 L 10 6 L 1 10 L 3.4 6 Z"
                  fill="#ffffff"
                  stroke="#6850a8"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                />
              </marker>
            </defs>

            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              fill="rgba(29, 20, 56, 0.56)"
              mask="url(#medaka-tour-cutout)"
            />

            {/* Pulsing Sumire-lavender spotlight ring around the exact target box */}
            {targetRect && (
              <>
                <motion.rect
                  initial={false}
                  animate={{
                    x: targetRect.left - 3,
                    y: targetRect.top - 3,
                    width: targetRect.width + 6,
                    height: targetRect.height + 6,
                  }}
                  transition={{ type: "spring", stiffness: 280, damping: 28 }}
                  rx={19}
                  ry={19}
                  fill="none"
                  stroke="#c8bdf0"
                  strokeWidth="3"
                  strokeOpacity="0.9"
                />
                <motion.rect
                  initial={false}
                  animate={{
                    x: targetRect.left - 7,
                    y: targetRect.top - 7,
                    width: targetRect.width + 14,
                    height: targetRect.height + 14,
                    strokeOpacity: [0.25, 0.8, 0.25],
                  }}
                  transition={{
                    x: { type: "spring", stiffness: 280, damping: 28 },
                    y: { type: "spring", stiffness: 280, damping: 28 },
                    width: { type: "spring", stiffness: 280, damping: 28 },
                    height: { type: "spring", stiffness: 280, damping: 28 },
                    strokeOpacity: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
                  }}
                  rx={22}
                  ry={22}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeDasharray="6 5"
                />
              </>
            )}

            {/* Curved animated arrow pointing straight at the highlighted element */}
            {layout.arrow && (
              <motion.path
                key={`arrow-${buoc.id}`}
                d={layout.arrow.d}
                fill="none"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
                markerEnd="url(#medaka-tour-arrowhead)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </svg>

          {/* Floating Sumire Pudding Coach-Mark Tooltip */}
          <motion.div
            ref={cardRef}
            initial={false}
            animate={{ left: layout.left, top: layout.top, opacity: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            style={{ width: `min(${TOOLTIP_W}px, calc(100vw - ${MARGIN * 2}px))` }}
            className="fixed z-20"
          >
            <PuddingFrame
              fill="#ffffff"
              stroke="#cfc5ec"
              strokeWidth={1.6}
              radius={24}
              maxBulge={22}
              proximityMargin={68}
              shadow="0 22px 54px rgba(25,16,52,0.34)"
              contentClassName="p-4 sm:p-5 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="shrink-0">
                    {buocIdx % 2 === 0 ? (
                      <PurpleFishIcon size={28} tint="violet" />
                    ) : (
                      <JellyfishIcon size={28} showBubble={false} />
                    )}
                  </span>
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6850a8]">
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                      <span>
                        Hướng dẫn · {buocIdx + 1} / {CAC_BUOC_TOUR.length}
                      </span>
                    </div>
                    <h3 className="text-[16px] font-bold text-[#2b2147] leading-snug">
                      {buoc.tieuDe}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onDong}
                  aria-label="Đóng hướng dẫn"
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[#72698c] hover:bg-[#f2eefb] hover:text-[#2b2147] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[13.5px] leading-relaxed text-[#534b6b]">
                {buoc.moTa}
              </p>

              {buoc.meo && (
                <div className="rounded-xl bg-[#f4f0fb] border border-[#e0d8f2] px-3 py-2 text-[12px] text-[#4a357f] leading-snug">
                  Mẹo nhỏ: {buoc.meo}
                </div>
              )}

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#ece6f8]">
                <div className="flex items-center gap-1" aria-hidden="true">
                  {CAC_BUOC_TOUR.map((it, i) => (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => setBuocIdx(i)}
                      aria-label={`Tới bước ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        i === buocIdx
                          ? "w-5 bg-[#3d2e6b]"
                          : i < buocIdx
                          ? "w-1.5 bg-[#0f766e]"
                          : "w-1.5 bg-[#d8cff0]"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  {buocIdx > 0 && (
                    <button
                      type="button"
                      onClick={() => setBuocIdx((i) => Math.max(0, i - 1))}
                      className="inline-flex items-center gap-1 h-8 px-2.5 rounded-full border border-[#d5cbed] text-[12.5px] font-medium text-[#534b6b] hover:bg-[#f7f5fb] cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Trước</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (laCuoi) {
                        onDong();
                        onMoHoSoMau();
                        onChuyenMan("xem_loi");
                      } else {
                        setBuocIdx((i) => i + 1);
                      }
                    }}
                    className="inline-flex items-center gap-1 h-8 px-3.5 rounded-full bg-[#3d2e6b] text-white text-[12.5px] font-semibold hover:bg-[#523d90] cursor-pointer whitespace-nowrap"
                  >
                    <span>{laCuoi ? "Xong · Thử B04" : "Tiếp theo"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </PuddingFrame>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
