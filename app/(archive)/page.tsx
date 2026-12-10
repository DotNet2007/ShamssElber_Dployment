"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

import {
  FileText,
  Video,
  Headphones,
  Image as ImageIcon,
  Users,
  ArrowLeft,
  Compass,
  Archive,
  // Cog,
  Settings,
} from "lucide-react";

import { useAuth } from "@/app/context/AuthContext";
import { useSavedTheme } from "../components/Layout/navbar";
import { useLazyGetRandomMotivationalPhraseQuery } from "../services/motivationalPhrases-api";
import { useGetCenterVisionQuery } from "../services/centerVision-api";

const archiveSections = [
    {
    title: "أرشيف الفيديو",
    eyebrow: "الصورة المتحركة",
    description:
      "شاهد واستكشف التسجيلات المرئية التي توثق اللقاءات والفعاليات والمواد الأرشيفية.",
    href: "/videos",
    icon: Video,
    iconTone: "bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]",
    number: "01",
  },
  {
    title: "أرشيف الصوت",
    eyebrow: "الصوت والتسجيلات",
    description:
      "استمع إلى التسجيلات والمواد الصوتية، واحتفظ بها ضمن مكتبة يسهل تصفحها.",
    href: "/audios",
    icon: Headphones,
    iconTone: "bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]",
    number: "02",
  },
  {
    title: "أرشيف الصور",
    eyebrow: "اللحظات والذكريات",
    description:
      "تصفح الصور والألبومات التي تحفظ تفاصيل المناسبات والأنشطة والذكريات.",
    href: "/images",
    icon: ImageIcon,
    iconTone: "bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]",
    number: "03",
  },
    {
    title: "أرشيف الملفات",
    eyebrow: "المستندات والمراجع",
    description:
      "مساحة منظمة لحفظ المستندات والملفات المهمة، والرجوع إليها بسهولة عند الحاجة.",
    href: "/files",
    icon: FileText,
    iconTone: "bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]",
    number: "04",
  },
  {
    title:  "أرشيف ُمكرسي شمس البر",
    eyebrow: "الأشخاص والخدمة",
    description:
      "تعرف على رحلة نمو المكرسين من بداية التكريس , فأنت تحتاج الى خارطة طريق فى مسيرة تكريسك",
    href: "/deacons",
    icon: Users,
    iconTone: "bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]",
    number: "05",
  },
];

