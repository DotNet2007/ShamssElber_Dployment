"use client";

import { AudioLines } from "lucide-react";

type AudioHeaderProps = { title?: string; description?: string };

export default function AudioHeader({ title = "الأوديو", description = "إدارة وتصفح جميع الملفات الصوتية" }: AudioHeaderProps) {
  return (
    <div dir="rtl" className="mb-7 flex items-center justify-between gap-4" >
      <div className="flex min-w-0 items-center gap-3">
        
        <div className=" flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-50 text-purple-600 " >
          <AudioLines size={24} strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <h1 className=" truncate text-2xl font-bold text-slate-900 md:text-[26px] " >
            {title}
          </h1>

          <p className=" mt-1 truncate text-[12px] text-slate-500 md:text-[13px] ">
            {description}
          </p>
        </div>

      </div>
    </div>
  );
}
