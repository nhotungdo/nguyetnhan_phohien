"use client";

import React, { useId } from "react";

type BulbTone = "gold" | "amber" | "ruby" | "emerald";

interface BulbSpec {
  x: number;
  y: number;
  tone: BulbTone;
  delay: string;
  duration: string;
}

const BULB_PALETTE: Record<
  BulbTone,
  { core: string; mid: string; outer: string; glow: string; halo: string }
> = {
  gold: {
    core: "#FFFFFF",
    mid: "#FDE68A",
    outer: "#D97706",
    glow: "#FBBF24",
    halo: "#FDE047",
  },
  amber: {
    core: "#FFFBEB",
    mid: "#FBBF24",
    outer: "#B45309",
    glow: "#F59E0B",
    halo: "#FB923C",
  },
  ruby: {
    core: "#FFF1F2",
    mid: "#FB7185",
    outer: "#A61C45",
    glow: "#F43F5E",
    halo: "#E11D48",
  },
  emerald: {
    core: "#ECFDF5",
    mid: "#6EE7B7",
    outer: "#0F3E30",
    glow: "#34D399",
    halo: "#10B981",
  },
};

/**
 * Định nghĩa bộ Radial Gradient phát sáng cục bộ cho từng SVG (tránh xung đột ID khi responsive ẩn/hiện).
 */
function GlowingBulbDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      {(Object.keys(BULB_PALETTE) as BulbTone[]).map((tone) => {
        const c = BULB_PALETTE[tone];
        return (
          <React.Fragment key={tone}>
            {/* Hào quang ánh sáng lan mềm xung quanh bóng */}
            <radialGradient id={`${prefix}-halo-${tone}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={c.core} stopOpacity="0.95" />
              <stop offset="32%" stopColor={c.glow} stopOpacity="0.62" />
              <stop offset="68%" stopColor={c.halo} stopOpacity="0.22" />
              <stop offset="100%" stopColor={c.halo} stopOpacity="0" />
            </radialGradient>

            {/* Thân thủy tinh phát sáng từ tim đèn trắng nóng bên trong */}
            <radialGradient id={`${prefix}-body-${tone}`} cx="45%" cy="42%" r="60%">
              <stop offset="0%" stopColor={c.core} />
              <stop offset="38%" stopColor={c.mid} />
              <stop offset="100%" stopColor={c.outer} />
            </radialGradient>
          </React.Fragment>
        );
      })}
    </defs>
  );
}

/**
 * Render một bóng đèn giọt nước thủy tinh PHÁT SÁNG THỰC SỰ:
 * - Quầng hào quang radial tỏa ánh sáng ấm xung quanh.
 * - Hiệu ứng drop-shadow bloom + tăng độ sáng (brightness) nhấp nháy nhịp thở.
 * - Tim đèn trắng sáng + tia sao 4 cánh lấp lánh dịu tại đỉnh sáng.
 */
function TeardropBulb({
  bulb,
  prefix,
  scale = 1,
  haloScale = 1,
}: {
  bulb: BulbSpec;
  prefix: string;
  scale?: number;
  haloScale?: number;
}) {
  const c = BULB_PALETTE[bulb.tone];
  const glowStyle = {
    ["--bulb-glow" as string]: c.glow,
    animation: `christmas-bulb-glow ${bulb.duration} ease-in-out ${bulb.delay} infinite`,
  } as React.CSSProperties;

  return (
    <g transform={`translate(${bulb.x}, ${bulb.y}) scale(${scale})`}>
      {/* Quầng sáng lan tỏa mềm (radial bloom) */}
      <g transform="translate(0, 10.5)">
        <circle
          cx="0"
          cy="0"
          r={18 * haloScale}
          fill={`url(#${prefix}-halo-${bulb.tone})`}
          style={{
            transformOrigin: "0px 0px",
            animation: `christmas-halo-pulse ${bulb.duration} ease-in-out ${bulb.delay} infinite`,
          }}
        />
      </g>

      {/* Đui đèn đồng (#A4723E) */}
      <line x1="0" y1="0" x2="0" y2="3.2" stroke="#A4723E" strokeWidth="1.2" />
      <rect x="-2.4" y="2.6" width="4.8" height="3.4" rx="1" fill="#A4723E" />

      {/* Thân bóng đèn phát sáng mạnh với drop-shadow bloom */}
      <g style={glowStyle}>
        <path
          d="M0 5.5 C3.2 5.5 4.7 8.4 4.2 11.1 C3.7 13.7 2 15.6 0 16.1 C-2 15.6 -3.7 13.7 -4.2 11.1 C-4.7 8.4 -3.2 5.5 0 5.5 Z"
          fill={`url(#${prefix}-body-${bulb.tone})`}
          stroke={c.mid}
          strokeWidth="0.65"
        />
        {/* Tim đèn trắng rực bên trong */}
        <ellipse cx="0" cy="10.2" rx="1.5" ry="2.6" fill="#FFFFFF" opacity="0.92" />
        {/* Điểm phản chiếu thủy tinh */}
        <ellipse
          cx="-1.4"
          cy="9"
          rx="0.85"
          ry="1.8"
          fill="#FFFFFF"
          opacity="0.85"
          transform="rotate(-14 -1.4 9)"
        />
      </g>

      {/* Tia sao lấp lánh 4 cánh khi bóng đạt đỉnh sáng */}
      <g transform="translate(0, 10.4)">
        <path
          d="M0 -6.5 L0.8 -0.8 L6.5 0 L0.8 0.8 L0 6.5 L-0.8 0.8 L-6.5 0 L-0.8 -0.8 Z"
          fill="#FFFFFF"
          style={{
            transformOrigin: "0px 0px",
            animation: `christmas-glint ${bulb.duration} ease-in-out ${bulb.delay} infinite`,
          }}
        />
      </g>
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
  const uid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      aria-hidden="true"
      className={`${className} ${flip ? "-scale-x-100" : ""} drop-shadow-[0_3px_6px_rgba(9,35,27,0.22)]`}
    >
      <defs>
        <linearGradient id={`${uid}-red`} x1="12" y1="8" x2="50" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C12452" />
          <stop offset="60%" stopColor="#A61C45" />
          <stop offset="100%" stopColor="#7C1333" />
        </linearGradient>
        <linearGradient id={`${uid}-fur`} x1="6" y1="36" x2="54" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F4EFE6" />
        </linearGradient>
      </defs>

      {/* Thân mũ cong mềm mại */}
      <path
        d="M11 39C13 21 24 9 39 10C48 10.6 54 17 55 24C50 20 44 20 39 23C43 27 45 33 45 39H11Z"
        fill={`url(#${uid}-red)`}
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
        fill={`url(#${uid}-fur)`}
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
        fill={`url(#${uid}-fur)`}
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
 * LỚP 1: Dây bóng đèn giọt nước phát sáng bám sát ngay mép dưới thanh NavigationHeader (top-full).
 * Không bị Header che khuất, dùng ID riêng biệt cho bản Desktop & Mobile để gradient phát sáng luôn hiển thị.
 */
export function ChristmasHeaderLights() {
  const uid = useId().replace(/:/g, "");
  const tones: BulbTone[] = ["gold", "ruby", "amber", "emerald"];

  // 18 bóng đèn cho Desktop / Tablet (viewBox 1440 x 36)
  const desktopBulbs: BulbSpec[] = Array.from({ length: 18 }, (_, i) => ({
    x: 40 + i * 80,
    y: i % 2 === 1 ? 10 : 5,
    tone: tones[i % tones.length],
    delay: `${((i * 0.42) % 3.4).toFixed(2)}s`,
    duration: `${(2.8 + (i % 3) * 0.55).toFixed(2)}s`,
  }));

  // 8 bóng đèn thoáng gọn cho Mobile (viewBox 400 x 32)
  const mobileBulbs: BulbSpec[] = Array.from({ length: 8 }, (_, i) => ({
    x: 25 + i * 50,
    y: i % 2 === 1 ? 8 : 4,
    tone: tones[i % tones.length],
    delay: `${((i * 0.48) % 3.0).toFixed(2)}s`,
    duration: `${(2.9 + (i % 3) * 0.5).toFixed(2)}s`,
  }));

  return (
    <div
      aria-hidden="true"
      className="absolute left-0 right-0 top-full pointer-events-none select-none overflow-visible leading-none z-40"
    >
      {/* Phiên bản Desktop / Tablet */}
      <svg
        viewBox="0 0 1440 36"
        preserveAspectRatio="xMidYMin slice"
        className="hidden sm:block w-full h-[32px] md:h-[36px] overflow-visible"
      >
        <GlowingBulbDefs prefix={`${uid}-dt`} />
        <path
          d="M0,1 Q80,14 160,2 T320,2 T480,2 T640,2 T800,2 T960,2 T1120,2 T1280,2 T1440,1"
          fill="none"
          stroke="#A4723E"
          strokeWidth="1.25"
          strokeOpacity="0.7"
        />
        {desktopBulbs.map((b, idx) => (
          <TeardropBulb key={idx} bulb={b} prefix={`${uid}-dt`} scale={0.96} haloScale={1.05} />
        ))}
      </svg>

      {/* Phiên bản Mobile tinh gọn */}
      <svg
        viewBox="0 0 400 32"
        preserveAspectRatio="xMidYMin slice"
        className="block sm:hidden w-full h-[28px] overflow-visible"
      >
        <GlowingBulbDefs prefix={`${uid}-mb`} />
        <path
          d="M0,1 Q50,12 100,2 T200,2 T300,2 T400,1"
          fill="none"
          stroke="#A4723E"
          strokeWidth="1.15"
          strokeOpacity="0.65"
        />
        {mobileBulbs.map((b, idx) => (
          <TeardropBulb key={idx} bulb={b} prefix={`${uid}-mb`} scale={0.82} haloScale={0.95} />
        ))}
      </svg>
    </div>
  );
}

/**
 * Helper bóng đèn giọt pha lê treo dây dài phát sáng rực rỡ (dùng cho cụm Hero).
 */
function HangingGlowingBulb({
  cordLength,
  tone,
  widthClass,
  swayDuration,
  swayDelay,
  glowDuration,
  glowDelay,
  variant = "teardrop",
}: {
  cordLength: number;
  tone: BulbTone;
  widthClass: string;
  swayDuration: string;
  swayDelay: string;
  glowDuration: string;
  glowDelay: string;
  variant?: "teardrop" | "bauble";
}) {
  const uid = useId().replace(/:/g, "");
  const c = BULB_PALETTE[tone];
  const centerY = cordLength + 20;
  const viewBoxHeight = cordLength + 56;

  const bulbGlowStyle = {
    ["--bulb-glow" as string]: c.glow,
    animation: `christmas-bulb-glow ${glowDuration} ease-in-out ${glowDelay} infinite`,
  } as React.CSSProperties;

  return (
    <svg
      viewBox={`0 0 64 ${viewBoxHeight}`}
      className={`${widthClass} h-auto origin-top overflow-visible`}
      style={{ animation: `christmas-sway ${swayDuration} ease-in-out ${swayDelay} infinite` }}
    >
      <GlowingBulbDefs prefix={uid} />

      {/* Dây treo vàng đồng */}
      <line
        x1="32"
        y1="0"
        x2="32"
        y2={cordLength}
        stroke="#A4723E"
        strokeWidth="1.35"
        strokeOpacity="0.78"
      />

      {/* Hào quang ánh sáng phát tỏa rộng quanh bóng */}
      <g transform={`translate(32, ${centerY})`}>
        <circle
          cx="0"
          cy="0"
          r="29"
          fill={`url(#${uid}-halo-${tone})`}
          style={{
            transformOrigin: "0px 0px",
            animation: `christmas-halo-pulse ${glowDuration} ease-in-out ${glowDelay} infinite`,
          }}
        />
      </g>

      {/* Đui đèn vàng đồng */}
      <rect x="27.5" y={cordLength - 1} width="9" height="5.5" rx="1.5" fill="#A4723E" />

      {/* Thân đèn hoặc quả châu phát sáng */}
      <g style={bulbGlowStyle}>
        {variant === "teardrop" ? (
          <>
            <path
              d={`M32 ${cordLength + 4} C39.5 ${cordLength + 4} 43.5 ${cordLength + 12} 42 ${cordLength + 20} C40.5 ${cordLength + 28} 36.5 ${cordLength + 33.5} 32 ${cordLength + 35.5} C27.5 ${cordLength + 33.5} 23.5 ${cordLength + 28} 22 ${cordLength + 20} C20.5 ${cordLength + 12} 24.5 ${cordLength + 4} 32 ${cordLength + 4} Z`}
              fill={`url(#${uid}-body-${tone})`}
              stroke={c.mid}
              strokeWidth="1"
            />
            <ellipse cx="32" cy={centerY - 1} rx="3.2" ry="6.2" fill="#FFFFFF" opacity="0.88" />
            <ellipse
              cx="28.2"
              cy={centerY - 4}
              rx="1.8"
              ry="4.2"
              fill="#FFFFFF"
              opacity="0.75"
              transform={`rotate(-14 28.2 ${centerY - 4})`}
            />
          </>
        ) : (
          <>
            <circle
              cx="32"
              cy={centerY}
              r="15"
              fill={`url(#${uid}-body-${tone})`}
              stroke="#F3D498"
              strokeWidth="1.2"
            />
            <path
              d={`M20 ${centerY - 2} Q32 ${centerY + 7} 44 ${centerY - 2}`}
              fill="none"
              stroke="#F3D498"
              strokeWidth="1.15"
              strokeOpacity="0.85"
            />
            <circle cx="27.5" cy={centerY - 5} r="3.2" fill="#FFFFFF" opacity="0.75" />
            <circle cx="32" cy={centerY + 1} r="2.6" fill="#FFFFFF" opacity="0.55" />
          </>
        )}
      </g>

      {/* Tia sáng 4 cánh lung linh trên bóng */}
      <g transform={`translate(32, ${centerY - 2})`}>
        <path
          d="M0 -11 L1.2 -1.2 L11 0 L1.2 1.2 L0 11 L-1.2 1.2 L-11 0 L-1.2 -1.2 Z"
          fill="#FFFFFF"
          style={{
            transformOrigin: "0px 0px",
            animation: `christmas-glint ${glowDuration} ease-in-out ${glowDelay} infinite`,
          }}
        />
      </g>
    </svg>
  );
}

/**
 * LỚP 2: Cụm bóng đèn & quả châu phát sáng treo thả so le ngay dưới chân Header ở khu vực Hero.
 * - Bắt đầu neo ở top-[106px] sm:top-[110px] nên hiển thị trọn vẹn 100%, không bao giờ bị Header che khuất.
 */
export function ChristmasHangingOrnaments() {
  return (
    <>
      {/* CỤM GÓC TRÁI (2 bóng đèn phát sáng điểm nhẹ trên màn hình lớn xl+) */}
      <div
        aria-hidden="true"
        className="hidden xl:flex items-start gap-1 pointer-events-none select-none absolute top-[108px] left-2 2xl:left-8 z-20"
      >
        <HangingGlowingBulb
          cordLength={58}
          tone="gold"
          widthClass="w-12"
          swayDuration="5.6s"
          swayDelay="0.2s"
          glowDuration="3.0s"
          glowDelay="0.3s"
          variant="teardrop"
        />
        <HangingGlowingBulb
          cordLength={36}
          tone="ruby"
          widthClass="w-11"
          swayDuration="6.4s"
          swayDelay="1.1s"
          glowDuration="3.6s"
          glowDelay="1.2s"
          variant="bauble"
        />
      </div>

      {/* CỤM GÓC PHẢI (5 bóng đèn & quả châu phát sáng so le — chủ đạo trên md+) */}
      <div
        aria-hidden="true"
        className="hidden md:flex items-start gap-0.5 lg:gap-1 pointer-events-none select-none absolute top-[106px] sm:top-[110px] right-2 lg:right-8 xl:right-12 z-20"
      >
        <HangingGlowingBulb
          cordLength={34}
          tone="gold"
          widthClass="w-11 lg:w-12"
          swayDuration="5.2s"
          swayDelay="0s"
          glowDuration="2.8s"
          glowDelay="0.2s"
          variant="teardrop"
        />
        <HangingGlowingBulb
          cordLength={66}
          tone="ruby"
          widthClass="w-12 lg:w-14"
          swayDuration="6.1s"
          swayDelay="0.8s"
          glowDuration="3.5s"
          glowDelay="0.9s"
          variant="bauble"
        />
        <HangingGlowingBulb
          cordLength={46}
          tone="amber"
          widthClass="w-11 lg:w-13"
          swayDuration="5.5s"
          swayDelay="1.4s"
          glowDuration="3.1s"
          glowDelay="1.5s"
          variant="bauble"
        />
        <HangingGlowingBulb
          cordLength={60}
          tone="gold"
          widthClass="w-11 lg:w-13"
          swayDuration="6.5s"
          swayDelay="0.4s"
          glowDuration="2.7s"
          glowDelay="0.5s"
          variant="teardrop"
        />
        <HangingGlowingBulb
          cordLength={42}
          tone="emerald"
          widthClass="w-11 lg:w-13"
          swayDuration="5.8s"
          swayDelay="1.9s"
          glowDuration="3.4s"
          glowDelay="1.9s"
          variant="bauble"
        />
      </div>
    </>
  );
}

/**
 * LỚP 3A: Dây bóng đèn phát sáng vàng ấm – đỏ sen vắt ngang phía trên mục Sản Phẩm.
 */
export function ChristmasSectionLights() {
  const uid = useId().replace(/:/g, "");
  const tones: BulbTone[] = ["gold", "ruby", "amber"];

  const bulbs: BulbSpec[] = [
    { x: 75, y: 11, tone: tones[0], delay: "0s", duration: "2.9s" },
    { x: 165, y: 17, tone: tones[1], delay: "0.6s", duration: "3.5s" },
    { x: 255, y: 12, tone: tones[2], delay: "1.2s", duration: "3.1s" },
    { x: 345, y: 18, tone: tones[0], delay: "1.8s", duration: "3.3s" },
    { x: 435, y: 12, tone: tones[1], delay: "0.4s", duration: "2.8s" },
    { x: 525, y: 18, tone: tones[2], delay: "1.0s", duration: "3.6s" },
    { x: 615, y: 12, tone: tones[0], delay: "1.6s", duration: "3.0s" },
    { x: 705, y: 17, tone: tones[1], delay: "2.2s", duration: "3.4s" },
    { x: 795, y: 11, tone: tones[2], delay: "0.8s", duration: "3.2s" },
  ];

  return (
    <div
      aria-hidden="true"
      className="w-full max-w-4xl mx-auto px-4 mb-4 sm:mb-6 pointer-events-none select-none overflow-visible"
    >
      <svg
        viewBox="0 0 870 46"
        preserveAspectRatio="xMidYMin meet"
        className="w-full h-10 sm:h-12 overflow-visible"
      >
        <GlowingBulbDefs prefix={uid} />
        <path
          d="M10,6 Q115,24 220,9 T435,9 T650,9 T860,6"
          fill="none"
          stroke="#A4723E"
          strokeWidth="1.25"
          strokeOpacity="0.6"
        />
        {bulbs.map((b, idx) => (
          <TeardropBulb key={idx} bulb={b} prefix={uid} scale={1.0} haloScale={1.15} />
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
 * LỚP 3B: Dây đèn giọt nước phát sáng rực rỡ trên nền Xanh Ngọc Đêm của Footer (#09231B).
 */
export function ChristmasFooterLights() {
  const uid = useId().replace(/:/g, "");
  const tones: BulbTone[] = ["gold", "amber", "ruby", "gold"];

  const bulbs: BulbSpec[] = Array.from({ length: 17 }, (_, i) => ({
    x: 45 + i * 70,
    y: i % 2 === 1 ? 15 : 8,
    tone: tones[i % tones.length],
    delay: `${((i * 0.38) % 3.0).toFixed(2)}s`,
    duration: `${(2.7 + (i % 3) * 0.55).toFixed(2)}s`,
  }));

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-visible pointer-events-none select-none leading-none -mt-px"
    >
      <svg
        viewBox="0 0 1210 48"
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-11 sm:h-13 block overflow-visible"
      >
        <GlowingBulbDefs prefix={uid} />
        {/* Dây đồng uốn lượn mềm mại */}
        <path
          d="M0,5 Q70,22 140,7 T280,7 T420,7 T560,7 T700,7 T840,7 T980,7 T1120,7 T1210,5"
          fill="none"
          stroke="#A4723E"
          strokeWidth="1.3"
          strokeOpacity="0.65"
        />
        {bulbs.map((b, idx) => (
          <TeardropBulb key={idx} bulb={b} prefix={uid} scale={1.12} haloScale={1.45} />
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
