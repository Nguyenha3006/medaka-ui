import type { ReactNode } from "react";

/**
 * Biểu tượng cá Medaka kiểu anime nhỏ xinh (SVG nội tuyến, không tải từ mạng)
 * Dùng bảng màu Nhật: Fuji-iro (#A595DC), Sumire-iro (#5E469C), Usukurenai (#F6B2C3)
 */
export function MedakaMiniIcon({
  size = 28,
  flip = false,
  mood = "happy",
  className = "",
}: {
  size?: number;
  flip?: boolean;
  mood?: "happy" | "sleepy" | "alert" | "curious";
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      {/* Bong bóng nhỏ dịu mắt */}
      <circle cx="31.5" cy="10.5" r="1.7" fill="#FFFFFF" stroke="#A79AD9" strokeWidth="1" />
      <circle cx="34.8" cy="14.2" r="1" fill="#FFFFFF" stroke="#B9AEE3" strokeWidth="0.9" />

      <g transform="rotate(-10 20 21)">
        {/* Đuôi quạt mềm Fuji-iro */}
        <path
          d="M12.2 21C9.2 18 5.9 16.5 5.2 18C4.6 19.3 6.2 20.5 6.8 21C6.2 21.5 4.6 22.7 5.2 24C5.9 25.5 9.2 24 12.2 21Z"
          fill="#A595DC"
          stroke="#5E469C"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {/* Vây lưng bé */}
        <path
          d="M17.2 15.6C18.1 12.9 21 12.6 22.4 15.2"
          fill="#C8BDF0"
          stroke="#5E469C"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Vây bụng nhỏ */}
        <path
          d="M18.2 26C18.6 28 20.7 28.2 21.7 26.2"
          fill="#D6CCF5"
          stroke="#5E469C"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Thân cá bầu bĩnh trắng kem */}
        <path
          d="M11.6 21C12.9 16 18.4 14.3 24.4 15.5C28.8 16.4 31.8 18.6 31.8 21C31.8 23.4 28.8 25.6 24.4 26.5C18.4 27.7 12.9 26 11.6 21Z"
          fill="#FFFFFF"
          stroke="#5E469C"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Ánh tím Fuji dọc lưng */}
        <path
          d="M14.4 18.3C17.6 16.1 22.8 15.7 27.3 17.3C24.5 17.7 18.6 17.7 14.4 18.3Z"
          fill="#E1D9FA"
        />
        {/* Vây bên dễ thương */}
        <path
          d="M21 22.1C19.5 22.8 18.9 24.4 20.2 24.8C21.3 25.1 22.5 24 22.7 22.5"
          fill="#EFEAFC"
          stroke="#6850A8"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        {/* Má hồng Usukurenai */}
        <ellipse cx="25.6" cy="22.8" rx="2.2" ry="1.25" fill="#F6B2C3" opacity="0.9" />

        {/* Biểu cảm mắt theo tâm trạng */}
        {mood === "sleepy" ? (
          <path
            d="M24.8 19.9C25.5 20.7 27.2 20.7 28.1 19.8"
            stroke="#362859"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        ) : mood === "alert" ? (
          <>
            <circle cx="27" cy="19.6" r="2.2" fill="#2B2147" />
            <circle cx="27.7" cy="18.8" r="0.85" fill="#FFFFFF" />
            <path d="M25.6 16.6L28.6 17.2" stroke="#5E469C" strokeWidth="1.1" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="27" cy="19.9" r="2.1" fill="#2B2147" />
            <circle cx="27.65" cy="19.1" r="0.8" fill="#FFFFFF" />
            <circle cx="26.35" cy="20.5" r="0.35" fill="#FFFFFF" />
          </>
        )}

        {/* Miệng nhỏ */}
        {mood === "curious" ? (
          <circle cx="30" cy="21.5" r="0.7" fill="#5E469C" />
        ) : (
          <path
            d="M29.4 21.6C29.8 22.1 30.4 22 30.7 21.5"
            stroke="#5E469C"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        )}
      </g>
    </svg>
  );
}

/**
 * Đôi cá Medaka bơi vòng trong gợn nước (dùng cho trạng thái trống hoặc góc trang yên tĩnh)
 */
