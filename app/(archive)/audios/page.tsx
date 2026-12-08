// // "use client";

// // import { useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { useAuth } from "@/app/context/AuthContext";
// // import { useDebounce } from "@/app/hooks/useDebounce";
// // import AudioHeader from "@/app/components/audios/AudioHeader";
// // import { AudioColumnSearch, SortColumn, SortDirection } from "@/app/interface/audio";
// // import AudiosCard from "@/app/components/audios/AudioCard";
// // import { useGetAllAudiosQuery, useGetMyAudiosQuery } from "@/app/services/audios-api";


// // export default function AudiosPage() {
// //   const router = useRouter()
// //   const { user, isLoading: isAuthLoading } = useAuth();
// //   const isViewer = user?.isViewer === true;

// //   // =========================================================
// //   // ACTIVE FILTER
// //   // =========================================================
// //   const [activeFilter, setActiveFilter] = useState<"all" | "mine">("all");

// //   // =========================================================
// //   // GENERAL SEARCH
// //   // =========================================================
// //   const [searchText, setSearchText] = useState("");

// //   // =========================================================
// //   // DATE FILTER
// //   // =========================================================
// //   const [dateFrom, setDateFrom] = useState("");
// //   const [dateTo, setDateTo] = useState("");

// //   // =========================================================
// //   // COLUMN SEARCH
// //   // =========================================================
// //   const [columnSearch, setColumnSearch] = useState<AudioColumnSearch>({ audio: "", item: "", sector: "", production: "" });

// //   // =========================================================
// //   // DEBOUNCED SEARCH
// //   // =========================================================
// //   const debouncedSearch = useDebounce(searchText, 500);
// //   const debouncedColumnSearch = useDebounce(columnSearch, 500);

// //   // =========================================================
// //   // SORT
// //   // =========================================================
// //   const [sortBy, setSortBy] = useState<SortColumn>("ItemName");
// //   const [sortOrder, setSortOrder] = useState<SortDirection>("asc");

// //   // =========================================================
// //   // PAGINATION
// //   // =========================================================
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const itemsPerPage = 10;

// //   // =========================================================
// //   // GET ALL AUDIOS
// //   // =========================================================
// //   const { data: allAudiosData, isLoading: isLoadingAll, isFetching: isFetchingAll, isError: isAllError, refetch: refetchAll } = useGetAllAudiosQuery({ page: currentPage, limit: itemsPerPage, search: debouncedSearch, dateFrom, dateTo, sortBy, sortOrder, audioSearch: debouncedColumnSearch.audio, itemSearch: debouncedColumnSearch.item, sectorSearch: debouncedColumnSearch.sector, productionSearch: debouncedColumnSearch.production }, { skip: activeFilter !== "all" });

// //   // =========================================================
// //   // GET MY AUDIOS
// //   // =========================================================
// //   const { data: myAudiosData, isLoading: isLoadingMy, isFetching: isFetchingMy, isError: isMyError, refetch: refetchMy, } = useGetMyAudiosQuery( { page: currentPage, limit: itemsPerPage, search: debouncedSearch, dateFrom, dateTo, sortBy, sortOrder, audioSearch: debouncedColumnSearch.audio, itemSearch: debouncedColumnSearch.item, sectorSearch: debouncedColumnSearch.sector, productionSearch: debouncedColumnSearch.production }, { skip: activeFilter !== "mine" });

// //   // =========================================================
// //   // API DATA
// //   // =========================================================
// //   const allAudios = allAudiosData?.data ?? [];
// //   const myAudios = myAudiosData?.data ?? [];

// //   // =========================================================
// //   // DISPLAYED AUDIOS
// //   // =========================================================
// //   const displayedAudios = activeFilter === "all" ? allAudios : myAudios;

// //   // =========================================================
// //   // ACTIVE API DATA
// //   // =========================================================
// //   const activeData = activeFilter === "all" ? allAudiosData : myAudiosData;

// //   // =========================================================
// //   // PAGINATION DATA
// //   // =========================================================
// //   const pagination = activeData?.pagination;
// //   const totalItems = pagination?.total ?? 0;
// //   const totalPages = Math.ceil(totalItems / (pagination?.limit ?? itemsPerPage));
// //   const hasNextPage = pagination?.hasNextPage ?? false;
// //   const hasPreviousPage = pagination?.hasPreviousPage ?? false;

