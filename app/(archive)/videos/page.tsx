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
// import { useLazyGetRandomMotivationalPhraseQuery } from "@/app/services/motivationalPhrases-api";

// export default function VideosPage() {
//   const router = useRouter();
//   const darkMode = useSavedTheme();

//   const { user, isLoading: isAuthLoading } = useAuth();

//   const isViewer = user?.isViewer === true;
//   const isAdmin = user?.isAdmin === true;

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

//   const primaryButton =
//     "bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]";

//   const errorColor = darkMode
//     ? "text-[#FF7A7A]"
//     : "text-[#C62F2F]";

//   // =========================================================
//   // ACTIVE FILTER
//   // =========================================================

//   const [activeFilter, setActiveFilter] =
//     useState<"all" | "mine">("mine");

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
//       itemName: "", item: "", sector: "", production1: "", production2: "",
//       itemType: "", productionLine: "", translation: "",
//       eventName: "", speaker: "", song: "", channel: "", productSerial: "",
//       youtubeLink: "", facebookLink: "", instagramLink: "", content1: "",
//     });

//   // =========================================================
//   // DEBOUNCED SEARCH
//   // =========================================================

//   const debouncedSearch = useDebounce(searchText, 500);

//   const debouncedColumnSearch = useDebounce(columnSearch, 500);

//   // =========================================================
//   // SORT
//   // =========================================================

//   const [sortBy, setSortBy] = useState<SortColumn>("TDate");

//   const [sortOrder, setSortOrder] = useState<SortDirection>("desc");

//   // =========================================================
//   // PAGINATION
//   // =========================================================

//   const [currentPage, setCurrentPage] = useState(1);

//   const itemsPerPage = 10;

//   // =========================================================
//   // GET ALL VIDEOS
//   // =========================================================

//   const { data: allVideosData, isLoading: isLoadingAll, isFetching: isFetchingAll, isError: isAllError, refetch: refetchAll, } = useGetAllVideosQuery({ page: currentPage, limit: itemsPerPage, search: debouncedSearch, dateFrom, dateTo, sortBy, sortOrder, columnSearch: debouncedColumnSearch }, { skip: activeFilter !== "all" });

//   // =========================================================
//   // GET MY VIDEOS
//   // =========================================================

//   const { data: myVideosData, isLoading: isLoadingMy, isFetching: isFetchingMy, isError: isMyError, refetch: refetchMy, } = useGetMyVideosQuery({ page: currentPage, limit: itemsPerPage, search: debouncedSearch, dateFrom, dateTo, sortBy, sortOrder, columnSearch: debouncedColumnSearch, }, { skip: activeFilter !== "mine" });

//   // =========================================================
//   // API DATA
//   // =========================================================

//   const allVideos = allVideosData?.data ?? [];
//   const myVideos = myVideosData?.data ?? [];

//   // =========================================================
//   // DISPLAYED VIDEOS
//   // =========================================================

//   const displayedVideos = activeFilter === "all" ? allVideos : myVideos;

//   // =========================================================
//   // ACTIVE API DATA
//   // =========================================================

//   const activeData = activeFilter === "all" ? allVideosData : myVideosData;

//   // =========================================================
//   // PAGINATION DATA
//   // =========================================================

//   const pagination = activeData?.pagination;

//   const totalItems = pagination?.total ?? 0;

//   const totalPages = Math.ceil(totalItems / (pagination?.limit ?? itemsPerPage));

//   const hasNextPage = pagination?.hasNextPage ?? false;

//   const hasPreviousPage = pagination?.hasPreviousPage ?? false;

//   // =========================================================
//   // LOADING
//   // =========================================================

//   const isLoading = activeFilter === "all" ? isLoadingAll : isLoadingMy;
//   const isFetching = activeFilter === "all" ? isFetchingAll : isFetchingMy;

//   // =========================================================
//   // ERROR
//   // =========================================================

//   const hasError = activeFilter === "all" ? isAllError : isMyError;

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
//       itemName: "", item: "", sector: "", production1: "", production2: "",
//       itemType: "", productionLine: "", translation: "",
//       eventName: "", speaker: "", song: "", channel: "", productSerial: "",
//       youtubeLink: "", facebookLink: "", instagramLink: "", content1: "",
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
//   // PAGE LOADING SKELETON
//   // =========================================================

