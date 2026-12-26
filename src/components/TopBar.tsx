import { DUNG_MAU } from "../api";
import { HelpCircle, LogOut, User } from "lucide-react";
import { motion } from "framer-motion";

export type ManHinh = "viec_can_lam" | "xem_loi" | "ho_so_di_tiep" | "mo_vong";

interface TopBarProps {
  manHinh: ManHinh;
  onChuyenMan: (m: ManHinh) => void;
  tenNguoi: string;
  onDoiTenNguoi: (ten: string) => void;
  nhacNhapTen: boolean;
  onBoNhacTen: () => void;
  inputTenRef: React.RefObject<HTMLInputElement | null>;
  onDangXuat: () => void;
  onMoHuongDan: () => void;
}

export function TopBar({
  manHinh,
  onChuyenMan,
  tenNguoi,
  onDoiTenNguoi,
  nhacNhapTen,
  onBoNhacTen,
  inputTenRef,
  onDangXuat,
  onMoHuongDan,
}: TopBarProps) {
  return (
    <header className="h-14 bg-white/95 backdrop-blur-sm border-b border-[#e4dfef] px-4 md:px-6 flex items-center justify-between gap-3 shrink-0">
      {/* Zone 1: Brand + quiet sample data marker */}
      <div className="flex items-center gap-3 min-w-0 shrink-0">
        <button
          type="button"
          onClick={() => onChuyenMan("viec_can_lam")}
          className="flex items-center gap-2.5 text-[var(--color-ink)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Về trang đầu Việc cần làm"
        >
          {/* Biểu tượng Medaka kiểu Nhật: vòng nước Fuji-iro, cá medaka tròn dễ thương có má hồng Usukurenai */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            {/* Vòng ao tròn nền Shirosumire */}
            <circle cx="20" cy="20" r="18.5" fill="#F2EEFB" stroke="#8B81C3" strokeWidth="1.4" />
            {/* Gợn nước nhẹ */}
            <path
              d="M9 28.5C12.5 30.8 17.5 31.2 21.8 30.1"
              stroke="#C6BCEA"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="29.5" cy="11.2" r="1.5" fill="#FFFFFF" stroke="#A79AD9" strokeWidth="0.9" />
            <circle cx="32.2" cy="14.5" r="0.9" fill="#FFFFFF" stroke="#A79AD9" strokeWidth="0.8" />

            {/* Nhóm cá medaka bơi hơi chếch lên phải */}
            <g transform="rotate(-14 20 20.5)">
              {/* Đuôi quạt mềm Fuji-iro */}
              <path
                d="M12.2 20.5C9.4 17.8 6.4 16.4 5.7 17.8C5.1 19 6.6 20.1 7.2 20.5C6.6 20.9 5.1 22 5.7 23.2C6.4 24.6 9.4 23.2 12.2 20.5Z"
                fill="#A595DC"
                stroke="#5E469C"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              {/* Vây lưng bé */}
              <path
                d="M17.2 15.2C18 12.8 20.8 12.6 22 14.9"
                fill="#C8BDF0"
                stroke="#5E469C"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Vây bụng nhỏ */}
              <path
                d="M18 25.4C18.3 27.3 20.3 27.6 21.3 25.6"
                fill="#D6CCF5"
                stroke="#5E469C"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Thân cá bầu bĩnh trắng kem */}
              <path
                d="M11.6 20.5C12.9 15.8 18.2 14.1 24.1 15.2C28.4 16 31.3 18.2 31.3 20.5C31.3 22.8 28.4 25 24.1 25.8C18.2 26.9 12.9 25.2 11.6 20.5Z"
                fill="#FFFFFF"
                stroke="#5E469C"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              {/* Lưng ánh tím Fuji rất dịu */}
              <path
                d="M14.3 17.9C17.4 15.8 22.5 15.4 26.9 16.9C24.3 17.3 18.4 17.3 14.3 17.9Z"
                fill="#DDD4F8"
              />
              {/* Vây bên dễ thương */}
              <path
                d="M21 21.6C19.6 22.2 19 23.8 20.2 24.2C21.3 24.5 22.4 23.4 22.6 22"
                fill="#EAE4FC"
                stroke="#6850A8"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
              {/* Má hồng Usukurenai */}
              <ellipse cx="25.5" cy="22.1" rx="2.1" ry="1.2" fill="#F6B2C3" opacity="0.88" />
              {/* Mắt tròn kiểu anime lấp lánh */}
              <circle cx="26.8" cy="19.5" r="2.05" fill="#2B2147" />
              <circle cx="27.45" cy="18.75" r="0.8" fill="#FFFFFF" />
              <circle cx="26.15" cy="20.1" r="0.35" fill="#FFFFFF" />
              {/* Nụ cười nhỏ xíu */}
              <path
                d="M29.4 21.1C29.8 21.5 30.3 21.4 30.6 21"
                stroke="#5E469C"
                strokeWidth="1.1"
                strokeLinecap="round"
              />
            </g>
          </svg>
          <span className="flex items-baseline gap-1.5">
            <span className="text-[17.5px] font-semibold tracking-tight text-[var(--color-ink)]">
              Medaka
            </span>
            <span className="hidden sm:inline text-[11px] font-medium text-[var(--color-fuji)] tracking-wide">
              めだか
            </span>
          </span>
        </button>

        {DUNG_MAU && (
          <span className="hidden sm:inline text-[12px] text-[var(--color-ink-muted)] whitespace-nowrap shrink-0 border-l border-[var(--color-line)] pl-3">
            Dữ liệu mẫu
          </span>
        )}
      </div>

      {/* Zone 2: All 4 working Medaka screens with animated underline */}
      <nav data-tour="nav-tabs" aria-label="Điều hướng chính" className="flex items-center gap-1 sm:gap-5 h-full overflow-x-auto">
        {(
          [
            { id: "viec_can_lam" as ManHinh, nhan: "Việc cần làm", tip: "Xem danh sách hồ sơ và ai đang cần xử lý tiếp" },
            { id: "xem_loi" as ManHinh, nhan: "Xem lỗi", tip: "Mở hồ sơ, đối chiếu câu trích tô vàng và chốt cảnh báo" },
            { id: "ho_so_di_tiep" as ManHinh, nhan: "Hồ sơ đi tiếp", tip: "Chuẩn bị tài liệu, phân công, gộp điểm và báo kết quả" },
            { id: "mo_vong" as ManHinh, nhan: "Mở vòng", tip: "Duyệt bộ luật và danh sách giám khảo trước khi chấm" },
          ]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            title={tab.tip}
            onClick={() => onChuyenMan(tab.id)}
            className={`relative h-full px-2 sm:px-1 text-[13.5px] sm:text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              manHinh === tab.id
                ? "text-[#3d2e6b] font-semibold"
                : "text-[var(--color-ink-secondary)] hover:text-[#2b2147]"
            }`}
          >
            {tab.nhan}
            {manHinh === tab.id && (
              <motion.span
                layoutId="workspace-nav-underline"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#6850a8]"
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </nav>

      {/* Zone 3: Required "Tên bạn" field (no login) */}
      <div className="flex items-center gap-2 shrink-0">
        <div data-tour="ten-ban" className="flex items-center gap-2 shrink-0">
        <label
          htmlFor="medaka-ten-ban"
          className="hidden md:flex items-center gap-1.5 text-[13px] font-medium text-[var(--color-ink-secondary)] whitespace-nowrap shrink-0"
        >
          <User className="w-3.5 h-3.5 text-[var(--color-human)]" aria-hidden="true" />
          <span>Tên bạn</span>
        </label>
        <input
          ref={inputTenRef}
          id="medaka-ten-ban"
          type="text"
          value={tenNguoi}
          onChange={(e) => {
            onDoiTenNguoi(e.target.value);
            if (nhacNhapTen && e.target.value.trim()) {
              onBoNhacTen();
            }
          }}
          placeholder="Nhập tên bạn…"
          aria-required="true"
          className={`w-28 sm:w-36 h-8.5 px-3 rounded-full text-[13.5px] bg-[#f7f5fb] border transition-colors text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] ${
            nhacNhapTen && !tenNguoi.trim()
              ? "border-[var(--color-danger)] bg-[var(--color-danger-soft)] ring-2 ring-[var(--color-danger)]/20"
              : "border-[#d5cbed] focus:border-[#6850a8] focus:bg-white"
          }`}
        />
        </div>
        <button
          type="button"
          onClick={onMoHuongDan}
          aria-label="Mở hướng dẫn sử dụng"
          title="Hướng dẫn nhanh"
          className="h-8.5 px-2.5 sm:px-3 rounded-full border border-[#c8bdf0] bg-[#f2eefb] text-[12.5px] font-semibold text-[#4a357f] hover:border-[#6850a8] hover:bg-[#e8e0fa] inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden md:inline">Hướng dẫn</span>
        </button>
        <button
          type="button"
          onClick={onDangXuat}
          aria-label="Đăng xuất về trang giới thiệu"
          title="Đăng xuất"
          className="h-8.5 px-2.5 sm:px-3 rounded-full border border-[#d5cbed] text-[12.5px] font-medium text-[#534b6b] hover:border-[#6850a8] hover:text-[#3d2e6b] hover:bg-[#f2eefb] inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden lg:inline">Đăng xuất</span>
        </button>
      </div>
    </header>
  );
}