// //   // =========================================================
// //   // LOADING
// //   // =========================================================
// //   const isLoading = activeFilter === "all" ? isLoadingAll : isLoadingMy;
// //   const isFetching = activeFilter === "all" ? isFetchingAll : isFetchingMy;

// //   // =========================================================
// //   // ERROR
// //   // =========================================================
// //   const hasError = activeFilter === "all" ? isAllError : isMyError;

// //   // =========================================================
// //   // SEARCH
// //   // =========================================================
// //   const handleSearch = (value: string) => {
// //     setSearchText(value);
// //     setCurrentPage(1);
// //   };

// //   // =========================================================
// //   // DATE FROM
// //   // =========================================================
// //   const handleDateFromChange = (value: string) => {
// //     setDateFrom(value);
// //     setCurrentPage(1);
// //   };

// //   // =========================================================
// //   // DATE TO
// //   // =========================================================
// //   const handleDateToChange = (value: string) => {
// //     setDateTo(value);
// //     setCurrentPage(1);
// //   };

// //   // =========================================================
// //   // COLUMN SEARCH
// //   // =========================================================
// //   const handleColumnSearchChange = (column: keyof AudioColumnSearch, value: string) => {
// //     setColumnSearch((prev) => ({
// //       ...prev,
// //       [column]: value,
// //     }));

// //     setCurrentPage(1);
// //   };

// //   // =========================================================
// //   // SORT
// //   // =========================================================
// //   const handleSort = (column: SortColumn) => {
// //     if (sortBy === column) {
// //       setSortOrder((prev) =>
// //         prev === "asc" ? "desc" : "asc"
// //       );
// //     } else {
// //       setSortBy(column);
// //       setSortOrder("asc");
// //     }

// //     setCurrentPage(1);
// //   };

// //   // =========================================================
// //   // CLEAR FILTERS
// //   // =========================================================
// //   const handleClear = () => {
// //     setSearchText("");
// //     setDateFrom("");
// //     setDateTo("");
// //     setColumnSearch({ audio: "", item: "", sector: "", production: "" });
// //     setSortBy("Code");
// //     setSortOrder("desc");
// //     setCurrentPage(1);
// //   };

// //   // =========================================================
// //   // ALL AUDIOS
// //   // =========================================================
// //   const handleAllAudios = () => {
// //     setActiveFilter("all");
// //     setCurrentPage(1);
// //   };

// //   // =========================================================
// //   // MY AUDIOS
// //   // =========================================================
// //   const handleMyAudios = () => {
// //     if (isViewer) return;
// //     setActiveFilter("mine");
// //     setCurrentPage(1);
// //   };

// //   if (isAuthLoading || isLoading) {
// //     return (
// //       <main dir="rtl" className=" mx-auto w-full max-w-400 px-5 py-17.5 max-[768px]:px-3 max-[768px]:py-8.75 " >
        
// //         <AudioHeader />

// //         <div className=" mt-6 flex min-h-75 items-center justify-center rounded-2xl border border-gray-200 bg-white " >
// //           <div className="text-sm text-gray-500">
// //             جاري تحميل الملفات الصوتيه...
// //           </div>
// //         </div>

// //       </main>
// //     );
// //   }

// //   // =========================================================
// //   // ERROR SCREEN
// //   // =========================================================
// //   if (hasError) {
// //     return (
// //       <main dir="rtl" className="mx-auto w-full max-w-400 px-5 py-17.5 max-[768px]:px-3 max-[768px]:py-8.75" >
        
// //         <AudioHeader />

// //         <div className="mt-6 flex min-h-75 flex-col items-center justify-center gap-4 rounded-2xl border border-gray-200 bg-white" >
// //           <div className="text-sm text-red-500">
// //             حدث خطأ أثناء تحميل الملفات الصوتيه
// //           </div>

// //           <button type="button" onClick={() => {if (activeFilter === "all") {refetchAll()}else {refetchMy()} }} className="rounded-xl bg-gray-900 px-5 py-2.5 text-sm text-white transition hover:bg-gray-800">
// //             إعادة المحاولة
// //           </button>
// //         </div>

// //       </main>
// //     );
// //   }

// //   // =========================================================
// //   // PAGE
// //   // =========================================================
// //   return (
// //     <main dir="rtl" className="mx-auto w-full max-w-400 py-10">

// //       {/* ==== HEADER ==== */}
// //       <AudioHeader />

