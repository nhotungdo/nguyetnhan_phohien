/**
 * Cấu hình chủ đề lễ hội theo mùa (Seasonal Theme) điều khiển động từ CMS.
 * Mặc định bật chủ đề "christmas" (Đêm Đông Phố Hiến) khi chưa có cấu hình tắt trong CMS,
 * cho phép Admin bật/tắt tức thì chỉ bằng 1 chạm mà không cần deploy lại.
 */

export type SeasonalThemeMode = "christmas" | "none";

export function getSeasonalThemeMode(
  cmsContent?: Record<string, string> | null
): SeasonalThemeMode {
  const raw = cmsContent?.SeasonalTheme?.trim().toLowerCase();
  if (raw === "none" || raw === "off" || raw === "default") {
    return "none";
  }
  return "christmas";
}

export function isChristmasThemeActive(
  cmsContent?: Record<string, string> | null
): boolean {
  return getSeasonalThemeMode(cmsContent) === "christmas";
}

export function isChristmasSnowEnabled(
  cmsContent?: Record<string, string> | null
): boolean {
  if (!isChristmasThemeActive(cmsContent)) return false;
  const raw = cmsContent?.ChristmasSnowEnabled?.trim().toLowerCase();
  return raw !== "false" && raw !== "off" && raw !== "0";
}

export function isChristmasGiftEnabled(
  cmsContent?: Record<string, string> | null
): boolean {
  if (!isChristmasThemeActive(cmsContent)) return false;
  const raw = cmsContent?.ChristmasGiftEnabled?.trim().toLowerCase();
  return raw !== "false" && raw !== "off" && raw !== "0";
}

export function getChristmasRibbonText(
  cmsContent: Record<string, string> | null | undefined,
  language: "vi" | "en"
): string {
  const custom = cmsContent?.ChristmasRibbonText?.trim();
  if (custom && language === "vi") return custom;
  if (language === "en") {
    return "Warm Pho Hien Christmas • Complimentary handwritten greeting card on all gift sets";
  }
  return "Giáng Sinh Ấm Áp Phố Hiến • Tặng kèm thiệp chúc viết tay & túi quà trang trọng";
}

export function getChristmasVoucherInfo(
  cmsContent: Record<string, string> | null | undefined,
  language: "vi" | "en"
): { code: string; description: string } {
  const code = cmsContent?.ChristmasVoucherCode?.trim() || "NOEL2026";
  const customDesc = cmsContent?.ChristmasVoucherDesc?.trim();
  const description =
    customDesc && language === "vi"
      ? customDesc
      : language === "en"
        ? "Apply this festive code at checkout to enjoy our warm Pho Hien Christmas gift privilege."
        : "Nhập mã ưu đãi khi đặt hàng để nhận quà tặng tri ân mùa Giáng Sinh cùng thiệp chúc viết tay từ Nguyệt Nhãn Phố Hiến.";
  return { code, description };
}
