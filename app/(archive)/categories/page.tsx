
"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

import {
  Package,
  Building2,
  Factory,
  Layers3,
  Languages,
  Boxes,
  CalendarDays,
  GitBranch,
  ListOrdered,
  Music2,
  Mic2,
  Radio,
  FileText,
  ArrowLeft,
  Settings2,
  ChevronLeft,
  Home,
} from "lucide-react";

import { useAuth } from "@/app/context/AuthContext";
import { useSavedTheme } from "@/app/components/Layout/navbar";

// =========================================
// DROPDOWN CARDS
// =========================================

const dropdownCards = [
  {
    title: "الأصناف",
    description: "إدارة قائمة الأصناف المستخدمة في النظام",
    href: "/categories/items",
    icon: Package,
  },
  {
    title: "جهات الإنتاج الرئيسية",
    description: "إدارة جهات الإنتاج الرئيسية",
    href: "/categories/production-entities-one",
    icon: Factory,
  },
  {
    title: "جهات الإنتاج الثانوية",
    description: "إدارة جهات الإنتاج الثانوية",
    href: "/categories/production-entities-two",
    icon: Building2,
  },
  {
    title: "القطاعات",
    description: "إدارة قطاعات الشركة وتنظيمها",
    href: "/categories/sectors",
    icon: Building2,
  },
  {
    title: "الترجمات",
    description: "إدارة اللغات والترجمات المتاحة",
    href: "/categories/translations",
    icon: Languages,
  },
  {
    title: "أنواع المنتجات",
    description: "إدارة أنواع المنتجات وتصنيفاتها",
    href: "/categories/product-types",
    icon: Boxes,
  },
  {
    title: "أنواع الأحداث",
    description: "إدارة أنواع الأحداث المختلفة",
    href: "/categories/event-types",
    icon: Layers3,
  },
  {
    title: "خطوط الإنتاج",
    description: "إدارة خطوط الإنتاج وربطها بالمنتجات",
    href: "/categories/production-lines",
    icon: GitBranch,
  },
  {
    title: "الأرقام التسلسلية",
    description: "إدارة الأرقام التسلسلية للمنتجات",
    href: "/categories/product-serials",
    icon: ListOrdered,
  },
  {
    title: "الأحداث",
    description: "إدارة قائمة الأحداث المسجلة",
    href: "/categories/events",
    icon: CalendarDays,
  },
  {
    title: "الترانيم",
    description: "إدارة قائمة الترانيم",
    href: "/categories/songs",
    icon: Music2,
  },
  {
    title: "المتكلمين",
    description: "إدارة بيانات المتكلمين",
    href: "/categories/speakers",
    icon: Mic2,
  },
  {
    title: "قنوات النشر",
    description: "إدارة قنوات النشر المختلفة",
    href: "/categories/channels",
    icon: Radio,
  },
  {
    title: "أنواع المحتوى",
    description: "إدارة أنواع المحتوى وتصنيفاته",
    href: "/categories/content-types",
    icon: FileText,
  },
];

// =========================================
// MAIN COMPONENT
// =========================================