// //       {/* ==== AUDIOS CARD ==== */}
// //       <AudiosCard isViewer={isViewer} audios={displayedAudios} search={searchText} dateFrom={dateFrom} dateTo={dateTo} activeFilter={activeFilter} sortBy={sortBy} sortOrder={sortOrder} total={totalItems} page={pagination?.page ?? currentPage} limit={pagination?.limit ?? itemsPerPage} totalPages={totalPages} hasNextPage={hasNextPage} hasPreviousPage={hasPreviousPage} columnSearch={columnSearch} onSearchChange={handleSearch} onDateFromChange={handleDateFromChange} onDateToChange={handleDateToChange} onColumnSearchChange={handleColumnSearchChange} onSort={handleSort} onPageChange={setCurrentPage} onClear={handleClear} onAllAudios={handleAllAudios} onMyAudios={handleMyAudios} onAddAudio={() => router.push("/audios/add")} onView={(audio) => router.push(`/audios/edit/${audio.Code}`)} />

// //       {/* ==== FETCHING ==== */}
// //       {isFetching && !isLoading && (
// //         <div className=" mt-3 text-center text-xs text-gray-400 " >
// //           جاري تحديث النتائج...
// //         </div>
// //       )}

// //     </main>
// //   );
// // }




// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// import { useAuth } from "@/app/context/AuthContext";
// import { useDebounce } from "@/app/hooks/useDebounce";
// import { useSavedTheme } from "@/app/components/Layout/navbar";

// import AudioHeader from "@/app/components/audios/AudioHeader";
// import AudiosCard from "@/app/components/audios/AudioCard";

// import {
//   AudioColumnSearch,
//   SortColumn,
//   SortDirection,
// } from "@/app/interface/audio";

// import {
//   useGetAllAudiosQuery,
//   useGetMyAudiosQuery,
// } from "@/app/services/audios-api";

// export default function AudiosPage() {
//   const router = useRouter();
//   const darkMode = useSavedTheme();

//   const { user, isLoading: isAuthLoading } = useAuth();

//   const isViewer = user?.isViewer === true;

//   // =========================================================
//   // THEME
//   // =========================================================

//   const pageTheme = darkMode
//     ? "bg-[#1F1D1A] text-[#E6E0D3]"
//     : "bg-[#FFFDF8] text-[#4A4A4A]";

//   const cardTheme = darkMode
//     ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
//     : "border-[#E6DCC6] bg-white text-[#4A4A4A]";

//   // =========================================================
//   // ACTIVE FILTER
//   // =========================================================

//   const [activeFilter, setActiveFilter] =
//     useState<"all" | "mine">("all");

//   const currentFilter = isViewer ? "all" : activeFilter;

//   // =========================================================
//   // SEARCH
//   // =========================================================

//   const [searchText, setSearchText] = useState("");

//   const [dateFrom, setDateFrom] = useState("");
//   const [dateTo, setDateTo] = useState("");

//   const [columnSearch, setColumnSearch] =
//     useState<AudioColumnSearch>({
//       audio: "",
//       item: "",
//       sector: "",
//       production: "",
//     });

//   const debouncedSearch = useDebounce(searchText, 500);
//   const debouncedColumnSearch = useDebounce(columnSearch, 500);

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
//   // QUERY PARAMETERS
//   // =========================================================

//   const queryParams = {
//     page: currentPage,
//     limit: itemsPerPage,
//     search: debouncedSearch,
//     dateFrom,
//     dateTo,
//     sortBy,
//     sortOrder,
//     audioSearch: debouncedColumnSearch.audio,
//     itemSearch: debouncedColumnSearch.item,
//     sectorSearch: debouncedColumnSearch.sector,
//     productionSearch: debouncedColumnSearch.production,
//   };

//   // =========================================================
//   // GET ALL AUDIOS
//   // =========================================================

//   const {
//     data: allAudiosData,
//     isLoading: isLoadingAll,
//     isFetching: isFetchingAll,
//     isError: isAllError,
//     refetch: refetchAll,
//   } = useGetAllAudiosQuery(queryParams, {
//     skip: isAuthLoading || !user || isViewer || currentFilter !== "all",
//   });

//   // =========================================================
//   // GET MY AUDIOS
//   // =========================================================

//   const {
//     data: myAudiosData,
//     isLoading: isLoadingMy,
//     isFetching: isFetchingMy,
//     isError: isMyError,
//     refetch: refetchMy,
//   } = useGetMyAudiosQuery(queryParams, {
//     skip: isAuthLoading || !user || isViewer || currentFilter !== "mine",
//   });

