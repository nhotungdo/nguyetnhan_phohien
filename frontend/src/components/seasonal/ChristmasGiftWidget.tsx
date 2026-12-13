"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, X, Copy, Check, ArrowRight, Snowflake } from "lucide-react";
import { EASE_OUT_EXPO } from "@/components/LandingMotion";
import { ChristmasPineSprig } from "@/components/seasonal/ChristmasDecorations";
import { getChristmasVoucherInfo } from "@/lib/seasonalTheme";

interface ChristmasGiftWidgetProps {
  cmsContent?: Record<string, string> | null;
  language: "vi" | "en";
}

/**
 * Widget Hộp Quà Giáng Sinh góc dưới trái (không xung đột với Giỏ hàng & Trợ lý AI bên phải).
 * Mở Thiệp Chúc Giáng Sinh Phố Hiến kèm mã ưu đãi 1 chạm sao chép.
 */
export function ChristmasGiftWidget({ cmsContent, language }: ChristmasGiftWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const { code, description } = getChristmasVoucherInfo(cmsContent, language);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <>
      {/* Nút Hộp Quà Nổi góc dưới bên trái */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        aria-label={language === "en" ? "Open Christmas Gift Card" : "Mở Thiệp Quà Giáng Sinh"}
        title={language === "en" ? "Christmas Gift Privilege" : "Mở Thiệp Quà Giáng Sinh Phố Hiến"}
        className="fixed left-3.5 sm:left-5 bottom-[76px] md:bottom-6 z-40 flex items-center gap-2 bg-gradient-to-br from-[#A61C45] to-[#7F1435] text-[#F3D498] border border-[#F3D498]/55 rounded-full pl-3 pr-3.5 py-2.5 shadow-[0_8px_24px_rgba(166,28,69,0.35)] hover:shadow-[0_10px_28px_rgba(166,28,69,0.5)] transition-shadow cursor-pointer group"
      >
        <span className="relative flex items-center justify-center">
          <Gift className="w-4 h-4 sm:w-5 sm:h-5 text-[#F3D498] group-hover:-rotate-6 transition-transform" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#F3D498] animate-ping opacity-75" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#F3D498]" />
        </span>
        <span className="hidden sm:inline text-xs font-bold tracking-wide text-white">
          {language === "en" ? "Christmas Gift" : "Quà Giáng Sinh"}
        </span>
      </motion.button>

      {/* Modal Thiệp Chúc Giáng Sinh Phố Hiến */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#09231B]/65 backdrop-blur-xs"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="christmas-gift-title"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl bg-[#FAF8F5] border-2 border-[#A4723E]/60 shadow-2xl overflow-hidden"
            >
              {/* Khung viền kép Đông Dương bên trong */}
              <div className="m-2.5 rounded-2xl border border-[#E8DFC8] overflow-hidden bg-white">
                {/* Header thiệp xanh ngọc đêm */}
                <div className="relative bg-gradient-to-br from-[#09231B] via-[#0F3E30] to-[#09231B] px-6 pt-7 pb-6 text-center text-[#FAF8F5]">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label={language === "en" ? "Close" : "Đóng"}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#F3D498] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#A61C45]/90 border border-[#F3D498]/40 text-[#F3D498] text-[11px] font-bold uppercase tracking-wider mb-3">
                    <Snowflake className="w-3 h-3" />
                    <span>{language === "en" ? "Indochine Heritage Noël" : "Đêm Đông Phố Hiến 2026"}</span>
                  </div>

                  <h3
                    id="christmas-gift-title"
                    style={{ fontFamily: "var(--font-dancing), cursive" }}
                    className="text-3xl sm:text-4xl font-bold text-[#F3D498] leading-snug"
                  >
                    {language === "en" ? "Merry Christmas" : "Giáng Sinh An Lành"}
                  </h3>
                  <p className="text-xs text-[#FAF8F5]/80 mt-1.5 max-w-xs mx-auto leading-relaxed">
                    {language === "en"
                      ? "Warm winter greetings from Nguyet Nhan Pho Hien — wishing you cozy tea moments and heartfelt reunions."
                      : "Nguyệt Nhãn Phố Hiến kính chúc anh/chị một mùa Giáng Sinh ấm áp bên tách trà long nhãn thơm lừng và những người thân yêu."}
                  </p>
                </div>

                {/* Thân thiệp: Mã ưu đãi */}
                <div className="p-6 text-center space-y-4 bg-gradient-to-b from-[#FAF8F5] to-white">
                  <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                    <ChristmasPineSprig className="w-5 h-5" />
                    <span>{language === "en" ? "Festive Gift Privilege" : "Quà Tri Ân Mùa Lễ Hội"}</span>
                    <ChristmasPineSprig className="w-5 h-5 -scale-x-100" />
                  </div>

                  <p className="text-xs sm:text-sm text-[#3D4A43] leading-relaxed">
                    {description}
                  </p>

                  {/* Hộp mã giảm giá */}
                  <div className="p-3.5 rounded-2xl bg-[#F4EFE6] border border-dashed border-[#A4723E] flex items-center justify-between gap-3">
                    <div className="text-left pl-1">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#6B7A72]">
                        {language === "en" ? "Privilege Code" : "Mã ưu đãi Giáng Sinh"}
                      </span>
                      <span className="font-mono text-lg sm:text-xl font-extrabold tracking-widest text-[#A61C45]">
                        {code}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                        copied
                          ? "bg-emerald-700 text-white"
                          : "bg-primary hover:bg-[#09231B] text-[#F3D498]"
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>{language === "en" ? "Copied" : "Đã chép"}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{language === "en" ? "Copy" : "Sao chép"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    <Link
                      href="/san-pham"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-accent hover:bg-[#9A3412] text-white text-xs sm:text-sm font-bold shadow-sm transition-all"
                    >
                      <span>{language === "en" ? "Browse Gifts" : "Chọn Quà Ngay"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/tu-chon-hat"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#F4EFE6] text-primary border border-[#E8DFC8] text-xs sm:text-sm font-bold transition-all"
                    >
                      <Gift className="w-3.5 h-3.5 text-[#A61C45]" />
                      <span>{language === "en" ? "Custom Gift Box" : "Tự Mix Hộp Quà"}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
