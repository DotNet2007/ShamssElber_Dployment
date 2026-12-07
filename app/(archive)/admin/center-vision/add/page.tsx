"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, Eye, Home, Save, } from "lucide-react";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import { SaveCenterVisionRequest, useCreateCenterVisionMutation, } from "@/app/services/centerVision-api";
import CenterVisionForm from "@/app/components/center-vision/CenterVisionForm";

export default function AddCenterVisionPage() {
  const darkMode = useSavedTheme();

  const [isPublished, setIsPublished] = useState(false);
  const [createCenterVision, { isLoading: isSaving }] = useCreateCenterVisionMutation();

  const handleSubmit = async (data: SaveCenterVisionRequest) => {
    await createCenterVision(data).unwrap();
  };

  const pageClass = darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#4A4A4A]";

  return (
    <main dir="rtl" className={`w-auto max-w-none px-4 py-7 transition-colors duration-200 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8 ${pageClass}`} >
      
      {/* Breadcrumb + toolbar, matching the edit page layout. */}
      <div className="mb-6 flex items-center justify-between gap-5 max-[900px]:flex-col max-[900px]:items-start">
        
        <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm" >
          <Link href="/" className={`flex items-center gap-1.5 transition-colors ${ darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]" }`} >
            <Home size={15} strokeWidth={1.8} />
            <span>الرئيسية</span>
          </Link>

          <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />

          <Link href="/admin/center-vision" className={`flex items-center gap-1.5 transition-colors ${ darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]" }`} >
            <Eye size={15} strokeWidth={1.8} />
            <span>رؤية ورسالة المركز</span>
          </Link>

          <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />

          <span aria-current="page" className={`flex items-center gap-1.5 font-semibold ${ darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]" }`} >
            <Eye size={15} strokeWidth={1.8} />
            إضافة رؤية جديدة
          </span>
        </nav>

        <div className="flex flex-wrap items-center gap-2.5 max-[600px]:w-full">
          <button type="submit" form="center-vision-form" disabled={isSaving} className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60 max-[600px]:flex-1" >
            <Save size={16} />
            {isSaving ? "جاري الحفظ..." : "حفظ الرؤية"}
          </button>

          <label className={`inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition ${ darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]" : "border-[#E6DCC6] bg-white text-[#5E5A52]" } max-[600px]:flex-1`} >
            <input type="checkbox" checked={isPublished} onChange={(event) => setIsPublished(event.target.checked)} disabled={isSaving} className="peer sr-only" />
            <span>الرئيسيه</span>
            <span className={`relative h-5 w-9 rounded-full transition ${ isPublished ? "bg-[#D99A20]" : darkMode ? "bg-[#5A5349]" : "bg-[#D8D0C2]" }`} >
              <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${ isPublished ? "right-4.5" : "right-0.5" }`} />
            </span>
          </label>
        </div>

      </div>

      <CenterVisionForm mode="create" onSubmit={handleSubmit} isSaving={isSaving} isPublished={isPublished} onPublishedChange={setIsPublished} />
    </main>
  );
}
