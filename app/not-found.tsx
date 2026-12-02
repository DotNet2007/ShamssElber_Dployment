"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Compass, Home, SearchX } from "lucide-react";
import { useSavedTheme } from "./components/Layout/navbar";


export default function NotFound() {
  const router = useRouter();
  const darkMode = useSavedTheme();

  const pageClasses = darkMode
    ? "bg-[#1F1D1A] text-[#FAF6EC]"
    : "bg-[#FFFDF8] text-[#363636]";

  const iconCardClasses = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] shadow-[0_12px_40px_rgba(0,0,0,0.22)]"
    : "border-[#E6DCC6] bg-white shadow-[0_12px_40px_rgba(90,65,20,0.08)]";

  const dashedBorder = darkMode ? "border-[#665B49]" : "border-[#F0E8D6]";
  const brandText = darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]";
  const iconColor = darkMode ? "text-[#F7B83E]" : "text-[#C77A00]";
  const headingColor = darkMode ? "text-[#FAF6EC]" : "text-[#363636]";
  const bodyColor = darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]";
  const subtleColor = darkMode ? "text-[#8F887A]" : "text-[#766F63]";

  const primaryButtonClasses = darkMode
    ? "bg-[#F7B83E] text-[#2B2B2B] shadow-none hover:bg-[#FFC95C] focus:ring-[#F7D75A]/30"
    : "bg-[#F7B83E] text-[#2B2B2B] shadow-[0_8px_20px_rgba(180,120,20,0.18)] hover:bg-[#F0A81F] focus:ring-[#B86E00]/25";

  const secondaryButtonClasses = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#FAF6EC] hover:border-[#F7B83E] hover:bg-[#3D3320] focus:ring-[#F7D75A]/20"
    : "border-[#E6DCC6] bg-white text-[#363636] hover:border-[#C77A00] hover:bg-[#FFF6E0] focus:ring-[#B86E00]/20";

  return (
    <main
      dir="rtl"
      lang="ar"
      className={`relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12 transition-colors duration-300 ${pageClasses}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-28 -top-32 h-80 w-80 rounded-full blur-3xl ${
          darkMode ? "bg-[#F7B83E]/[0.07]" : "bg-[#F7B83E]/15"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-36 -left-24 h-96 w-96 rounded-full blur-3xl ${
          darkMode ? "bg-[#E8890C]/8" : "bg-[#E8890C]/10"
        }`}
      />

      <section className="relative w-full max-w-2xl text-center">
        <div
          className={`relative mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-4xl border transition-colors duration-300 ${iconCardClasses}`}
        >
          <div
            className={`absolute inset-2 rounded-3xl border border-dashed ${dashedBorder}`}
          />
          <SearchX className={`h-11 w-11 ${iconColor}`} strokeWidth={1.6} />
          <span
            className={`absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-4 text-xs font-bold ${
              darkMode
                ? "border-[#1F1D1A] bg-[#F7B83E] text-[#2B2B2B]"
                : "border-[#FFFDF8] bg-[#F7B83E] text-[#2B2B2B]"
            }`}
          >
            !
          </span>
        </div>

        <p className={`mb-3 text-sm font-bold tracking-[0.12em] ${brandText}`}>
          عذراً، الصفحة غير موجودة
        </p>

        <div className="relative mb-1 select-none" aria-hidden="true">
          <span
            className={`bg-clip-text text-[clamp(7rem,24vw,13rem)] font-black leading-[0.9] tracking-[-0.09em] text-transparent ${
              darkMode
                ? "bg-linear-to-b from-[#F7D75A] to-[#E8890C]"
                : "bg-linear-to-b from-[#E8890C] to-[#F7B83E]"
            }`}
          >
            404
          </span>
          <Compass
            className={`absolute left-[12%] top-1/2 h-9 w-9 -translate-y-1/2 ${
              darkMode ? "text-[#F7B83E]/70" : "text-[#C77A00]/60"
            }`}
            strokeWidth={1.4}
          />
        </div>

        <h1 className={`mx-auto mt-5 max-w-xl text-2xl font-extrabold leading-tight sm:text-3xl ${headingColor}`}>
          يبدو أنك وصلت إلى طريق مسدود
        </h1>
        <p className={`mx-auto mt-4 max-w-lg text-base leading-8 sm:text-lg ${bodyColor}`}>
          الصفحة التي تبحث عنها غير موجودة أو ربما تم نقلها إلى مكان آخر.
        </p>

        <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            href="/"
            className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 ${primaryButtonClasses}`}
          >
            <Home className="h-4 w-4" />
            العودة للرئيسية
          </Link>

          <button
            type="button"
            onClick={() => router.back()}
            className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-bold transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 ${secondaryButtonClasses}`}
          >
            <ArrowLeft className="h-4 w-4 rotate-180" />
            الرجوع للصفحة السابقة
          </button>
        </div>

        <p className={`mt-8 text-sm ${subtleColor}`}>
          لا تقلق، يمكنك متابعة التصفح من هنا.
        </p>
      </section>
    </main>
  );
}