export default function DashboardPage() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();
  const darkMode = useSavedTheme();

    // ==================================================
    // MOTIVATIONAL PHRASE
    // ==================================================
  
    const [ getRandomPhrase, { data: phraseResponse, isFetching: isPhraseLoading }, ] = useLazyGetRandomMotivationalPhraseQuery();
  
    const motivationalPhrase = phraseResponse?.data?.Phrase;

    const { data: centerVisionResponse, isLoading: isVisionLoading } = useGetCenterVisionQuery();

    const centerVision = centerVisionResponse?.data?.Vision?.trim() || "شباب مشفى، واثق في إلهه ومتمتع بأبوته";



  // Keep Tailwind dark: variants in sync with the saved theme used by the navbar.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/sign-in");
    }
  }, [isLoading, isAuthenticated, router]);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      void getRandomPhrase();
    }
  }, [isLoading, isAuthenticated, getRandomPhrase]);

  if (isLoading) {
    return (
      <main
        dir="rtl"
        className="flex min-h-[calc(100vh-74px)] items-center justify-center bg-[#FFFDF8] dark:bg-[#1F1D1A] "
      >
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#F7B83E]/25 border-t-[#E8890C]" />
          <p className="text-sm text-[#766F63] dark:text-[#8F887A]">
            جاري التحقق من تسجيل الدخول...
          </p>
        </div>
      </main>
    );
  }

  if (!isAuthenticated) return null;

  const displayName = user?.userName?.trim() || "بك";

  return (
    <main
      dir="rtl"
      className="min-h-screen  overflow-hidden bg-[#FFFDF8] px-4 py-7 text-[#363636] sm:px-6 sm:py-9 lg:px-8 dark:bg-[#1F1D1A] dark:text-[#FAF6EC] w-auto max-w-none"
    >
      <div className="mx-auto w-full ">
        {/* Welcome hero */}
        <section className={`relative isolate overflow-hidden rounded-3xl border px-5 py-7 shadow-[0_18px_45px_rgba(154,91,0,0.08)] transition-colors duration-300 sm:px-7 sm:py-8 lg:px-9 lg:py-9 ${ darkMode ? "border-[#4A443B] bg-[linear-gradient(120deg,#1F1D1A_0%,#302B24_55%,#59401F_130%)] text-[#FAF6EC]" : "border-[#F0E2C3] bg-[linear-gradient(120deg,#FFFDF8_0%,#FFF3D8_55%,#F7E5BB_130%)] text-[#363636]" }`} >
          {/* Decorative glow */}
          <div className={`pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full blur-3xl ${ darkMode ? "bg-[#F7B83E]/10" : "bg-[#E8890C]/15" }`} />
          <div className={`pointer-events-none absolute -bottom-28 right-[35%] h-64 w-64 rounded-full blur-3xl ${ darkMode ? "bg-[#E8890C]/10" : "bg-[#F7B83E]/20" }`} />

          {/* Decorative Gears */}
          {/* <div className={`pointer-events-none absolute -bottom-12 left-[5%] hidden md:block ${ darkMode ? "text-[#F7B83E]/15" : "text-[#C77A00]/15" }`} aria-hidden="true" >
            <Cog size={155} strokeWidth={0.8} className="animate-[spin_35s_linear_infinite]" />
            <Cog size={85} strokeWidth={1} className="absolute -right-12 -top-14 animate-[spin_24s_linear_infinite_reverse]" />
          </div> */}

          {/* Decorative Interlocking Gears */}
          <div className={`pointer-events-none absolute -bottom-12 left-[4%] hidden md:block ${ darkMode ? "text-[#F7B83E]/15" : "text-[#C77A00]/15" }`} aria-hidden="true" >
            {/* Large gear */}
            <Settings size={155} strokeWidth={0.8} className="animate-[spin_25s_linear_infinite]" />

            {/* Medium gear */}
            <Settings size={105} strokeWidth={0.9} className="absolute left-25 -top-15.5 animate-[spin_25s_linear_infinite_reverse]" />

            {/* Small gear */}
            <Settings size={72} strokeWidth={1} className="absolute left-35 top-7.5 animate-[spin_25s_linear_infinite]" />
          </div>

          {/* Small decorative circle */}
          {/* <div className={`pointer-events-none absolute left-8 top-8 hidden h-28 w-28 rounded-full border sm:block ${ darkMode ? "border-white/10" : "border-[#C77A00]/10" }`} />

          <div className={`pointer-events-none absolute left-14 top-14 hidden h-16 w-16 rounded-full border sm:block ${ darkMode ? "border-white/10" : "border-[#C77A00]/10" }`} /> */}

          {/* Hero Content */}
          <div className="relative z-10 max-w-3xl animate-[fadeUp_.7s_ease-out_both]">
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              مرحبا، {displayName}

              <span
                className={`mt-2 block text-xl sm:text-2xl lg:text-3xl ${
                  darkMode ? "text-[#F7B83E]" : "text-[#A96B08]"
                }`}
              >
                هنا تُحفظ الكنوز وتُسَجَل الإبداعات   
              </span>
            </h1>

            <p
              className={`mt-3 max-w-2xl text-xs leading-6 sm:text-sm sm:leading-7 ${
                darkMode ? "text-[#E6E0D3]/75" : "text-[#5E5A52]"
              }`}
            >
              كل محتوى هنا هو نِتاج صلوات اّباء ومكرسين , فارفع قلبك واطلب روح الله بخشوع وكن شريكاٌ فى ابداعات جديدة   
            </p>

            <Link
              href="#archive-sections"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#F7B83E] px-4 py-2.5 text-xs font-bold text-[#2B2B2B] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-[#F0A81F]"
            >
              ابدأ الأن
              <ArrowLeft size={17} />
            </Link>
          </div>
        </section>

        {/* Vision and motivational message */}
        <section className="mt-5 grid gap-4 ">
          <article className="group relative overflow-hidden rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#363636]/5 sm:p-6 dark:border-[#4A443B] dark:bg-[#2E2A25] dark:hover:shadow-black/20">
            <div className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-[#F7B83E]/10 blur-2xl transition duration-500 group-hover:scale-150" />
            <div className="relative">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]">
                  <Compass size={20} />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#C77A00] dark:text-[#F7D75A]">
                    إلى أين نتجه؟
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold">رؤية المركز</h2>
                </div>
              </div>
              <p
                className="max-w-4xl text-[13px] leading-7 text-[#4A4A4A] sm:text-sm dark:text-[#B8B0A0]"
                aria-live="polite"
              >
                {isVisionLoading
                  ? "جاري تحميل رؤية المركز..."
                  : centerVision}
              </p>
            </div>
          </article>

        </section>

        {/* Archive section heading */}
        <section id="archive-sections" className="scroll-mt-24 pt-8">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold tracking-wider text-[#C77A00] dark:text-[#F7D75A]">
                اكتشف محتوياتنا
              </p>
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                أقسام الأرشيف
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#5E5A52] dark:text-[#B8B0A0]">
                لكل نوع من المحتوى مساحته الخاصة؛ اختر القسم وابدأ الاستكشاف.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E6DCC6] bg-white px-3.5 py-2 text-xs font-semibold text-[#5E5A52] dark:border-[#4A443B] dark:bg-[#2E2A25] dark:text-[#B8B0A0]">
              <Archive size={14} className="text-[#C77A00]" />
              ٥ أقسام رئيسية
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {archiveSections.map((section, index) => {
              const Icon = section.icon;

              return (
                <Link
                  key={section.href}
                  href={section.href}
                  style={{ animationDelay: `${index * 90}ms` }}
                  className="group relative flex min-h-55 flex-col overflow-hidden rounded-2xl border border-[#E6DCC6] bg-white p-6 shadow-[0_3px_16px_rgba(20,35,50,0.035)] transition duration-300 ease-out animate-[fadeUp_.65s_ease-out_both] hover:-translate-y-1.5 hover:border-[#E8890C]/70 hover:shadow-[0_18px_38px_rgba(154,91,0,0.10)] dark:border-[#4A443B] dark:bg-[#2E2A25] dark:hover:border-[#F7B83E]/40"
                >
                  <span className="absolute left-5 top-5 text-[11px] font-extrabold tracking-[0.18em] text-[#766F63] dark:text-[#8F887A]">
                    {section.number}
                  </span>
                  <div className="absolute -left-12 -top-12 h-36 w-36 rounded-full bg-[#F7B83E]/0 transition duration-500 group-hover:bg-[#F7B83E]/10 group-hover:scale-125" />

                  <div className="relative flex items-start justify-between">
                    <span className={`grid h-14 w-14 place-items-center rounded-2xl transition duration-300 group-hover:-rotate-6 group-hover:scale-110 ${section.iconTone}`}>
                      <Icon size={27} strokeWidth={1.8} />
                    </span>
                    <span className="mt-1 grid h-9 w-9 place-items-center rounded-full bg-[#FFF6E0] text-[#766F63] transition duration-300 group-hover:bg-[#F7B83E] group-hover:text-white dark:bg-[#26231F] dark:text-[#B8B0A0] dark:group-hover:bg-[#F7B83E]">
                      <ArrowLeft size={16} />
                    </span>
                  </div>

                  <div className="relative mt-4">
                    <p className="text-[11px] font-bold text-[#C77A00] dark:text-[#F7D75A]">
                      {section.eyebrow}
                    </p>
                    <h3 className="mt-1.5 text-base font-extrabold text-[#363636] transition-colors group-hover:text-[#6F4200] dark:text-[#FAF6EC] dark:group-hover:text-[#F7D75A]">
                      {section.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-[#5E5A52] dark:text-[#B8B0A0]">
                      {section.description}
                    </p>
                  </div>
                  <div className="mt-auto pt-4">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-[#363636] transition-colors group-hover:text-[#C77A00] dark:text-[#E6E0D3] dark:group-hover:text-[#F7D75A]">
                      تصفح القسم
                      <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Motivational phrase */}
        <section className={` group relative mt-8 overflow-hidden rounded-3xl border px-6 py-9 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-10 sm:py-12 ${ darkMode ? "border-[#66502D] bg-[linear-gradient(135deg,#29251F_0%,#383025_50%,#30271D_100%)] hover:shadow-[#000000]/30" : "border-[#EAD8AE] bg-[linear-gradient(135deg,#FFF1D1_0%,#FFF9EA_48%,#F6E7C8_100%)] hover:shadow-[#B86E00]/10" } `} >
          {/* Decorative glow */}
          <div className={`pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full blur-3xl ${ darkMode ? "bg-[#F7B83E]/10" : "bg-[#F7B83E]/20" }`} />

          <div className={`pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full blur-3xl ${ darkMode ? "bg-[#E8890C]/10" : "bg-[#E8890C]/15" }`} />

          {/* Decorative circles */}
          <div className={`pointer-events-none absolute -left-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${ darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10" }`} />

          <div className={`pointer-events-none absolute -right-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${ darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10" }`} />

          {/* Quote content */}
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">

            {/* Opening quotation mark */}
            {/* <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > “ </span> */}

            {/* Phrase */}
            <blockquote className={` my-0 max-w-3xl text-center text-lg font-extrabold leading-loose sm:text-xl lg:text-2xl ${ darkMode ? "text-[#FAF6EC]" : "text-[#403526]" } `} aria-live="polite" >
              {isPhraseLoading ? "جاري تحميل رسالتك التحفيزية..." : motivationalPhrase || "ما نحفظه اليوم، يصبح نورًا يهتدي به الغد"}
            </blockquote>

            {/* Closing quotation mark */}
            {/* <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > ” </span> */}

            {/* Bottom decorative line */}
            <div className="mt-5 flex items-center gap-3">
              <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
              <span className={`h-2 w-2 rotate-45 ${ darkMode ? "bg-[#F7B83E]" : "bg-[#C77A00]" }`} />
              <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
            </div>
            
          </div>
        </section>

      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}
