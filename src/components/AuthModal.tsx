import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import type { PhienNguoiDung } from "../utils/drafts";
import { MedakaLineArt, SeigaihaBackdrop } from "../screens/TrangGioiThieu/EditorialArt";
import { PuddingFrame } from "./MedakaMotion";

export type CheDoAuth = "dang_nhap" | "dang_ky";

interface AuthModalProps {
  mo: boolean;
  cheDoBanDau: CheDoAuth;
  onDong: () => void;
  onThanhCong: (phien: PhienNguoiDung) => void;
}

export function AuthModal({
  mo,
  cheDoBanDau,
  onDong,
  onThanhCong,
}: AuthModalProps) {
  const [cheDo, setCheDo] = useState<CheDoAuth>(cheDoBanDau);
  const [ten, setTen] = useState("");
  const [email, setEmail] = useState("");
  const [matKhau, setMatKhau] = useState("");
  const [loi, setLoi] = useState<string | null>(null);

  useEffect(() => {
    if (mo) {
      setCheDo(cheDoBanDau);
      setLoi(null);
    }
  }, [mo, cheDoBanDau]);

  function xuLySubmit(e: React.FormEvent) {
    e.preventDefault();
    const emailSach = email.trim();
    const tenSach = ten.trim();

    if (!emailSach || !emailSach.includes("@")) {
      setLoi("Vui lòng nhập email hợp lệ.");
      return;
    }

    if (cheDo === "dang_ky" && !tenSach) {
      setLoi("Vui lòng nhập tên hiển thị của bạn.");
      return;
    }

    if (matKhau.trim().length < 4) {
      setLoi("Mật khẩu thử nghiệm cần tối thiểu 4 ký tự.");
      return;
    }

    const tenMacDinh =
      tenSach ||
      emailSach.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

    setLoi(null);
    onThanhCong({
      ten: tenMacDinh,
      email: emailSach,
    });
  }

  function vaoNhanhDemo() {
    onThanhCong({
      ten: "Lan Anh",
      email: "lan.anh@medaka.local",
    });
  }

  return (
    <AnimatePresence>
      {mo && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#22193d]/45 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onDong}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[820px]"
          >
            <PuddingFrame
              fill="#ffffff"
              stroke="#cfc5ec"
              strokeWidth={1.6}
              radius={28}
              maxBulge={38}
              proximityMargin={90}
              shadow="0 28px 72px rgba(43,33,71,0.28)"
              contentClassName="grid grid-cols-1 md:grid-cols-12 rounded-[28px] overflow-hidden"
            >
            {/* Left Editorial Purple Panel */}
            <div className="hidden md:flex md:col-span-5 relative flex-col justify-between p-8 bg-[#3d2e6b] text-white overflow-hidden">
              <div className="absolute inset-0">
                <SeigaihaBackdrop id="auth-seigaiha" stroke="#a595dc" opacity={0.25} />
              </div>
              <div
                className="absolute inset-0 bg-gradient-to-b from-[#523d90]/35 via-transparent to-[#251b45]/85"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center gap-2">
                <span className="text-[18px] font-bold tracking-tight">Medaka</span>
                <span className="text-[11px] tracking-widest text-[#d5cbed]">めだか</span>
              </div>

              <div className="relative z-10 flex flex-col gap-4 my-6">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <MedakaLineArt width={170} color="#ffffff" fillAccent="#6850a8" />
                </motion.div>
                <h3 className="text-[22px] font-bold leading-snug">
                  Rõ từng trang giấy, chắc từng quyết định.
                </h3>
                <p className="text-[13px] text-[#e5defa] leading-relaxed">
                  Tên đăng nhập của bạn sẽ tự động ghi vào sổ mỗi khi duyệt cảnh báo hoặc ghi quyết định hồ sơ.
                </p>
              </div>

              <div className="relative z-10 text-[11.5px] text-[#c8bdf0]">
                Phiên thử nghiệm cục bộ trên trình duyệt
              </div>
            </div>

            {/* Right Auth Form */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col gap-5 relative">
              <button
                type="button"
                onClick={onDong}
                aria-label="Đóng cửa sổ"
                className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-[#72698c] hover:bg-[#f2eefb] hover:text-[#3d2e6b] transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="pr-8">
                <span className="text-[11.5px] font-semibold tracking-[0.2em] text-[#6850a8] uppercase">
                  Truy cập hệ thống
                </span>
                <h2
                  id="auth-modal-title"
                  className="text-[24px] font-bold text-[#2b2147] mt-0.5"
                >
                  {cheDo === "dang_nhap" ? "Đăng nhập Medaka" : "Tạo tài khoản mới"}
                </h2>
              </div>

              {/* Animated tab toggle */}
              <div className="relative grid grid-cols-2 p-1 rounded-full bg-[#f2eefb] border border-[#e0d8f2]">
                {(
                  [
                    { id: "dang_nhap" as CheDoAuth, nhan: "Đăng nhập" },
                    { id: "dang_ky" as CheDoAuth, nhan: "Đăng ký" },
                  ]
                ).map((t) => {
                  const active = cheDo === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setCheDo(t.id);
                        setLoi(null);
                      }}
                      className={`relative z-10 h-9 rounded-full text-[13.5px] font-semibold transition-colors cursor-pointer ${
                        active ? "text-white" : "text-[#534b6b] hover:text-[#2b2147]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="auth-mode-pill"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#3d2e6b] -z-10"
                        />
                      )}
                      {t.nhan}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={xuLySubmit} className="flex flex-col gap-3.5">
                <AnimatePresence mode="popLayout">
                  {cheDo === "dang_ky" && (
                    <motion.div
                      key="field-name"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-1 overflow-hidden"
                    >
                      <label htmlFor="auth-ten" className="text-[13px] font-medium text-[#2b2147]">
                        Họ và tên hiển thị
                      </label>
                      <input
                        id="auth-ten"
                        type="text"
                        value={ten}
                        onChange={(e) => setTen(e.target.value)}
                        placeholder="Ví dụ: Nguyễn Lan Anh"
                        className="h-11 px-4 rounded-xl border border-[#cfc5ec] bg-[#faf8fe] text-[14px] text-[#221d33] focus:bg-white focus:border-[#6850a8]"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-col gap-1">
                  <label htmlFor="auth-email" className="text-[13px] font-medium text-[#2b2147]">
                    Email
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ban@tochuc.vn"
                    autoComplete="email"
                    className="h-11 px-4 rounded-xl border border-[#cfc5ec] bg-[#faf8fe] text-[14px] text-[#221d33] focus:bg-white focus:border-[#6850a8]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="auth-pass" className="text-[13px] font-medium text-[#2b2147]">
                    Mật khẩu
                  </label>
                  <input
                    id="auth-pass"
                    type="password"
                    value={matKhau}
                    onChange={(e) => setMatKhau(e.target.value)}
                    placeholder="Nhập tối thiểu 4 ký tự"
                    autoComplete={cheDo === "dang_nhap" ? "current-password" : "new-password"}
                    className="h-11 px-4 rounded-xl border border-[#cfc5ec] bg-[#faf8fe] text-[14px] text-[#221d33] focus:bg-white focus:border-[#6850a8]"
                  />
                </div>

                {loi && (
                  <p
                    role="alert"
                    className="text-[13px] text-[var(--color-danger)] bg-[var(--color-danger-soft)] border border-[var(--color-danger-border)] rounded-xl px-3.5 py-2"
                  >
                    {loi}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-1 h-11 rounded-full bg-[#3d2e6b] text-white text-[14.5px] font-semibold hover:bg-[#523d90] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>
                    {cheDo === "dang_nhap" ? "Đăng nhập vào Medaka" : "Đăng ký và bắt đầu"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="pt-3 border-t border-[#ebe6f8] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#72698c]">
                <span>Chế độ dùng thử: lưu cục bộ, không gửi mật khẩu đi đâu.</span>
                <button
                  type="button"
                  onClick={vaoNhanhDemo}
                  className="font-semibold text-[#6850a8] hover:text-[#3d2e6b] underline underline-offset-2 whitespace-nowrap cursor-pointer text-left sm:text-right"
                >
                  Vào nhanh tài khoản mẫu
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
