"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import VideoHeader from "@/app/components/videos/VideoHeader";

import {
  useGetAllVideosQuery,
  useGetMyVideosQuery,
} from "@/app/services/videos-api";



import VideosCard, {
  SortColumn,
  SortDirection,
  VideoColumnSearch,
} from "./new/VideosCard";

import { useAuth } from "@/app/context/AuthContext";
import { useDebounce } from "@/app/hooks/useDebounce";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import { Quote } from "lucide-react";
import { useLazyGetRandomMotivationalPhraseQuery } from "@/app/services/motivationalPhrases-api";

export default function VideosPage() {
  const router = useRouter();
  const darkMode = useSavedTheme();

  const { user, isLoading: isAuthLoading } = useAuth();

  const isViewer = user?.isViewer === true;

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
  // OFFICIAL SHAMS ELBER COLOR SYSTEM
  // =========================================================

  const pageTheme = darkMode
    ? "bg-[#1F1D1A] text-[#E6E0D3]"
    : "bg-[#FFFDF8] text-[#4A4A4A]";

  const cardTheme = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
    : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A]";

  const textHeading = darkMode
    ? "text-[#FAF6EC]"
    : "text-[#363636]";

  // const textBody = darkMode
  //   ? "text-[#E6E0D3]"
  //   : "text-[#4A4A4A]";

  // const textSecondary = darkMode
  //   ? "text-[#B8B0A0]"
  //   : "text-[#5E5A52]";

  const textMuted = darkMode
    ? "text-[#8F887A]"
    : "text-[#766F63]";

  const primaryButton =
    "bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]";

  const errorColor = darkMode
    ? "text-[#FF7A7A]"
    : "text-[#C62F2F]";

  // =========================================================
  // ACTIVE FILTER
  // =========================================================

  const [activeFilter, setActiveFilter] =
    useState<"all" | "mine">("all");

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
    useState<VideoColumnSearch>({
      itemName: "", item: "", sector: "", production1: "", production2: "",
      itemType: "", productionLine: "", translation: "",
      eventName: "", speaker: "", song: "", channel: "", productSerial: "",
      youtubeLink: "", facebookLink: "", instagramLink: "", content1: "",
    });

  // =========================================================
  // DEBOUNCED SEARCH
  // =========================================================

  const debouncedSearch = useDebounce(searchText, 500);

  const debouncedColumnSearch = useDebounce(
    columnSearch,
    500
  );

  // =========================================================
  // SORT
  // =========================================================

  const [sortBy, setSortBy] =
    useState<SortColumn>("ItemName");

  const [sortOrder, setSortOrder] =
    useState<SortDirection>("asc");

  // =========================================================
  // PAGINATION
  // =========================================================

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  // =========================================================
  // GET ALL VIDEOS
  // =========================================================

  const {
    data: allVideosData,
    isLoading: isLoadingAll,
    isFetching: isFetchingAll,
    isError: isAllError,
    refetch: refetchAll,
  } = useGetAllVideosQuery(
    {
      page: currentPage,
      limit: itemsPerPage,
      search: debouncedSearch,
      dateFrom,
      dateTo,
      sortBy,
      sortOrder,
      columnSearch: debouncedColumnSearch,
    },
    {
      skip: activeFilter !== "all",
    }
  );

  // =========================================================
  // GET MY VIDEOS
  // =========================================================

  const {
    data: myVideosData,
    isLoading: isLoadingMy,
    isFetching: isFetchingMy,
    isError: isMyError,
    refetch: refetchMy,
  } = useGetMyVideosQuery(
    {
      page: currentPage,
      limit: itemsPerPage,
      search: debouncedSearch,
      dateFrom,
      dateTo,
      sortBy,
      sortOrder,
      columnSearch: debouncedColumnSearch,
    },
    {
      skip: activeFilter !== "mine",
    }
  );

  // =========================================================
  // API DATA
  // =========================================================

  const allVideos = allVideosData?.data ?? [];
  const myVideos = myVideosData?.data ?? [];

  // =========================================================
  // DISPLAYED VIDEOS
  // =========================================================

  const displayedVideos =
    activeFilter === "all" ? allVideos : myVideos;

  // =========================================================
  // ACTIVE API DATA
  // =========================================================

  const activeData =
    activeFilter === "all" ? allVideosData : myVideosData;

  // =========================================================
  // PAGINATION DATA
  // =========================================================

  const pagination = activeData?.pagination;

  const totalItems = pagination?.total ?? 0;

  const totalPages = Math.ceil(
    totalItems / (pagination?.limit ?? itemsPerPage)
  );

  const hasNextPage = pagination?.hasNextPage ?? false;

  const hasPreviousPage =
    pagination?.hasPreviousPage ?? false;

  // =========================================================
  // LOADING
  // =========================================================

  const isLoading =
    activeFilter === "all" ? isLoadingAll : isLoadingMy;

  const isFetching =
    activeFilter === "all" ? isFetchingAll : isFetchingMy;

  // =========================================================
  // ERROR
  // =========================================================

  const hasError =
    activeFilter === "all" ? isAllError : isMyError;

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
    column: keyof VideoColumnSearch,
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
      itemName: "", item: "", sector: "", production1: "", production2: "",
      itemType: "", productionLine: "", translation: "",
      eventName: "", speaker: "", song: "", channel: "", productSerial: "",
      youtubeLink: "", facebookLink: "", instagramLink: "", content1: "",
    });

    setSortOrder("desc");
    setCurrentPage(1);
  };

  // =========================================================
  // ALL VIDEOS
  // =========================================================

  const handleAllVideos = () => {
    setActiveFilter("all");
    setCurrentPage(1);
  };

  // =========================================================
  // MY VIDEOS
  // =========================================================

  const handleMyVideos = () => {
    if (isViewer) return;

    setActiveFilter("mine");
    setCurrentPage(1);
  };

  // =========================================================
  // LOADING SCREEN
  // =========================================================

  if (isAuthLoading || isLoading) {
    return (
      <main
        dir="rtl"
        className={`
          mx-auto min-h-screen w-full
          px-5 py-17.5
          transition-colors duration-200
          max-[768px]:px-3 max-[768px]:py-8.75
          ${pageTheme}
        `}
      >
        <VideoHeader />

        <div
          className={`
            mt-6 flex min-h-75
            items-center justify-center
            rounded-2xl border
            transition-colors
            ${cardTheme}
          `}
        >
          <div className={`text-sm ${textMuted}`}>
            جاري تحميل الفيديوهات...
          </div>
        </div>
      </main>
    );
  }

  // =========================================================
  // ERROR SCREEN
  // =========================================================

  if (hasError) {
    return (
      <main
        dir="rtl"
        className={`
          mx-auto min-h-screen w-full
          px-5 py-17.5
          transition-colors duration-200
          max-[768px]:px-3 max-[768px]:py-8.75
          ${pageTheme}
        `}
      >
        <VideoHeader />

        <div
          className={`
            mt-6 flex min-h-75 flex-col
            items-center justify-center gap-4
            rounded-2xl border
            transition-colors
            ${cardTheme}
          `}
        >
          <div className={`text-sm ${errorColor}`}>
            حدث خطأ أثناء تحميل الفيديوهات
          </div>

          <button
            type="button"
            onClick={() => {
              if (activeFilter === "all") {
                refetchAll();
              } else {
                refetchMy();
              }
            }}
            className={`
              rounded-xl px-5 py-2.5
              text-sm font-semibold
              transition-colors
              ${primaryButton}
            `}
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
      className={`
        min-h-screen w-auto max-w-none
        px-4 py-7
        transition-colors duration-200
        sm:px-6 sm:py-9 lg:px-5
        ${pageTheme}
      `}
    >
      {/* =====================================================
          HEADER
      ===================================================== */}

      <VideoHeader />

      {/* =====================================================
          VIDEOS CARD
      ===================================================== */}

      <VideosCard
        isViewer={isViewer}
        videos={displayedVideos}
        search={searchText}
        dateFrom={dateFrom}
        dateTo={dateTo}
        activeFilter={activeFilter}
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
        onAllVideos={handleAllVideos}
        onMyVideos={handleMyVideos}
        onAddVideo={() => router.push("/videos/add")}
        onView={(video) =>
          router.push(`/videos/edit/${video.Code}`)
        }
      />

      {/* =====================================================
          FETCHING
      ===================================================== */}

      {isFetching && !isLoading && (
        <div
          className={`
            mt-3 text-center text-xs
            ${textMuted}
          `}
        >
          جاري تحديث النتائج...
        </div>
      )}

      {/* =====================================================
          MOTIVATIONAL PHRASE SECTION
      ===================================================== */}

      <section
        className={`
          relative mt-8 flex flex-col gap-4
          overflow-hidden rounded-3xl border
          p-5 shadow-sm transition duration-300
          hover:-translate-y-1 hover:shadow-lg
          sm:flex-row sm:items-center
          sm:justify-between sm:p-6
          ${
            darkMode
              ? "border-[#4A443B] bg-[#2E2A25] shadow-none hover:shadow-black/40"
              : "border-[#E6DCC6] bg-[linear-gradient(135deg,#FFF6E0_0%,#FFFDF8_100%)] hover:shadow-[#B86E00]/5"
          }
        `}
      >
        {/* Decorative Background */}
        <div
          className={`
            pointer-events-none absolute
            -bottom-12 -left-10
            h-40 w-40 rounded-full blur-2xl
            ${
              darkMode
                ? "bg-[#F7B83E]/6"
                : "bg-[#E8890C]/10"
            }
          `}
        />

        {/* Quote Content */}
        <div className="relative z-10 flex items-center gap-3">
          <div>
            <span
              className={`
                mb-5 grid h-10 w-10
                place-items-center rounded-xl shadow-sm
                ${
                  darkMode
                    ? "bg-[#E8890C]/15 text-[#F7B83E]"
                    : "bg-white/80 text-[#E8890C]"
                }
              `}
            >
              <Quote size={20} />
            </span>

            <blockquote
              className={`
                mt-2 text-base font-extrabold
                leading-7 sm:text-lg
                ${textHeading}
              `}
              aria-live="polite"
            >
              {isPhraseLoading
                ? "جاري تحميل رسالتك التحفيزية..."
                : motivationalPhrase ||
                  "«ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»"}
            </blockquote>
          </div>
        </div>
      </section>
            
    </main>
  );
}


// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// import VideoHeader from "@/app/components/videos/VideoHeader";

// import {
//   useGetAllVideosQuery,
//   useGetMyVideosQuery,
// } from "@/app/services/videos-api";



// import VideosCard, {
//   SortColumn,
//   SortDirection,
//   VideoColumnSearch,
// } from "./new/VideosCard";

// import { useAuth } from "@/app/context/AuthContext";
// import { useDebounce } from "@/app/hooks/useDebounce";
// import { useSavedTheme } from "@/app/components/Layout/navbar";
// import { Quote } from "lucide-react";
// import { useLazyGetRandomMotivationalPhraseQuery } from "@/app/services/motivationalPhrases-api";

// export default function VideosPage() {
//   const router = useRouter();
//   const darkMode = useSavedTheme();

//   const { user, isLoading: isAuthLoading } = useAuth();

//   const isViewer = user?.isViewer === true;

//   // =========================================================
//   // MOTIVATIONAL PHRASE
//   // =========================================================

//   const [
//     getRandomPhrase,
//     {
//       data: phraseResponse,
//       isFetching: isPhraseLoading,
//     },
//   ] = useLazyGetRandomMotivationalPhraseQuery();

//   // Get a random phrase when the page mounts
//   useEffect(() => {
//     if (!isAuthLoading && user) {
//       getRandomPhrase();
//     }
//   }, [isAuthLoading, user, getRandomPhrase]);

