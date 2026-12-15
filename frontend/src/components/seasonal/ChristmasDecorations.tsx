"use client";

import React from "react";

interface BulbSpec {
  x: number;
  y: number;
  color: string;
  glow: string;
  delay: string;
  duration: string;
}

/**
 * Render một bóng đèn giọt nước thủy tinh có đui đồng (#A4723E),
 * tim đèn sáng ấm và quầng hào quang dịu.
 */
function TeardropBulb({ bulb, scale = 1 }: { bulb: BulbSpec; scale?: number }) {
  return (
    <g transform={`translate(${bulb.x}, ${bulb.y}) scale(${scale})`}>
      {/* Quầng sáng mềm lan tỏa */}
      <circle
        cx="0"
        cy="9"
        r="10"
        fill={bulb.glow}
        opacity="0.22"
        style={{
          animation: `christmas-twinkle ${bulb.duration} ease-in-out ${bulb.delay} infinite`,
        }}
      />
      {/* Cuống dây & đui đèn vàng đồng */}
      <line x1="0" y1="0" x2="0" y2="3" stroke="#A4723E" strokeWidth="1.2" />
      <rect x="-2.2" y="2.5" width="4.4" height="3.2" rx="0.9" fill="#A4723E" />
      {/* Thân bóng đèn hình giọt nước */}
      <path
        d="M0 5.4 C2.9 5.4 4.2 8.2 3.8 10.6 C3.4 13.1 1.8 14.8 0 15.2 C-1.8 14.8 -3.4 13.1 -3.8 10.6 C-4.2 8.2 -2.9 5.4 0 5.4 Z"
        fill={bulb.color}
        stroke="#A4723E"
        strokeWidth="0.6"
        style={{
          animation: `christmas-twinkle ${bulb.duration} ease-in-out ${bulb.delay} infinite`,
        }}
      />
      {/* Điểm bắt sáng thủy tinh bên trong bóng */}
      <ellipse
        cx="-1.1"
        cy="8.9"
        rx="0.95"
        ry="2"
        fill="#FFFFFF"
        opacity="0.65"
        transform="rotate(-12 -1.1 8.9)"
      />
    </g>
  );
}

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
 * LỚP 1: Dây bóng đèn giọt nước mảnh bám sát ngay mép dưới thanh NavigationHeader (top-full).
 * Không bao giờ bị Header che khuất, tự động thích ứng Mobile (8 bóng) & Desktop (18 bóng).
 */
export function ChristmasHeaderLights() {
  const palette = [
    { color: "#F3D498", glow: "#F3D498" },
    { color: "#A61C45", glow: "#E11D48" },
    { color: "#D97706", glow: "#F59E0B" },
    { color: "#0F3E30", glow: "#34D399" },
  ];

  // 18 bóng đèn cho Desktop / Tablet (viewBox 1440 x 30)
  const desktopBulbs: BulbSpec[] = Array.from({ length: 18 }, (_, i) => {
    const x = 40 + i * 80;
    const isValley = i % 2 === 1;
    const p = palette[i % palette.length];
    return {
      x,
      y: isValley ? 10 : 5,
      color: p.color,
      glow: p.glow,
      delay: `${((i * 0.45) % 3.6).toFixed(2)}s`,
      duration: `${(3.4 + (i % 3) * 0.55).toFixed(2)}s`,
    };
  });

  // 8 bóng đèn thoáng gọn cho Mobile (viewBox 400 x 26)
  const mobileBulbs: BulbSpec[] = Array.from({ length: 8 }, (_, i) => {
    const x = 25 + i * 50;
    const isValley = i % 2 === 1;
    const p = palette[i % palette.length];
    return {
      x,
      y: isValley ? 8 : 4,
      color: p.color,
      glow: p.glow,
      delay: `${((i * 0.5) % 3.2).toFixed(2)}s`,
      duration: `${(3.6 + (i % 3) * 0.5).toFixed(2)}s`,
    };
  });

  return (
    <div
      aria-hidden="true"
      className="absolute left-0 right-0 top-full pointer-events-none select-none overflow-visible leading-none z-40"
    >
      {/* Phiên bản Desktop / Tablet */}
      <svg
        viewBox="0 0 1440 30"
        preserveAspectRatio="xMidYMin slice"
        className="hidden sm:block w-full h-[26px] md:h-[28px] overflow-visible"
      >
        <path
          d="M0,1 Q80,14 160,2 T320,2 T480,2 T640,2 T800,2 T960,2 T1120,2 T1280,2 T1440,1"
          fill="none"
          stroke="#A4723E"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        {desktopBulbs.map((b, idx) => (
          <TeardropBulb key={idx} bulb={b} scale={0.9} />
        ))}
      </svg>

      {/* Phiên bản Mobile tinh gọn */}
      <svg
        viewBox="0 0 400 26"
        preserveAspectRatio="xMidYMin slice"
        className="block sm:hidden w-full h-[22px] overflow-visible"
      >
        <path
          d="M0,1 Q50,12 100,2 T200,2 T300,2 T400,1"
          fill="none"
          stroke="#A4723E"
          strokeWidth="1.1"
          strokeOpacity="0.6"
        />
        {mobileBulbs.map((b, idx) => (
          <TeardropBulb key={idx} bulb={b} scale={0.78} />
        ))}
      </svg>
    </div>
  );
}

