/**
 * Bộ icon vẽ tay nhẹ nhàng lấy cảm hứng thiên nhiên Nhật Bản kiểu Ghibli
 * (Lá sen, hoa tử đằng, đèn lồng giấy, thuyền giấy, cuộn thư, đám mây hè, tinh linh giọt nước)
 * Hoàn toàn SVG nội tuyến, 100% nguyên bản và không tải từ mạng.
 */

export function GhibliLilypadIcon({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Gợn nước nhẹ */}
      <ellipse cx="18" cy="24" rx="14.5" ry="6.5" fill="#E9E4F6" opacity="0.65" />
      {/* Lá sen xanh rêu dịu kiểu màu nước */}
      <path
        d="M18 22L28.5 19.5C29.8 24.4 25 28.5 18 28.5C10.8 28.5 6.2 24.6 7.5 19.8C8.6 15.8 13.8 13.8 19.6 14.5C23.6 15 26.8 16.5 28 18.2L18 22Z"
        fill="#9CC6AE"
        stroke="#466957"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M18 22L11.5 20.5" stroke="#5E8570" strokeWidth="1" strokeLinecap="round" />
      <path d="M18 22L15.5 26.5" stroke="#5E8570" strokeWidth="1" strokeLinecap="round" />
      {/* Bông hoa nhỏ tím Fuji nở trên lá */}
      <path
        d="M18 14C16.2 11 16.4 8 18 6.5C19.6 8 19.8 11 18 14Z"
        fill="#D5C8F5"
        stroke="#5E469C"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M18 14C14.5 13 12 11 12.2 8.8C14.4 9 16.5 11.2 18 14Z"
        fill="#EDE6FC"
        stroke="#5E469C"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M18 14C21.5 13 24 11 23.8 8.8C21.6 9 19.5 11.2 18 14Z"
        fill="#EDE6FC"
        stroke="#5E469C"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="13.2" r="1.4" fill="#F4C97A" />
      {/* Giọt sương tròn long lanh */}
      <circle cx="24" cy="24.2" r="1.4" fill="#FFFFFF" opacity="0.85" />
    </svg>
  );
}

export function GhibliLanternIcon({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Ánh sáng ấm mờ xung quanh đèn */}
      <circle cx="18" cy="19" r="12" fill="#FBEBC7" opacity="0.55" />
      {/* Dây treo */}
      <path d="M18 3.5V7.5" stroke="#5C4432" strokeWidth="1.4" strokeLinecap="round" />
      {/* Nắp trên & dưới */}
      <rect x="13" y="7" width="10" height="2.8" rx="1.2" fill="#6B4D37" />
      <rect x="13.5" y="26.2" width="9" height="2.6" rx="1.2" fill="#6B4D37" />
      {/* Thân đèn giấy Chochin */}
      <ellipse
        cx="18"
        cy="18"
        rx="8.5"
        ry="9.2"
        fill="#FFF5DE"
        stroke="#7D5A3B"
        strokeWidth="1.4"
      />
      {/* Ánh vàng dịu ở giữa */}
      <ellipse cx="18" cy="18.2" rx="5.2" ry="6" fill="#F9DCA0" opacity="0.65" />
      {/* Nan tre ngang */}
      <path d="M10.4 14C13 15.2 23 15.2 25.6 14" stroke="#B69474" strokeWidth="1" />
      <path d="M9.6 18C13 19.3 23 19.3 26.4 18" stroke="#B69474" strokeWidth="1" />
      <path d="M10.4 22C13 23.2 23 23.2 25.6 22" stroke="#B69474" strokeWidth="1" />
      {/* Dấu hoa tử đằng nhỏ */}
      <circle cx="18" cy="18" r="1.8" fill="#B5A4E0" opacity="0.7" />
      {/* Tua rua dưới */}
      <path d="M18 28.8V32.5" stroke="#9A7250" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="18" cy="32.5" r="1.1" fill="#E892A7" />
    </svg>
  );
}

export function GhibliMailLeafIcon({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Phong bì giấy washi */}
      <rect
        x="4.5"
        y="9.5"
        width="25"
        height="17.5"
        rx="2.6"
        fill="#FFFBF2"
        stroke="#6B5680"
        strokeWidth="1.4"
      />
      <path
        d="M5.5 11L17 19.2L28.5 11"
        stroke="#6B5680"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Con dấu sáp tím Fuji */}
      <circle cx="17" cy="19.2" r="3.2" fill="#A999DC" stroke="#5E469C" strokeWidth="1.1" />
      <circle cx="16.2" cy="18.3" r="0.8" fill="#FFFFFF" opacity="0.8" />
      {/* Chiếc lá xanh bé đậu ở góc */}
      <path
        d="M25.5 10C26.5 6.5 30 5 32.2 6.2C32 9.2 29.2 11.2 25.5 10Z"
        fill="#99C7AC"
        stroke="#466957"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M25.8 9.8L29.6 7.4" stroke="#466957" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