//   const motivationalPhrase =
//     phraseResponse?.data?.Phrase;

//   // =========================================================
//   // OFFICIAL SHAMS ELBER COLOR SYSTEM
//   // =========================================================

//   const pageTheme = darkMode
//     ? "bg-[#1F1D1A] text-[#E6E0D3]"
//     : "bg-[#FFFDF8] text-[#4A4A4A]";

//   const cardTheme = darkMode
//     ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
//     : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A]";

//   const textHeading = darkMode
//     ? "text-[#FAF6EC]"
//     : "text-[#363636]";

//   // const textBody = darkMode
//   //   ? "text-[#E6E0D3]"
//   //   : "text-[#4A4A4A]";

//   // const textSecondary = darkMode
//   //   ? "text-[#B8B0A0]"
//   //   : "text-[#5E5A52]";

//   const textMuted = darkMode
//     ? "text-[#8F887A]"
//     : "text-[#766F63]";

//   const primaryButton =
//     "bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]";

//   const errorColor = darkMode
//     ? "text-[#FF7A7A]"
//     : "text-[#C62F2F]";

//   // =========================================================
//   // ACTIVE FILTER
//   // =========================================================

//   const [activeFilter, setActiveFilter] =
//     useState<"all" | "mine">("all");

//   // =========================================================
//   // GENERAL SEARCH
//   // =========================================================

//   const [searchText, setSearchText] = useState("");

//   // =========================================================
//   // DATE FILTER
//   // =========================================================

//   const [dateFrom, setDateFrom] = useState("");
//   const [dateTo, setDateTo] = useState("");

//   // =========================================================
//   // COLUMN SEARCH
//   // =========================================================

//   const [columnSearch, setColumnSearch] =
//     useState<VideoColumnSearch>({
//       video: "",
//       item: "",
//       sector: "",
//       production: "",
//     });

//   // =========================================================
//   // DEBOUNCED SEARCH
//   // =========================================================

//   const debouncedSearch = useDebounce(searchText, 500);

//   const debouncedColumnSearch = useDebounce(
//     columnSearch,
//     500
//   );

//   // =========================================================
//   // SORT
//   // =========================================================

//   const [sortBy, setSortBy] =
//     useState<SortColumn>("ItemName");

//   const [sortOrder, setSortOrder] =
//     useState<SortDirection>("asc");

//   // =========================================================
//   // PAGINATION
//   // =========================================================

//   const [currentPage, setCurrentPage] = useState(1);

//   const itemsPerPage = 10;

//   // =========================================================
//   // GET ALL VIDEOS
//   // =========================================================

