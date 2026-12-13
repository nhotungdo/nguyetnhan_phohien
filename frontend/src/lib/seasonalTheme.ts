/**
 * Cấu hình chủ đề lễ hội theo mùa (Seasonal Theme) điều khiển động từ CMS.
 * Thuần trang trí trực quan (không mã giảm giá, không ưu đãi).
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

export function getChristmasRibbonText(
  cmsContent: Record<string, string> | null | undefined,
  language: "vi" | "en"
): string {
  const custom = cmsContent?.ChristmasRibbonText?.trim();
  if (custom && language === "vi") return custom;
  if (language === "en") {
    return "Merry Christmas • Warm Winter Greetings from Nguyet Nhan Pho Hien";
  }
  return "Chúc Mừng Giáng Sinh An Lành • Đêm Đông Phố Hiến 2026";
}
