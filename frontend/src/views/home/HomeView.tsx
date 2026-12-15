"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ShoppingCart, Check, BookOpen, ChevronRight, Leaf, Flame, ShieldCheck, Award, Headphones, Eye, Heart } from "lucide-react";
import {
  ChristmasPineSprig,
  ChristmasSantaHat,
  ChristmasHangingOrnaments,
  ChristmasSnowCap,
  ChristmasSectionLights,
} from "@/components/seasonal/ChristmasDecorations";
import { isChristmasThemeActive } from "@/lib/seasonalTheme";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/components/LandingMotion";
import { FastImage } from "@/components/FastImage";
import { ProductHeroShowcase } from "@/components/ProductHeroShowcase";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { useLanguageStore } from "@/stores/useLanguageStore";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { useProducts } from "@/hooks/useProducts";
import { useCartStore } from "@/stores/useCartStore";
import { DEFAULT_FALLBACK_PRODUCTS } from "@/data/defaultProducts";
import { resolveCmsImage, resolveProductPrimaryImage } from "@/lib/cmsImage";
import type { ProductResponse } from "@/types/api.types";

export function HomeView() {
  const router = useRouter();
  const { t, language } = useLanguageStore();
  const { content: cmsContent } = useWebsiteContent();
  const { products: apiProducts } = useProducts();
  const { addItem: addCartItem, closeCart } = useCartStore();
  const [selectedDetailProduct, setSelectedDetailProduct] = useState<ProductResponse | null>(null);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const brandCommitments = [
    { id: "natural", label: t.about.natural_title, icon: Leaf },
    { id: "traditional", label: t.about.traditional_title, icon: Flame },
    { id: "safe", label: t.about.safe_title, icon: ShieldCheck },
    { id: "quality", label: t.hero.quality, icon: Award },
    { id: "support", label: t.nav.support, icon: Headphones },
  ];

  const heroLines = (() => {
    if (language === "en") {
      const parts = t.hero.title.split(" ").filter(Boolean);
      return [parts[0] ?? "", parts.slice(1).join(" ")].filter(Boolean);
    }
    const words = (cmsContent.HeroTitle || "").trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return ["Hương Vị", "Truyền Thống"];
    if (words.length === 1) return [words[0]];

    let split = Math.ceil(words.length / 2);
    if (split > 0 && split < words.length) {
      const prevWord = words[split - 1].toLowerCase();
      const nextWord = words[split].toLowerCase();
      if (prevWord === "long" && nextWord.startsWith("nhãn")) {
        split += 1;
      } else if (prevWord === "phố" && nextWord.startsWith("hiến")) {
        split -= 1;
      } else if (prevWord === "hưng" && nextWord.startsWith("yên")) {
        split -= 1;
      } else if (prevWord === "tiến" && nextWord.startsWith("vua")) {
        split -= 1;
      }
    }

    const line1 = words.slice(0, split).join(" ");
    const line2 = words.slice(split).join(" ");
    return [line1, line2].filter(Boolean);
  })();
  const heroLine1 = heroLines[0];
  const heroLine2 = heroLines[1] ?? "";

  // Hiển thị TOÀN BỘ sản phẩm đang active từ API để sản phẩm admin vừa thêm
  // xuất hiện ngay trên Trang chủ (trước đây chỉ lấy 3 sản phẩm đầu theo DisplayOrder).
  const displayProducts = apiProducts && apiProducts.length > 0 ? apiProducts : DEFAULT_FALLBACK_PRODUCTS;
  const christmasActive = isChristmasThemeActive(cmsContent);

  return (
    <>
      {/* 1. Hero Banner với phông nền Chùa Chuông Phố Hiến */}
      <section id="hero" className={`relative bg-[#F7F3EB] pb-12 sm:pb-16 w-full overflow-hidden ${christmasActive ? "pt-36 sm:pt-44" : "pt-28 sm:pt-36"}`}>
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
          <FastImage
            src={resolveCmsImage(cmsContent.HeroBgImage) || "/images/chuachuong_hero_bg.jpg"}
            fallbackSrc="/images/chuachuong.jpg"
            alt="Chùa Chuông Phố Hiến"
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/96 via-[#FAF8F5]/85 to-[#FAF8F5]/55 md:from-[#FAF8F5]/96 md:via-[#FAF8F5]/80 md:to-[#FAF8F5]/45" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/80 via-transparent to-[#FBF9F4]" />
          {christmasActive && (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_18%,rgba(243,212,152,0.28),transparent_48%)]" />
          )}
        </div>

        {christmasActive && <ChristmasHangingOrnaments />}

        <div className="container mx-auto px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center w-full max-w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8 max-w-xl"
          >
            {christmasActive ? (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 border border-[#A4723E]/55 text-primary text-xs sm:text-sm font-semibold shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#A61C45] shrink-0" />
                <span>
                  {language === "en"
                    ? "Nguyet Nhan Pho Hien • Merry Christmas"
                    : "Nguyệt Nhãn Phố Hiến • Giáng Sinh An Lành"}
                </span>
                <ChristmasPineSprig className="w-4 h-4 shrink-0" />
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#E8DFC8] text-primary text-xs sm:text-sm font-semibold shadow-2xs">
                <span>{language === "en" ? "Pho Hien Heritage Delicacy" : "Thương Hiệu Di Sản Phố Hiến"}</span>
              </div>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary leading-[1.15] tracking-tight [text-wrap:balance]">
              <motion.span
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.25, ease: EASE_OUT_EXPO }}
                className="block text-primary"
              >
                {heroLine1}
              </motion.span>
              {heroLine2 && (
                <motion.span
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.45, ease: EASE_OUT_EXPO }}
                  className="block mt-1 sm:mt-2 text-accent"
                >
                  {heroLine2}
                </motion.span>
              )}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.55, ease: EASE_OUT_EXPO }}
              className="text-base sm:text-lg text-stone-700 leading-relaxed [text-wrap:pretty] max-w-xl font-normal"
            >
              {language === "en"
                ? t.hero.subtitle
                : cmsContent.HeroSubtitle ||
                "Long nhãn sấy khô tự nhiên, giữ trọn vị ngọt thanh tao và hương thơm đặc trưng của nhãn lồng Phố Hiến - Hưng Yên. Một món quà sức khỏe từ ngàn xưa."}
            </motion.p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-2">
              <Link
                href="/san-pham"
                prefetch={true}
                className="bg-accent hover:bg-[#9A3412] text-white font-bold px-7 py-3.5 rounded-xl inline-flex items-center gap-2 shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/40 hover:scale-105 active:scale-95 transition-all"
              >
                <span>{language === "en" ? "Explore Products" : "Xem Sản Phẩm"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cau-chuyen"
                prefetch={true}
                className="text-primary font-bold hover:text-accent underline underline-offset-4 py-3 transition-colors"
              >
                {t.nav.story}
              </Link>
            </div>
          </motion.div>

          {/* Khối 3D Interactive Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex items-center justify-center"
          >
            <ProductHeroShowcase
              language={language as "vi" | "en"}
              bannerUrl={
                cmsContent.HeroBannerUrl
                  ? resolveCmsImage(cmsContent.HeroBannerUrl)
                  : "/images/combo3sp.jpg"
              }
              onExploreClick={() => {
                router.push("/san-pham");
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* 2. Dải bảo chứng cam kết chất lượng thương hiệu */}
      <div className="border-y border-[#DED6C8] bg-[#FBF9F4] relative overflow-hidden">
        <div className="hidden md:block container mx-auto px-4 md:px-6 py-4">
          <ul className="flex flex-wrap items-center justify-center lg:justify-between gap-y-3 gap-x-6 lg:gap-x-8 text-[#584A3C]">
            {brandCommitments.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-2.5 text-xs lg:text-[13px] xl:text-sm font-semibold tracking-tight text-[#4A3B2C] hover:text-primary transition-colors group cursor-default"
              >
                <span className="w-7 h-7 rounded-full bg-amber-100/80 border border-amber-300/50 text-amber-900 flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 group-hover:bg-amber-200/80 transition-all">
                  <item.icon aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                </span>
                <span className="whitespace-nowrap">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:hidden relative w-full overflow-hidden marquee-mask py-3 select-none">
          <div className="animate-marquee-track hover:[animation-play-state:paused] active:[animation-play-state:paused]">
            {[...brandCommitments, ...brandCommitments].map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                aria-hidden={index >= brandCommitments.length}
                className="flex items-center gap-2 px-3.5 whitespace-nowrap text-xs font-semibold text-[#4A3B2C]"
              >
                <span className="w-6 h-6 rounded-full bg-amber-100/90 border border-amber-300/60 text-amber-900 flex items-center justify-center shrink-0 shadow-2xs">
                  <item.icon aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                </span>
                <span>{item.label}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80 ml-2.5 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Bộ Sưu Tập Tinh Hoa (đồng bộ động với tab Sản phẩm của Admin) */}
      <section className="py-14 sm:py-20 bg-white">
        {christmasActive && <ChristmasSectionLights />}
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <div className="mb-3.5 sm:mb-4">
              <span className="inline-flex items-center justify-center text-xs font-bold uppercase tracking-wider text-accent bg-amber-100/90 px-4 py-1.5 rounded-full border border-amber-300/60 shadow-2xs">
                {language === "en" ? "Selected Royal Tribute" : "Tinh Hoa Phẩm Vật Tiến Vua"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary tracking-tight [text-wrap:balance] mb-3 sm:mb-4">
              {language === "en" ? "Signature Pho Hien Longan" : "Bộ Sưu Tập Sản Phẩm Tiêu Biểu"}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed [text-wrap:pretty]">
              {language === "en"
                ? "Exquisite blends of sweet convection-dried Pho Hien longan and 4 wholesome roasted nuts (Cashews, Macadamia, Pumpkin seeds, Almonds)."
                : "Những dòng sản phẩm kết hợp tinh hoa giữa Long Nhãn Phố Hiến dẻo ngọt và 4 loại hạt dinh dưỡng (Hạt điều, Macca, Bí xanh, Hạnh nhân) giòn bùi tự nhiên."}
            </p>
          </div>

          <div className={`grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4 md:gap-8 items-stretch ${christmasActive ? "pt-3 sm:pt-4" : ""}`}>
            {displayProducts.map((prod, index) => {
              const imageSrc = resolveProductPrimaryImage(prod);

              return (
                <div key={prod.id || index} className="relative group h-full">
                  {christmasActive && (
                    <ChristmasSantaHat className="w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14 absolute -top-3.5 -left-2.5 sm:-top-5 sm:-left-3.5 -rotate-12 z-20 pointer-events-none transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
                  )}
                  <div className="bg-[#FCFBF7] rounded-2xl sm:rounded-3xl border border-[#E8DFC8] overflow-hidden hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between h-full shadow-2xs">
                    <div
                      onClick={() => setSelectedDetailProduct(prod)}
                      className="relative aspect-square w-full overflow-hidden bg-white/60 cursor-pointer"
                      title={language === "en" ? "Click to view full product details" : "Nhấn để xem chi tiết bao quát sản phẩm"}
                    >
                      <FastImage
                        src={imageSrc}
                        fallbackSrc="/images/combo3sp.jpg"
                        alt={prod.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 50vw, 33vw"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {prod.size && (
                        <span className={`absolute ${christmasActive ? "top-3.5 left-3.5 sm:top-4 sm:left-5" : "top-2 left-2 sm:top-3.5 sm:left-3.5"} bg-primary/90 backdrop-blur-xs text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full shadow-xs z-10`}>
                          {prod.size}
                        </span>
                      )}

                    {prod.isFavorite && (
                      <span className="absolute top-2 right-2 sm:top-3.5 sm:right-3.5 bg-gradient-to-r from-red-600 to-rose-500 text-white text-[10px] sm:text-xs font-bold px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full shadow-md flex items-center gap-1 z-10 border border-white/20">
                        <Heart className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-white" />
                        <span>{language === "en" ? "Fav" : "Yêu thích"}</span>
                      </span>
                    )}

                    {/* Nút xem chi tiết nổi khi hover */}
                    <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 bg-black/65 hover:bg-black/85 text-white backdrop-blur-md px-2 py-0.5 sm:px-3 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-semibold shadow-md flex items-center gap-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-all duration-200 z-10">
                      <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span>{language === "en" ? "Details" : "Chi Tiết"}</span>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 md:p-6 flex-1 flex flex-col justify-between space-y-2 sm:space-y-4">
                    <div>
                      <h3
                        onClick={() => setSelectedDetailProduct(prod)}
                        className="font-bold text-xs sm:text-base md:text-xl text-primary line-clamp-2 min-h-[2.25rem] sm:min-h-[2.75rem] group-hover:text-accent transition-colors cursor-pointer leading-snug"
                        title={language === "en" ? "View full details" : "Xem chi tiết sản phẩm"}
                      >
                        {prod.name}
                      </h3>
                      <p
                        onClick={() => setSelectedDetailProduct(prod)}
                        className="text-[11px] sm:text-xs md:text-sm text-stone-600 line-clamp-2 mt-0.5 sm:mt-1 leading-snug sm:leading-relaxed cursor-pointer min-h-[2rem] sm:min-h-[2.5rem]"
                      >
                        {prod.description || (language === "en" ? "100% authentic Pho Hien dried longan." : "Long nhãn Hưng Yên sấy nhiệt đối lưu tự nhiên, chuẩn vị tiến vua.")}
                      </p>
                    </div>

                    <div className="pt-2 sm:pt-3 border-t border-[#E8DFC8]/60 flex items-center justify-between gap-1 sm:gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] sm:text-xs text-stone-500 block leading-tight truncate">
                          {language === "en" ? "List price" : "Giá niêm yết"}
                        </span>
                        <span className="text-xs sm:text-base md:text-lg font-extrabold text-accent truncate block mt-0.5">
                          {language === "en"
                            ? `$${(prod.price / 25000).toFixed(2).replace(',', '.')}`
                            : `${prod.price.toLocaleString("vi-VN").replace(/,/g, '.')}đ`}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            addCartItem(prod);
                            setAddedProductId(prod.id);
                            setTimeout(() => {
                              setAddedProductId((curr) => (curr === prod.id ? null : curr));
                            }, 1500);
                          }}
                          className={`p-1.5 sm:p-2 md:p-2.5 rounded-lg sm:rounded-xl border transition-all active:scale-95 cursor-pointer shadow-2xs ${
                            addedProductId === prod.id
                              ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                              : "border-amber-300 bg-amber-50 hover:bg-amber-100 text-accent"
                          }`}
                          title={language === "en" ? "Add to cart" : "Thêm vào giỏ hàng"}
                          aria-label={language === "en" ? "Add to cart" : "Thêm vào giỏ hàng"}
                        >
                          {addedProductId === prod.id ? (
                            <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 animate-badge-pop" />
                          ) : (
                            <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            addCartItem(prod);
                            closeCart();
                            router.push("/san-pham#dat-hang");
                          }}
                          className="hidden sm:inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 bg-accent hover:bg-[#9A3412] text-white font-bold text-xs sm:text-sm rounded-lg sm:rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer whitespace-nowrap"
                          title={language === "en" ? "Buy Now" : "Mua Ngay"}
                        >
                          <span>{language === "en" ? "Buy Now" : "Mua Ngay"}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/san-pham"
              prefetch={true}
              className="relative inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold px-8 py-3.5 rounded-full transition-all shadow-md hover:scale-105 active:scale-95 text-sm sm:text-base"
            >
              {christmasActive && (
                <ChristmasSnowCap className="w-[82%] h-2.5 absolute -top-1.5 left-1/2 -translate-x-1/2 pointer-events-none" />
              )}
              <span>Xem Toàn Bộ Sản Phẩm & Bảng So Sánh</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Teaser Khởi Nguồn & Câu Chuyện Di Sản */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-[#FAF8F5] to-white border-t border-[#E8DFC8]/60">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white shadow-xl">
              <FastImage
                src={cmsContent.StoryImage ? resolveCmsImage(cmsContent.StoryImage) : "/images/combo3sp.jpg"}
                fallbackSrc="/images/combo3sp.jpg"
                alt="Câu chuyện di sản Nguyệt Nhãn Phố Hiến"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <span className="text-white text-sm font-semibold italic">
                  &ldquo;Thứ nhất Kinh Kỳ, thứ nhì Phố Hiến&rdquo;
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-accent bg-amber-100/80 px-3.5 py-1.5 rounded-full border border-amber-300/50">
                Khởi Nguồn Thế Kỷ 16
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-primary tracking-tight leading-tight [text-wrap:balance]">
                {cmsContent.StoryTitle || "Thứ Quả Tiến Vua Trứ Danh Đất Hưng Yên"}
              </h2>
              <p className="text-stone-700 text-sm sm:text-base leading-relaxed [text-wrap:pretty]">
                Tương truyền vào thế kỷ 16, một vị quan đi tuần qua vùng Phố Hiến đúng độ nhãn chín. Nếm thử thấy cùi dày, mọng nước, vị ngọt lịm thơm ngát, liền mang về dâng vua. Từ đó, nhãn lồng Hưng Yên trở thành sản vật tiến vua hàng năm.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/cau-chuyen"
                  prefetch={true}
                  className="inline-flex items-center gap-2 bg-accent hover:bg-[#9A3412] text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md hover:scale-105 active:scale-95 text-sm sm:text-base"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Đọc Toàn Bộ Câu Chuyện & Xem Thước Phim</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/am-thuc"
                  prefetch={true}
                  className="text-primary font-bold hover:text-accent underline underline-offset-4 text-sm sm:text-base"
                >
                  Khám phá văn hóa ẩm thực
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Banner Studio Tự Chọn Hạt Độc Bản */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#F7F3EB] via-[#FBF8F1] to-background overflow-hidden border-y border-[#E8DFC8]/60">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          {/* Lời dẫn phía trên */}
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary bg-amber-200/70 border border-amber-300/80 px-3.5 py-1 rounded-full mb-3 shadow-xs">
              <span className="inline-block w-2 h-2 rounded-full bg-accent animate-pulse" />
              {language === "en" ? "Bespoke Nut Studio" : "Trải Nghiệm Độc Bản"}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary tracking-tight [text-wrap:balance]">
              {language === "en" ? "Design Your Own Signature Nut Box" : "Xưởng Tự Chọn Hạt Dinh Dưỡng Phố Hiến"}
            </h2>
            <p className="mt-2 text-foreground/80 leading-relaxed text-sm sm:text-base [text-wrap:pretty]">
              {language === "en"
                ? "Freely customize your nut blend, select bespoke gift packaging, and print personalized labels for you or your loved ones."
                : "Tự tay lựa chọn tỉ lệ 5 loại hạt thượng hạng, chọn mẫu bao bì trang nhã và in tem nhãn mang tên riêng trao gửi tâm ý."}
            </p>
          </div>

          {/* Banner tương tác trực quan */}
          <Link
            href="/tu-chon-hat"
            prefetch={true}
            className="group relative block w-full rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#E8DFC8] hover:border-[#D4AF37] shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 bg-white cursor-pointer"
            aria-label="Vào Studio Tự Chọn Hạt Dinh Dưỡng"
          >
            <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] lg:aspect-[2.2/1] overflow-hidden bg-[#F4EFE6]">
              <FastImage
                src={resolveCmsImage(cmsContent?.CustomMix_BannerUrl) || "/images/banner_tu_chon_hat.png"}
                alt="Banner Tự Chọn Hạt Dinh Dưỡng Nguyệt Nhãn Phố Hiến"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1152px"
                className="object-cover object-center w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />

              {/* Gradient che viền nhẹ tạo độ sâu */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

              {/* Nút Floating CTA góc dưới */}
              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex items-center gap-2 bg-primary/95 hover:bg-primary backdrop-blur-md text-[#FDE68A] group-hover:text-white px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm lg:text-base shadow-xl border border-[#FDE68A]/40 transition-all duration-300 group-hover:scale-105">
                <span>{language === "en" ? "Launch Studio Now" : "Bắt Đầu Trải Nghiệm Mix Ngay"}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </div>

              {/* Tag MỚI góc trái */}
              <div className="absolute top-3 left-3 sm:top-5 sm:left-5">
                <span className="inline-flex items-center gap-1.5 bg-[#A61C45] text-white text-[11px] sm:text-xs font-black uppercase tracking-wider px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full shadow-lg">
                  ★ {language === "en" ? "Exclusive" : "Tính Năng Mới"}
                </span>
              </div>
            </div>

            {/* Dải thông tin bổ trợ chân banner */}
            <div className="bg-[#FAF6EE] px-4 sm:px-8 py-3.5 sm:py-4.5 border-t border-[#E8DFC8] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-foreground/80">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-6 font-medium">
                <span className="flex items-center gap-1.5 text-primary font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B45309]" />
                  Long Nhãn Phố Hiến
                </span>
                <span className="flex items-center gap-1.5 text-primary font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B45309]" />
                  Hạt Điều Bình Phước
                </span>
                <span className="flex items-center gap-1.5 text-primary font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B45309]" />
                  Hạnh Nhân Mỹ
                </span>
                <span className="flex items-center gap-1.5 text-primary font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B45309]" />
                  Mắc Ca Lâm Đồng
                </span>
                <span className="flex items-center gap-1.5 text-primary font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B45309]" />
                  Hạt Bí Xanh Ấn Độ
                </span>
              </div>
              <div className="flex items-center gap-1 text-accent font-bold group-hover:underline shrink-0">
                <span>{language === "en" ? "Customize Now" : "Tự do phối tỷ lệ"}</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* 6. Lối tắt Đặt Hàng Trực Tuyến Nhanh */}
      <section className="py-14 sm:py-18 bg-[#451A03] text-white">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-2xl space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#FDE68A] tracking-tight leading-tight [text-wrap:balance]">
            Thưởng Thức Hương Vị Tinh Túy Ngay Hôm Nay
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed [text-wrap:pretty]">
            Cam kết chất lượng tuyệt hảo, đóng gói kín khí giữ trọn độ dẻo và hương thơm tự nhiên giao tận tay bạn.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/san-pham#dat-hang"
              prefetch={true}
              className="inline-flex items-center gap-2 bg-accent hover:bg-[#9A3412] text-white font-bold px-8 py-4 rounded-xl shadow-xl transition-all hover:scale-105 active:scale-95 text-base sm:text-lg"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Đặt Hàng Trực Tuyến Nhanh</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Modal Xem Chi Tiết Bao Quát Sản Phẩm */}
      {selectedDetailProduct && (
        <ProductDetailModal
          product={selectedDetailProduct}
          language={language as "vi" | "en"}
          onClose={() => setSelectedDetailProduct(null)}
          onOrder={() => {
            addCartItem(selectedDetailProduct);
            closeCart();
            router.push("/san-pham#dat-hang");
            setSelectedDetailProduct(null);
          }}
          onAddToCart={(prod, qty) => {
            const count = qty || 1;
            for (let i = 0; i < count; i++) {
              addCartItem(prod);
            }
          }}
        />
      )}
    </>
  );
}

export default HomeView;