//   const {
//     data: allVideosData,
//     isLoading: isLoadingAll,
//     isFetching: isFetchingAll,
//     isError: isAllError,
//     refetch: refetchAll,
//   } = useGetAllVideosQuery(
//     {
//       page: currentPage,
//       limit: itemsPerPage,
//       search: debouncedSearch,
//       dateFrom,
//       dateTo,
//       sortOrder,
//       videoSearch: debouncedColumnSearch.video,
//       itemSearch: debouncedColumnSearch.item,
//       sectorSearch: debouncedColumnSearch.sector,
//       productionSearch: debouncedColumnSearch.production,
//     },
//     {
//       skip: activeFilter !== "all",
//     }
//   );

//   // =========================================================
//   // GET MY VIDEOS
//   // =========================================================

//   const {
//     data: myVideosData,
//     isLoading: isLoadingMy,
//     isFetching: isFetchingMy,
//     isError: isMyError,
//     refetch: refetchMy,
//   } = useGetMyVideosQuery(
//     {
//       page: currentPage,
//       limit: itemsPerPage,
//       search: debouncedSearch,
//       dateFrom,
//       dateTo,
//       sortOrder,
//       videoSearch: debouncedColumnSearch.video,
//       itemSearch: debouncedColumnSearch.item,
//       sectorSearch: debouncedColumnSearch.sector,
//       productionSearch: debouncedColumnSearch.production,
//     },
//     {
//       skip: activeFilter !== "mine",
//     }
//   );

//   // =========================================================
//   // API DATA
//   // =========================================================

//   const allVideos = allVideosData?.data ?? [];
//   const myVideos = myVideosData?.data ?? [];

//   // =========================================================
//   // DISPLAYED VIDEOS
//   // =========================================================

//   const displayedVideos =
//     activeFilter === "all" ? allVideos : myVideos;

//   // =========================================================
//   // ACTIVE API DATA
//   // =========================================================

//   const activeData =
//     activeFilter === "all" ? allVideosData : myVideosData;

//   // =========================================================
//   // PAGINATION DATA
//   // =========================================================

//   const pagination = activeData?.pagination;

//   const totalItems = pagination?.total ?? 0;

//   const totalPages = Math.ceil(
//     totalItems / (pagination?.limit ?? itemsPerPage)
//   );

//   const hasNextPage = pagination?.hasNextPage ?? false;

//   const hasPreviousPage =
//     pagination?.hasPreviousPage ?? false;

//   // =========================================================
//   // LOADING
//   // =========================================================

//   const isLoading =
//     activeFilter === "all" ? isLoadingAll : isLoadingMy;

//   const isFetching =
//     activeFilter === "all" ? isFetchingAll : isFetchingMy;

//   // =========================================================
//   // ERROR
//   // =========================================================

//   const hasError =
//     activeFilter === "all" ? isAllError : isMyError;

//   // =========================================================
//   // SEARCH
//   // =========================================================

//   const handleSearch = (value: string) => {
//     setSearchText(value);
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // DATE FROM
//   // =========================================================

//   const handleDateFromChange = (value: string) => {
//     setDateFrom(value);
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // DATE TO
//   // =========================================================

//   const handleDateToChange = (value: string) => {
//     setDateTo(value);
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // COLUMN SEARCH
//   // =========================================================

//   const handleColumnSearchChange = (
//     column: keyof VideoColumnSearch,
//     value: string
//   ) => {
//     setColumnSearch((prev) => ({
//       ...prev,
//       [column]: value,
//     }));

//     setCurrentPage(1);
//   };

//   // =========================================================
//   // SORT
//   // =========================================================

//   const handleSort = (column: SortColumn) => {
//     if (sortBy === column) {
//       setSortOrder((prev) =>
//         prev === "asc" ? "desc" : "asc"
//       );
//     } else {
//       setSortBy(column);
//       setSortOrder("asc");
//     }

//     setCurrentPage(1);
//   };

//   // =========================================================
//   // CLEAR FILTERS
//   // =========================================================

//   const handleClear = () => {
//     setSearchText("");
//     setDateFrom("");
//     setDateTo("");

//     setColumnSearch({
//       video: "",
//       item: "",
//       sector: "",
//       production: "",
//     });

//     setSortOrder("desc");
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // ALL VIDEOS
//   // =========================================================

//   const handleAllVideos = () => {
//     setActiveFilter("all");
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // MY VIDEOS
//   // =========================================================

//   const handleMyVideos = () => {
//     if (isViewer) return;

//     setActiveFilter("mine");
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // LOADING SCREEN
//   // =========================================================

//   if (isAuthLoading || isLoading) {
//     return (
//       <main
//         dir="rtl"
//         className={`
//           mx-auto min-h-screen w-full
//           px-5 py-17.5
//           transition-colors duration-200
//           max-[768px]:px-3 max-[768px]:py-8.75
//           ${pageTheme}
//         `}
//       >
//         <VideoHeader />

//         <div
//           className={`
//             mt-6 flex min-h-75
//             items-center justify-center
//             rounded-2xl border
//             transition-colors
//             ${cardTheme}
//           `}
//         >
//           <div className={`text-sm ${textMuted}`}>
//             جاري تحميل الفيديوهات...
//           </div>
//         </div>
//       </main>
//     );
//   }