//   if (isAuthLoading || isLoading) {
//     return (
//       <main
//         dir="rtl"
//         aria-label="جاري تحميل الصفحة"
//         aria-busy="true"
//         className={`
//           h-fit min-h-0 w-full max-w-none flex-none
//           px-4 pt-7 pb-4
//           transition-colors duration-200
//           sm:px-6 sm:pt-7 sm:pb-4 lg:px-5
//           ${pageTheme}
//         `}
//       >
//         {/* Keep the real page header so its size and alignment stay identical. */}
//         <VideoHeader />

//         {/* Reuse the real VideosCard layout and skeleton rows. */}
//         <VideosCard
//           isAdmin={isAdmin}
//           isViewer={isViewer}
//           isPageLoading
//           isFetching
//           videos={[]}
//           search=""
//           dateFrom=""
//           dateTo=""
//           activeFilter="mine"
//           sortBy="TDate"
//           sortOrder="desc"
//           total={0}
//           page={1}
//           limit={10}
//           totalPages={0}
//           hasNextPage={false}
//           hasPreviousPage={false}
//           columnSearch={columnSearch}
//           onSearchChange={() => {}}
//           onDateFromChange={() => {}}
//           onDateToChange={() => {}}
//           onColumnSearchChange={() => {}}
//           onSort={() => {}}
//           onPageChange={() => {}}
//           onClear={() => {}}
//           onAllVideos={() => {}}
//           onMyVideos={() => {}}
//           onAddVideo={() => {}}
//           onView={() => {}}
//         />

//         {/* Motivational phrase */}
//         <section className={` group relative mt-8 overflow-hidden rounded-3xl border px-6 py-9 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-10 sm:py-12 ${ darkMode ? "border-[#66502D] bg-[linear-gradient(135deg,#29251F_0%,#383025_50%,#30271D_100%)] hover:shadow-[#000000]/30" : "border-[#EAD8AE] bg-[linear-gradient(135deg,#FFF1D1_0%,#FFF9EA_48%,#F6E7C8_100%)] hover:shadow-[#B86E00]/10" } `} >
//           {/* Decorative glow */}
//           <div className={`pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full blur-3xl ${ darkMode ? "bg-[#F7B83E]/10" : "bg-[#F7B83E]/20" }`} />

//           <div className={`pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full blur-3xl ${ darkMode ? "bg-[#E8890C]/10" : "bg-[#E8890C]/15" }`} />

//           {/* Decorative circles */}
//           <div className={`pointer-events-none absolute -left-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${ darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10" }`} />

//           <div className={`pointer-events-none absolute -right-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${ darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10" }`} />

//           {/* Quote content */}
//           <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">

//             {/* Opening quotation mark */}
//             <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > “ </span>

//             {/* Phrase */}
//             <blockquote className={` my-5 max-w-3xl text-center text-lg font-extrabold leading-loose sm:text-xl lg:text-2xl ${ darkMode ? "text-[#FAF6EC]" : "text-[#403526]" } `} aria-live="polite" >
//               {isPhraseLoading ? "جاري تحميل رسالتك التحفيزية..." : motivationalPhrase || "ما نحفظه اليوم، يصبح نورًا يهتدي به الغد"}
//             </blockquote>

//             {/* Closing quotation mark */}
//             <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > ” </span>

//             {/* Bottom decorative line */}
//             <div className="mt-7 flex items-center gap-3">
//               <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
//               <span className={`h-2 w-2 rotate-45 ${ darkMode ? "bg-[#F7B83E]" : "bg-[#C77A00]" }`} />
//               <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
//             </div>
            
