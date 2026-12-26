import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Keyboard,
  ListChecks,
  Scale,
  Sparkles,
  X,
} from "lucide-react";
import { PuddingFrame } from "./MedakaMotion";
import { FishSchool, JellyfishIcon, JellyfishSchool, PurpleFishIcon } from "./AquaticFriends";
import { MachineHumanTag } from "./MachineHumanTag";

interface HuongDanModalProps {
  mo: boolean;
  tenNguoi: string;
  onDong: () => void;
  onMoVong: () => void;
  onMoXemLoiMau: () => void;
}

const BUOC_HUONG_DAN = [
  {
    id: "tong-quan",
    nhan: "Bước 1 / 4",
    tieuDe: "Chào mừng đến với Medaka!",
    moTa: "Một vòng xét duyệt hồ sơ chỉ đi qua 4 màn hình theo đúng thứ tự dưới đây. Bạn có thể bấm chuyển qua lại trên thanh trên cùng bất cứ lúc nào.",
  },
  {
    id: "may-nguoi",
    nhan: "Bước 2 / 4",
    tieuDe: "Máy làm phụ · Bạn là người chốt",
    moTa: "Mọi nhãn màu trong Medaka đều tách bạch rõ ai làm việc gì. Máy không bao giờ tự gửi thư hay tự loại hồ sơ.",
  },
  {
    id: "xem-loi",
    nhan: "Bước 3 / 4",
    tieuDe: "Cách xem lỗi siêu nhanh",
    moTa: "Khi mở một hồ sơ (ví dụ B04), câu trích gốc sẽ tự tô vàng trên trang tài liệu bên trái để bạn đối chiếu ngay mà không cần đọc lại cả tệp.",
  },
  {
    id: "bat-dau",
    nhan: "Bước 4 / 4",
    tieuDe: "Chọn việc đầu tiên để thử ngay",
    moTa: "Dữ liệu đang ở chế độ dùng thử an toàn — bạn cứ bấm thử thoải mái. Gợi ý bắt đầu với một trong hai việc bên dưới:",
  },
] as const;

