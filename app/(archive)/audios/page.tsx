"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import { useDebounce } from "@/app/hooks/useDebounce";
import AudioHeader from "@/app/components/audios/AudioHeader";
import { AudioColumnSearch, SortColumn, SortDirection } from "@/app/interface/audio";
import AudiosCard from "@/app/components/audios/AudioCard";
import { useGetAllAudiosQuery, useGetMyAudiosQuery } from "@/app/services/audios-api";


export default function AudiosPage() {
  const router = useRouter()
  const { user, isLoading: isAuthLoading } = useAuth();
  const isViewer = user?.isViewer === true;

  // =========================================================
  // ACTIVE FILTER
  // =========================================================
  const [activeFilter, setActiveFilter] = useState<"all" | "mine">("all");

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
  const [columnSearch, setColumnSearch] = useState<AudioColumnSearch>({ audio: "", item: "", sector: "", production: "" });

  // =========================================================
  // DEBOUNCED SEARCH
  // =========================================================
  const debouncedSearch = useDebounce(searchText, 500);
  const debouncedColumnSearch = useDebounce(columnSearch, 500);

  // =========================================================
  // SORT
  // =========================================================
  const [sortBy, setSortBy] = useState<SortColumn>("ItemName");
  const [sortOrder, setSortOrder] = useState<SortDirection>("asc");

  // =========================================================
  // PAGINATION
  // =========================================================
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // =========================================================
  // GET ALL AUDIOS
  // =========================================================
  const { data: allAudiosData, isLoading: isLoadingAll, isFetching: isFetchingAll, isError: isAllError, refetch: refetchAll } = useGetAllAudiosQuery({ page: currentPage, limit: itemsPerPage, search: debouncedSearch, dateFrom, dateTo, sortBy, sortOrder, audioSearch: debouncedColumnSearch.audio, itemSearch: debouncedColumnSearch.item, sectorSearch: debouncedColumnSearch.sector, productionSearch: debouncedColumnSearch.production }, { skip: activeFilter !== "all" });

  // =========================================================
  // GET MY AUDIOS
  // =========================================================
  const { data: myAudiosData, isLoading: isLoadingMy, isFetching: isFetchingMy, isError: isMyError, refetch: refetchMy, } = useGetMyAudiosQuery( { page: currentPage, limit: itemsPerPage, search: debouncedSearch, dateFrom, dateTo, sortBy, sortOrder, audioSearch: debouncedColumnSearch.audio, itemSearch: debouncedColumnSearch.item, sectorSearch: debouncedColumnSearch.sector, productionSearch: debouncedColumnSearch.production }, { skip: activeFilter !== "mine" });

  // =========================================================
  // API DATA
  // =========================================================
  const allAudios = allAudiosData?.data ?? [];
  const myAudios = myAudiosData?.data ?? [];

  // =========================================================
  // DISPLAYED AUDIOS
  // =========================================================
  const displayedAudios = activeFilter === "all" ? allAudios : myAudios;

  // =========================================================
  // ACTIVE API DATA
  // =========================================================
  const activeData = activeFilter === "all" ? allAudiosData : myAudiosData;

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
  const isLoading = activeFilter === "all" ? isLoadingAll : isLoadingMy;
  const isFetching = activeFilter === "all" ? isFetchingAll : isFetchingMy;

  // =========================================================
  // ERROR
  // =========================================================
  const hasError = activeFilter === "all" ? isAllError : isMyError;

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
  const handleColumnSearchChange = (column: keyof AudioColumnSearch, value: string) => {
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
    setColumnSearch({ audio: "", item: "", sector: "", production: "" });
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

  if (isAuthLoading || isLoading) {
    return (
      <main dir="rtl" className=" mx-auto w-full max-w-400 px-5 py-17.5 max-[768px]:px-3 max-[768px]:py-8.75 " >
        
        <AudioHeader />

        <div className=" mt-6 flex min-h-75 items-center justify-center rounded-2xl border border-gray-200 bg-white " >
          <div className="text-sm text-gray-500">
            جاري تحميل الملفات الصوتيه...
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
      <main dir="rtl" className="mx-auto w-full max-w-400 px-5 py-17.5 max-[768px]:px-3 max-[768px]:py-8.75" >
        
        <AudioHeader />

        <div className="mt-6 flex min-h-75 flex-col items-center justify-center gap-4 rounded-2xl border border-gray-200 bg-white" >
          <div className="text-sm text-red-500">
            حدث خطأ أثناء تحميل الملفات الصوتيه
          </div>

          <button type="button" onClick={() => {if (activeFilter === "all") {refetchAll()}else {refetchMy()} }} className="rounded-xl bg-gray-900 px-5 py-2.5 text-sm text-white transition hover:bg-gray-800">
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
    <main dir="rtl" className="mx-auto w-full max-w-400 py-10">

      {/* ==== HEADER ==== */}
      <AudioHeader />

      {/* ==== AUDIOS CARD ==== */}
      <AudiosCard isViewer={isViewer} audios={displayedAudios} search={searchText} dateFrom={dateFrom} dateTo={dateTo} activeFilter={activeFilter} sortBy={sortBy} sortOrder={sortOrder} total={totalItems} page={pagination?.page ?? currentPage} limit={pagination?.limit ?? itemsPerPage} totalPages={totalPages} hasNextPage={hasNextPage} hasPreviousPage={hasPreviousPage} columnSearch={columnSearch} onSearchChange={handleSearch} onDateFromChange={handleDateFromChange} onDateToChange={handleDateToChange} onColumnSearchChange={handleColumnSearchChange} onSort={handleSort} onPageChange={setCurrentPage} onClear={handleClear} onAllAudios={handleAllAudios} onMyAudios={handleMyAudios} onAddAudio={() => router.push("/audios/add")} onView={(audio) => router.push(`/audios/edit/${audio.Code}`)} />

      {/* ==== FETCHING ==== */}
      {isFetching && !isLoading && (
        <div className=" mt-3 text-center text-xs text-gray-400 " >
          جاري تحديث النتائج...
        </div>
      )}

    </main>
  );
}