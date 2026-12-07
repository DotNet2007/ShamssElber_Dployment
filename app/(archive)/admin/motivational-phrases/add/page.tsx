"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ChevronLeft,
  Home,
  List,
  MessageSquareQuote,
  Save,
} from "lucide-react";

import { useSavedTheme } from "@/app/components/Layout/navbar";
import MotivationalPhraseForm from "@/app/components/motivational-phrases/MotivationalPhraseForm";
import {
  MotivationalPhraseInput,
  useCreateMotivationalPhraseMutation,
} from "@/app/services/motivationalPhrases-api";

export default function AddMotivationalPhrasePage() {
  const router = useRouter();
  const darkMode = useSavedTheme();

  const [isActive, setIsActive] = useState(true);

  const [createPhrase, { isLoading: isSaving }] = useCreateMotivationalPhraseMutation();

  const handleSubmit = async (data: MotivationalPhraseInput) => {
    await createPhrase(data).unwrap();
  };

  const secondaryButton = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] hover:bg-[#26231F] hover:text-[#F7B83E]"
    : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0] hover:text-[#C77A00]";

  const pageClass = darkMode
    ? "dark bg-[#1F1D1A] text-[#FAF6EC]"
    : "bg-[#FFFDF8] text-[#4A4A4A]";

  return (
    <main
      dir="rtl"
      className={`w-auto max-w-none px-4 py-7 mb-8 transition-colors duration-200 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8 ${pageClass}`}
    >
      {/* Breadcrumb + Toolbar */}
      <div className="mb-6 flex items-center justify-between gap-5 max-[900px]:flex-col max-[900px]:items-start">
        <nav
          aria-label="مسار التنقل"
          className="flex flex-wrap items-center gap-2 text-sm"
        >
          <Link
            href="/"
            className={`flex items-center gap-1.5 transition-colors ${
              darkMode
                ? "text-[#B8B0A0] hover:text-[#F7B83E]"
                : "text-slate-500 hover:text-[#F7B83E]"
            }`}
          >
            <Home size={15} strokeWidth={1.8} />
            <span>الرئيسية</span>
          </Link>

          <ChevronLeft
            size={15}
            className={darkMode ? "text-[#8F887A]" : "text-slate-400"}
          />

          <Link
            href="/admin/motivational-phrases"
            className={`flex items-center gap-1.5 transition-colors ${
              darkMode
                ? "text-[#B8B0A0] hover:text-[#F7B83E]"
                : "text-slate-500 hover:text-[#F7B83E]"
            }`}
          >
            <MessageSquareQuote size={15} strokeWidth={1.8} />
            <span>العبارات التحفيزية</span>
          </Link>

          <ChevronLeft
            size={15}
            className={darkMode ? "text-[#8F887A]" : "text-slate-400"}
          />

          <span
            aria-current="page"
            className={`flex items-center gap-1.5 font-semibold ${
              darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]"
            }`}
          >
            <MessageSquareQuote size={15} strokeWidth={1.8} />
            إضافة عبارة جديدة
          </span>
        </nav>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-2.5 max-[600px]:w-full">
          {/* Save */}
          <button
            type="submit"
            form="motivational-phrase-form"
            disabled={isSaving}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60 max-[600px]:flex-1"
          >
            <Save size={16} />
            {isSaving ? "جاري الحفظ..." : "حفظ العبارة"}
          </button>

          {/* Active Toggle */}
          <label
            className={`inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition ${
              darkMode
                ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
                : "border-[#E6DCC6] bg-white text-[#5E5A52]"
            } max-[600px]:flex-1`}
          >
            <input
              type="checkbox"
              checked={isActive}
              onChange={(event) => setIsActive(event.target.checked)}
              disabled={isSaving}
              className="peer sr-only"
            />

            <span>تفعيل العبارة</span>

            <span
              className={`relative h-5 w-9 rounded-full transition ${
                isActive
                  ? "bg-[#D99A20]"
                  : darkMode
                    ? "bg-[#5A5349]"
                    : "bg-[#D8D0C2]"
              }`}
            >
              <span
                className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
                  isActive ? "right-4.5" : "right-0.5"
                }`}
              />
            </span>
          </label>

          {/* Back to List */}
          <button
            type="button"
            onClick={() => router.push("/admin/motivational-phrases")}
            disabled={isSaving}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${secondaryButton} max-[600px]:flex-1`}
          >
            <List size={16} />
            قائمة العبارات
          </button>
        </div>
      </div>

      {/* Form */}
      <MotivationalPhraseForm
        mode="create"
        onSubmit={handleSubmit}
        isSaving={isSaving}
        isActive={isActive}
      />
    </main>
  );
}