/**
 * LỚP 2: Cụm quả châu & bóng đèn pha lê treo thả so le ngay dưới chân Header ở khu vực Hero.
 * - Bắt đầu neo ở top-[106px] sm:top-[114px] nên hiển thị trọn vẹn 100%, không bị Header che khuất.
 * - Góc phải (md+): 5 quả châu & bóng đèn phát sáng đan xen độ dài tự nhiên.
 * - Góc trái (xl+): 2 bóng đèn vàng kim mảnh tạo vòm sáng cân đối 2 bên khung hình.
 */
export function ChristmasHangingOrnaments() {
  return (
    <>
      {/* CỤM GÓC TRÁI (2 bóng đèn vàng kim điểm nhẹ trên màn hình lớn xl+) */}
      <div
        aria-hidden="true"
        className="hidden xl:flex items-start gap-3.5 pointer-events-none select-none absolute top-[108px] left-4 2xl:left-10 z-20"
      >
        {/* Bóng đèn thủy tinh vàng kim dài */}
        <svg
          viewBox="0 0 34 108"
          className="w-7 h-auto origin-top"
          style={{ animation: "christmas-sway 5.6s ease-in-out 0.2s infinite" }}
        >
          <line x1="17" y1="0" x2="17" y2="62" stroke="#A4723E" strokeWidth="1.2" strokeOpacity="0.7" />
          <circle
            cx="17"
            cy="80"
            r="16"
            fill="#F3D498"
            opacity="0.22"
            style={{ animation: "christmas-twinkle 3.8s ease-in-out 0.3s infinite" }}
          />
          <rect x="13" y="61" width="8" height="5" rx="1.4" fill="#A4723E" />
          <path
            d="M17 66 C23 66 26.5 72.5 25.5 79 C24.5 85.5 21 90 17 91.5 C13 90 9.5 85.5 8.5 79 C7.5 72.5 11 66 17 66 Z"
            fill="#F3D498"
            stroke="#A4723E"
            strokeWidth="1"
          />
          <ellipse cx="14.5" cy="75" rx="2" ry="4.5" fill="#FFFFFF" opacity="0.65" transform="rotate(-12 14.5 75)" />
        </svg>

        {/* Bóng đèn đỏ sen ngắn hơn */}
        <svg
          viewBox="0 0 32 78"
          className="w-6 h-auto origin-top"
          style={{ animation: "christmas-sway 6.4s ease-in-out 1.1s infinite" }}
        >
          <line x1="16" y1="0" x2="16" y2="38" stroke="#A4723E" strokeWidth="1.2" strokeOpacity="0.7" />
          <circle
            cx="16"
            cy="55"
            r="14"
            fill="#A61C45"
            opacity="0.18"
            style={{ animation: "christmas-twinkle 4.2s ease-in-out 1.2s infinite" }}
          />
          <rect x="12.5" y="37" width="7" height="4.5" rx="1.2" fill="#F3D498" stroke="#A4723E" strokeWidth="0.8" />
          <circle cx="16" cy="54" r="12" fill="#A61C45" stroke="#F3D498" strokeWidth="1" />
          <circle cx="12.5" cy="50" r="2" fill="#FAF8F5" opacity="0.5" />
        </svg>
      </div>

      {/* CỤM GÓC PHẢI (5 bóng đèn & quả châu so le — chủ đạo trên md+) */}
      <div
        aria-hidden="true"
        className="hidden md:flex items-start gap-3 lg:gap-4 pointer-events-none select-none absolute top-[106px] sm:top-[110px] right-4 lg:right-10 xl:right-14 z-20"
      >
        {/* 1. Bóng đèn pha lê vàng ấm (ngắn) */}
        <svg
          viewBox="0 0 32 76"
          className="w-6 lg:w-7 h-auto origin-top"
          style={{ animation: "christmas-sway 5.2s ease-in-out 0s infinite" }}
        >
          <line x1="16" y1="0" x2="16" y2="36" stroke="#A4723E" strokeWidth="1.2" strokeOpacity="0.7" />
          <circle
            cx="16"
            cy="52"
            r="14"
            fill="#F3D498"
            opacity="0.25"
            style={{ animation: "christmas-twinkle 3.5s ease-in-out 0.2s infinite" }}
          />
          <rect x="12.5" y="35" width="7" height="4.5" rx="1.2" fill="#A4723E" />
          <path
            d="M16 39.5 C21 39.5 24 45 23 50.5 C22 56 19.2 59.5 16 61 C12.8 59.5 10 56 9 50.5 C8 45 11 39.5 16 39.5 Z"
            fill="#F3D498"
            stroke="#A4723E"
            strokeWidth="1"
          />
          <ellipse cx="13.8" cy="47.5" rx="1.7" ry="3.8" fill="#FFFFFF" opacity="0.7" transform="rotate(-12 13.8 47.5)" />
        </svg>

        {/* 2. Quả châu Đỏ Sen Cung Đình (dài) */}
        <svg
          viewBox="0 0 38 112"
          className="w-8 lg:w-9 h-auto origin-top"
          style={{ animation: "christmas-sway 6.1s ease-in-out 0.8s infinite" }}
        >
          <line x1="19" y1="0" x2="19" y2="66" stroke="#A4723E" strokeWidth="1.2" strokeOpacity="0.7" />
          <circle
            cx="19"
            cy="86"
            r="18"
            fill="#A61C45"
            opacity="0.16"
            style={{ animation: "christmas-twinkle 4.4s ease-in-out 0.9s infinite" }}
          />
          <rect x="15" y="65" width="8" height="5" rx="1.5" fill="#F3D498" stroke="#A4723E" strokeWidth="0.9" />
          <circle cx="19" cy="86" r="15.5" fill="#A61C45" stroke="#F3D498" strokeWidth="1.1" />
          <path d="M10 82Q19 90 28 82" fill="none" stroke="#F3D498" strokeWidth="1.1" strokeOpacity="0.8" />
          <circle cx="14" cy="80" r="2.2" fill="#FAF8F5" opacity="0.48" />
        </svg>

        {/* 3. Quả châu Vàng Mật Hổ Phách (trung bình) */}
        <svg
          viewBox="0 0 34 86"
          className="w-7 lg:w-8 h-auto origin-top"
          style={{ animation: "christmas-sway 5.5s ease-in-out 1.4s infinite" }}
        >
          <line x1="17" y1="0" x2="17" y2="46" stroke="#A4723E" strokeWidth="1.2" strokeOpacity="0.7" />
          <circle
            cx="17"
            cy="64"
            r="16"
            fill="#D97706"
            opacity="0.22"
            style={{ animation: "christmas-twinkle 3.8s ease-in-out 1.5s infinite" }}
          />
          <rect x="13.5" y="45" width="7" height="4.5" rx="1.2" fill="#A4723E" />
          <circle cx="17" cy="63" r="13.5" fill="#D97706" stroke="#F3D498" strokeWidth="1.1" />
          <circle cx="17" cy="63" r="8.5" fill="none" stroke="#F3D498" strokeWidth="0.9" strokeDasharray="2 2.5" />
          <circle cx="13" cy="58" r="2.1" fill="#FFFFFF" opacity="0.5" />
        </svg>

        {/* 4. Bóng đèn giọt vàng hổ phách phát sáng (dài) */}
        <svg
          viewBox="0 0 34 104"
          className="w-7 lg:w-8 h-auto origin-top"
          style={{ animation: "christmas-sway 6.5s ease-in-out 0.4s infinite" }}
        >
          <line x1="17" y1="0" x2="17" y2="60" stroke="#A4723E" strokeWidth="1.2" strokeOpacity="0.7" />
          <circle
            cx="17"
            cy="78"
            r="16"
            fill="#F3D498"
            opacity="0.26"
            style={{ animation: "christmas-twinkle 3.2s ease-in-out 0.5s infinite" }}
          />
          <rect x="13" y="59" width="8" height="5" rx="1.4" fill="#A4723E" />
          <path
            d="M17 64 C22.8 64 26 70 25 76.5 C24 83 20.8 87.5 17 89 C13.2 87.5 10 83 9 76.5 C8 70 11.2 64 17 64 Z"
            fill="#F59E0B"
            stroke="#F3D498"
            strokeWidth="1"
          />
          <ellipse cx="14.5" cy="73" rx="1.9" ry="4.2" fill="#FFFFFF" opacity="0.65" transform="rotate(-12 14.5 73)" />
        </svg>

        {/* 5. Quả châu Xanh Ngọc Bích Cung Đình (trung bình - ngắn) */}
        <svg
          viewBox="0 0 34 90"
          className="w-7 lg:w-8 h-auto origin-top"
          style={{ animation: "christmas-sway 5.8s ease-in-out 1.9s infinite" }}
        >
          <line x1="17" y1="0" x2="17" y2="50" stroke="#A4723E" strokeWidth="1.2" strokeOpacity="0.7" />
          <rect x="13.5" y="49" width="7" height="4.5" rx="1.2" fill="#F3D498" stroke="#A4723E" strokeWidth="0.9" />
          <circle cx="17" cy="68" r="14" fill="#0F3E30" stroke="#F3D498" strokeWidth="1.1" />
          <path d="M9 68H25" stroke="#F3D498" strokeWidth="1" strokeOpacity="0.75" />
          <circle cx="17" cy="68" r="2.3" fill="#F3D498" />
        </svg>
      </div>
    </>
  );
}

