// "use client";

// import { AudioLines } from "lucide-react";

// type AudioHeaderProps = { title?: string; description?: string };

// export default function AudioHeader({ title = "الأوديو", description = "إدارة وتصفح جميع الملفات الصوتية" }: AudioHeaderProps) {
//   return (
//     <div dir="rtl" className="mb-7 flex items-center justify-between gap-4" >
//       <div className="flex min-w-0 items-center gap-3">
        
//         <div className=" flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-50 text-purple-600 " >
//           <AudioLines size={24} strokeWidth={1.8} />
//         </div>

//         <div className="min-w-0">
//           <h1 className=" truncate text-2xl font-bold text-slate-900 md:text-[26px] " >
//             {title}
//           </h1>

//           <p className=" mt-1 truncate text-[12px] text-slate-500 md:text-[13px] ">
//             {description}
//           </p>
//         </div>

//       </div>
//     </div>
//   );
// }




"use client";

import Link from "next/link";
import { ChevronLeft, Home, AudioLines } from "lucide-react";
import { useSavedTheme } from "@/app/components/Layout/navbar";

type AudioHeaderProps = {
  title?: string;
};

export default function AudioHeader({
  title = "أرشيف الأوديو",
}: AudioHeaderProps) {
  const darkMode = useSavedTheme();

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
        {/* Home */}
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

        {/* Audio Archive */}
        <span
          className="flex items-center gap-1.5 font-semibold"
          style={{ color: colors.text }}
        >
          <AudioLines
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

        {/* Current Page */}
        <span
          aria-current="page"
          className="flex items-center gap-1.5 font-semibold"
          style={{ color: colors.active }}
        >
          <AudioLines
            size={15}
            strokeWidth={1.8}
            style={{ color: colors.activeIcon }}
          />
          الإنتاج الصوتي
        </span>
      </nav>
    </div>
  );
}