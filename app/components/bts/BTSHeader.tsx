"use client";

import Link from "next/link";
import { ChevronLeft, Clapperboard, Home, Video } from "lucide-react";
import { useSavedTheme } from "@/app/components/Layout/navbar";

type BTSHeaderProps = {
  title?: string;
};

export default function BTSHeader({
  title = "أرشيف الفيديو",
}: BTSHeaderProps) {
  const darkMode = useSavedTheme();

  // Official Shams Elber Color Tokens
  const colors = {
    text: darkMode ? "#B8B0A0" : "#5E5A52",
    textHover: darkMode ? "#FFC95C" : "#9A5B00",
    active: darkMode ? "#F7D75A" : "#9A5B00",
    icon: darkMode ? "#A39B8B" : "#6B655A",
    activeIcon: darkMode ? "#F7B83E" : "#C77A00",
    separator: darkMode ? "#4A443B" : "#E6DCC6",
    focus: darkMode ? "#F7D75A" : "#B86E00",
    focusBackground: darkMode ? "#1F1D1A" : "#FFFDF8",
  };

  const linkStyle = {
    color: colors.text,
    "--breadcrumb-hover": colors.textHover,
    "--breadcrumb-focus": colors.focus,
    "--breadcrumb-focus-bg": colors.focusBackground,
  } as React.CSSProperties;

  const linkClass =
    "flex items-center gap-1.5 transition-colors " +
    "hover:text-[var(--breadcrumb-hover)] " +
    "focus-visible:outline-none focus-visible:ring-[3px] " +
    "focus-visible:ring-[var(--breadcrumb-focus)] " +
    "focus-visible:ring-offset-2 " +
    "focus-visible:ring-offset-[var(--breadcrumb-focus-bg)] rounded-sm";

  return (
    <div dir="rtl" className="mb-7 flex flex-col gap-3">
      <nav
        aria-label="مسار التنقل"
        className="flex flex-wrap items-center gap-2 text-sm"
      >
        <Link href="/" className={linkClass} style={linkStyle}>
          <Home
            size={15}
            strokeWidth={1.8}
            style={{ color: colors.icon }}
          />
          <span>الرئيسية</span>
        </Link>

        <ChevronLeft
          size={15}
          strokeWidth={1.8}
          style={{ color: colors.separator }}
        />

        <span
          className="flex items-center gap-1.5 font-semibold"
          style={{ color: colors.text }}
        >
          <Video
            size={15}
            strokeWidth={1.8}
            style={{ color: colors.icon }}
          />
          {title}
        </span>

        <ChevronLeft
          size={15}
          strokeWidth={1.8}
          style={{ color: colors.separator }}
        />

        <span
          aria-current="page"
          className="flex items-center gap-1.5 font-semibold"
          style={{ color: colors.active }}
        >
          <Clapperboard
            size={15}
            strokeWidth={1.8}
            style={{ color: colors.activeIcon }}
          />
          كواليس التصوير (BTS)
        </span>
      </nav>
    </div>
  );
}
