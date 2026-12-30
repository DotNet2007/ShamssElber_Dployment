"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useAuth } from "@/app/context/AuthContext";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import { useDebounce } from "@/app/hooks/useDebounce";
import BTSHeader from "@/app/components/bts/BTSHeader";
import BtsCard, {
  type BtsSortColumn,
  type BtsSortDirection,
} from "@/app/components/bts/BTSCard";

import {
  useGetAllBtsQuery,
  useGetMyBtsQuery,
  useGetSubmittedBtsQuery,
  useSubmitBtsMutation,
  type BtsRecord,
} from "@/app/services/bts-api";

import { useLazyGetRandomMotivationalPhraseQuery } from "@/app/services/motivationalPhrases-api";

export default function BtsPage() {
  const router = useRouter();
  const darkMode = useSavedTheme();
  const { user, isLoading: isAuthLoading } = useAuth();

  const [submitBts, { isLoading: isArchiving }] = useSubmitBtsMutation();

  const isViewer = user?.isViewer === true;
  const isAdmin = user?.isAdmin === true;

  // =========================================================
  // MOTIVATIONAL PHRASE
  // =========================================================

  const [
    getRandomPhrase,
    { data: phraseResponse, isFetching: isPhraseLoading },
  ] = useLazyGetRandomMotivationalPhraseQuery();

  useEffect(() => {
    if (!isAuthLoading && user) {
      getRandomPhrase();
    }
  }, [isAuthLoading, user, getRandomPhrase]);

  const motivationalPhrase = phraseResponse?.data?.Phrase;

  // =========================================================
  // THEME
  // =========================================================

  const pageTheme = darkMode
    ? "bg-[#1F1D1A] text-[#E6E0D3]"
    : "bg-[#FFFDF8] text-[#4A4A4A]";

  const cardTheme = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
    : "border-[#E6DCC6] bg-white text-[#4A4A4A]";

  const primaryButton =
    "bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]";

  const errorColor = darkMode
    ? "text-[#FF7A7A]"
    : "text-[#C62F2F]";

  // =========================================================
  // FILTER
  // =========================================================

  const [selectedFilter, setSelectedFilter] =
    useState<"all" | "mine">("mine");

  // Viewers only receive submitted BTS records.
  const activeFilter: "all" | "mine" = isViewer
    ? "all"
    : selectedFilter;

  // =========================================================
  // SEARCH
  // =========================================================

  const [searchText, setSearchText] = useState("");
  const debouncedSearch = useDebounce(searchText, 500);

  // =========================================================
  // DATE FILTER
  // =========================================================
  
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  // =========================================================
  // SORT
  // =========================================================

  const [sortBy, setSortBy] = useState<BtsSortColumn>("TDate");
  const [sortOrder, setSortOrder] = useState<BtsSortDirection>("desc");

  // =========================================================
  // PAGINATION
  // =========================================================

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = isViewer ? 20 : 10;

  // =========================================================
  // QUERY PARAMS
  // =========================================================

  const btsQueryParams = {
    page: currentPage,
    limit: itemsPerPage,
    search: debouncedSearch,
    dateFrom: dateFrom || undefined,
    dateTo: dateTo || undefined,
    sortBy,
    sortOrder,
  };

  // =========================================================
  // GET ALL BTS (ADMIN)
  // =========================================================

  const allQuery = useGetAllBtsQuery(btsQueryParams, {
    skip:
      isAuthLoading ||
      !user ||
      isViewer ||
      activeFilter !== "all",
  });

  // =========================================================
  // GET MY BTS (EMPLOYEE / ADMIN)
  // =========================================================

  const myQuery = useGetMyBtsQuery(btsQueryParams, {
    skip:
      isAuthLoading ||
      !user ||
      isViewer ||
      activeFilter !== "mine",
  });

  // =========================================================
  // GET SUBMITTED BTS (VIEWER)
  // =========================================================

  const submittedQuery = useGetSubmittedBtsQuery(btsQueryParams, {
    skip: isAuthLoading || !user || !isViewer,
  });

  // =========================================================
  // ACTIVE QUERY
  // =========================================================

  const activeQuery = isViewer
    ? submittedQuery
    : activeFilter === "all"
      ? allQuery
      : myQuery;

  const records: BtsRecord[] = activeQuery.data?.data ?? [];
  const pagination = activeQuery.data?.pagination;

  const total = pagination?.total ?? records.length;
  const totalPages =
    pagination?.totalPages ??
    Math.max(1, Math.ceil(total / itemsPerPage));

  const hasNextPage = pagination?.hasNextPage ?? false;

  const hasPreviousPage = pagination?.hasPreviousPage ?? false;

  // =========================================================
  // ARCHIVE / SUBMIT SELECTED BTS RECORDS
  // =========================================================

  const handleArchiveSelected = async (codes: number[]) => {
    if (!codes.length || isArchiving) return;

    const results = await Promise.allSettled(
      codes.map((code) => submitBts(code).unwrap())
    );

    const succeeded = results.filter(
      (result) => result.status === "fulfilled"
    ).length;

    const failed = results.length - succeeded;

    if (succeeded > 0 && failed === 0) {
      toast.success(`تم إرسال وأرشفة ${succeeded} سجل BTS بنجاح`);
    } else if (succeeded > 0) {
      toast.success(`تم إرسال ${succeeded} سجل BTS`);
      toast.error(`تعذر إرسال ${failed} سجل BTS`);
    } else {
      toast.error("تعذر إرسال سجلات BTS المحددة");
    }

    // Refresh the active list after the mutations settle.
    await activeQuery.refetch();

    // Admin records may be visible in both lists.
    if (isAdmin) {
      await Promise.all([allQuery.refetch(), myQuery.refetch()]);
    }
  };

  // =========================================================
  // AUTH REDIRECT
  // =========================================================

  useEffect(() => {
    if (!isAuthLoading && !user) {
      router.replace("/sign-in");
    }
  }, [isAuthLoading, user, router]);

  // =========================================================
  // SEARCH
  // =========================================================

  const handleSearch = (value: string) => {
    setSearchText(value);
    setCurrentPage(1);
  };

  const handleDateFromChange = (value: string) => {
    setDateFrom(value);
    setCurrentPage(1);
  };

  const handleDateToChange = (value: string) => {
    setDateTo(value);
    setCurrentPage(1);
  };

  const handleClearDates = () => {
    setDateFrom("");
    setDateTo("");
    setCurrentPage(1);
  };

  // =========================================================
  // FILTER TABS
  // =========================================================

  const handleAllBts = () => {
    if (isViewer) return;
    setSelectedFilter("all");
    setCurrentPage(1);
  };

  const handleMyBts = () => {
    if (isViewer) return;
    setSelectedFilter("mine");
    setCurrentPage(1);
  };

  // =========================================================
  // SORT
  // =========================================================

  const handleSort = (column: BtsSortColumn) => {
    if (sortBy === column) {
      setSortOrder((current) =>
        current === "asc" ? "desc" : "asc"
      );
    } else {
      setSortBy(column);
      setSortOrder(column === "TDate" ? "desc" : "asc");
    }

    setCurrentPage(1);
  };

  // =========================================================
  // PAGE LOADING
  // =========================================================

  if (isAuthLoading || (activeQuery.isLoading && !activeQuery.data)) {
    return (
      <main
        dir="rtl"
        aria-label="جاري تحميل الصفحة"
        aria-busy="true"
        className={`h-fit min-h-0 w-full px-4 pt-7 pb-4 transition-colors duration-200 sm:px-6 lg:px-5 ${pageTheme}`}
      >
        <BTSHeader />

        <BtsCard
          isAdmin={isAdmin}
          isViewer={isViewer}
          isFetching
          records={[]}
          search=""
          dateFrom={dateFrom}
          dateTo={dateTo}
          activeFilter={activeFilter}
          sortBy={sortBy}
          sortOrder={sortOrder}
          total={0}
          page={1}
          limit={pagination?.limit ?? itemsPerPage}
          totalPages={totalPages}
          hasNextPage={hasNextPage}
          hasPreviousPage={hasPreviousPage}

          onSearchChange={() => {}}
          onDateFromChange={() => {}}
          onDateToChange={() => {}}
          onSort={handleSort}
          onPageChange={() => {}}
          onClearDates={() => {}}
          onFilterChange={() => {}}
          onAdd={() => router.push("/bts/add")}
          onArchiveSelected={() => {}}
          isArchiving={false}
          onView={() => {}}
          
          isPageLoading
          
        />

        <MotivationalPhrase
          darkMode={darkMode}
          isLoading={false}
          phrase="ما نحفظه اليوم، يصبح نورًا يهتدي به الغد"
        />
      </main>
    );
  }

  if (!user) return null;

  // =========================================================
  // ERROR SCREEN
  // =========================================================

  if (activeQuery.isError) {
    return (
      <main
        dir="rtl"
        className={`min-h-screen w-full px-4 pt-7 pb-4 transition-colors duration-200 sm:px-6 lg:px-5 ${pageTheme}`}
      >
        <BTSHeader />

        <div
          className={`mt-6 flex min-h-75 flex-col items-center justify-center gap-4 rounded-2xl border transition-colors ${cardTheme}`}
        >
          <p className={`text-sm ${errorColor}`}>
            حدث خطأ أثناء تحميل سجلات كواليس التصوير
          </p>

          <button
            type="button"
            onClick={() => activeQuery.refetch()}
            className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${primaryButton}`}
          >
            إعادة المحاولة
          </button>
        </div>
      </main>
    );
  }

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <main
      dir="rtl"
      className={`h-fit min-h-0 w-full max-w-none px-4 pt-7 pb-4 transition-colors duration-200 sm:px-6 lg:px-5 ${pageTheme}`}
    >
      <BTSHeader />

      <BtsCard

        isAdmin={isAdmin}
        isViewer={isViewer}
        isFetching={activeQuery.isFetching && !activeQuery.isLoading}
        records={records}
        search={searchText}
        dateFrom={dateFrom}
        dateTo={dateTo}
        activeFilter={activeFilter}
        sortBy={sortBy}
        sortOrder={sortOrder}
        total={total}
        page={pagination?.page ?? currentPage}
        limit={pagination?.limit ?? itemsPerPage}
        totalPages={totalPages}
        hasNextPage={hasNextPage}
        hasPreviousPage={hasPreviousPage}
        onSearchChange={handleSearch}
        onDateFromChange={handleDateFromChange}
        onDateToChange={handleDateToChange}
        onSort={handleSort}
        onPageChange={setCurrentPage}
        onClearDates={handleClearDates}
        onFilterChange={(filter) => {
          if (filter === "all") {
            handleAllBts();
          } else {
            handleMyBts();
          }
        }}
        onAdd={() => router.push("/bts/add")}
        onArchiveSelected={handleArchiveSelected}
        isArchiving={isArchiving}
        onView={(record) => router.push(`/bts/edit/${record.Code}`)}
      />

      <MotivationalPhrase
        darkMode={darkMode}
        isLoading={isPhraseLoading}
        phrase={motivationalPhrase}
      />
    </main>
  );
}

function MotivationalPhrase({
  darkMode,
  isLoading,
  phrase,
}: {
  darkMode: boolean;
  isLoading: boolean;
  phrase?: string;
}) {
  return (
    <section
      className={`group relative mt-8 overflow-hidden rounded-3xl border px-6 py-9 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-10 sm:py-12 ${
        darkMode
          ? "border-[#66502D] bg-[linear-gradient(135deg,#29251F_0%,#383025_50%,#30271D_100%)] hover:shadow-black/30"
          : "border-[#EAD8AE] bg-[linear-gradient(135deg,#FFF1D1_0%,#FFF9EA_48%,#F6E7C8_100%)] hover:shadow-[#B86E00]/10"
      }`}
    >
      <div
        className={`pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full blur-3xl ${
          darkMode ? "bg-[#F7B83E]/10" : "bg-[#F7B83E]/20"
        }`}
      />
      <div
        className={`pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full blur-3xl ${
          darkMode ? "bg-[#E8890C]/10" : "bg-[#E8890C]/15"
        }`}
      />
      <div
        className={`pointer-events-none absolute -left-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${
          darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10"
        }`}
      />
      <div
        className={`pointer-events-none absolute -right-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${
          darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10"
        }`}
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <blockquote
          className={`my-0 max-w-3xl text-center text-lg font-extrabold leading-loose sm:text-xl lg:text-2xl ${
            darkMode ? "text-[#FAF6EC]" : "text-[#403526]"
          }`}
          aria-live="polite"
          aria-busy={isLoading}
        >
          {isLoading
            ? "جاري تحميل رسالتك التحفيزية..."
            : phrase || "ما نحفظه اليوم، يصبح نورًا يهتدي به الغد"}
        </blockquote>

        <div className="mt-5 flex items-center gap-3">
          <span
            className={`h-px w-12 ${
              darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30"
            }`}
          />
          <span
            className={`h-2 w-2 rotate-45 ${
              darkMode ? "bg-[#F7B83E]" : "bg-[#C77A00]"
            }`}
          />
          <span
            className={`h-px w-12 ${
              darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30"
            }`}
          />
        </div>
      </div>
    </section>
  );
}