//   // =========================================================
//   // DATA
//   // =========================================================

//   const allAudios = allAudiosData?.data ?? [];
//   const myAudios = myAudiosData?.data ?? [];

//   const displayedAudios =
//     currentFilter === "all" ? allAudios : myAudios;

//   const activeData =
//     currentFilter === "all" ? allAudiosData : myAudiosData;

//   const pagination = activeData?.pagination;

//   const totalItems = pagination?.total ?? 0;

//   const totalPages = Math.ceil(
//     totalItems / (pagination?.limit ?? itemsPerPage)
//   );

//   const hasNextPage = pagination?.hasNextPage ?? false;
//   const hasPreviousPage = pagination?.hasPreviousPage ?? false;

//   // =========================================================
//   // LOADING / ERROR
//   // =========================================================

//   const isLoading = isViewer ? isAuthLoading : (
//     isAuthLoading ||
//     (currentFilter === "all" ? isLoadingAll : isLoadingMy)
//   );

//   const isFetching =
//     currentFilter === "all" ? isFetchingAll : isFetchingMy;

//   const hasError =
//     !isViewer &&
//     (currentFilter === "all" ? isAllError : isMyError);

//   // =========================================================
//   // HANDLERS
//   // =========================================================

//   const handleSearch = (value: string) => {
//     setSearchText(value);
//     setCurrentPage(1);
//   };

//   const handleDateFromChange = (value: string) => {
//     setDateFrom(value);
//     setCurrentPage(1);
//   };

//   const handleDateToChange = (value: string) => {
//     setDateTo(value);
//     setCurrentPage(1);
//   };

//   const handleColumnSearchChange = (
//     column: keyof AudioColumnSearch,
//     value: string
//   ) => {
//     setColumnSearch((prev) => ({
//       ...prev,
//       [column]: value,
//     }));

//     setCurrentPage(1);
//   };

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

//   const handleClear = () => {
//     setSearchText("");
//     setDateFrom("");
//     setDateTo("");

//     setColumnSearch({
//       audio: "",
//       item: "",
//       sector: "",
//       production: "",
//     });

//     setSortBy("Code");
//     setSortOrder("desc");
//     setCurrentPage(1);
//   };

//   const handleAllAudios = () => {
//     setActiveFilter("all");
//     setCurrentPage(1);
//   };

//   const handleMyAudios = () => {
//     if (isViewer) return;

//     setActiveFilter("mine");
//     setCurrentPage(1);
//   };

//   // =========================================================
//   // PAGE LOADING
//   // =========================================================

//   if (isLoading) {
//     return (
//       <main
//         dir="rtl"
//         aria-busy="true"
//         className={`
//           h-fit min-h-0 w-full max-w-none
//           px-4 pt-7 pb-4
//           transition-colors duration-200
//           sm:px-6 sm:pt-7 sm:pb-4 lg:px-5
//           ${pageTheme}
//         `}
//       >
//         <AudioHeader />

//         <section
//           className={`mt-4 min-h-75 rounded-2xl border p-5 ${cardTheme}`}
//         >
//           <div className="flex animate-pulse flex-col gap-5">
//             <div className="h-10 w-full rounded-lg bg-current/10" />
//             <div className="h-12 w-full rounded-lg bg-current/10" />
//             <div className="h-12 w-full rounded-lg bg-current/10" />
//             <div className="h-12 w-full rounded-lg bg-current/10" />
//             <div className="h-12 w-full rounded-lg bg-current/10" />
//           </div>
//         </section>
//       </main>
//     );
//   }

//   // =========================================================
//   // ERROR
//   // =========================================================

//   if (hasError) {
//     return (
//       <main
//         dir="rtl"
//         className={`
//           h-fit min-h-0 w-full max-w-none
//           px-4 pt-7 pb-4
//           sm:px-6 sm:pt-7 sm:pb-4 lg:px-5
//           transition-colors duration-200
//           ${pageTheme}
//         `}
//       >
//         <AudioHeader />

//         <div
//           className={`
//             mt-4 flex min-h-75 flex-col
//             items-center justify-center gap-4
//             rounded-2xl border ${cardTheme}
//           `}
//         >
//           <AudioHeader
//             title="تعذر تحميل الملفات الصوتية"
//             description="حدث خطأ أثناء الاتصال بالخادم"
//           />