//           </div>
//         </section>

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
//         h-fit min-h-0 w-full max-w-none flex-none
//         px-4 pt-7 pb-4
//         transition-colors duration-200
//         sm:px-6 sm:pt-7 sm:pb-4 lg:px-5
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
//         isAdmin={isAdmin}
//         isViewer={isViewer}
//         isFetching={isFetching && !isLoading}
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
//           MOTIVATIONAL PHRASE SECTION
//       ===================================================== */}
//       <section className={` group relative mt-8 overflow-hidden rounded-3xl border px-6 py-9 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-10 sm:py-12 ${ darkMode ? "border-[#66502D] bg-[linear-gradient(135deg,#29251F_0%,#383025_50%,#30271D_100%)] hover:shadow-[#000000]/30" : "border-[#EAD8AE] bg-[linear-gradient(135deg,#FFF1D1_0%,#FFF9EA_48%,#F6E7C8_100%)] hover:shadow-[#B86E00]/10" } `} >
//         {/* Decorative glow */}
//         <div className={`pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full blur-3xl ${ darkMode ? "bg-[#F7B83E]/10" : "bg-[#F7B83E]/20" }`} />

//         <div className={`pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full blur-3xl ${ darkMode ? "bg-[#E8890C]/10" : "bg-[#E8890C]/15" }`} />

//         {/* Decorative circles */}
//         <div className={`pointer-events-none absolute -left-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${ darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10" }`} />

//         <div className={`pointer-events-none absolute -right-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${ darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10" }`} />

//         {/* Quote content */}
//         <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">

//           {/* Opening quotation mark */}
//           <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > “ </span>

//           {/* Phrase */}
//           <blockquote className={` my-5 max-w-3xl text-center text-lg font-extrabold leading-loose sm:text-xl lg:text-2xl ${ darkMode ? "text-[#FAF6EC]" : "text-[#403526]" } `} aria-live="polite" >
//             {isPhraseLoading ? "جاري تحميل رسالتك التحفيزية..." : motivationalPhrase || "ما نحفظه اليوم، يصبح نورًا يهتدي به الغد"}
//           </blockquote>

//           {/* Closing quotation mark */}
//           <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > ” </span>

//           {/* Bottom decorative line */}
//           <div className="mt-7 flex items-center gap-3">
//             <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
//             <span className={`h-2 w-2 rotate-45 ${ darkMode ? "bg-[#F7B83E]" : "bg-[#C77A00]" }`} />
//             <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
//           </div>
          
//         </div>
//       </section>
            
//     </main>
//   );
// }







"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import VideoHeader from "@/app/components/videos/VideoHeader";

import {
  useGetAllVideosQuery,
  useGetMyVideosQuery,
  useGetViewerVideosQuery,
  useSubmitVideoMutation,
} from "@/app/services/videos-api";



import VideosCard, {
  SortColumn,
  SortDirection,
  VideoColumnSearch,
} from "./new/VideosCard";

import { useAuth } from "@/app/context/AuthContext";
import { useDebounce } from "@/app/hooks/useDebounce";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import { useLazyGetRandomMotivationalPhraseQuery } from "@/app/services/motivationalPhrases-api";
import { toast } from "sonner";

