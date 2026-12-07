"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  MessageSquareQuote,
  CalendarDays,
  UserRound,
  Home,
  ChevronLeft,
  ChevronRight,
  X,
  FileText,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
} from "lucide-react";
import { toast } from "sonner";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import {
  MotivationalPhrase,
  useDeleteMotivationalPhraseMutation,
  useGetMotivationalPhrasesForAdminQuery,
} from "@/app/services/motivationalPhrases-api";

// ============================================================
// TYPES
// ============================================================

type TargetRole = "all" | "admin" | "employee" | "viewer";
type SortBy = "date" | "phrase";
type SortOrder = "asc" | "desc";

type CustomDropdownOption = {
  value: string | number;
  label: string;
};

type CustomDropdownProps = {
  value: string | number;
  options: CustomDropdownOption[];
  onChange: (value: string) => void;
  darkMode: boolean;
  ariaLabel: string;
};

// ============================================================
// CUSTOM DROPDOWN
// Must remain outside the page component.
// ============================================================

function CustomDropdown({
  value,
  options,
  onChange,
  darkMode,
  ariaLabel,
}: CustomDropdownProps) {
  return (
    <div className="relative w-full shrink-0 sm:w-auto">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={ariaLabel}
        className={`h-10 w-full min-w-36.25 cursor-pointer appearance-none rounded-lg border py-2 pr-4 pl-10 text-xs font-medium outline-none transition-all duration-200 focus:border-[#F7B83E] focus:ring-2 focus:ring-[#F7B83E]/15 ${
          darkMode
            ? "border-[#494238] bg-[#26231F] text-[#E6E0D3] hover:border-[#71634A]"
            : "border-[#E6DCC6] bg-white text-[#4A4A4A] hover:border-[#D1B978]"
        }`}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className={
              darkMode
                ? "bg-[#26231F] text-[#E6E0D3]"
                : "bg-white text-[#4A4A4A]"
            }
          >
            {option.label}
          </option>
        ))}
      </select>

      {/* CUSTOM SVG ARROW */}
      <svg
        className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${
          darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"
        }`}
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6 9L12 15L18 9"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

// ============================================================
// RESULTS SKELETON
// ============================================================

function DeletePhraseModal({
  phrase,
  darkMode,
  isDeleting,
  onCancel,
  onConfirm,
}: {
  phrase: MotivationalPhrase;
  darkMode: boolean;
  isDeleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDeleting) {
          onCancel();
        }
      }}
    >
      <div
        dir="rtl"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-phrase-title"
        aria-describedby="delete-phrase-description"
        className={`w-full max-w-md overflow-hidden rounded-2xl border shadow-2xl ${
          darkMode
            ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
            : "border-[#E6DCC6] bg-white text-[#4A4A4A]"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-start justify-between border-b p-5 ${
            darkMode ? "border-[#4A443B]" : "border-[#EEE5D4]"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
              <Trash2 size={21} />
            </div>

            <div>
              <h2 id="delete-phrase-title" className="text-base font-bold">
                تأكيد حذف العبارة
              </h2>
              <p className={`mt-1 text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
                حذف نهائي للعبارة التحفيزية
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            aria-label="إغلاق"
            className="rounded-lg p-1.5 text-[#8F887A] transition hover:bg-black/5 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <X size={19} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          <p id="delete-phrase-description" className="mb-4 text-sm leading-7">
            هل أنت متأكد أنك تريد حذف هذه العبارة؟ لا يمكن التراجع عن هذا الإجراء.
          </p>

          <div
            className={`rounded-xl border p-4 ${
              darkMode
                ? "border-[#4A443B] bg-[#26231F]"
                : "border-[#E6DCC6] bg-[#FFFDF8]"
            }`}
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#C77A00]">
                العبارة رقم #{phrase.Id}
              </span>
              <MessageSquareQuote size={16} className="shrink-0 text-[#D99A20]" />
            </div>
            <p className="line-clamp-4 text-sm leading-7">{phrase.Phrase}</p>
          </div>
        </div>

        {/* Actions */}
        <div
          className={`flex flex-wrap justify-end gap-2 border-t p-5 ${
            darkMode ? "border-[#4A443B]" : "border-[#EEE5D4]"
          }`}
        >
          <button
            type="button"
            onClick={onCancel}
            disabled={isDeleting}
            className={`h-10 rounded-[9px] border px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
              darkMode
                ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#403A32]"
                : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0]"
            }`}
          >
            إلغاء
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="inline-flex h-10 min-w-28 items-center justify-center gap-2 rounded-[9px] bg-red-600 px-4 text-xs font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDeleting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                جاري الحذف...
              </>
            ) : (
              <>
                <Trash2 size={15} />
                حذف نهائي
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function PhrasesResultsSkeleton({
  darkMode,
}: {
  darkMode: boolean;
}) {
  const skeletonClass = darkMode
    ? "bg-[#403A32]"
    : "bg-[#F0E9DC]";

  const borderClass = darkMode
    ? "border-[#4A443B]"
    : "border-[#E6DCC6]";

  return (
    <div className="animate-pulse">
      {/* DESKTOP TABLE SKELETON */}
      <div className="hidden lg:block">
        {/* Header */}
        <div
          className={`flex items-center gap-6 border-b px-5 py-4 ${borderClass}`}
        >
          {[8, 32, 18, 12, 18, 14].map((width, index) => (
            <div
              key={index}
              className={`h-3 rounded-md ${skeletonClass}`}
              style={{ width: `${width}%` }}
            />
          ))}
        </div>

        {/* Rows */}
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className={`flex items-center gap-6 border-b px-5 py-5 ${borderClass}`}
          >
            <div
              className={`h-4 w-8 shrink-0 rounded ${skeletonClass}`}
            />

            <div className="flex-1 space-y-2">
              <div
                className={`h-3 w-3/4 rounded ${skeletonClass}`}
              />
              <div
                className={`h-3 w-1/2 rounded ${skeletonClass}`}
              />
            </div>

            <div
              className={`h-6 w-20 shrink-0 rounded-full ${skeletonClass}`}
            />

            <div
              className={`h-6 w-16 shrink-0 rounded-full ${skeletonClass}`}
            />

            <div
              className={`h-3 w-24 shrink-0 rounded ${skeletonClass}`}
            />

            <div className="flex shrink-0 gap-2">
              <div
                className={`h-9 w-16 rounded-lg ${skeletonClass}`}
              />
              <div
                className={`h-9 w-14 rounded-lg ${skeletonClass}`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* MOBILE CARDS SKELETON */}
      <div className="grid grid-cols-1 gap-3 p-4 lg:hidden">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className={`rounded-xl border p-4 ${borderClass}`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div
                className={`h-3 w-24 rounded ${skeletonClass}`}
              />
              <div
                className={`h-6 w-16 rounded-full ${skeletonClass}`}
              />
            </div>

            <div className="mb-3 space-y-2">
              <div
                className={`h-3 w-full rounded ${skeletonClass}`}
              />
              <div
                className={`h-3 w-4/5 rounded ${skeletonClass}`}
              />
              <div
                className={`h-3 w-2/3 rounded ${skeletonClass}`}
              />
            </div>

            <div className="mb-4 flex gap-4">
              <div
                className={`h-3 w-20 rounded ${skeletonClass}`}
              />
              <div
                className={`h-3 w-24 rounded ${skeletonClass}`}
              />
            </div>

            <div className="flex gap-2">
              <div
                className={`h-9 flex-1 rounded-lg ${skeletonClass}`}
              />
              <div
                className={`h-9 w-10 rounded-lg ${skeletonClass}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// CONSTANTS
// ============================================================

const roleLabels: Record<string, string> = {
  admin: "Admin",
  employee: "Data Entry",
  viewer: "Viewer",
};

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

// ============================================================
// MAIN PAGE
// ============================================================

export default function MotivationalPhrasesPage() {
  const router = useRouter();
  const darkMode = useSavedTheme();

  // ----------------------------------------------------------
  // PAGINATION
  // ----------------------------------------------------------

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  // ----------------------------------------------------------
  // SEARCH
  // ----------------------------------------------------------

  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  // Debounce server-side search.
  // Reset to the first page whenever the debounced search changes.
  useEffect(() => {
    const timeout = setTimeout(() => {
      const trimmedSearch = search.trim();
      setAppliedSearch(trimmedSearch);
      setCurrentPage(1);
    }, 350);

    return () => clearTimeout(timeout);
  }, [search]);

  const isSearching = search.trim() !== appliedSearch;

  // ----------------------------------------------------------
  // FILTERS
  // ----------------------------------------------------------

  const [targetRole, setTargetRole] =
    useState<TargetRole>("all");

  // ----------------------------------------------------------
  // SORTING
  // ----------------------------------------------------------

  const [sortBy, setSortBy] = useState<SortBy>("date");
  const [sortOrder, setSortOrder] =
    useState<SortOrder>("desc");

  // ----------------------------------------------------------
  // API QUERY
  // ----------------------------------------------------------

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetMotivationalPhrasesForAdminQuery({
    page: currentPage,
    pageSize,
    targetRole,
    search: appliedSearch,
    sortBy,
    sortOrder,
  });

  const [deletePhrase, { isLoading: isDeleting }] =
    useDeleteMotivationalPhraseMutation();

  const [phraseToDelete, setPhraseToDelete] =
    useState<MotivationalPhrase | null>(null);

  const phrases = data?.data ?? [];
  const pagination = data?.pagination;

  // ----------------------------------------------------------
  // THEME CLASSES
  // ----------------------------------------------------------

  const cardClass = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
    : "border-[#E6DCC6] bg-white text-[#4A4A4A]";

  const headingClass = darkMode
    ? "text-[#FAF6EC]"
    : "text-[#363636]";

  const mutedClass = darkMode
    ? "text-[#B8B0A0]"
    : "text-[#766F63]";

  const borderClass = darkMode
    ? "border-[#4A443B]"
    : "border-[#E6DCC6]";

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------

  const addPhrase = () => {
    router.push("/admin/motivational-phrases/add");
  };

  const editPhrase = (id: number) => {
    router.push(`/admin/motivational-phrases/${id}`);
  };

  // ----------------------------------------------------------
  // HELPERS
  // ----------------------------------------------------------

  const preview = (value: string | null | undefined) =>
    value?.trim() ? value.trim() : "لا يوجد";

  const getRoleLabel = (role: string) =>
    roleLabels[role] ?? role;

  const formatDate = (value?: string | null) => {
    if (!value) return "لا يوجد";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "لا يوجد";
    }

    return new Intl.DateTimeFormat("ar-EG", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date);
  };

  // ----------------------------------------------------------
  // SORTING
  // ----------------------------------------------------------

  const handleSort = (field: SortBy) => {
    if (sortBy === field) {
      setSortOrder((previous) =>
        previous === "asc" ? "desc" : "asc"
      );
    } else {
      setSortBy(field);
      setSortOrder(field === "date" ? "desc" : "asc");
    }

    setCurrentPage(1);
  };

  const getSortIcon = (field: SortBy) => {
    if (sortBy !== field) {
      return (
        <ArrowUpDown
          size={14}
          className="opacity-50"
        />
      );
    }

    return sortOrder === "asc" ? (
      <ArrowUp size={14} />
    ) : (
      <ArrowDown size={14} />
    );
  };

  // ----------------------------------------------------------
  // FILTER HANDLERS
  // ----------------------------------------------------------

  const handleRoleChange = (value: TargetRole) => {
    setTargetRole(value);
    setCurrentPage(1);
    setSearch("");
    setAppliedSearch("");
  };

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
    setCurrentPage(1);
  };

  // ----------------------------------------------------------
  // DELETE
  // ----------------------------------------------------------

  const handleDelete = (item: MotivationalPhrase) => {
    if (isDeleting) return;
    setPhraseToDelete(item);
  };

  const confirmDelete = async () => {
    if (!phraseToDelete || isDeleting) return;

    try {
      await deletePhrase(phraseToDelete.Id).unwrap();

      toast.success("تم حذف العبارة بنجاح");
      setPhraseToDelete(null);

      if (phrases.length === 1 && currentPage > 1) {
        setCurrentPage((previous) => previous - 1);
      }
    } catch {
      toast.error("حدث خطأ أثناء حذف العبارة");
    }
  };

  // ----------------------------------------------------------
  // PAGINATION CALCULATIONS
  // ----------------------------------------------------------

  const total = pagination?.total ?? 0;
  const totalPages = pagination?.totalPages ?? 0;

  const startItem =
    total === 0 ? 0 : (currentPage - 1) * pageSize + 1;

  const endItem = Math.min(currentPage * pageSize, total);

  const canGoPrevious =
    currentPage > 1 && !isFetching;

  const canGoNext =
    currentPage < totalPages && !isFetching;

  // ----------------------------------------------------------
  // LOADING STATE
  // ----------------------------------------------------------

  const showSkeleton =
    isLoading || isFetching || isSearching;

  // ==========================================================
  // RENDER
  // ==========================================================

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
          className={
            darkMode ? "text-[#8F887A]" : "text-slate-400"
          }
        />

        <span
          aria-current="page"
          className={`font-semibold ${
            darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"
          }`}
        >
          العبارات التحفيزية
        </span>
      </nav>

      <section
        className={`overflow-hidden rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] ${cardClass}`}
      >
        {/* ================================================== */}
        {/* TOOLBAR */}
        {/* ================================================== */}

        <div
          className={`flex flex-col gap-4 border-b px-5 py-4 xl:flex-row xl:items-center xl:justify-between ${
            darkMode
              ? "border-[#4A443B]"
              : "border-[#E6DCC6]"
          }`}
        >
          {/* TITLE */}
          <div className="flex shrink-0 items-center gap-2">
            <FileText
              size={19}
              className={
                darkMode
                  ? "text-[#F7B83E]"
                  : "text-[#C77A00]"
              }
            />

            <h2
              className={`whitespace-nowrap text-base font-bold ${headingClass}`}
            >
              كل العبارات التحفيزية
            </h2>

            <span
              className={`flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-xs font-bold ${
                darkMode
                  ? "bg-[#3D3320] text-[#F7D75A]"
                  : "bg-[#FFF0C7] text-[#9A5B00]"
              }`}
            >
              {total}
            </span>
          </div>

          {/* SEARCH + FILTERS + REFRESH + ADD */}
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 xl:justify-end">
            {/* SEARCH */}
            <div className="relative min-w-45 flex-1 xl:max-w-70">
              <Search
                size={17}
                className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 ${
                  darkMode
                    ? "text-[#A9A092]"
                    : "text-[#8A8275]"
                }`}
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="بحث في جميع العبارات..."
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
                  className={`absolute left-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-md transition ${
                    darkMode
                      ? "text-[#A9A092] hover:bg-[#403A32] hover:text-white"
                      : "text-[#8A8275] hover:bg-[#F3EDE2]"
                  }`}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* TARGET ROLE */}
            <div className="w-full sm:w-auto">
              <CustomDropdown
                value={targetRole}
                darkMode={darkMode}
                ariaLabel="الفئة المستهدفة"
                onChange={(value) =>
                  handleRoleChange(value as TargetRole)
                }
                options={[
                  { value: "all", label: "All" },
                  { value: "admin", label: "Admin" },
                  { value: "employee", label: "Data Entry" },
                  { value: "viewer", label: "Viewer" },
                ]}
              />
            </div>

            {/* PAGE SIZE */}
            <div className="w-full sm:w-auto">
              <CustomDropdown
                value={pageSize}
                darkMode={darkMode}
                ariaLabel="عدد الصفوف في الصفحة"
                onChange={(value) =>
                  handlePageSizeChange(Number(value))
                }
                options={PAGE_SIZE_OPTIONS.map((size) => ({
                  value: size,
                  label: `${size} لكل صفحة`,
                }))}
              />
            </div>

            {/* ADD */}
            <button
              type="button"
              onClick={addPhrase}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] shadow-sm transition hover:bg-[#F0A81F] active:scale-[0.98]"
            >
              <Plus size={16} />
              <span className="whitespace-nowrap">
                إضافة عبارة
              </span>
            </button>
          </div>
        </div>

        {/* ================================================== */}
        {/* SKELETON */}
        {/* ================================================== */}

        {showSkeleton ? (
          <PhrasesResultsSkeleton darkMode={darkMode} />
        ) : isError ? (
          /* ERROR */
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
            <p className="text-sm text-red-500">
              حدث خطأ أثناء تحميل العبارات التحفيزية
            </p>

            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-lg bg-[#F7B83E] px-4 py-2 text-xs font-bold text-[#2B2B2B]"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : phrases.length === 0 ? (
          /* EMPTY STATE */
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
            <div
              className={`grid h-14 w-14 place-items-center rounded-2xl ${
                darkMode
                  ? "bg-[#3D3320] text-[#F7B83E]"
                  : "bg-[#FFF0C7] text-[#9A5B00]"
              }`}
            >
              <MessageSquareQuote size={25} />
            </div>

            <p className={`text-sm font-bold ${headingClass}`}>
              {appliedSearch
                ? "لا توجد نتائج مطابقة للبحث"
                : "لا توجد عبارات تحفيزية حتى الآن"}
            </p>

            <p className={`text-xs ${mutedClass}`}>
              {appliedSearch
                ? "جرّب البحث بكلمات مختلفة أو امسح البحث"
                : "ابدأ بإضافة أول عبارة تحفيزية"}
            </p>

            {search ? (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-1 rounded-lg border px-4 py-2 text-xs font-semibold"
              >
                مسح البحث
              </button>
            ) : (
              <button
                type="button"
                onClick={addPhrase}
                className="mt-1 inline-flex h-10 items-center gap-2 rounded-lg bg-[#F7B83E] px-4 text-xs font-bold text-[#2B2B2B]"
              >
                <Plus size={15} />
                إضافة أول عبارة
              </button>
            )}
          </div>
        ) : (
          <>
            {/* ================================================== */}
            {/* DESKTOP TABLE */}
            {/* ================================================== */}

            <div className="overflow-x-auto">
              <table className="hidden w-full min-w-212.5 border-collapse text-right lg:table">
                <thead
                  className={
                    darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"
                  }
                >
                  <tr
                    className={`border-b text-xs ${
                      darkMode
                        ? "border-[#4A443B] text-[#D9CFBC]"
                        : "border-[#E6DCC6] text-[#5E5A52]"
                    }`}
                  >
                    <th className="px-5 py-4">#</th>

                    {/* SORT BY PHRASE */}
                    <th className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => handleSort("phrase")}
                        className={`inline-flex items-center gap-2 transition ${
                          sortBy === "phrase"
                            ? "font-bold text-[#C77A00]"
                            : "hover:text-[#C77A00]"
                        }`}
                      >
                        العبارة التحفيزية
                        {getSortIcon("phrase")}
                      </button>
                    </th>

                    <th className="px-5 py-4">
                      الفئة المستهدفة
                    </th>

                    <th className="px-5 py-4">الحالة</th>

                    {/* SORT BY DATE */}
                    <th className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => handleSort("date")}
                        className={`inline-flex items-center gap-2 transition ${
                          sortBy === "date"
                            ? "font-bold text-[#C77A00]"
                            : "hover:text-[#C77A00]"
                        }`}
                      >
                        تاريخ الإضافة
                        {getSortIcon("date")}
                      </button>
                    </th>

                    <th className="px-5 py-4">الإجراءات</th>
                  </tr>
                </thead>

                <tbody>
                  {phrases.map((item) => (
                    <tr
                      key={item.Id}
                      className={`border-b text-xs transition ${
                        darkMode
                          ? "border-[#4A443B] hover:bg-[#38332D]/60"
                          : "border-[#EEE5D4] hover:bg-[#FFFDF8]"
                      }`}
                    >
                      <td
                        className={`px-5 py-4 font-bold ${headingClass}`}
                      >
                        {item.Id}
                      </td>

                      <td className="max-w-120 px-5 py-4">
                        <p
                          className={`line-clamp-2 leading-6 ${headingClass}`}
                        >
                          {preview(item.Phrase)}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 ${
                            darkMode
                              ? "text-[#D9CFBC]"
                              : "text-[#5E5A52]"
                          }`}
                        >
                          <UserRound
                            size={14}
                            className="text-[#C77A00]"
                          />
                          {getRoleLabel(item.TargetRole)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${
                            item.IsActive
                              ? darkMode
                                ? "bg-emerald-500/15 text-emerald-300"
                                : "bg-emerald-50 text-emerald-700"
                              : darkMode
                                ? "bg-amber-500/15 text-amber-300"
                                : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {item.IsActive ? "مفعلة" : "غير مفعلة"}
                        </span>
                      </td>

                      <td
                        className={`whitespace-nowrap px-5 py-4 ${mutedClass}`}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={13} />
                          {formatDate(item.CreatedAt)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => editPhrase(item.Id)}
                            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 font-semibold transition ${
                              darkMode
                                ? "border-[#66583D] bg-[#3D3320] text-[#F7D75A] hover:bg-[#514329]"
                                : "border-[#F0D9A6] bg-[#FFF6E0] text-[#9A5B00] hover:bg-[#FFF0C7]"
                            }`}
                          >
                            <Pencil size={14} />
                            تعديل
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(item)}
                            disabled={isDeleting}
                            title="حذف العبارة"
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-500/20 px-3 font-semibold text-red-500 transition hover:bg-red-500/10 disabled:opacity-50"
                          >
                            <Trash2 size={14} />
                            حذف
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ================================================== */}
            {/* MOBILE CARDS */}
            {/* ================================================== */}

            <div className="grid grid-cols-1 gap-3 p-4 lg:hidden">
              {phrases.map((item) => (
                <article
                  key={item.Id}
                  className={`rounded-xl border p-4 ${
                    darkMode
                      ? "border-[#4A443B] bg-[#26231F]"
                      : "border-[#EEE5D4] bg-[#FFFDF8]"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold ${headingClass}`}
                    >
                      العبارة #{item.Id}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                        item.IsActive
                          ? "bg-emerald-500/15 text-emerald-600"
                          : "bg-amber-500/15 text-amber-600"
                      }`}
                    >
                      {item.IsActive ? "مفعلة" : "غير مفعلة"}
                    </span>
                  </div>

                  <p
                    className={`mb-3 text-sm leading-7 ${headingClass}`}
                  >
                    {preview(item.Phrase)}
                  </p>

                  <div
                    className={`mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs ${mutedClass}`}
                  >
                    <span className="inline-flex items-center gap-1">
                      <UserRound size={14} />
                      {getRoleLabel(item.TargetRole)}
                    </span>

                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={13} />
                      {formatDate(item.CreatedAt)}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => editPhrase(item.Id)}
                      className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-lg bg-[#F7B83E] text-xs font-bold text-[#2B2B2B]"
                    >
                      <Pencil size={14} />
                      تعديل العبارة
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      disabled={isDeleting}
                      aria-label="حذف العبارة"
                      className="grid h-9 w-10 shrink-0 place-items-center rounded-lg border border-red-500/20 text-red-500 transition hover:bg-red-500/10 disabled:opacity-50"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {/* ================================================== */}
        {/* PAGINATION */}
        {/* ================================================== */}

        {!showSkeleton &&
          !isError &&
          pagination &&
          pagination.total > 0 && (
            <div
              className={`flex flex-col gap-3 border-t px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${
                darkMode
                  ? "border-[#4A443B]"
                  : "border-[#E6DCC6]"
              }`}
            >
              {/* RESULTS INFO */}
              <div className={`text-xs ${mutedClass}`}>
                عرض {startItem} - {endItem} من {total} عبارة
              </div>

              {/* PAGE CONTROLS */}
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <button
                  type="button"
                  disabled={!canGoPrevious}
                  onClick={() =>
                    setCurrentPage((previous) =>
                      Math.max(1, previous - 1)
                    )
                  }
                  className={`inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${borderClass} ${
                    darkMode
                      ? "hover:bg-[#38332D]"
                      : "hover:bg-[#FFF6E0]"
                  }`}
                >
                  <ChevronRight size={15} />
                  السابق
                </button>

                <span
                  className={`whitespace-nowrap text-xs font-semibold ${headingClass}`}
                >
                  صفحة {currentPage} من {totalPages}
                </span>

                <button
                  type="button"
                  disabled={!canGoNext}
                  onClick={() =>
                    setCurrentPage((previous) =>
                      Math.min(totalPages, previous + 1)
                    )
                  }
                  className={`inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${borderClass} ${
                    darkMode
                      ? "hover:bg-[#38332D]"
                      : "hover:bg-[#FFF6E0]"
                  }`}
                >
                  التالي
                  <ChevronLeft size={15} />
                </button>
              </div>
            </div>
          )}
      </section>

      {/* DELETE CONFIRMATION MODAL */}
      {phraseToDelete && (
        <DeletePhraseModal
          phrase={phraseToDelete}
          darkMode={darkMode}
          isDeleting={isDeleting}
          onCancel={() => setPhraseToDelete(null)}
          onConfirm={confirmDelete}
        />
      )}
    </main>
  );
}
