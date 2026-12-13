"use client";

import { NavigationHeader } from "@/components/layout/NavigationHeader";
import { GlobalFooter } from "@/components/layout/GlobalFooter";
import { ChristmasSnowfall } from "@/components/seasonal/ChristmasSnowfall";
import { ChristmasGiftWidget } from "@/components/seasonal/ChristmasGiftWidget";
import { useWebsiteContent } from "@/hooks/useWebsiteContent";
import { useLanguageStore } from "@/stores/useLanguageStore";
import {
  isChristmasSnowEnabled,
  isChristmasGiftEnabled,
  isChristmasThemeActive,
} from "@/lib/seasonalTheme";

interface StorefrontLayoutProps {
  children: React.ReactNode;
  headerOffset?: boolean;
}

export function StorefrontLayout({ children, headerOffset = true }: StorefrontLayoutProps) {
  const { content: cmsContent } = useWebsiteContent();
  const { language } = useLanguageStore();

  const christmasActive = isChristmasThemeActive(cmsContent);
  const snowEnabled = isChristmasSnowEnabled(cmsContent);
  const giftEnabled = isChristmasGiftEnabled(cmsContent);

  return (
    <div className="storefront min-h-screen bg-background text-foreground font-sans selection:bg-accent selection:text-accent-foreground w-full max-w-full overflow-x-clip flex flex-col justify-between">
      {snowEnabled && <ChristmasSnowfall />}
      <NavigationHeader />
      <main
        className={`w-full max-w-full overflow-x-clip flex-1 pb-20 md:pb-0 ${
          headerOffset
            ? christmasActive
              ? "pt-[100px] sm:pt-[108px]"
              : "pt-[68px] sm:pt-[76px]"
            : ""
        }`}
      >
        {children}
      </main>
      <GlobalFooter />
      {giftEnabled && (
        <ChristmasGiftWidget
          cmsContent={cmsContent}
          language={language as "vi" | "en"}
        />
      )}
    </div>
  );
}

export default StorefrontLayout;

