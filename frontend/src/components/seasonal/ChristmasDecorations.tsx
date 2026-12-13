"use client";

import React from "react";

/**
 * Mũ Ông Già Noel vẽ nét SVG cao cấp hợp tone màu gốc Nguyệt Nhãn Phố Hiến:
 * - Thân mũ: Đỏ Sen Cung Đình (#A61C45 → #7F1435)
 * - Viền lông & quả bông: Kem Lụa (#FAF8F5) viền bóng nhẹ (#E8DFC8)
 * - Ánh nhấn đường chỉ: Vàng Kim Ánh Trăng (#F3D498)
 */
export function ChristmasSantaHat({
  className = "w-10 h-10",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      aria-hidden="true"
      className={`${className} ${flip ? "-scale-x-100" : ""} drop-shadow-[0_3px_6px_rgba(9,35,27,0.22)]`}
    >
      <defs>
        <linearGradient id="nn-santa-red" x1="12" y1="8" x2="50" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C12452" />
          <stop offset="60%" stopColor="#A61C45" />
          <stop offset="100%" stopColor="#7C1333" />
        </linearGradient>
        <linearGradient id="nn-santa-fur" x1="6" y1="36" x2="54" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F4EFE6" />
        </linearGradient>
      </defs>

      {/* Thân mũ cong mềm mại */}
      <path
        d="M11 39C13 21 24 9 39 10C48 10.6 54 17 55 24C50 20 44 20 39 23C43 27 45 33 45 39H11Z"
        fill="url(#nn-santa-red)"
        stroke="#7C1333"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Đường ánh sáng vàng kim tinh tế trên thân mũ */}
      <path
        d="M18 33C20 21 28 14 39 14"
        stroke="#F3D498"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />

      {/* Quả bông đỉnh mũ */}
      <circle
        cx="55.5"
        cy="25.5"
        r="5.2"
        fill="url(#nn-santa-fur)"
        stroke="#E8DFC8"
        strokeWidth="1.2"
      />

      {/* Viền lông mũ mềm bồng bềnh */}
      <rect
        x="6.5"
        y="36.5"
        width="43"
        height="11.5"
        rx="5.75"
        fill="url(#nn-santa-fur)"
        stroke="#E8DFC8"
        strokeWidth="1.2"
      />
      {/* Điểm nhấn chỉ vàng kim trên viền mũ */}
      <path
        d="M13 42.2H43"
        stroke="#F3D498"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray="2 4"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

/**
 * Quả châu Giáng Sinh treo thả nhẹ nhàng góc trên Hero (chỉ hiện trên màn hình lớn md+).
 * Phối đúng 3 sắc màu thương hiệu: Xanh Ngọc Bích (#0F3E30), Đỏ Sen (#A61C45), Vàng Kim (#F3D498).
 */
export function ChristmasHangingOrnaments() {
  return (
    <div
      aria-hidden="true"
      className="hidden md:flex items-start gap-5 pointer-events-none select-none absolute top-0 right-8 lg:right-14 z-10"
    >
      {/* Quả châu 1: Đỏ Sen */}
      <svg viewBox="0 0 36 110" className="w-8 lg:w-9 h-auto origin-top animate-float-slow">
        <line x1="18" y1="0" x2="18" y2="66" stroke="#A4723E" strokeWidth="1.2" strokeOpacity="0.65" />
        <rect x="14" y="65" width="8" height="5" rx="1.5" fill="#F3D498" stroke="#A4723E" strokeWidth="0.9" />
        <circle cx="18" cy="86" r="16" fill="#A61C45" stroke="#F3D498" strokeWidth="1.1" />
        <path d="M9 82Q18 90 27 82" fill="none" stroke="#F3D498" strokeWidth="1.1" strokeOpacity="0.75" />
        <circle cx="13" cy="80" r="2.2" fill="#FAF8F5" opacity="0.4" />
      </svg>

      {/* Quả châu 2: Vàng Kim (treo ngắn hơn tạo nhịp điệu) */}
      <svg viewBox="0 0 32 86" className="w-7 lg:w-8 h-auto origin-top animate-float-slower">
        <line x1="16" y1="0" x2="16" y2="48" stroke="#A4723E" strokeWidth="1.2" strokeOpacity="0.65" />
        <rect x="12.5" y="47" width="7" height="4.5" rx="1.2" fill="#A4723E" />
        <circle cx="16" cy="65" r="13.5" fill="#D97706" stroke="#F3D498" strokeWidth="1.1" />
        <circle cx="16" cy="65" r="8.5" fill="none" stroke="#F3D498" strokeWidth="0.9" strokeDasharray="2 2.5" />
        <circle cx="12" cy="60" r="2" fill="#FFFFFF" opacity="0.45" />
      </svg>

      {/* Quả châu 3: Xanh Ngọc Bích */}
      <svg viewBox="0 0 34 98" className="w-7 lg:w-8 h-auto origin-top animate-float-slow">
        <line x1="17" y1="0" x2="17" y2="56" stroke="#A4723E" strokeWidth="1.2" strokeOpacity="0.65" />
        <rect x="13.5" y="55" width="7" height="4.5" rx="1.2" fill="#F3D498" stroke="#A4723E" strokeWidth="0.9" />
        <circle cx="17" cy="75" r="14.5" fill="#0F3E30" stroke="#F3D498" strokeWidth="1.1" />
        <path d="M9 75H25" stroke="#F3D498" strokeWidth="1" strokeOpacity="0.7" />
        <circle cx="17" cy="75" r="2.2" fill="#F3D498" />
      </svg>
    </div>
  );
}

/**
 * Dải tuyết kem siêu mảnh bám nhẹ lên đỉnh nút bấm chính.
 */
export function ChristmasSnowCap({ className = "w-full h-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 18"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8,6 C24,2 40,12 58,8 C74,4 92,14 112,7 C130,2 148,12 164,6 C170,4 175,6 177,9 C174,12 166,13 158,10 C146,15 130,11 116,12 C100,16 82,11 66,12 C48,15 30,10 14,12 C7,13 3,9 8,6 Z"
        fill="#FAF8F5"
        opacity="0.92"
      />
    </svg>
  );
}

/**
 * Dây đèn vàng ấm siêu mảnh chạy dọc viền trên của Footer (#09231B).
 * Sử dụng đúng tông Vàng Kim Ánh Trăng (#F3D498), Vàng Mật (#D97706) & Đỏ Sen (#A61C45).
 */
export function ChristmasFooterLights() {
  const bulbs = [
    { cx: 45, cy: 14, color: "#F3D498", delay: "0s" },
    { cx: 115, cy: 20, color: "#D97706", delay: "0.7s" },
    { cx: 185, cy: 14, color: "#A61C45", delay: "1.4s" },
    { cx: 255, cy: 21, color: "#F3D498", delay: "2.1s" },
    { cx: 325, cy: 15, color: "#D97706", delay: "0.4s" },
    { cx: 395, cy: 20, color: "#F3D498", delay: "1.1s" },
    { cx: 465, cy: 14, color: "#A61C45", delay: "1.8s" },
    { cx: 535, cy: 21, color: "#F3D498", delay: "2.5s" },
    { cx: 605, cy: 15, color: "#D97706", delay: "0.9s" },
    { cx: 675, cy: 20, color: "#F3D498", delay: "1.6s" },
    { cx: 745, cy: 14, color: "#A61C45", delay: "2.3s" },
    { cx: 815, cy: 21, color: "#F3D498", delay: "0.3s" },
    { cx: 885, cy: 15, color: "#D97706", delay: "1.2s" },
    { cx: 955, cy: 20, color: "#F3D498", delay: "1.9s" },
    { cx: 1025, cy: 14, color: "#A61C45", delay: "0.6s" },
    { cx: 1095, cy: 21, color: "#F3D498", delay: "1.5s" },
    { cx: 1165, cy: 14, color: "#D97706", delay: "2.2s" },
  ];

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden pointer-events-none select-none leading-none -mt-px"
    >
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className="w-full h-6 sm:h-8 block"
      >
        {/* Dây đồng uốn lượn mềm mại */}
        <path
          d="M0,6 Q75,24 150,8 T300,8 T450,8 T600,8 T750,8 T900,8 T1050,8 T1200,6"
          fill="none"
          stroke="#A4723E"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
        {bulbs.map((b, idx) => (
          <g key={idx}>
            <circle
              cx={b.cx}
              cy={b.cy}
              r="7"
              fill={b.color}
              opacity="0.18"
              style={{
                animation: `pulse 3.6s ease-in-out ${b.delay} infinite`,
              }}
            />
            <circle
              cx={b.cx}
              cy={b.cy}
              r="2.6"
              fill={b.color}
              opacity="0.92"
              style={{
                animation: `pulse 3.6s ease-in-out ${b.delay} infinite`,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Nhánh thông & quả tầm gửi vẽ nét mảnh phong cách Đông Dương (Inline SVG).
 */
export function ChristmasPineSprig({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 22C9 17 15 12 24 6"
        stroke="#A4723E"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M9 17.5L6.5 11.5M13.5 14L11.5 8M18 10.5L16.5 5.5"
        stroke="#0F3E30"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10.5 16.5L16.5 18.5M15 13L20.5 14.5M19 9.5L23.5 10.5"
        stroke="#0F3E30"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="8.5" cy="19.5" r="2.2" fill="#A61C45" />
      <circle cx="12" cy="20.8" r="1.9" fill="#A61C45" />
      <circle cx="10.2" cy="17.2" r="1.5" fill="#D97706" />
    </svg>
  );
}