export function MedakaPairArt({ size = 88 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="48" cy="48" r="44" fill="#F2EEFB" stroke="#D5CBED" strokeWidth="1.5" />
      <circle cx="48" cy="48" r="34" stroke="#DED6F3" strokeWidth="1.2" strokeDasharray="4 4" />
      <path d="M22 62C30 68 42 70 53 66" stroke="#C8BDEC" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M40 24C52 19 66 22 74 30" stroke="#C8BDEC" strokeWidth="1.4" strokeLinecap="round" />

      {/* Cánh hoa tử đằng / sakura bé */}
      <circle cx="71" cy="27" r="2.2" fill="#F6B2C3" opacity="0.85" />
      <circle cx="26" cy="30" r="2" fill="#B9AEE3" opacity="0.9" />
      <circle cx="75" cy="64" r="1.6" fill="#FFFFFF" stroke="#A79AD9" strokeWidth="1" />

      {/* Cá Medaka 1 (tím Fuji) */}
      <g transform="translate(18, 22) rotate(-12 24 18) scale(0.92)">
        <path
          d="M11 18C7.8 14.8 4.4 13.4 3.7 15C3.1 16.3 4.8 17.5 5.4 18C4.8 18.5 3.1 19.7 3.7 21C4.4 22.6 7.8 21.2 11 18Z"
          fill="#A595DC"
          stroke="#5E469C"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M10.4 18C11.9 12.8 17.8 11 24.4 12.3C29.2 13.2 32.4 15.6 32.4 18C32.4 20.4 29.2 22.8 24.4 23.7C17.8 25 11.9 23.2 10.4 18Z"
          fill="#FFFFFF"
          stroke="#5E469C"
          strokeWidth="1.5"
        />
        <path d="M13.5 15.1C17 12.9 22.5 12.5 27.2 14.1C24.5 14.5 18 14.5 13.5 15.1Z" fill="#DDD4F8" />
        <ellipse cx="25.5" cy="20" rx="2.3" ry="1.3" fill="#F6B2C3" opacity="0.9" />
        <circle cx="27" cy="17" r="2.2" fill="#2B2147" />
        <circle cx="27.7" cy="16.1" r="0.85" fill="#FFFFFF" />
      </g>

      {/* Cá Medaka 2 (xanh ngọc máy nhẹ, nhỏ hơn bơi theo) */}
      <g transform="translate(76, 70) scale(-0.78, 0.78) rotate(-8 24 18)">
        <path
          d="M11 18C7.8 14.8 4.4 13.4 3.7 15C3.1 16.3 4.8 17.5 5.4 18C4.8 18.5 3.1 19.7 3.7 21C4.4 22.6 7.8 21.2 11 18Z"
          fill="#9EDCD4"
          stroke="#0F766E"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M10.4 18C11.9 12.8 17.8 11 24.4 12.3C29.2 13.2 32.4 15.6 32.4 18C32.4 20.4 29.2 22.8 24.4 23.7C17.8 25 11.9 23.2 10.4 18Z"
          fill="#FFFFFF"
          stroke="#0F766E"
          strokeWidth="1.5"
        />
        <path d="M13.5 15.1C17 12.9 22.5 12.5 27.2 14.1C24.5 14.5 18 14.5 13.5 15.1Z" fill="#D5F2EE" />
        <ellipse cx="25.5" cy="20" rx="2.3" ry="1.3" fill="#F8C2CE" opacity="0.85" />
        <circle cx="27" cy="17" r="2.2" fill="#134E4A" />
        <circle cx="27.7" cy="16.1" r="0.85" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

/**
 * Biển gỗ kiểu Nhật (bảng gỗ Hinoki / Kanban treo đinh đồng nhỏ)
 * Dùng để tạo điểm nhấn ấm áp Nhật Bản cho tiêu đề màn hình và bảng mục chính
 */
export function WoodPlaque({
  children,
  subtitle,
  variant = "banner",
  rightSlot,
  icon,
  className = "",
}: {
  children: ReactNode;
  subtitle?: ReactNode;
  variant?: "banner" | "tag" | "section";
  rightSlot?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  if (variant === "tag") {
    return (
      <span
        className={`wood-plaque inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[5px] text-[12px] font-semibold tracking-tight whitespace-nowrap shrink-0 ${className}`}
      >
        <span className="wood-nail" aria-hidden="true" />
        {children}
      </span>
    );
  }

  if (variant === "section") {
    return (
      <div
        className={`wood-plaque rounded-lg px-4 py-2.5 flex items-center justify-between gap-3 ${className}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="wood-nail shrink-0" aria-hidden="true" />
          {icon}
          <div className="min-w-0">
            <div className="text-[14.5px] font-semibold text-[#3a2413] truncate">
              {children}
            </div>
            {subtitle && (
              <div className="text-[12px] text-[#6a4829] truncate">{subtitle}</div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          {rightSlot}
          <span className="wood-nail shrink-0" aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`wood-plaque rounded-xl px-4 sm:px-5 py-3.5 relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${className}`}
    >
      {/* Đinh đồng nhỏ kiểu biển gỗ Nhật */}
      <span className="wood-nail absolute top-2.5 left-2.5" aria-hidden="true" />
      <span className="wood-nail absolute top-2.5 right-2.5" aria-hidden="true" />
      <span className="wood-nail absolute bottom-2.5 left-2.5" aria-hidden="true" />
      <span className="wood-nail absolute bottom-2.5 right-2.5" aria-hidden="true" />

      <div className="flex items-center gap-3 pl-2 pr-2 min-w-0">
        {icon}
        <div className="min-w-0">
          <div className="text-[17px] sm:text-[19px] font-semibold text-[#3a2413] leading-snug">
            {children}
          </div>
          {subtitle && (
            <div className="text-[13px] text-[#6a4829] mt-0.5 leading-snug">
              {subtitle}
            </div>
          )}
        </div>
      </div>
      {rightSlot && <div className="pl-2 pr-2 shrink-0 flex items-center gap-2">{rightSlot}</div>}
    </div>
  );
}
