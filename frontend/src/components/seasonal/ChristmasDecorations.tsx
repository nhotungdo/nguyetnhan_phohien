"use client";

import React from "react";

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