export default function VideosPage() {
  const router = useRouter();
  const darkMode = useSavedTheme();

  const { user, isLoading: isAuthLoading } = useAuth();
  const [submitVideo, { isLoading: isArchiving }] = useSubmitVideoMutation();

  const isViewer = user?.isViewer === true;
  const isAdmin = user?.isAdmin === true;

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

  const primaryButton =
    "bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]";

  const errorColor = darkMode
    ? "text-[#FF7A7A]"
    : "text-[#C62F2F]";

  // =========================================================
  // ACTIVE FILTER
  // =========================================================

  // const [activeFilter, setActiveFilter] =
  //   useState<"all" | "mine">("mine");
  // Keep the selected tab for admins/employees.
  // Viewers always see submitted videos, regardless of the selected tab.
  const [selectedFilter, setSelectedFilter] =
    useState<"all" | "mine">("mine");

  const activeFilter: "all" | "mine" = isViewer
    ? "all"
    : selectedFilter;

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

  const debouncedColumnSearch = useDebounce(columnSearch, 500);

  // =========================================================
  // SORT
  // =========================================================

  const [sortBy, setSortBy] = useState<SortColumn>("TDate");

  const [sortOrder, setSortOrder] = useState<SortDirection>("desc");

  // =========================================================
  // PAGINATION
  // =========================================================

  const [currentPage, setCurrentPage] = useState(1);

  // Viewers get a larger page because they browse videos through cards.
  const itemsPerPage = isViewer ? 20 : 10;

  // =========================================================
  // GET ALL VIDEOS
  // =========================================================

  const videoQueryParams = {
    page: currentPage,
    limit: itemsPerPage,
    search: debouncedSearch,
    dateFrom,
    dateTo,
    sortBy,
    sortOrder,
    columnSearch: debouncedColumnSearch,
  };

  const {
    data: allVideosData,
    isLoading: isLoadingAll,
    isFetching: isFetchingAll,
    isError: isAllError,
    refetch: refetchAll,
  } = useGetAllVideosQuery(videoQueryParams, {
    skip: isAuthLoading || !user || isViewer || activeFilter !== "all",
  });

  // =========================================================
  // GET MY VIDEOS
  // =========================================================

  const {
    data: myVideosData,
    isLoading: isLoadingMy,
    isFetching: isFetchingMy,
    isError: isMyError,
    refetch: refetchMy,
  } = useGetMyVideosQuery(videoQueryParams, {
    skip: isAuthLoading || !user || isViewer || activeFilter !== "mine",
  });

  // =========================================================
  // GET VIEWER VIDEOS (SUBMITTED ONLY)
  // =========================================================

  const {
    data: viewerVideosData,
    isLoading: isLoadingViewer,
    isFetching: isFetchingViewer,
    isError: isViewerVideosError,
    refetch: refetchViewer,
  } = useGetViewerVideosQuery(videoQueryParams, {
    skip: isAuthLoading || !user || !isViewer,
  });

  // =========================================================
  // API DATA
  // =========================================================

  const allVideos = allVideosData?.data ?? [];
  const myVideos = myVideosData?.data ?? [];
  const viewerVideos = viewerVideosData?.data ?? [];

  // =========================================================
  // DISPLAYED VIDEOS
  // =========================================================

  const displayedVideos = isViewer
    ? viewerVideos
    : activeFilter === "all"
      ? allVideos
      : myVideos;

  // Submit every selected video independently so one failure does not stop the rest.
  const handleArchiveSelected = async (codes: number[]) => {
    const results = await Promise.allSettled(
      codes.map((code) => submitVideo(code).unwrap())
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
  };

  // =========================================================
  // ACTIVE API DATA
  // =========================================================

  const activeData = isViewer
    ? viewerVideosData
    : activeFilter === "all"
      ? allVideosData
      : myVideosData;

  // =========================================================
  // PAGINATION DATA
  // =========================================================

  const pagination = activeData?.pagination;

  const totalItems = pagination?.total ?? 0;

  const totalPages = Math.ceil(totalItems / (pagination?.limit ?? itemsPerPage));

  const hasNextPage = pagination?.hasNextPage ?? false;

  const hasPreviousPage = pagination?.hasPreviousPage ?? false;

  // =========================================================
  // LOADING
  // =========================================================

  const isLoading = isViewer
    ? isLoadingViewer
    : activeFilter === "all"
      ? isLoadingAll
      : isLoadingMy;

  const isFetching = isViewer
    ? isFetchingViewer
    : activeFilter === "all"
      ? isFetchingAll
      : isFetchingMy;

  // =========================================================
  // ERROR
  // =========================================================

  const hasError = isViewer
    ? isViewerVideosError
    : activeFilter === "all"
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
    setSelectedFilter("all");
    setCurrentPage(1);
  };

  // =========================================================
  // MY VIDEOS
  // =========================================================

  const handleMyVideos = () => {
    if (isViewer) return;

    setSelectedFilter("mine");
    setCurrentPage(1);
  };


  // =========================================================
  // PAGE LOADING SKELETON
  // =========================================================

  if (isAuthLoading || isLoading) {
    return (
      <main
        dir="rtl"
        aria-label="جاري تحميل الصفحة"
        aria-busy="true"
        className={`
          h-fit min-h-0 w-full max-w-none flex-none
          px-4 pt-7 pb-4
          transition-colors duration-200
          sm:px-6 sm:pt-7 sm:pb-4 lg:px-5
          ${pageTheme}
        `}
      >
        {/* Keep the real page header so its size and alignment stay identical. */}
        <VideoHeader />

        {/* Reuse the real VideosCard layout and skeleton rows. */}
        <VideosCard
          isAdmin={isAdmin}
          isViewer={isViewer}
          isPageLoading
          isFetching
          videos={[]}
          search=""
          dateFrom=""
          dateTo=""
          activeFilter={isViewer ? "all" : "mine"}
          sortBy="TDate"
          sortOrder="desc"
          total={0}
          page={1}
          limit={itemsPerPage}
          totalPages={0}
          hasNextPage={false}
          hasPreviousPage={false}
          columnSearch={columnSearch}
          onSearchChange={() => {}}
          onDateFromChange={() => {}}
          onDateToChange={() => {}}
          onColumnSearchChange={() => {}}
          onSort={() => {}}
          onPageChange={() => {}}
          onClear={() => {}}
          onAllVideos={() => {}}
          onMyVideos={() => {}}
          onAddVideo={() => {}}
          onArchiveSelected={() => {}}
          isArchiving={false}
          onView={() => {}}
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
            <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > “ </span>

            {/* Phrase / loading skeleton */}
            <blockquote
              className={`my-5 flex min-h-16 w-full max-w-3xl flex-col items-center justify-center gap-3 text-center text-lg font-extrabold leading-loose sm:text-xl lg:text-2xl ${
                darkMode ? "text-[#FAF6EC]" : "text-[#403526]"
              }`}
              aria-live="polite"
              aria-busy={isPhraseLoading}
            >
              {isPhraseLoading ? (
                <div className="flex w-full flex-col items-center gap-3 px-4" aria-label="جاري تحميل الرسالة التحفيزية">
                  <div
                    className={`h-4 w-11/12 max-w-2xl animate-pulse rounded-full ${
                      darkMode ? "bg-[#F7B83E]/15" : "bg-[#C77A00]/15"
                    }`}
                  />
                  <div
                    className={`h-4 w-3/4 max-w-xl animate-pulse rounded-full ${
                      darkMode ? "bg-[#F7B83E]/15" : "bg-[#C77A00]/15"
                    }`}
                  />
                  <div
                    className={`h-4 w-1/2 max-w-md animate-pulse rounded-full ${
                      darkMode ? "bg-[#F7B83E]/15" : "bg-[#C77A00]/15"
                    }`}
                  />
                </div>
              ) : (
                motivationalPhrase || "ما نحفظه اليوم، يصبح نورًا يهتدي به الغد"
              )}
            </blockquote>

            {/* Closing quotation mark */}
            <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > ” </span>

            {/* Bottom decorative line */}
            <div className="mt-7 flex items-center gap-3">
              <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
              <span className={`h-2 w-2 rotate-45 ${ darkMode ? "bg-[#F7B83E]" : "bg-[#C77A00]" }`} />
              <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
            </div>
            
          </div>
        </section>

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
              if (isViewer) {
                refetchViewer();
              } else if (activeFilter === "all") {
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
        h-fit min-h-0 w-full max-w-none flex-none
        px-4 pt-7 pb-4
        transition-colors duration-200
        sm:px-6 sm:pt-7 sm:pb-4 lg:px-5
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
        isAdmin={isAdmin}
        isViewer={isViewer}
        isFetching={isFetching && !isLoading}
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
        onArchiveSelected={handleArchiveSelected}
        isArchiving={isArchiving}
        onView={(video) =>
          router.push(`/videos/edit/${video.Code}`)
        }
      />


      {/* =====================================================
          MOTIVATIONAL PHRASE SECTION
      ===================================================== */}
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
          <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > “ </span>

          {/* Phrase */}
          <blockquote className={` my-5 max-w-3xl text-center text-lg font-extrabold leading-loose sm:text-xl lg:text-2xl ${ darkMode ? "text-[#FAF6EC]" : "text-[#403526]" } `} aria-live="polite" >
            {isPhraseLoading ? "جاري تحميل رسالتك التحفيزية..." : motivationalPhrase || "ما نحفظه اليوم، يصبح نورًا يهتدي به الغد"}
          </blockquote>

          {/* Closing quotation mark */}
          <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > ” </span>

          {/* Bottom decorative line */}
          <div className="mt-7 flex items-center gap-3">
            <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
            <span className={`h-2 w-2 rotate-45 ${ darkMode ? "bg-[#F7B83E]" : "bg-[#C77A00]" }`} />
            <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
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
// import { useLazyGetRandomMotivationalPhraseQuery } from "@/app/services/motivationalPhrases-api";

// export default function VideosPage() {
//   const router = useRouter();
//   const darkMode = useSavedTheme();

//   const { user, isLoading: isAuthLoading } = useAuth();

//   const isViewer = user?.isViewer === true;
//   const isAdmin = user?.isAdmin === true;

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

//   const primaryButton =
//     "bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]";

//   const errorColor = darkMode
//     ? "text-[#FF7A7A]"
//     : "text-[#C62F2F]";

//   // =========================================================
//   // ACTIVE FILTER
//   // =========================================================

//   // const [activeFilter, setActiveFilter] =
//   //   useState<"all" | "mine">("mine");
//   const [activeFilter, setActiveFilter] = useState<"all" | "mine">(isViewer ? "all" : "mine");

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
//       itemName: "", item: "", sector: "", production1: "", production2: "",
//       itemType: "", productionLine: "", translation: "",
//       eventName: "", speaker: "", song: "", channel: "", productSerial: "",
//       youtubeLink: "", facebookLink: "", instagramLink: "", content1: "",
//     });

//   // =========================================================
//   // DEBOUNCED SEARCH
//   // =========================================================

//   const debouncedSearch = useDebounce(searchText, 500);

//   const debouncedColumnSearch = useDebounce(columnSearch, 500);

//   // =========================================================
//   // SORT
//   // =========================================================

//   const [sortBy, setSortBy] = useState<SortColumn>("TDate");

//   const [sortOrder, setSortOrder] = useState<SortDirection>("desc");

//   // =========================================================
//   // PAGINATION
//   // =========================================================

//   const [currentPage, setCurrentPage] = useState(1);

//   // Viewers get a larger page because they browse videos through cards.
//   const itemsPerPage = isViewer ? 20 : 10;

//   // =========================================================
//   // GET ALL VIDEOS
//   // =========================================================

//   const { data: allVideosData, isLoading: isLoadingAll, isFetching: isFetchingAll, isError: isAllError, refetch: refetchAll, } = useGetAllVideosQuery({ page: currentPage, limit: itemsPerPage, search: debouncedSearch, dateFrom, dateTo, sortBy, sortOrder, columnSearch: debouncedColumnSearch }, { skip: activeFilter !== "all" });

//   // =========================================================
//   // GET MY VIDEOS
//   // =========================================================

//   const { data: myVideosData, isLoading: isLoadingMy, isFetching: isFetchingMy, isError: isMyError, refetch: refetchMy, } = useGetMyVideosQuery({ page: currentPage, limit: itemsPerPage, search: debouncedSearch, dateFrom, dateTo, sortBy, sortOrder, columnSearch: debouncedColumnSearch, }, { skip: activeFilter !== "mine" });

//   // =========================================================
//   // API DATA
//   // =========================================================

//   const allVideos = allVideosData?.data ?? [];
//   const myVideos = myVideosData?.data ?? [];

//   // =========================================================
//   // DISPLAYED VIDEOS
//   // =========================================================

//   const displayedVideos = activeFilter === "all" ? allVideos : myVideos;

//   // =========================================================
//   // ACTIVE API DATA
//   // =========================================================

//   const activeData = activeFilter === "all" ? allVideosData : myVideosData;

//   // =========================================================
//   // PAGINATION DATA
//   // =========================================================

//   const pagination = activeData?.pagination;

//   const totalItems = pagination?.total ?? 0;

//   const totalPages = Math.ceil(totalItems / (pagination?.limit ?? itemsPerPage));

//   const hasNextPage = pagination?.hasNextPage ?? false;

//   const hasPreviousPage = pagination?.hasPreviousPage ?? false;

//   // =========================================================
//   // LOADING
//   // =========================================================

//   const isLoading = activeFilter === "all" ? isLoadingAll : isLoadingMy;
//   const isFetching = activeFilter === "all" ? isFetchingAll : isFetchingMy;

//   // =========================================================
//   // ERROR
//   // =========================================================

//   const hasError = activeFilter === "all" ? isAllError : isMyError;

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
//       itemName: "", item: "", sector: "", production1: "", production2: "",
//       itemType: "", productionLine: "", translation: "",
//       eventName: "", speaker: "", song: "", channel: "", productSerial: "",
//       youtubeLink: "", facebookLink: "", instagramLink: "", content1: "",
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
//   // PAGE LOADING SKELETON
//   // =========================================================

//   if (isAuthLoading || isLoading) {
//     return (
//       <main
//         dir="rtl"
//         aria-label="جاري تحميل الصفحة"
//         aria-busy="true"
//         className={`
//           h-fit min-h-0 w-full max-w-none flex-none
//           px-4 pt-7 pb-4
//           transition-colors duration-200
//           sm:px-6 sm:pt-7 sm:pb-4 lg:px-5
//           ${pageTheme}
//         `}
//       >
//         {/* Keep the real page header so its size and alignment stay identical. */}
//         <VideoHeader />

//         {/* Reuse the real VideosCard layout and skeleton rows. */}
//         <VideosCard
//           isAdmin={isAdmin}
//           isViewer={isViewer}
//           isPageLoading
//           isFetching
//           videos={[]}
//           search=""
//           dateFrom=""
//           dateTo=""
//           activeFilter="mine"
//           sortBy="TDate"
//           sortOrder="desc"
//           total={0}
//           page={1}
//           limit={itemsPerPage}
//           totalPages={0}
//           hasNextPage={false}
//           hasPreviousPage={false}
//           columnSearch={columnSearch}
//           onSearchChange={() => {}}
//           onDateFromChange={() => {}}
//           onDateToChange={() => {}}
//           onColumnSearchChange={() => {}}
//           onSort={() => {}}
//           onPageChange={() => {}}
//           onClear={() => {}}
//           onAllVideos={() => {}}
//           onMyVideos={() => {}}
//           onAddVideo={() => {}}
//           onView={() => {}}
//         />

//         {/* Motivational phrase */}
//         <section className={` group relative mt-8 overflow-hidden rounded-3xl border px-6 py-9 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-10 sm:py-12 ${ darkMode ? "border-[#66502D] bg-[linear-gradient(135deg,#29251F_0%,#383025_50%,#30271D_100%)] hover:shadow-[#000000]/30" : "border-[#EAD8AE] bg-[linear-gradient(135deg,#FFF1D1_0%,#FFF9EA_48%,#F6E7C8_100%)] hover:shadow-[#B86E00]/10" } `} >
//           {/* Decorative glow */}
//           <div className={`pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full blur-3xl ${ darkMode ? "bg-[#F7B83E]/10" : "bg-[#F7B83E]/20" }`} />

//           <div className={`pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full blur-3xl ${ darkMode ? "bg-[#E8890C]/10" : "bg-[#E8890C]/15" }`} />

//           {/* Decorative circles */}
//           <div className={`pointer-events-none absolute -left-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${ darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10" }`} />

//           <div className={`pointer-events-none absolute -right-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${ darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10" }`} />

//           {/* Quote content */}
//           <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">

//             {/* Opening quotation mark */}
//             <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > “ </span>

//             {/* Phrase / loading skeleton */}
//             <blockquote
//               className={`my-5 flex min-h-16 w-full max-w-3xl flex-col items-center justify-center gap-3 text-center text-lg font-extrabold leading-loose sm:text-xl lg:text-2xl ${
//                 darkMode ? "text-[#FAF6EC]" : "text-[#403526]"
//               }`}
//               aria-live="polite"
//               aria-busy={isPhraseLoading}
//             >
//               {isPhraseLoading ? (
//                 <div className="flex w-full flex-col items-center gap-3 px-4" aria-label="جاري تحميل الرسالة التحفيزية">
//                   <div
//                     className={`h-4 w-11/12 max-w-2xl animate-pulse rounded-full ${
//                       darkMode ? "bg-[#F7B83E]/15" : "bg-[#C77A00]/15"
//                     }`}
//                   />
//                   <div
//                     className={`h-4 w-3/4 max-w-xl animate-pulse rounded-full ${
//                       darkMode ? "bg-[#F7B83E]/15" : "bg-[#C77A00]/15"
//                     }`}
//                   />
//                   <div
//                     className={`h-4 w-1/2 max-w-md animate-pulse rounded-full ${
//                       darkMode ? "bg-[#F7B83E]/15" : "bg-[#C77A00]/15"
//                     }`}
//                   />
//                 </div>
//               ) : (
//                 motivationalPhrase || "ما نحفظه اليوم، يصبح نورًا يهتدي به الغد"
//               )}
//             </blockquote>

//             {/* Closing quotation mark */}
//             <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > ” </span>

//             {/* Bottom decorative line */}
//             <div className="mt-7 flex items-center gap-3">
//               <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
//               <span className={`h-2 w-2 rotate-45 ${ darkMode ? "bg-[#F7B83E]" : "bg-[#C77A00]" }`} />
//               <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
//             </div>
            
//           </div>
//         </section>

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
//         h-fit min-h-0 w-full max-w-none flex-none
//         px-4 pt-7 pb-4
//         transition-colors duration-200
//         sm:px-6 sm:pt-7 sm:pb-4 lg:px-5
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
//         isAdmin={isAdmin}
//         isViewer={isViewer}
//         isFetching={isFetching && !isLoading}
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
//           MOTIVATIONAL PHRASE SECTION
//       ===================================================== */}
//       <section className={` group relative mt-8 overflow-hidden rounded-3xl border px-6 py-9 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:px-10 sm:py-12 ${ darkMode ? "border-[#66502D] bg-[linear-gradient(135deg,#29251F_0%,#383025_50%,#30271D_100%)] hover:shadow-[#000000]/30" : "border-[#EAD8AE] bg-[linear-gradient(135deg,#FFF1D1_0%,#FFF9EA_48%,#F6E7C8_100%)] hover:shadow-[#B86E00]/10" } `} >
//         {/* Decorative glow */}
//         <div className={`pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full blur-3xl ${ darkMode ? "bg-[#F7B83E]/10" : "bg-[#F7B83E]/20" }`} />

//         <div className={`pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full blur-3xl ${ darkMode ? "bg-[#E8890C]/10" : "bg-[#E8890C]/15" }`} />

//         {/* Decorative circles */}
//         <div className={`pointer-events-none absolute -left-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${ darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10" }`} />

//         <div className={`pointer-events-none absolute -right-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full border ${ darkMode ? "border-[#F7B83E]/10" : "border-[#C77A00]/10" }`} />

//         {/* Quote content */}
//         <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">

//           {/* Opening quotation mark */}
//           <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > “ </span>

//           {/* Phrase */}
//           <blockquote className={` my-5 max-w-3xl text-center text-lg font-extrabold leading-loose sm:text-xl lg:text-2xl ${ darkMode ? "text-[#FAF6EC]" : "text-[#403526]" } `} aria-live="polite" >
//             {isPhraseLoading ? "جاري تحميل رسالتك التحفيزية..." : motivationalPhrase || "ما نحفظه اليوم، يصبح نورًا يهتدي به الغد"}
//           </blockquote>

//           {/* Closing quotation mark */}
//           <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > ” </span>

//           {/* Bottom decorative line */}
//           <div className="mt-7 flex items-center gap-3">
//             <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
//             <span className={`h-2 w-2 rotate-45 ${ darkMode ? "bg-[#F7B83E]" : "bg-[#C77A00]" }`} />
//             <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
//           </div>
          
//         </div>
//       </section>
            
//     </main>
//   );
// }