//           <button
//             type="button"
//             onClick={() =>
//               currentFilter === "all"
//                 ? refetchAll()
//                 : refetchMy()
//             }
//             className={`
//               rounded-xl px-5 py-2.5 text-sm
//               font-semibold transition
//               ${
//                 darkMode
//                   ? "bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]"
//                   : "bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]"
//               }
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
//       <AudioHeader />

//       <AudiosCard
//         isViewer={isViewer}
//         audios={displayedAudios}
//         search={searchText}
//         dateFrom={dateFrom}
//         dateTo={dateTo}
//         activeFilter={currentFilter}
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
//         onAllAudios={handleAllAudios}
//         onMyAudios={handleMyAudios}
//         onAddAudio={() => router.push("/audios/add")}
//         onView={(audio) =>
//           router.push(`/audios/edit/${audio.Code}`)
//         }
//       />

//       {isFetching && (
//         <div
//           className={`mt-3 text-center text-xs ${
//             darkMode ? "text-[#8F887A]" : "text-[#766F63]"
//           }`}
//         >
//           جاري تحديث النتائج...
//         </div>
//       )}
//     </main>
//   );
// }





"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/app/context/AuthContext";
import { useDebounce } from "@/app/hooks/useDebounce";
import { useSavedTheme } from "@/app/components/Layout/navbar";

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
} from "@/app/services/audios-api";

export default function AudiosPage() {
  const router = useRouter();
  const darkMode = useSavedTheme();

  const { user, isLoading: isAuthLoading } = useAuth();

  const isViewer = user?.isViewer === true;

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
    useState<"all" | "mine">("all");

  // Viewers always see all audios.
  const currentFilter = isViewer ? "all" : activeFilter;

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
      audio: "",
      item: "",
      sector: "",
      production: "",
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
  // QUERY PARAMETERS
  // =========================================================

  const queryParams = {
    page: currentPage,
    limit: itemsPerPage,
    search: debouncedSearch,
    dateFrom,
    dateTo,
    sortBy,
    sortOrder,
    audioSearch: debouncedColumnSearch.audio,
    itemSearch: debouncedColumnSearch.item,
    sectorSearch: debouncedColumnSearch.sector,
    productionSearch: debouncedColumnSearch.production,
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
    skip: currentFilter !== "all",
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
    skip: currentFilter !== "mine",
  });

  // =========================================================
  // API DATA
  // =========================================================

  const allAudios = allAudiosData?.data ?? [];
  const myAudios = myAudiosData?.data ?? [];

  // =========================================================
  // DISPLAYED AUDIOS
  // =========================================================

  const displayedAudios =
    currentFilter === "all" ? allAudios : myAudios;

  // =========================================================
  // ACTIVE API DATA
  // =========================================================

  const activeData =
    currentFilter === "all"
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
    (currentFilter === "all"
      ? isLoadingAll
      : isLoadingMy);

  const isFetching =
    currentFilter === "all"
      ? isFetchingAll
      : isFetchingMy;

  // =========================================================
  // ERROR
  // =========================================================

  const hasError =
    currentFilter === "all"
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
      audio: "",
      item: "",
      sector: "",
      production: "",
    });

    setSortBy("Code");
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
  // LOADING SCREEN
  // =========================================================

  if (isLoading) {
    return (
      <main
        dir="rtl"
        aria-busy="true"
        className={`h-fit min-h-0 w-full max-w-none px-4 pt-7 pb-4 transition-colors duration-200 sm:px-6 lg:px-5 ${pageTheme}`}
      >
        <AudioHeader />

        <section
          className={`mt-4 min-h-75 rounded-2xl border p-5 ${cardTheme}`}
        >
          <div className="flex animate-pulse flex-col gap-5">
            <div className="h-10 w-full rounded-lg bg-current/10" />
            <div className="h-12 w-full rounded-lg bg-current/10" />
            <div className="h-12 w-full rounded-lg bg-current/10" />
            <div className="h-12 w-full rounded-lg bg-current/10" />
            <div className="h-12 w-full rounded-lg bg-current/10" />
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
            onClick={() =>
              currentFilter === "all"
                ? refetchAll()
                : refetchMy()
            }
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
        onView={(audio) =>
          router.push(`/audios/edit/${audio.Code}`)
        }
      />

      {isFetching && (
        <div
          className={`mt-3 text-center text-xs ${
            darkMode ? "text-[#8F887A]" : "text-[#766F63]"
          }`}
        >
          جاري تحديث النتائج...
        </div>
      )}
    </main>
  );
}
