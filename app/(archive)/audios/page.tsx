"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/app/context/AuthContext";
import { useDebounce } from "@/app/hooks/useDebounce";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import { useLazyGetRandomMotivationalPhraseQuery } from "@/app/services/motivationalPhrases-api";

import AudioHeader from "@/app/components/audios/AudioHeader";
import AudiosCard from "@/app/components/audios/AudioCard";

import type {
  AudioColumnSearch,
  SortColumn,
  SortDirection,
} from "@/app/interface/audio";

import {
  useGetAllAudiosQuery,
  useGetMyAudiosQuery,
  useGetViewerAudiosQuery,
  useSubmitAudioMutation,
} from "@/app/services/audios-api";
import { toast } from "sonner";

export default function AudiosPage() {
  const router = useRouter();
  const darkMode = useSavedTheme();

  const { user, isLoading: isAuthLoading } = useAuth();

  const isViewer = user?.isViewer === true;
  const isAdmin = user?.isAdmin === true;
  const [submitAudio, { isLoading: isArchiving }] = useSubmitAudioMutation();

  // =========================================================
  // MOTIVATIONAL PHRASE
  // =========================================================

  const [
    getRandomPhrase,
    {
      data: phraseResponse,
      isFetching: isPhraseLoading,
    },
  ] = useLazyGetRandomMotivationalPhraseQuery();

  // Get a random phrase when the page mounts
  useEffect(() => {
    if (!isAuthLoading && user) {
      getRandomPhrase();
    }
  }, [isAuthLoading, user, getRandomPhrase]);

  const motivationalPhrase =
    phraseResponse?.data?.Phrase;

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

  const [activeFilter, setActiveFilter] =
    useState<"all" | "mine">("mine");

  // Viewers always see all audios.
  const currentFilter: "all" | "mine" = isViewer
    ? "all"
    : activeFilter;

  // =========================================================
  // GENERAL SEARCH
  // =========================================================

  const [searchText, setSearchText] = useState("");

  // =========================================================
  // DATE FILTER
  // =========================================================

  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  // =========================================================
  // COLUMN SEARCH
  // =========================================================
  const [columnSearch, setColumnSearch] =
  useState<AudioColumnSearch>({
    productName: "",
    item: "",
    itemType: "",
    sector: "",
    event: "",
    eventType: "",
    speaker: "",
    sermon: "",
    production1: "",
    production2: "",
    productionLine: "",
    contentType: "",
    content1: "",
    channel: "",
    remarks: "",
    itemSerial: "",
    employee: "",
    date: "",
    youtubeLink: "",
    facebookLink: "",
    instagramLink: "",
    soundcloudLink: "",
    contentWriter: "",
  });

  // =========================================================
  // DEBOUNCE
  // =========================================================

  const debouncedSearch = useDebounce(searchText, 500);

  const debouncedColumnSearch = useDebounce(
    columnSearch,
    500
  );

  // =========================================================
  // SORT
  // =========================================================

  const [sortBy, setSortBy] = useState<SortColumn>("TDate");

  const [sortOrder, setSortOrder] = useState<SortDirection>("desc");

  // =========================================================
  // PAGINATION
  // =========================================================

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = isViewer ? 20 : 10;

  // =========================================================
  // QUERY PARAMETERS
  // =========================================================

  // All search and sort values are sent to RTK Query.
  // The backend applies WHERE + ORDER BY before pagination.
  // =========================================================
// QUERY PARAMETERS
// =========================================================

// All search and sort values are sent to RTK Query.
// The backend applies WHERE + ORDER BY before pagination.
const queryParams = {
  page: currentPage,
  limit: itemsPerPage,
  search: debouncedSearch,
  dateFrom,
  dateTo,
  sortBy,
  sortOrder,

  // Column-specific server-side search
  productNameSearch: debouncedColumnSearch.productName,
  itemSearch: debouncedColumnSearch.item,
  itemTypeSearch: debouncedColumnSearch.itemType,
  sectorSearch: debouncedColumnSearch.sector,
  eventSearch: debouncedColumnSearch.event,
  eventTypeSearch: debouncedColumnSearch.eventType,
  speakerSearch: debouncedColumnSearch.speaker,
  sermonSearch: debouncedColumnSearch.sermon,
  production1Search: debouncedColumnSearch.production1,
  production2Search: debouncedColumnSearch.production2,
  productionLineSearch: debouncedColumnSearch.productionLine,
  contentTypeSearch: debouncedColumnSearch.contentType,
  content1Search: debouncedColumnSearch.content1,
  channelSearch: debouncedColumnSearch.channel,
  remarksSearch: debouncedColumnSearch.remarks,
  itemSerialSearch: debouncedColumnSearch.itemSerial,
  employeeSearch: debouncedColumnSearch.employee,
  dateSearch: debouncedColumnSearch.date,
  youtubeLinkSearch: debouncedColumnSearch.youtubeLink,
  facebookLinkSearch: debouncedColumnSearch.facebookLink,
  instagramLinkSearch: debouncedColumnSearch.instagramLink,
  soundcloudLinkSearch: debouncedColumnSearch.soundcloudLink,
  contentWriterSearch: debouncedColumnSearch.contentWriter,
};

  // =========================================================
  // GET ALL AUDIOS
  // =========================================================

  const {
    data: allAudiosData,
    isLoading: isLoadingAll,
    isFetching: isFetchingAll,
    isError: isAllError,
    refetch: refetchAll,
  } = useGetAllAudiosQuery(queryParams, {
    skip: isViewer || currentFilter !== "all",
  });

  // =========================================================
  // GET MY AUDIOS
  // =========================================================

  const {
    data: myAudiosData,
    isLoading: isLoadingMy,
    isFetching: isFetchingMy,
    isError: isMyError,
    refetch: refetchMy,
  } = useGetMyAudiosQuery(queryParams, {
    skip: isViewer || currentFilter !== "mine",
  });

  // =========================================================
  // GET VIEWER AUDIOS (SUBMITTED ONLY)
  // =========================================================
  
    const {
      data: viewerAudiosData,
      isLoading: isLoadingViewer,
      isFetching: isFetchingViewer,
      isError: isViewerAudiosError,
      refetch: refetchViewer,
    } = useGetViewerAudiosQuery(queryParams, {
      skip: isAuthLoading || !user || !isViewer,
    });

  // =========================================================
  // API DATA
  // =========================================================

  const allAudios = allAudiosData?.data ?? [];
  const myAudios = myAudiosData?.data ?? [];
  const viewerAudios = viewerAudiosData?.data ?? [];

  // =========================================================
  // DISPLAYED AUDIOS
  // =========================================================

  const displayedAudios = isViewer
    ? viewerAudios
    : currentFilter === "all"
      ? allAudios
      : myAudios;

  // =========================================================
  // ACTIVE API DATA
  // =========================================================

  const activeData = isViewer
    ? viewerAudiosData
    : currentFilter === "all"
      ? allAudiosData
      : myAudiosData;

  // =========================================================
  // PAGINATION DATA
  // =========================================================

  const pagination = activeData?.pagination;

  const totalItems = pagination?.total ?? 0;

  const totalPages = Math.ceil(
    totalItems / (pagination?.limit ?? itemsPerPage)
  );

  const hasNextPage =
    pagination?.hasNextPage ?? false;

  const hasPreviousPage =
    pagination?.hasPreviousPage ?? false;

  // =========================================================
  // LOADING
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

  // =========================================================
  // ERROR
  // =========================================================

  const hasError = isViewer
    ? isViewerAudiosError
    : currentFilter === "all"
      ? isAllError
      : isMyError;

  // =========================================================
  // SEARCH
  // =========================================================

  const handleSearch = (value: string) => {
    setSearchText(value);
    setCurrentPage(1);
  };

  // =========================================================
  // DATE FROM
  // =========================================================

  const handleDateFromChange = (value: string) => {
    setDateFrom(value);
    setCurrentPage(1);
  };

  // =========================================================
  // DATE TO
  // =========================================================

  const handleDateToChange = (value: string) => {
    setDateTo(value);
    setCurrentPage(1);
  };

  // =========================================================
  // COLUMN SEARCH
  // =========================================================

  const handleColumnSearchChange = (
    column: keyof AudioColumnSearch,
    value: string
  ) => {
    setColumnSearch((prev) => ({
      ...prev,
      [column]: value,
    }));

    setCurrentPage(1);
  };

  // =========================================================
  // SORT
  // =========================================================

  const handleSort = (column: SortColumn) => {
    if (sortBy === column) {
      setSortOrder((prev) =>
        prev === "asc" ? "desc" : "asc"
      );
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }

    setCurrentPage(1);
  };

  // =========================================================
  // CLEAR FILTERS
  // =========================================================

  const handleClear = () => {
    setSearchText("");
    setDateFrom("");
    setDateTo("");

    setColumnSearch({
      productName: "",
      item: "",
      itemType: "",
      sector: "",
      event: "",
      eventType: "",
      speaker: "",
      sermon: "",
      production1: "",
      production2: "",
      productionLine: "",
      contentType: "",
      content1: "",
      channel: "",
      remarks: "",
      itemSerial: "",
      employee: "",
      date: "",
      youtubeLink: "",
      facebookLink: "",
      instagramLink: "",
      soundcloudLink: "",
      contentWriter: "",
    });

    setSortBy("TDate");
    setSortOrder("desc");
    setCurrentPage(1);
  };

  // =========================================================
  // ALL AUDIOS
  // =========================================================

  const handleAllAudios = () => {
    setActiveFilter("all");
    setCurrentPage(1);
  };

  // =========================================================
  // MY AUDIOS
  // =========================================================

  const handleMyAudios = () => {
    if (isViewer) return;

    setActiveFilter("mine");
    setCurrentPage(1);
  };

  // =========================================================
  // ARCHIVE SELECTED AUDIOS
  // submitAudio is the existing audio archive/submit flow.
  // =========================================================

  const handleArchiveSelected = async (codes: number[]) => {

    const results = await Promise.allSettled(
        codes.map((code) => submitAudio(code).unwrap())
    );

    const succeeded = results.filter((result) => result.status === "fulfilled").length;
    const failed = results.length - succeeded;
  
      if (succeeded > 0 && failed === 0) {
        toast.success(`تمت أرشفة ${succeeded} فيديو بنجاح`);
      } else if (succeeded > 0) {
        toast.success(`تمت أرشفة ${succeeded} فيديو`);
        toast.error(`تعذر أرشفة ${failed} فيديو. قد تكون بعض السجلات غير مسودة أو لا تملك صلاحية إرسالها.`);
      } else {
        toast.error("تعذر أرشفة الفيديوهات المحددة. تأكد من حالة السجلات والصلاحيات.");
      }
  
      if (isViewer) {
        refetchViewer();
      } else if (activeFilter === "all") {
        refetchAll();
      } else {
        refetchMy();
      }
    // await Promise.all(codes.map((code) => submitAudio(code).unwrap()));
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
        <AudioHeader />

        <div
          className={`mt-4 flex min-h-75 flex-col items-center justify-center gap-4 rounded-2xl border p-6 ${cardTheme}`}
        >
          <div
            className={`text-sm ${
              darkMode ? "text-[#FF7A7A]" : "text-[#C62F2F]"
            }`}
          >
            حدث خطأ أثناء تحميل الملفات الصوتية
          </div>

          <button
            type="button"
            onClick={() => {
              if (isViewer) {
                refetchViewer();
              } else if (currentFilter === "all") {
                refetchAll();
              } else {
                refetchMy();
              }
            }}
            className="rounded-xl bg-[#F7B83E] px-5 py-2.5 text-sm font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F]"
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
      className={`h-fit min-h-0 w-full max-w-none flex-none px-4 pt-7 pb-4 transition-colors duration-200 sm:px-6 lg:px-5 ${pageTheme}`}
    >
      <AudioHeader />

        <AudiosCard
          isViewer={isViewer}
          isAdmin={isAdmin}
          isFetching={isFetching}
          isPageLoading={isLoading}
          isArchiving={isArchiving}
          onArchiveSelected={handleArchiveSelected}
          audios={displayedAudios}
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
          onAllAudios={handleAllAudios}
          onMyAudios={handleMyAudios}
          onAddAudio={() => router.push("/audios/add")}
          onView={(audio) => router.push(`/audios/edit/${audio.Code}`)}
        />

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
    </main>
  );
}