//   // =========================================================
//   // ERROR SCREEN
//   // =========================================================

//   if (hasError) {
//     return (
//       <main
//         dir="rtl"
//         className={`
//           mx-auto min-h-screen w-full
//           px-5 py-17.5
//           transition-colors duration-200
//           max-[768px]:px-3 max-[768px]:py-8.75
//           ${pageTheme}
//         `}
//       >
//         <VideoHeader />

//         <div
//           className={`
//             mt-6 flex min-h-75 flex-col
//             items-center justify-center gap-4
//             rounded-2xl border
//             transition-colors
//             ${cardTheme}
//           `}
//         >
//           <div className={`text-sm ${errorColor}`}>
//             حدث خطأ أثناء تحميل الفيديوهات
//           </div>

//           <button
//             type="button"
//             onClick={() => {
//               if (activeFilter === "all") {
//                 refetchAll();
//               } else {
//                 refetchMy();
//               }
//             }}
//             className={`
//               rounded-xl px-5 py-2.5
//               text-sm font-semibold
//               transition-colors
//               ${primaryButton}
//             `}
//           >
//             إعادة المحاولة
//           </button>
//         </div>
//       </main>
//     );
//   }

//   // =========================================================
//   // PAGE
//   // =========================================================

//   return (
//     <main
//       dir="rtl"
//       className={`
//         min-h-screen w-auto max-w-none
//         px-4 py-7
//         transition-colors duration-200
//         sm:px-6 sm:py-9 lg:px-5
//         ${pageTheme}
//       `}
//     >
//       {/* =====================================================
//           HEADER
//       ===================================================== */}

//       <VideoHeader />

//       {/* =====================================================
//           VIDEOS CARD
//       ===================================================== */}

//       <VideosCard
//         isViewer={isViewer}
//         videos={displayedVideos}
//         search={searchText}
//         dateFrom={dateFrom}
//         dateTo={dateTo}
//         activeFilter={activeFilter}
//         sortBy={sortBy}
//         sortOrder={sortOrder}
//         total={totalItems}
//         page={pagination?.page ?? currentPage}
//         limit={pagination?.limit ?? itemsPerPage}
//         totalPages={totalPages}
//         hasNextPage={hasNextPage}
//         hasPreviousPage={hasPreviousPage}
//         columnSearch={columnSearch}
//         onSearchChange={handleSearch}
//         onDateFromChange={handleDateFromChange}
//         onDateToChange={handleDateToChange}
//         onColumnSearchChange={handleColumnSearchChange}
//         onSort={handleSort}
//         onPageChange={setCurrentPage}
//         onClear={handleClear}
//         onAllVideos={handleAllVideos}
//         onMyVideos={handleMyVideos}
//         onAddVideo={() => router.push("/videos/add")}
//         onView={(video) =>
//           router.push(`/videos/edit/${video.Code}`)
//         }
//       />

//       {/* =====================================================
//           FETCHING
//       ===================================================== */}

//       {isFetching && !isLoading && (
//         <div
//           className={`
//             mt-3 text-center text-xs
//             ${textMuted}
//           `}
//         >
//           جاري تحديث النتائج...
//         </div>
//       )}

//       {/* =====================================================
//           MOTIVATIONAL PHRASE SECTION
//       ===================================================== */}

//       <section
//         className={`
//           relative mt-8 flex flex-col gap-4
//           overflow-hidden rounded-3xl border
//           p-5 shadow-sm transition duration-300
//           hover:-translate-y-1 hover:shadow-lg
//           sm:flex-row sm:items-center
//           sm:justify-between sm:p-6
//           ${
//             darkMode
//               ? "border-[#4A443B] bg-[#2E2A25] shadow-none hover:shadow-black/40"
//               : "border-[#E6DCC6] bg-[linear-gradient(135deg,#FFF6E0_0%,#FFFDF8_100%)] hover:shadow-[#B86E00]/5"
//           }
//         `}
//       >
//         {/* Decorative Background */}
//         <div
//           className={`
//             pointer-events-none absolute
//             -bottom-12 -left-10
//             h-40 w-40 rounded-full blur-2xl
//             ${
//               darkMode
//                 ? "bg-[#F7B83E]/6"
//                 : "bg-[#E8890C]/10"
//             }
//           `}
//         />

//         {/* Quote Content */}
//         <div className="relative z-10 flex items-center gap-3">
//           <div>
//             <span
//               className={`
//                 mb-5 grid h-10 w-10
//                 place-items-center rounded-xl shadow-sm
//                 ${
//                   darkMode
//                     ? "bg-[#E8890C]/15 text-[#F7B83E]"
//                     : "bg-white/80 text-[#E8890C]"
//                 }
//               `}
//             >
//               <Quote size={20} />
//             </span>

