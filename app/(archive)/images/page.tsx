/* eslint-disable @typescript-eslint/no-explicit-any */
 "use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useAuth } from "@/app/context/AuthContext";
import { useDebounce } from "@/app/hooks/useDebounce";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import { useLazyGetRandomMotivationalPhraseQuery } from "@/app/services/motivationalPhrases-api";



import type { ImageSortColumn } from "@/app/services/images-api";

import {
  useGetAllImagesQuery,
  useGetMyImagesQuery,
  useGetViewerImagesQuery,
  useSubmitImageMutation,
} from "@/app/services/images-api";
import ImagesCard, { ImageColumnSearch, ImageItem } from "@/app/components/images/ImageCard";
import ImagesHeader from "@/app/components/images/ImageHeader";

type SortDirection = "asc" | "desc";

const emptyColumnSearch: ImageColumnSearch = {
  productName: "",
  displayedName: "",
  item: "",
  itemType: "",
  sector: "",
  event: "",
  eventType: "",
  production1: "",
  production2: "",
  productionLine: "",
  contentType: "",
  remarks: "",
  itemSerial: "",
  employee: "",
  date: "",
  content5: "",
};

export default function ImagesPage() {
  const router = useRouter();
  const darkMode = useSavedTheme();
  const { user, isLoading: isAuthLoading } = useAuth();

  const isViewer = user?.isViewer === true;
  const isAdmin = user?.isAdmin === true;
  const [submitImage, { isLoading: isArchiving }] = useSubmitImageMutation();

  // =========================================================
  // MOTIVATIONAL PHRASE
  // =========================================================

  const [
    getRandomPhrase,
    { data: phraseResponse, isFetching: isPhraseLoading },
  ] = useLazyGetRandomMotivationalPhraseQuery();

  useEffect(() => {
    if (!isAuthLoading && user) {
      void getRandomPhrase();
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

  // =========================================================
  // ACTIVE FILTER
  // =========================================================

  const [activeFilter, setActiveFilter] = useState<"all" | "mine">("mine");

  const currentFilter: "all" | "mine" = isViewer ? "all" : activeFilter;

  // =========================================================
  // GENERAL SEARCH + DATE FILTER
  // =========================================================

  const [searchText, setSearchText] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  // =========================================================
  // COLUMN SEARCH
  // =========================================================

  const [columnSearch, setColumnSearch] =
    useState<ImageColumnSearch>(emptyColumnSearch);

  const debouncedSearch = useDebounce(searchText, 500);
  const debouncedColumnSearch = useDebounce(columnSearch, 500);

  // =========================================================
  // SORT + PAGINATION
  // =========================================================

  const [sortBy, setSortBy] = useState<ImageSortColumn>("TDate");
  const [sortOrder, setSortOrder] = useState<SortDirection>("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = isViewer ? 20 : 10;

  // =========================================================
  // QUERY PARAMETERS
  // The API applies filtering and sorting before pagination.
  // =========================================================

  const queryParams = {
    page: currentPage,
    limit: itemsPerPage,
    search: debouncedSearch,
    dateFrom,
    dateTo,
    sortBy,
    sortOrder,

    productNameSearch: debouncedColumnSearch.productName,
    displayedNameSearch: debouncedColumnSearch.displayedName,
    itemSearch: debouncedColumnSearch.item,
    itemTypeSearch: debouncedColumnSearch.itemType,
    sectorSearch: debouncedColumnSearch.sector,
    eventSearch: debouncedColumnSearch.event,
    eventTypeSearch: debouncedColumnSearch.eventType,
    production1Search: debouncedColumnSearch.production1,
    production2Search: debouncedColumnSearch.production2,
    productionLineSearch: debouncedColumnSearch.productionLine,
    contentTypeSearch: debouncedColumnSearch.contentType,
    remarksSearch: debouncedColumnSearch.remarks,
    itemSerialSearch: debouncedColumnSearch.itemSerial,
    employeeSearch: debouncedColumnSearch.employee,
    dateSearch: debouncedColumnSearch.date,
    content5Search: debouncedColumnSearch.content5,
  };

  // =========================================================
  // GET ALL DRAFT IMAGES
  // =========================================================

  const {
    data: allImagesData,
    isLoading: isLoadingAll,
    isFetching: isFetchingAll,
    isError: isAllError,
    refetch: refetchAll,
  } = useGetAllImagesQuery(queryParams, {
    skip: isViewer || currentFilter !== "all",
  });

  // =========================================================
  // GET MY DRAFT IMAGES
  // =========================================================

  const {
    data: myImagesData,
    isLoading: isLoadingMy,
    isFetching: isFetchingMy,
    isError: isMyError,
    refetch: refetchMy,
  } = useGetMyImagesQuery(queryParams, {
    skip: isViewer || currentFilter !== "mine",
  });

  // =========================================================
  // GET VIEWER IMAGES (SUBMITTED ONLY)
  // =========================================================

  const {
    data: viewerImagesData,
    isLoading: isLoadingViewer,
    isFetching: isFetchingViewer,
    isError: isViewerImagesError,
    refetch: refetchViewer,
  } = useGetViewerImagesQuery(queryParams, {
    skip: isAuthLoading || !user || !isViewer,
  });

  // =========================================================
  // API DATA
  // =========================================================

  const allImages: ImageItem[] = allImagesData?.data ?? [];
  const myImages: ImageItem[] = myImagesData?.data ?? [];
  const viewerImages: ImageItem[] = viewerImagesData?.data ?? [];

  const displayedImages = isViewer
    ? viewerImages
    : currentFilter === "all"
      ? allImages
      : myImages;

  const activeData = isViewer
    ? viewerImagesData
    : currentFilter === "all"
      ? allImagesData
      : myImagesData;

  const pagination = activeData?.pagination;
  const totalItems = pagination?.total ?? 0;
  const totalPages = pagination?.totalPages ??
    Math.ceil(totalItems / (pagination?.limit ?? itemsPerPage));
  const hasNextPage = pagination?.hasNextPage ?? currentPage < totalPages;
  const hasPreviousPage = pagination?.hasPreviousPage ?? currentPage > 1;

  // =========================================================
  // LOADING + ERROR
  // =========================================================

  const isLoading =
    isAuthLoading ||
    (isViewer
      ? isLoadingViewer
      : currentFilter === "all"
        ? isLoadingAll
        : isLoadingMy);

  const isFetching = isViewer
    ? isFetchingViewer
    : currentFilter === "all"
      ? isFetchingAll
      : isFetchingMy;

  const hasError = isViewer
    ? isViewerImagesError
    : currentFilter === "all"
      ? isAllError
      : isMyError;

  // =========================================================
  // FILTER HANDLERS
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

  const handleColumnSearchChange = (
    column: keyof ImageColumnSearch,
    value: string
  ) => {
    setColumnSearch((previous: any) => ({ ...previous, [column]: value }));
    setCurrentPage(1);
  };

  const handleSort = (column: ImageSortColumn) => {
    if (sortBy === column) {
      setSortOrder((previous) => previous === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
    setCurrentPage(1);
  };

  const handleClear = () => {
    setSearchText("");
    setDateFrom("");
    setDateTo("");
    setColumnSearch(emptyColumnSearch);
    setSortBy("TDate");
    setSortOrder("desc");
    setCurrentPage(1);
  };

  const handleAllImages = () => {
    setActiveFilter("all");
    setCurrentPage(1);
  };

  const handleMyImages = () => {
    if (isViewer) return;
    setActiveFilter("mine");
    setCurrentPage(1);
  };

  // =========================================================
  // SUBMIT / ARCHIVE SELECTED IMAGES
  // =========================================================

  const handleArchiveSelected = async (codes: number[]) => {
    if (!codes.length || isArchiving) return;

    const results = await Promise.allSettled(
      codes.map((code) => submitImage(code).unwrap())
    );

    const succeeded = results.filter(
      (result) => result.status === "fulfilled"
    ).length;
    const failed = results.length - succeeded;

    if (succeeded > 0 && failed === 0) {
      toast.success(`تمت أرشفة ${succeeded} صورة بنجاح`);
    } else if (succeeded > 0) {
      toast.success(`تمت أرشفة ${succeeded} صورة`);
      toast.error(`تعذرت أرشفة ${failed} صورة. تحقق من حالة السجلات والصلاحيات.`);
    } else {
      toast.error("تعذر أرشفة الصور المحددة. تحقق من حالة السجلات والصلاحيات.");
    }

    if (isViewer) {
      refetchViewer();
    } else if (currentFilter === "all") {
      refetchAll();
    } else {
      refetchMy();
    }
  };

  // =========================================================
  // ERROR SCREEN
  // =========================================================

  if (hasError) {
    return (
      <main
        dir="rtl"
        className={`h-fit min-h-0 w-full max-w-none px-4 pt-7 pb-4 transition-colors duration-200 sm:px-6 lg:px-5 ${pageTheme}`}
      >
        <ImagesHeader />

        <div
          className={`mt-4 flex min-h-75 flex-col items-center justify-center gap-4 rounded-2xl border p-6 ${cardTheme}`}
        >
          <div className={darkMode ? "text-sm text-[#FF7A7A]" : "text-sm text-[#C62F2F]"}>
            حدث خطأ أثناء تحميل الصور
          </div>

          <button
            type="button"
            onClick={() => {
              if (isViewer) refetchViewer();
              else if (currentFilter === "all") refetchAll();
              else refetchMy();
            }}
            className="rounded-xl bg-[#F7B83E] px-5 py-2.5 text-sm font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F]"
          >
            إعادة المحاولة
          </button>
        </div>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className={`h-fit min-h-0 w-full max-w-none flex-none px-4 pt-7 pb-4 transition-colors duration-200 sm:px-6 lg:px-5 ${pageTheme}`}
    >
      <ImagesHeader />

      <ImagesCard
        isViewer={isViewer}
        isAdmin={isAdmin}
        isFetching={isFetching}
        isPageLoading={isLoading}
        isArchiving={isArchiving}
        onArchiveSelected={handleArchiveSelected}
        images={displayedImages}
        search={searchText}
        dateFrom={dateFrom}
        dateTo={dateTo}
        activeFilter={currentFilter}
        sortBy={sortBy}
        sortOrder={sortOrder}
        total={totalItems}
        page={pagination?.page ?? currentPage}
        limit={pagination?.limit ?? itemsPerPage}
        totalPages={totalPages}
        hasNextPage={hasNextPage}
        hasPreviousPage={hasPreviousPage}
        columnSearch={columnSearch}
        onSearchChange={handleSearch}
        onDateFromChange={handleDateFromChange}
        onDateToChange={handleDateToChange}
        onColumnSearchChange={handleColumnSearchChange}
        onSort={handleSort}
        onPageChange={setCurrentPage}
        onClear={handleClear}
        onAllImages={handleAllImages}
        onMyImages={handleMyImages}
        onAddImage={() => router.push("/images/add")}
        onView={(image: { Code: any; }) => router.push(`/images/edit/${image.Code}`)}
      />

      <section
        className={`group relative mt-8 overflow-hidden rounded-3xl border px-6 py-9 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-10 sm:py-12 ${
          darkMode
            ? "border-[#66502D] bg-[linear-gradient(135deg,#29251F_0%,#383025_50%,#30271D_100%)] hover:shadow-[#000000]/30"
            : "border-[#EAD8AE] bg-[linear-gradient(135deg,#FFF1D1_0%,#FFF9EA_48%,#F6E7C8_100%)] hover:shadow-[#B86E00]/10"
        }`}
      >
        <div className={`pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full blur-3xl ${darkMode ? "bg-[#F7B83E]/10" : "bg-[#F7B83E]/20"}`} />
        <div className={`pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full blur-3xl ${darkMode ? "bg-[#E8890C]/10" : "bg-[#E8890C]/15"}`} />
        <div className={`pointer-events-none absolute -left-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10"}`} />
        <div className={`pointer-events-none absolute -right-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10"}`} />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
          <blockquote
            className={`my-0 max-w-3xl text-center text-lg font-extrabold leading-loose sm:text-xl lg:text-2xl ${darkMode ? "text-[#FAF6EC]" : "text-[#403526]"}`}
            aria-live="polite"
          >
            {isPhraseLoading
              ? "جاري تحميل رسالتك التحفيزية..."
              : motivationalPhrase || "ما نحفظه اليوم، يصبح نورًا يهتدي به الغد"}
          </blockquote>

          <div className="mt-5 flex items-center gap-3">
            <span className={`h-px w-12 ${darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30"}`} />
            <span className={`h-2 w-2 rotate-45 ${darkMode ? "bg-[#F7B83E]" : "bg-[#C77A00]"}`} />
            <span className={`h-px w-12 ${darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30"}`} />
          </div>
        </div>
      </section>
    </main>
  );
}