export function GhibliOrigamiBoatIcon({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Mây / nước dịu */}
      <path d="M5 25.5C9 27.2 14 27 18 25.5C22 27 27 27.2 31 25.5" stroke="#A79AD9" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M9.5 29C13 30 16.5 29.8 19.5 28.8" stroke="#CFC4ED" strokeWidth="1.2" strokeLinecap="round" />
      {/* Buồm giữa */}
      <path
        d="M18 8L12.5 18.5H23.5L18 8Z"
        fill="#F4F0FD"
        stroke="#5E469C"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="M18 8L18 18.5" stroke="#A898DB" strokeWidth="1" />
      {/* Thân thuyền giấy */}
      <path
        d="M6.5 18.5H29.5L25 24.5H11L6.5 18.5Z"
        fill="#FFFBF2"
        stroke="#5E469C"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="M11 24.5L18 20L25 24.5" stroke="#C5B9EB" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}

export function GhibliScrollIcon({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Cuộn giấy washi */}
      <rect
        x="8"
        y="7.5"
        width="20"
        height="21"
        rx="2.5"
        fill="#FFF8EA"
        stroke="#7A5A3A"
        strokeWidth="1.4"
      />
      {/* Thanh gỗ hai đầu */}
      <rect x="5.5" y="6" width="25" height="3.8" rx="1.9" fill="#E3C79A" stroke="#7A5A3A" strokeWidth="1.3" />
      <rect x="5.5" y="26.2" width="25" height="3.8" rx="1.9" fill="#E3C79A" stroke="#7A5A3A" strokeWidth="1.3" />
      {/* Dòng chữ mực nhạt */}
      <path d="M12.5 14H23.5" stroke="#9B8670" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M12.5 18H21.5" stroke="#9B8670" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M12.5 22H18.5" stroke="#9B8670" strokeWidth="1.3" strokeLinecap="round" />
      {/* Dải ruy-băng tím buộc góc */}
      <circle cx="22.8" cy="21.5" r="2.2" fill="#B5A4E0" stroke="#5E469C" strokeWidth="1" />
    </svg>
  );
}

export function GhibliSproutIcon({
  size = 20,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M14 23V13" stroke="#4F7A61" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M14 14C10 14 7 11.2 7.5 7.5C11.2 7.5 14 10 14 14Z"
        fill="#A4CEB6"
        stroke="#466957"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M14 12.5C17.5 12.5 20.5 9.8 20.2 6.5C16.8 6.5 14 9 14 12.5Z"
        fill="#B8DCC7"
        stroke="#466957"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M9.5 23.2H18.5" stroke="#9D7A56" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function GhibliDustSpriteIcon({
  size = 22,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Tinh linh bụi bông tròn dễ thương (màu mực tím đậm dịu) */}
      <circle cx="16" cy="16.5" r="9" fill="#352B4A" />
      {/* Gai lông mềm quanh thân */}
      <path
        d="M16 5V8M16 25V28M4.5 16.5H7.5M24.5 16.5H27.5M7.8 8.3L10 10.5M22 22.5L24.2 24.7M24.2 8.3L22 10.5M10 22.5L7.8 24.7"
        stroke="#352B4A"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Mắt tròn trắng ngơ ngác */}
      <circle cx="12.7" cy="15.8" r="2.7" fill="#FFFFFF" />
      <circle cx="19.3" cy="15.8" r="2.7" fill="#FFFFFF" />
      <circle cx="13.2" cy="15.6" r="1.2" fill="#221D33" />
      <circle cx="18.8" cy="15.6" r="1.2" fill="#221D33" />
      {/* Chấm má hồng tí xíu */}
      <circle cx="10.8" cy="19.2" r="1.1" fill="#F2AFC0" opacity="0.8" />
      <circle cx="21.2" cy="19.2" r="1.1" fill="#F2AFC0" opacity="0.8" />
    </svg>
  );
}

export function GhibliCloudSprig({
  size = 34,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.6)}
      viewBox="0 0 44 26"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M9 21H35C38.5 21 41 18.7 41 15.6C41 12.6 38.6 10.4 35.6 10.3C34.8 6.4 31.3 3.5 27.1 3.5C23.8 3.5 21 5.2 19.5 7.8C18.6 7.4 17.5 7.1 16.4 7.1C12.7 7.1 9.6 9.8 9.2 13.4C6.2 13.8 4 16 4 18.5C4 20 6.2 21 9 21Z"
        fill="#FFFFFF"
        stroke="#C5B9EB"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M12 18.5H33" stroke="#EDE7FA" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