//             <blockquote
//               className={`
//                 mt-2 text-base font-extrabold
//                 leading-7 sm:text-lg
//                 ${textHeading}
//               `}
//               aria-live="polite"
//             >
//               {isPhraseLoading
//                 ? "جاري تحميل رسالتك التحفيزية..."
//                 : motivationalPhrase ||
//                   "«ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»"}
//             </blockquote>
//           </div>
//         </div>
//       </section>
            
//     </main>
//   );
// }


// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// import VideoHeader from "@/app/components/videos/VideoHeader";

// import {
//   useGetAllVideosQuery,
//   useGetMyVideosQuery,
// } from "@/app/services/videos-api";



// import VideosCard, {
//   SortColumn,
//   SortDirection,
//   VideoColumnSearch,
// } from "./new/VideosCard";

// import { useAuth } from "@/app/context/AuthContext";
// import { useDebounce } from "@/app/hooks/useDebounce";
// import { useSavedTheme } from "@/app/components/Layout/navbar";
// import { Quote } from "lucide-react";
// import { useLazyGetRandomMotivationalPhraseQuery } from "@/app/services/motivationalPhrases-api";

// export default function VideosPage() {
//   const router = useRouter();
//   const darkMode = useSavedTheme();

//   const { user, isLoading: isAuthLoading } = useAuth();

//   const isViewer = user?.isViewer === true;

//   // =========================================================
//   // MOTIVATIONAL PHRASE
//   // =========================================================

//   const [
//     getRandomPhrase,
//     {
//       data: phraseResponse,
//       isFetching: isPhraseLoading,
//     },
//   ] = useLazyGetRandomMotivationalPhraseQuery();

//   // Get a random phrase when the page mounts
//   useEffect(() => {
//     if (!isAuthLoading && user) {
//       getRandomPhrase();
//     }
//   }, [isAuthLoading, user, getRandomPhrase]);

//   const motivationalPhrase =
//     phraseResponse?.data?.Phrase;

//   // =========================================================
//   // OFFICIAL SHAMS ELBER COLOR SYSTEM
//   // =========================================================

//   const pageTheme = darkMode
//     ? "bg-[#1F1D1A] text-[#E6E0D3]"
//     : "bg-[#FFFDF8] text-[#4A4A4A]";

//   const cardTheme = darkMode
//     ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
//     : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A]";

//   const textHeading = darkMode
//     ? "text-[#FAF6EC]"
//     : "text-[#363636]";

//   // const textBody = darkMode
//   //   ? "text-[#E6E0D3]"
//   //   : "text-[#4A4A4A]";

//   // const textSecondary = darkMode
//   //   ? "text-[#B8B0A0]"
//   //   : "text-[#5E5A52]";

//   const textMuted = darkMode
//     ? "text-[#8F887A]"
//     : "text-[#766F63]";

//   const primaryButton =
//     "bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]";

//   const errorColor = darkMode
//     ? "text-[#FF7A7A]"
//     : "text-[#C62F2F]";

//   // =========================================================
//   // ACTIVE FILTER
//   // =========================================================

//   const [activeFilter, setActiveFilter] =
//     useState<"all" | "mine">("all");

//   // =========================================================
//   // GENERAL SEARCH
//   // =========================================================

//   const [searchText, setSearchText] = useState("");

//   // =========================================================
//   // DATE FILTER
//   // =========================================================

//   const [dateFrom, setDateFrom] = useState("");
//   const [dateTo, setDateTo] = useState("");

//   // =========================================================
//   // COLUMN SEARCH
//   // =========================================================

//   const [columnSearch, setColumnSearch] =
//     useState<VideoColumnSearch>({
//       video: "",
//       item: "",
//       sector: "",
//       production: "",
//     });

//   // =========================================================
//   // DEBOUNCED SEARCH
//   // =========================================================

//   const debouncedSearch = useDebounce(searchText, 500);

//   const debouncedColumnSearch = useDebounce(
//     columnSearch,
//     500
//   );

//   // =========================================================
//   // SORT
//   // =========================================================

//   const [sortBy, setSortBy] =
//     useState<SortColumn>("ItemName");

//   const [sortOrder, setSortOrder] =
//     useState<SortDirection>("asc");

//   // =========================================================
//   // PAGINATION
//   // =========================================================

//   const [currentPage, setCurrentPage] = useState(1);

//   const itemsPerPage = 10;

//   // =========================================================
//   // GET ALL VIDEOS
//   // =========================================================

//   const {
//     data: allVideosData,
//     isLoading: isLoadingAll,
//     isFetching: isFetchingAll,
//     isError: isAllError,
//     refetch: refetchAll,
//   } = useGetAllVideosQuery(
//     {
//       page: currentPage,
//       limit: itemsPerPage,
//       search: debouncedSearch,
//       dateFrom,
//       dateTo,
//       sortOrder,
//       videoSearch: debouncedColumnSearch.video,
//       itemSearch: debouncedColumnSearch.item,
//       sectorSearch: debouncedColumnSearch.sector,
//       productionSearch: debouncedColumnSearch.production,
//     },
//     {
//       skip: activeFilter !== "all",
//     }
//   );