export function HuongDanModal({
  mo,
  tenNguoi,
  onDong,
  onMoVong,
  onMoXemLoiMau,
}: HuongDanModalProps) {
  const [buoc, setBuoc] = useState(0);

  useEffect(() => {
    if (mo) setBuoc(0);
  }, [mo]);

  const thongTin = BUOC_HUONG_DAN[buoc];
  const laCuoi = buoc === BUOC_HUONG_DAN.length - 1;

  return (
    <AnimatePresence>
      {mo && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#22193d]/45 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onDong}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[660px]"
          >
            <PuddingFrame
              fill="#ffffff"
              stroke="#cfc5ec"
              strokeWidth={1.6}
              radius={28}
              maxBulge={30}
              proximityMargin={80}
              shadow="0 28px 72px rgba(43,33,71,0.28)"
              contentClassName="rounded-[28px] overflow-hidden"
            >
              {/* Soft Sumire Header Banner with Cute School & Jellyfish */}
              <div className="relative bg-gradient-to-r from-[#3d2e6b] via-[#4e3b88] to-[#6850a8] px-6 py-5 text-white overflow-hidden">
                <div className="pointer-events-none absolute right-14 top-1 opacity-85 hidden sm:block">
                  <FishSchool density="compact" scale={0.78} flip />
                </div>
                <div className="pointer-events-none absolute right-2 -bottom-2 opacity-90">
                  <JellyfishIcon size={58} showBubble={false} variant="aqua" />
                </div>

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/15 border border-white/25">
                      <Sparkles className="w-4 h-4 text-[#fef08a]" />
                    </span>
                    <div>
                      <div className="text-[11.5px] font-semibold tracking-[0.18em] text-[#dfd7f8] uppercase">
                        Hướng dẫn nhanh · {thongTin.nhan}
                      </div>
                      <h2 id="guide-modal-title" className="text-[19px] sm:text-[21px] font-bold leading-snug">
                        {buoc === 0 && tenNguoi ? `Chào ${tenNguoi}! ` : ""}
                        {thongTin.tieuDe}
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onDong}
                    aria-label="Đóng hướng dẫn"
                    className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer transition-colors shrink-0"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col gap-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={thongTin.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col gap-4"
                  >
                    <p className="text-[14.5px] leading-relaxed text-[#534b6b]">
                      {thongTin.moTa}
                    </p>

                    {buoc === 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[
                          { so: "1", ten: "Mở vòng", desc: "Duyệt luật & danh sách giám khảo trước khi chấm", icon: Scale },
                          { so: "2", ten: "Việc cần làm", desc: "Danh sách hồ sơ và ai đang cần xử lý tiếp", icon: ListChecks },
                          { so: "3", ten: "Xem lỗi", desc: "Mở hồ sơ, đối chiếu câu trích tô vàng và chốt", icon: FileSearch },
                          { so: "4", ten: "Hồ sơ đi tiếp", desc: "Chuẩn bị tài liệu, phân công, gộp điểm & báo kết quả", icon: CheckCircle2 },
                        ].map((it) => {
                          const Icon = it.icon;
                          return (
                            <div
                              key={it.so}
                              className="rounded-2xl bg-[#f7f5fb] border border-[#e4dfef] p-3.5 flex items-start gap-3"
                            >
                              <span className="w-8 h-8 rounded-full bg-[#3d2e6b] text-white text-[13px] font-bold flex items-center justify-center shrink-0">
                                {it.so}
                              </span>
                              <div className="min-w-0">
                                <div className="text-[14px] font-semibold text-[#2b2147] flex items-center gap-1.5">
                                  <Icon className="w-3.5 h-3.5 text-[#6850a8]" />
                                  <span>{it.ten}</span>
                                </div>
                                <p className="text-[12.5px] text-[#665c7e] mt-0.5 leading-snug">
                                  {it.desc}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {buoc === 1 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="rounded-2xl bg-[#f0faf8] border border-[#b8e3dd] p-4 flex flex-col gap-2">
                          <MachineHumanTag loai="may" nhan="Máy làm" />
                          <p className="text-[13.5px] text-[#115e59] leading-relaxed">
                            Đọc chữ & ảnh trong tệp, tìm chỗ thiếu/lệch số, soạn sẵn thư nháp. Luôn kèm số trang và trích dẫn gốc.
                          </p>
                        </div>
                        <div className="rounded-2xl bg-[#fcf6ec] border border-[#ebd2a9] p-4 flex flex-col gap-2">
                          <MachineHumanTag loai="nguoi" nhan="Người quyết" />
                          <p className="text-[13.5px] text-[#7c440a] leading-relaxed">
                            Xác nhận lỗi thật hay báo nhầm, sửa nội dung thư và ghi quyết định cuối. Mọi thao tác đều lưu tên bạn.
                          </p>
                        </div>
                      </div>
                    )}

                    {buoc === 2 && (
                      <div className="rounded-2xl bg-[#f7f5fb] border border-[#dfd8f0] p-4 flex flex-col gap-3">
                        <div className="flex items-start gap-3">
                          <span className="shrink-0 mt-0.5">
                            <PurpleFishIcon size={32} tint="lavender" />
                          </span>
                          <div className="text-[13.5px] text-[#2b2147] leading-relaxed">
                            Câu trích nguyên văn từ tài liệu sẽ được{" "}
                            <mark className="quote-highlight">tô màu vàng</mark>{" "}
                            để dễ kiểm chứng ngay bằng mắt.
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#e4dfef] text-[12.5px] text-[#534b6b]">
                          <Keyboard className="w-4 h-4 text-[#6850a8]" />
                          <span className="font-medium">Phím tắt nhanh:</span>
                          <kbd className="px-2 py-0.5 rounded bg-white border border-[#d5cbed] font-mono text-[11.5px]">↑ ↓</kbd>
                          <span>đổi cảnh báo</span>
                          <kbd className="px-2 py-0.5 rounded bg-white border border-[#d5cbed] font-mono text-[11.5px]">1 – 4</kbd>
                          <span>đánh giá nhanh</span>
                        </div>
                      </div>
                    )}

                    {buoc === 3 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <button
                          type="button"
                          onClick={() => {
                            onDong();
                            onMoXemLoiMau();
                          }}
                          className="text-left rounded-2xl bg-[#f2eefb] border-2 border-[#6850a8] p-4 hover:bg-[#ebe4fa] transition-colors flex flex-col gap-2 cursor-pointer"
                        >
                          <div className="flex items-center justify-between">
                            <PurpleFishIcon size={34} tint="violet" />
                            <ArrowRight className="w-4 h-4 text-[#3d2e6b]" />
                          </div>
                          <div className="text-[15px] font-bold text-[#2b2147]">
                            Thử xem lỗi hồ sơ B04
                          </div>
                          <p className="text-[12.5px] text-[#534b6b]">
                            Hồ sơ mẫu có sẵn 7 cảnh báo và đối chiếu 2 nguồn rất dễ hiểu.
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onDong();
                            onMoVong();
                          }}
                          className="text-left rounded-2xl bg-[#f7f5fb] border border-[#cfc5ec] p-4 hover:border-[#6850a8] hover:bg-white transition-colors flex flex-col gap-2 cursor-pointer"
                        >
                          <div className="flex items-center justify-between">
                            <JellyfishSchool density="compact" scale={0.56} />
                            <ArrowRight className="w-4 h-4 text-[#6850a8]" />
                          </div>
                          <div className="text-[15px] font-bold text-[#2b2147]">
                            Xem bộ luật mở vòng
                          </div>
                          <p className="text-[12.5px] text-[#534b6b]">
                            Kiểm tra tiêu chí, câu hỏi cần làm rõ và danh sách giám khảo.
                          </p>
                        </button>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Progress dots + Prev/Next controls */}
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#e4dfef]">
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Các bước hướng dẫn">
                    {BUOC_HUONG_DAN.map((b, i) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBuoc(i)}
                        aria-label={`Xem bước ${i + 1}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          i === buoc ? "w-6 bg-[#3d2e6b]" : "w-2 bg-[#d5cbed] hover:bg-[#a595dc]"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {buoc > 0 && (
                      <button
                        type="button"
                        onClick={() => setBuoc((b) => Math.max(0, b - 1))}
                        className="inline-flex items-center gap-1 h-9 px-3.5 rounded-full border border-[#d5cbed] text-[13px] font-medium text-[#534b6b] hover:bg-[#f7f5fb] cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Trước</span>
                      </button>
                    )}
                    {!laCuoi ? (
                      <button
                        type="button"
                        onClick={() => setBuoc((b) => Math.min(BUOC_HUONG_DAN.length - 1, b + 1))}
                        className="inline-flex items-center gap-1.5 h-9 px-5 rounded-full bg-[#3d2e6b] text-white text-[13.5px] font-semibold hover:bg-[#523d90] cursor-pointer"
                      >
                        <span>Tiếp theo</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={onDong}
                        className="inline-flex items-center gap-1.5 h-9 px-5 rounded-full bg-[#3d2e6b] text-white text-[13.5px] font-semibold hover:bg-[#523d90] cursor-pointer"
                      >
                        <span>Bắt đầu dùng</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </PuddingFrame>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