export default function DropdownManagementPage() {
  const { user, isLoading, isAuthenticated } = useAuth();

  const darkMode = useSavedTheme();

  const router = useRouter();

  // =========================================
  // AUTHENTICATION & PERMISSIONS
  // =========================================

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/sign-in");
      return;
    }

    if (user?.isAdmin !== true) {
      router.replace("/");
    }
  }, [isLoading, isAuthenticated, user, router]);

  // =========================================
  // THEME COLORS
  // =========================================

  const pageBg = darkMode ? "#1F1D1A" : "#FFFDF8";
  const cardBg = darkMode ? "#2E2A25" : "#FFFFFF";
  const sectionBg = darkMode ? "#26231F" : "#FFF6E0";
  const borderColor = darkMode ? "#4A443B" : "#E6DCC6";

  const headingColor = darkMode ? "#FAF6EC" : "#363636";
  const mutedColor = darkMode ? "#A69D8D" : "#766F63";

  const accentColor = "#F7B83E";
  const iconColor = darkMode ? "#F7B83E" : "#C77A00";

  // =========================================
  // LOADING
  // =========================================

  if (isLoading) {
    return (
      <main
        dir="rtl"
        className="flex min-h-[calc(100vh-74px)] items-center justify-center"
        style={{ backgroundColor: pageBg }}
      >
        <div className="flex flex-col items-center gap-4">
          <div
            className="h-11 w-11 animate-spin rounded-full border-[3px]"
            style={{
              borderColor,
              borderTopColor: accentColor,
            }}
          />

          <p
            className="text-sm font-medium"
            style={{ color: mutedColor }}
          >
            جاري التحقق من الصلاحيات...
          </p>
        </div>
      </main>
    );
  }

  if (!isAuthenticated || user?.isAdmin !== true) {
    return null;
  }

  // =========================================
  // MAIN PAGE
  // =========================================

  return (
    <main
      dir="rtl"
      className="min-h-[calc(100vh-74px)] transition-colors duration-300"
      style={{ backgroundColor: pageBg }}
    >
      <div className="mx-auto w-full px-4 py-8 sm:px-6 lg:py-10">

        {/* =====================================
            PAGE HEADER
        ===================================== */}

        <div className="mb-8 flex items-center justify-between gap-3">

          {/* Breadcrumb */}

          <nav
            aria-label="مسار التنقل"
            className="flex flex-wrap items-center gap-2 text-sm"
          >
            <Link
              href="/"
              className={`
                flex items-center gap-2
                transition-colors duration-200
                ${
                  darkMode
                    ? "text-[#B8B0A0] hover:text-[#F7B83E]"
                    : "text-[#766F63] hover:text-[#9A5B00]"
                }
              `}
            >
              <Home size={16} strokeWidth={1.8} />
              <span>الرئيسية</span>
            </Link>

            <ChevronLeft
              size={16}
              className={
                darkMode
                  ? "text-[#8F887A]"
                  : "text-[#C9BFAE]"
              }
            />

            <span
              aria-current="page"
              className="font-bold"
              style={{
                color: darkMode ? "#F7D75A" : "#9A5B00",
              }}
            >
              إدارة قوائم الاختيارات
            </span>
          </nav>

          {/* System Badge */}

          <div
            className="
              flex shrink-0 items-center gap-2
              rounded-full border px-4 py-2
              text-xs font-semibold
            "
            style={{
              backgroundColor: sectionBg,
              color: iconColor,
              borderColor,
            }}
          >
            <Settings2 size={15} />
            <span>إدارة النظام</span>
          </div>

        </div>

        {/* =====================================
            SECTION TITLE
        ===================================== */}

        <div className="mb-6">
          <h2
            className="text-lg font-bold"
            style={{ color: headingColor }}
          >
            القوائم الأساسية
          </h2>

          <p
            className="mt-1 text-xs leading-6"
            style={{ color: mutedColor }}
          >
            اختر القسم المطلوب لإدارة بياناته وتحديثها
          </p>
        </div>

        {/* =====================================
            DROPDOWN CARDS
        ===================================== */}

        <div
          className="
            grid grid-cols-1 gap-4
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
          {dropdownCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.href}
                href={card.href}
                className={`
                  group relative flex min-h-47.5 flex-col
                  overflow-hidden rounded-2xl border p-5
                  transition-all duration-300
                  hover:-translate-y-1
                  ${
                    darkMode
                      ? "hover:border-[#F7B83E] hover:shadow-[0_10px_28px_rgba(0,0,0,0.25)]"
                      : "hover:border-[#F7B83E] hover:shadow-[0_10px_28px_rgba(120,90,30,0.10)]"
                  }
                `}
                style={{
                  backgroundColor: cardBg,
                  borderColor,
                  boxShadow: darkMode
                    ? "0 3px 14px rgba(0,0,0,0.12)"
                    : "0 3px 14px rgba(80,60,20,0.035)",
                }}
              >

                {/* Decorative Background */}

                <div
                  className="
                    pointer-events-none absolute
                    -left-12 -top-12
                    h-36 w-36 rounded-full opacity-50
                    transition-transform duration-500
                    group-hover:scale-150
                  "
                  style={{ backgroundColor: sectionBg }}
                />

                {/* Card Number */}

                <span
                  className="
                    absolute left-5 top-5
                    text-[11px] font-semibold tabular-nums
                  "
                  style={{ color: mutedColor }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Icon */}

                <div
                  className="
                    relative flex h-12 w-12
                    items-center justify-center
                    rounded-xl
                    transition-all duration-300
                    group-hover:scale-110
                  "
                  style={{
                    backgroundColor: sectionBg,
                    color: iconColor,
                  }}
                >
                  <Icon size={24} strokeWidth={1.8} />
                </div>

                {/* Content */}

                <div className="relative mt-5 flex-1">
                  <h3
                    className="
                      text-[15px] font-bold
                      transition-colors duration-200
                      group-hover:text-[#C77A00]
                      dark:group-hover:text-[#F7B83E]
                    "
                    style={{ color: headingColor }}
                  >
                    {card.title}
                  </h3>

                  <p
                    className="mt-2 text-xs leading-6"
                    style={{ color: mutedColor }}
                  >
                    {card.description}
                  </p>
                </div>

                {/* Card Footer */}

                <div
                  className="
                    relative mt-4 flex
                    items-center justify-between
                    border-t pt-3
                  "
                  style={{ borderColor }}
                >
                  <span
                    className="text-xs font-semibold"
                    style={{ color: mutedColor }}
                  >
                    إدارة القائمة
                  </span>

                  <div
                    className="
                      flex h-8 w-8 items-center justify-center
                      rounded-full transition-all duration-300
                      group-hover:-translate-x-1
                    "
                    style={{
                      backgroundColor: sectionBg,
                      color: iconColor,
                    }}
                  >
                    <ArrowLeft size={16} />
                  </div>
                </div>

              </Link>
            );
          })}
        </div>

      </div>
    </main>
  );
}