//   // =========================================================
//   // GET MY VIDEOS
//   // =========================================================

//   const {
//     data: myVideosData,
//     isLoading: isLoadingMy,
//     isFetching: isFetchingMy,
//     isError: isMyError,
//     refetch: refetchMy,
//   } = useGetMyVideosQuery(
//     {
//       page: currentPage,
//       limit: itemsPerPage,
//       search: debouncedSearch,
//       dateFrom,
//       dateTo,
//       sortOrder,
//       videoSearch: debouncedColumnSearch.video,
//       itemSearch: debouncedColumnSearch.item,
//       sectorSearch: debouncedColumnSearch.sector,
//       productionSearch: debouncedColumnSearch.production,
//     },
//     {
//       skip: activeFilter !== "mine",
//     }
//   );

//   // =========================================================
//   // API DATA
//   // =========================================================

//   const allVideos = allVideosData?.data ?? [];
//   const myVideos = myVideosData?.data ?? [];

//   // =========================================================
//   // DISPLAYED VIDEOS
//   // =========================================================

//   const displayedVideos =
//     activeFilter === "all" ? allVideos : myVideos;

//   // =========================================================
//   // ACTIVE API DATA
//   // =========================================================

//   const activeData =
//     activeFilter === "all" ? allVideosData : myVideosData;

//   // =========================================================
//   // PAGINATION DATA
//   // =========================================================

//   const pagination = activeData?.pagination;

//   const totalItems = pagination?.total ?? 0;

//   const totalPages = Math.ceil(
//     totalItems / (pagination?.limit ?? itemsPerPage)
//   );

//   const hasNextPage = pagination?.hasNextPage ?? false;

//   const hasPreviousPage =
//     pagination?.hasPreviousPage ?? false;

//   // =========================================================
//   // LOADING
//   // =========================================================

//   const isLoading =
//     activeFilter === "all" ? isLoadingAll : isLoadingMy;

//   const isFetching =
//     activeFilter === "all" ? isFetchingAll : isFetchingMy;

//   // =========================================================
//   // ERROR
//   // =========================================================

//   const hasError =
//     activeFilter === "all" ? isAllError : isMyError;

//   // =========================================================
//   // SEARCH
//   // =========================================================

//   const handleSearch = (value: string) => {
//     setSearchText(value);
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // DATE FROM
//   // =========================================================

//   const handleDateFromChange = (value: string) => {
//     setDateFrom(value);
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // DATE TO
//   // =========================================================

//   const handleDateToChange = (value: string) => {
//     setDateTo(value);
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // COLUMN SEARCH
//   // =========================================================

//   const handleColumnSearchChange = (
//     column: keyof VideoColumnSearch,
//     value: string
//   ) => {
//     setColumnSearch((prev) => ({
//       ...prev,
//       [column]: value,
//     }));

//     setCurrentPage(1);
//   };

//   // =========================================================
//   // SORT
//   // =========================================================

//   const handleSort = (column: SortColumn) => {
//     if (sortBy === column) {
//       setSortOrder((prev) =>
//         prev === "asc" ? "desc" : "asc"
//       );
//     } else {
//       setSortBy(column);
//       setSortOrder("asc");
//     }

//     setCurrentPage(1);
//   };

//   // =========================================================
//   // CLEAR FILTERS
//   // =========================================================

//   const handleClear = () => {
//     setSearchText("");
//     setDateFrom("");
//     setDateTo("");

//     setColumnSearch({
//       video: "",
//       item: "",
//       sector: "",
//       production: "",
//     });

//     setSortOrder("desc");
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // ALL VIDEOS
//   // =========================================================

//   const handleAllVideos = () => {
//     setActiveFilter("all");
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // MY VIDEOS
//   // =========================================================

//   const handleMyVideos = () => {
//     if (isViewer) return;

//     setActiveFilter("mine");
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // LOADING SCREEN
//   // =========================================================

//   if (isAuthLoading || isLoading) {
//     return (
//       <main
//         dir="rtl"
//         className={`
//           mx-auto min-h-screen w-full
//           px-5 py-17.5
//           transition-colors duration-200
//           max-[768px]:px-3 max-[768px]:py-8.75
//           ${pageTheme}
//         `}
//       >
//         <VideoHeader />

//         <div
//           className={`
//             mt-6 flex min-h-75
//             items-center justify-center
//             rounded-2xl border
//             transition-colors
//             ${cardTheme}
//           `}
//         >
//           <div className={`text-sm ${textMuted}`}>
//             جاري تحميل الفيديوهات...
//           </div>
//         </div>
//       </main>
//     );
//   }

//   // =========================================================
//   // ERROR SCREEN
//   // =========================================================

//   if (hasError) {
//     return (
//       <main
//         dir="rtl"
//         className={`
//           mx-auto min-h-screen w-full
//           px-5 py-17.5
//           transition-colors duration-200
//           max-[768px]:px-3 max-[768px]:py-8.75
//           ${pageTheme}
//         `}
//       >
//         <VideoHeader />

