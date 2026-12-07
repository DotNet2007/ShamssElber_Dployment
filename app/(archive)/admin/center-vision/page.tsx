"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Search, Eye, Pencil, CalendarDays, Target, Heart, FileText, X, Home, ChevronLeft, } from "lucide-react";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import { useGetCenterVisionForAdminQuery, CenterVision, } from "@/app/services/centerVision-api";
import { getArabicDayName } from "@/app/helpers/getArabicDayName";

export default function CenterVisionListPage() {
  const router = useRouter();
  const darkMode = useSavedTheme();
  const [search, setSearch] = useState("");

  const { data, isLoading, isError, refetch, } = useGetCenterVisionForAdminQuery();

  
  const records = useMemo(() => data?.data ?? [], [data?.data]);

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    if (!query) return records;

    return records.filter((item) =>
      [item.Vision, item.Mission, String(item.Id)].some((value) =>
        value?.toLocaleLowerCase().includes(query)
      )
    );
  }, [records, search]);

  const cardClass = darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]" : "border-[#E6DCC6] bg-white text-[#4A4A4A]";

  const headingClass = darkMode ? "text-[#FAF6EC]" : "text-[#363636]";
  const mutedClass = darkMode ? "text-[#B8B0A0]" : "text-[#766F63]";

//   const formatDate = (date: string) =>
//     new Intl.DateTimeFormat("ar-EG", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     }).format(new Date(date));

  const preview = (value: string | null) =>
    value?.trim() ? value.trim() : "لا يوجد";

  const addVision = () => router.push("/admin/center-vision/add");

  return (
    <main
      dir="rtl"
      className={`h-fit min-h-screen w-full px-4 pb-8 pt-7 transition-colors duration-200 sm:px-6 lg:px-5 ${
        darkMode
          ? "bg-[#1F1D1A] text-[#E6E0D3]"
          : "bg-[#FFFDF8] text-[#4A4A4A]"
      }`}
    >
      {/* BREADCRUMB */}
      <nav
        aria-label="مسار التنقل"
        className={`mb-6 flex flex-wrap items-center gap-2 text-sm ${
          darkMode ? "text-[#B8B0A0]" : "text-slate-500"
        }`}
      >
        <Link
          href="/"
          className={`inline-flex items-center gap-1.5 transition-colors ${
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

        <span
          aria-current="page"
          className={`font-semibold ${
            darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"
          }`}
        >
          رؤية ورسالة المركز
        </span>
      </nav>

      <section
        className={`overflow-hidden rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] ${cardClass}`}
      >
        {/* TOOLBAR */}
        <div
          className={`flex flex-col gap-3 border-b px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${
            darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
          }`}
        >
          <div className="flex items-center gap-2">
            <FileText
              size={18}
              className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}
            />

            <h2 className={`text-base font-bold ${headingClass}`}>
              كل سجلات الرؤي
            </h2>

            <span
              className={`flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-xs font-bold ${
                darkMode
                  ? "bg-[#3D3320] text-[#F7D75A]"
                  : "bg-[#FFF0C7] text-[#9A5B00]"
              }`}
            >
              {records.length}
            </span>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            {/* SEARCH */}
            <div className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
              <Search
                size={16}
                className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${mutedClass}`}
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="بحث في الرؤية أو الرسالة..."
                className={`h-10 w-full rounded-lg border py-2 pr-9 pl-9 text-xs outline-none focus:ring-2 ${
                  darkMode
                    ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7B83E] focus:ring-[#F7B83E]/20"
                    : "border-[#E6DCC6] bg-white text-[#4A4A4A] placeholder:text-[#9A9285] focus:border-[#B86E00] focus:ring-[#B86E00]/15"
                }`}
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="مسح البحث"
                  title="مسح البحث"
                  className={`absolute left-2 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-md transition ${
                    darkMode
                      ? "text-[#A9A092] hover:bg-[#403A32] hover:text-white"
                      : "text-[#8A8275] hover:bg-[#F3EDE2] hover:text-[#363636]"
                  }`}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* ADD */}
            <button
              type="button"
              onClick={addVision}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#F7B83E] px-4 text-xs font-medium text-[#2B2B2B] shadow-sm transition hover:bg-[#F0A81F] active:scale-[0.98]"
            >
              <Plus size={16} />
              <span>إضافة رؤية</span>
            </button>

          </div>
        </div>

        {/* LOADING */}
        {isLoading ? (
          <div className="space-y-3 p-5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className={`h-20 animate-pulse rounded-xl ${
                  darkMode ? "bg-[#38332D]" : "bg-[#F3EDE2]"
                }`}
              />
            ))}
          </div>
        ) : isError ? (
          /* ERROR */
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
            <p className="text-sm text-red-500">
              حدث خطأ أثناء تحميل سجلات الرؤي
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-lg bg-[#F7B83E] px-4 py-2 text-xs font-bold text-[#2B2B2B]"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : filteredRecords.length === 0 ? (
          /* EMPTY STATE */
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
            <div
              className={`grid h-14 w-14 place-items-center rounded-2xl ${
                darkMode
                  ? "bg-[#3D3320] text-[#F7B83E]"
                  : "bg-[#FFF0C7] text-[#9A5B00]"
              }`}
            >
              <Eye size={25} />
            </div>

            <p className={`text-sm font-bold ${headingClass}`}>
              {search
                ? "لا توجد نتائج مطابقة للبحث"
                : "لا توجد سجلات رؤية حتى الآن"}
            </p>

            <p className={`text-xs ${mutedClass}`}>
              {search
                ? "جرّب البحث بكلمات مختلفة"
                : "ابدأ بإضافة رؤية ورسالة المركز"}
            </p>

            {!search && (
              <button
                type="button"
                onClick={addVision}
                className="mt-1 inline-flex h-10 items-center gap-2 rounded-lg bg-[#F7B83E] px-4 text-xs font-bold text-[#2B2B2B]"
              >
                <Plus size={15} />
                إضافة أول رؤية
              </button>
            )}
          </div>
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-225 border-collapse text-right">
                <thead
                  className={darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}
                >
                  <tr
                    className={`border-b text-xs ${
                      darkMode
                        ? "border-[#4A443B] text-[#D9CFBC]"
                        : "border-[#E6DCC6] text-[#5E5A52]"
                    }`}
                  >
                    <th className="px-5 py-4">#</th>
                    <th className="px-5 py-4">الرؤية</th>
                    <th className="px-5 py-4">الرسالة</th>
                    <th className="px-5 py-4">الأهداف</th>
                    <th className="px-5 py-4">القيم</th>
                    <th className="px-5 py-4">الحالة</th>
                    <th className="px-5 py-4">آخر تحديث</th>
                    <th className="px-5 py-4">الإجراءات</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredRecords.map((item: CenterVision) => (
                    <tr
                      key={item.Id}
                      className={`border-b text-xs transition ${
                        darkMode
                          ? "border-[#4A443B] hover:bg-[#38332D]/60"
                          : "border-[#EEE5D4] hover:bg-[#FFFDF8]"
                      }`}
                    >
                      <td className={`px-5 py-4 font-bold ${headingClass}`}>
                        {item.Id}
                      </td>

                      <td className="max-w-55 px-5 py-4">
                        <p
                          className={`line-clamp-2 leading-6 ${headingClass}`}
                        >
                          {preview(item.Vision)}
                        </p>
                      </td>

                      <td className="max-w-55 px-5 py-4">
                        <p className={`line-clamp-2 leading-6 ${mutedClass}`}>
                          {preview(item.Mission)}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5">
                          <Target size={14} className="text-[#C77A00]" />
                          {item.Objectives?.length ?? 0}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5">
                          <Heart size={14} className="text-[#C77A00]" />
                          {item.Values?.length ?? 0}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${
                            item.IsPublished
                              ? darkMode
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-emerald-50 text-emerald-700"
                              : darkMode
                                ? "bg-amber-500/15 text-amber-300"
                                : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {item.IsPublished ? "منشور" : "مسودة"}
                        </span>
                      </td>

                      <td className={`whitespace-nowrap px-5 py-4 ${mutedClass}`}>
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={13} />
                          {getArabicDayName(item.UpdatedAt)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() =>
                            router.push(`/admin/center-vision/edit/${item.Id}`)
                          }
                          className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 font-semibold transition ${
                            darkMode
                              ? "border-[#66583D] bg-[#3D3320] text-[#F7D75A] hover:bg-[#514329]"
                              : "border-[#F0D9A6] bg-[#FFF6E0] text-[#9A5B00] hover:bg-[#FFF0C7]"
                          }`}
                        >
                          <Pencil size={14} />
                          تعديل
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE CARDS */}
            <div className="grid grid-cols-1 gap-3 p-4 lg:hidden">
              {filteredRecords.map((item) => (
                <article
                  key={item.Id}
                  className={`rounded-xl border p-4 ${
                    darkMode
                      ? "border-[#4A443B] bg-[#26231F]"
                      : "border-[#EEE5D4] bg-[#FFFDF8]"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className={`text-xs font-bold ${headingClass}`}>
                      سجل الرؤية #{item.Id}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                        item.IsPublished
                          ? "bg-emerald-500/15 text-emerald-600"
                          : "bg-amber-500/15 text-amber-600"
                      }`}
                    >
                      {item.IsPublished ? "منشور" : "مسودة"}
                    </span>
                  </div>

                  <p className={`mb-1 text-[11px] font-bold ${mutedClass}`}>
                    الرؤية
                  </p>
                  <p className={`mb-3 text-sm leading-6 ${headingClass}`}>
                    {preview(item.Vision)}
                  </p>

                  <p className={`mb-1 text-[11px] font-bold ${mutedClass}`}>
                    الرسالة
                  </p>
                  <p className={`mb-4 text-xs leading-6 ${mutedClass}`}>
                    {preview(item.Mission)}
                  </p>

                  <div
                    className={`mb-4 flex flex-wrap gap-4 text-xs ${mutedClass}`}
                  >
                    <span className="inline-flex items-center gap-1">
                      <Target size={14} />
                      {item.Objectives?.length ?? 0} أهداف
                    </span>

                    <span className="inline-flex items-center gap-1">
                      <Heart size={14} />
                      {item.Values?.length ?? 0} قيم
                    </span>

                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={13} />
                      {getArabicDayName(item.UpdatedAt)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      router.push(`/center-vision/edit/${item.Id}`)
                    }
                    className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-[#F7B83E] text-xs font-bold text-[#2B2B2B]"
                  >
                    <Pencil size={14} />
                    تعديل السجل
                  </button>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