/**
 * LỚP 3A: Dây bóng đèn vàng ấm – đỏ sen mảnh vắt ngang phía trên phân khu nổi bật
 * (VD: Bộ Sưu Tập Sản Phẩm Tiêu Biểu) để ánh đèn Giáng Sinh lan tỏa hài hòa xuống thân trang.
 */
export function ChristmasSectionLights() {
  const palette = [
    { color: "#F3D498", glow: "#F3D498" },
    { color: "#D97706", glow: "#F59E0B" },
    { color: "#A61C45", glow: "#E11D48" },
  ];

  const bulbs: BulbSpec[] = [
    { x: 75, y: 11, ...palette[0], delay: "0s", duration: "3.6s" },
    { x: 165, y: 17, ...palette[2], delay: "0.6s", duration: "4.2s" },
    { x: 255, y: 12, ...palette[1], delay: "1.2s", duration: "3.8s" },
    { x: 345, y: 18, ...palette[0], delay: "1.8s", duration: "4.0s" },
    { x: 435, y: 12, ...palette[2], delay: "0.4s", duration: "3.5s" },
    { x: 525, y: 18, ...palette[1], delay: "1.0s", duration: "4.4s" },
    { x: 615, y: 12, ...palette[0], delay: "1.6s", duration: "3.7s" },
    { x: 705, y: 17, ...palette[2], delay: "2.2s", duration: "4.1s" },
    { x: 795, y: 11, ...palette[1], delay: "0.8s", duration: "3.9s" },
  ];

  return (
    <div
      aria-hidden="true"
      className="w-full max-w-4xl mx-auto px-4 mb-4 sm:mb-6 pointer-events-none select-none overflow-hidden"
    >
      <svg
        viewBox="0 0 870 36"
        preserveAspectRatio="xMidYMin meet"
        className="w-full h-7 sm:h-9 overflow-visible"
      >
        <path
          d="M10,6 Q115,24 220,9 T435,9 T650,9 T860,6"
          fill="none"
          stroke="#A4723E"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
        {bulbs.map((b, idx) => (
          <TeardropBulb key={idx} bulb={b} scale={0.95} />
        ))}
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
 * LỚP 3B: Dây đèn giọt nước phát sáng ấm áp chạy dọc viền trên của Footer (#09231B).
 * Sử dụng đúng tông Vàng Kim Ánh Trăng (#F3D498), Vàng Mật (#D97706) & Đỏ Sen (#A61C45).
 */
export function ChristmasFooterLights() {
  const palette = [
    { color: "#F3D498", glow: "#F3D498" },
    { color: "#D97706", glow: "#F59E0B" },
    { color: "#A61C45", glow: "#F43F5E" },
  ];

  const bulbs: BulbSpec[] = Array.from({ length: 17 }, (_, i) => {
    const x = 45 + i * 70;
    const isValley = i % 2 === 1;
    const p = palette[i % palette.length];
    return {
      x,
      y: isValley ? 15 : 8,
      color: p.color,
      glow: p.glow,
      delay: `${((i * 0.4) % 3.2).toFixed(2)}s`,
      duration: `${(3.2 + (i % 3) * 0.6).toFixed(2)}s`,
    };
  });

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden pointer-events-none select-none leading-none -mt-px"
    >
      <svg
        viewBox="0 0 1210 38"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-8 sm:h-10 block"
      >
        {/* Dây đồng uốn lượn mềm mại */}
        <path
          d="M0,5 Q70,22 140,7 T280,7 T420,7 T560,7 T700,7 T840,7 T980,7 T1120,7 T1210,5"
          fill="none"
          stroke="#A4723E"
          strokeWidth="1.25"
          strokeOpacity="0.6"
        />
        {bulbs.map((b, idx) => (
          <TeardropBulb key={idx} bulb={b} scale={1.05} />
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