//         <div
//           className={`
//             mt-6 flex min-h-75 flex-col
//             items-center justify-center gap-4
//             rounded-2xl border
//             transition-colors
//             ${cardTheme}
//           `}
//         >
//           <div className={`text-sm ${errorColor}`}>
//             حدث خطأ أثناء تحميل الفيديوهات
//           </div>

//           <button
//             type="button"
//             onClick={() => {
//               if (activeFilter === "all") {
//                 refetchAll();
//               } else {
//                 refetchMy();
//               }
//             }}
//             className={`
//               rounded-xl px-5 py-2.5
//               text-sm font-semibold
//               transition-colors
//               ${primaryButton}
//             `}
//           >
//             إعادة المحاولة
//           </button>
//         </div>
//       </main>
//     );
//   }

//   // =========================================================
//   // PAGE
//   // =========================================================

//   return (
//     <main
//       dir="rtl"
//       className={`
//         min-h-screen w-auto max-w-none
//         px-4 py-7
//         transition-colors duration-200
//         sm:px-6 sm:py-9 lg:px-5
//         ${pageTheme}
//       `}
//     >
//       {/* =====================================================
//           HEADER
//       ===================================================== */}

//       <VideoHeader />

//       {/* =====================================================
//           VIDEOS CARD
//       ===================================================== */}

//       <VideosCard
//         isViewer={isViewer}
//         videos={displayedVideos}
//         search={searchText}
//         dateFrom={dateFrom}
//         dateTo={dateTo}
//         activeFilter={activeFilter}
//         sortBy={sortBy}
//         sortOrder={sortOrder}
//         total={totalItems}
//         page={pagination?.page ?? currentPage}
//         limit={pagination?.limit ?? itemsPerPage}
//         totalPages={totalPages}
//         hasNextPage={hasNextPage}
//         hasPreviousPage={hasPreviousPage}
//         columnSearch={columnSearch}
//         onSearchChange={handleSearch}
//         onDateFromChange={handleDateFromChange}
//         onDateToChange={handleDateToChange}
//         onColumnSearchChange={handleColumnSearchChange}
//         onSort={handleSort}
//         onPageChange={setCurrentPage}
//         onClear={handleClear}
//         onAllVideos={handleAllVideos}
//         onMyVideos={handleMyVideos}
//         onAddVideo={() => router.push("/videos/add")}
//         onView={(video) =>
//           router.push(`/videos/edit/${video.Code}`)
//         }
//       />

//       {/* =====================================================
//           FETCHING
//       ===================================================== */}

//       {isFetching && !isLoading && (
//         <div
//           className={`
//             mt-3 text-center text-xs
//             ${textMuted}
//           `}
//         >
//           جاري تحديث النتائج...
//         </div>
//       )}

//       {/* =====================================================
//           MOTIVATIONAL PHRASE SECTION
//       ===================================================== */}

//       <section
//         className={`
//           relative mt-8 flex flex-col gap-4
//           overflow-hidden rounded-3xl border
//           p-5 shadow-sm transition duration-300
//           hover:-translate-y-1 hover:shadow-lg
//           sm:flex-row sm:items-center
//           sm:justify-between sm:p-6
//           ${
//             darkMode
//               ? "border-[#4A443B] bg-[#2E2A25] shadow-none hover:shadow-black/40"
//               : "border-[#E6DCC6] bg-[linear-gradient(135deg,#FFF6E0_0%,#FFFDF8_100%)] hover:shadow-[#B86E00]/5"
//           }
//         `}
//       >
//         {/* Decorative Background */}
//         <div
//           className={`
//             pointer-events-none absolute
//             -bottom-12 -left-10
//             h-40 w-40 rounded-full blur-2xl
//             ${
//               darkMode
//                 ? "bg-[#F7B83E]/6"
//                 : "bg-[#E8890C]/10"
//             }
//           `}
//         />

//         {/* Quote Content */}
//         <div className="relative z-10 flex items-center gap-3">
//           <div>
//             <span
//               className={`
//                 mb-5 grid h-10 w-10
//                 place-items-center rounded-xl shadow-sm
//                 ${
//                   darkMode
//                     ? "bg-[#E8890C]/15 text-[#F7B83E]"
//                     : "bg-white/80 text-[#E8890C]"
//                 }
//               `}
//             >
//               <Quote size={20} />
//             </span>

//             <blockquote
//               className={`
//                 mt-2 text-base font-extrabold
//                 leading-7 sm:text-lg
//                 ${textHeading}
//               `}
//               aria-live="polite"
//             >
//               {isPhraseLoading
//                 ? "جاري تحميل رسالتك التحفيزية..."
//                 : motivationalPhrase ||
//                   "«ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»"}
//             </blockquote>
//           </div>
//         </div>
//       </section>
            
//     </main>
//   );
// }





