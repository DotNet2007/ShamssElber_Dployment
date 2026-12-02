"use client";

import { ArrowDown, ArrowUp, CalendarDays, FileVideo, Folder, Plus, Search, Columns3, ChevronDown, Check, PlayCircle } from "lucide-react";

import { getArabicDayName } from "@/app/helpers/getArabicDayName";
import { getThumbnailUrl } from "@/app/helpers/edit-video/editVideo.helpers";
import { useMemo, useState } from "react";
import ViewerVideoModal from "@/app/components/ViewerVideoModal";
import { useSavedTheme } from "@/app/components/Layout/navbar";

/* =========================================================
   TYPES
   ========================================================= */

export interface DropdownEntity {
  Code: number;
  DescA: string;
}

export interface Employee {
  Code: number;
  Company_Code: number;
  DescA?: string;
}

export interface VideoItem {
  Code: number;

  TDate: string;

  Item_Code: number;
  ProdEntity1_Code: number;
  ProdEntity2_Code: number | null;
  Sec_Code: number;

  ItemSer_Code: number | null;
  ItemSerialization?: DropdownEntity | null;
  Translation_Code: number | null;
  Translation?: DropdownEntity | null;
  Channel_Code: number | null;
  Channel?: DropdownEntity | null;

  ItemType_Code: number | null;
  EventType_Code: number | null;
  ProdLine_Code: number | null;
  ContentType_Code: number | null;

  ItemName: string;
  Content1?: string | null;

  Event_Code: number | null;
  Song_Code: number | null;
  Speaker_Code: number | null;
  Speaker2_Code?: number | null;

  YouTubeLink: string | null;
  FaceBookLink: string | null;
  InstagramLink: string | null;

  FileName: string | null;
  DisplayedName?: string | null;
  ImageLink: string | null;

  Emp_Code: number | null;
  Company_Code: number;

  Sector: DropdownEntity | null;

  Item_Type: DropdownEntity | null;
  Event_Type: DropdownEntity | null;
  Prod_Line: DropdownEntity | null;

  Event: DropdownEntity | null;
  Song: DropdownEntity | null;
  Speaker: DropdownEntity | null;
  Speaker2?: DropdownEntity | null;
  Speakers?: DropdownEntity[] | null;
  VideoSpeakers?: Array<{ Speaker?: DropdownEntity | null; Speaker_Code?: number | null }> | null;

  ProdEntity1: DropdownEntity | null;
  ProdEntity2: DropdownEntity | null;

  Item: DropdownEntity | null;

  Content_Type: DropdownEntity | null;

  Employee: Employee | null;
}

/* =========================================================
   SORT
   ========================================================= */

export type SortColumn =
  | "Code" | "ItemName" | "Item" | "ItemType" | "Sector"
  | "ProdEntity1" | "ProdEntity2" | "Event" | "EventType"
  | "Speaker" | "Song" | "Channel" | "ItemSerialization"
  | "ProdLine" | "Translation" | "YouTubeLink" | "FaceBookLink"
  | "InstagramLink" | "Content1" | "ContentType" | "Employee"
  | "RecordStatus" | "TDate";

export type SortDirection = "asc" | "desc";

/* =========================================================
   COLUMN SEARCH
   ========================================================= */

export interface VideoColumnSearch {
  itemName: string;
  itemType: string;
  productionLine: string;
  translation: string;
  item: string;
  sector: string;
  production1: string;
  production2: string;
  eventName: string;
  speaker: string;
  song: string;
  channel: string;
  productSerial: string;
  youtubeLink: string;
  facebookLink: string;
  instagramLink: string;
  content1: string;
}

/* =========================================================
   PROPS
   ========================================================= */

interface VideosCardProps {

  isViewer: boolean;

  videos?: VideoItem[];

  /* General filters */
  search: string;
  dateFrom: string;
  dateTo: string;

  activeFilter: "all" | "mine";

  /* Sorting */
  sortBy: SortColumn;
  sortOrder: SortDirection;

  /* Pagination */
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;

  /* Column search */
  columnSearch: VideoColumnSearch;

  /* General events */
  onSearchChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;

  /* Column search events */
  onColumnSearchChange: (
    column: keyof VideoColumnSearch,
    value: string
  ) => void;

  /* Sorting */
  onSort: (column: SortColumn) => void;

  /* Pagination */
  onPageChange: (page: number) => void;

  /* Actions */
  onClear: () => void;
  onAllVideos: () => void;
  onMyVideos: () => void;
  onAddVideo: () => void;

  /*
    Kept as onView for compatibility with the parent.
    It now opens the Edit screen.
  */
  onView: (video: VideoItem) => void;
}

/* =========================================================
   MAIN COMPONENT
   ========================================================= */

export default function VideosCard({
  isViewer = false,
  videos = [],

  search,
  dateFrom,
  dateTo,

  activeFilter,

  sortBy,
  sortOrder,

  total,
  page,
  limit,
  totalPages,
  hasNextPage,
  hasPreviousPage,

  columnSearch,
  onSearchChange,
  onDateFromChange,
  onDateToChange,
  onColumnSearchChange,

  onSort,

  onPageChange,

  onAllVideos,
  onMyVideos,

  onAddVideo,

  onView,
}: VideosCardProps) {

  const darkMode = useSavedTheme();
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [showColumnMenu, setShowColumnMenu] = useState(false);
  // Five columns are visible by default (ItemName + four selected columns).
  // The table supports up to seven columns in total.
  const [reviewType, setReviewType] = useState<"none" | "liturgies" | "shamss">("none");
  // The five base columns are always present: ItemName + these four.
  const baseColumns: VideoTableColumn[] = ["itemType", "event", "speaker", "date"];
  const [visibleColumns, setVisibleColumns] = useState<VideoTableColumn[]>(baseColumns);

  const defaultReviewColumns: VideoTableColumn[] = [
    "itemType",
    "event",
    "speaker",
    "date",
  ];

  const handleReviewTypeChange = (type: "none" | "liturgies" | "shamss") => {
    setReviewType(type);

    const contextualColumns: VideoTableColumn[] =
      type === "liturgies"
        ? ["eventType", "production2"]
        : type === "shamss"
          ? ["translation", "productionLine"]
          : [];

    // Keep all five base columns and append the two columns for the selected review type.
    setVisibleColumns([...defaultReviewColumns, ...contextualColumns]);
  };

  const reviewColumnOptions = VIDEO_TABLE_COLUMN_OPTIONS.filter((option) => {
    const contextualColumns: VideoTableColumn[] = [];
    if (!contextualColumns.includes(option.key)) return true;
    if (reviewType === "none") return false;
    return reviewType === "liturgies"
      ? ["eventType", "production2"].includes(option.key)
      : ["translation", "productionLine"].includes(option.key);
  });

  const toggleColumn = (column: VideoTableColumn) => {
    if (column === "productName") return;
    setVisibleColumns((current) => {
      if (current.includes(column)) return current.filter((item) => item !== column);
      if (current.length >= 6) return current;
      return [...current, column];
    });
  };

  const tableColumns = useMemo<VideoTableColumn[]>(
    () => ["productName", ...visibleColumns],
    [visibleColumns]
  );
  const columnSearchKeyByColumn: Partial<Record<VideoTableColumn, keyof VideoColumnSearch>> = {
    productName: "itemName",
    item: "item",
    itemType: "itemType",
    productionLine: "productionLine",
    translation: "translation",
    sector: "sector",
    production1: "production1",
    production2: "production2",
    event: "eventName",
    speaker: "speaker",
    song: "song",
    channel: "channel",
    itemSerial: "productSerial",
    youtubeLink: "youtubeLink",
    facebookLink: "facebookLink",
    instagramLink: "instagramLink",
    content1: "content1",
  };

  const displayedVideos = videos;

  const handleColumnFilterChange = (column: VideoTableColumn, value: string) => {
    const searchKey = columnSearchKeyByColumn[column];
    if (searchKey) onColumnSearchChange(searchKey, value);
  };

  return (
    <section dir="rtl" className={`mt-4 w-full min-w-0 overflow-visible rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors ${ darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] shadow-none" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A]" }`} >
      <VideoToolbar
        isViewer={isViewer}
        total={total}
        search={search}
        dateFrom={dateFrom}
        dateTo={dateTo}
        activeFilter={activeFilter}
        onSearchChange={onSearchChange}
        onDateFromChange={onDateFromChange}
        onDateToChange={onDateToChange}
        onAllVideos={onAllVideos}
        onMyVideos={onMyVideos}
        onAddVideo={onAddVideo}
        showColumnMenu={showColumnMenu}
        setShowColumnMenu={setShowColumnMenu}
        visibleColumns={visibleColumns}
        toggleColumn={toggleColumn}
        reviewType={reviewType}
        onReviewTypeChange={handleReviewTypeChange}
        reviewColumnOptions={reviewColumnOptions}
      />

      {isViewer ? (
        /* =========================================
           VIEWER: READ ONLY CARDS
           ========================================= */
        <ViewerVideoGrid
          videos={videos}
          onView={(video) => setSelectedVideo(video)}
        />
      ) : (
        /* =========================================
           ADMIN / EMPLOYEE: EXISTING TABLE
           ========================================= */
        <>
          {/* DESKTOP TABLE */}
          <div className="hidden w-full overflow-x-auto lg:block">
            <table className="w-full min-w-212.5 border-collapse">
              <thead>
                <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
                  {tableColumns.map((column) => {
                    const config = VIDEO_TABLE_COLUMN_OPTIONS.find((item) => item.key === column)!;
                    return <th key={column} className="px-5 py-3 text-right">
                      <TableHeader title={config.label} sortColumn={config.sortColumn} currentSortColumn={sortBy} sortDirection={sortOrder} onSort={onSort} />
                    </th>;
                  })}
                </tr>
                <tr className={`border-b ${ darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]" }`} >
                  {tableColumns.map((column) => {
                    const config = VIDEO_TABLE_COLUMN_OPTIONS.find(
                      (item) => item.key === column
                    )!;
                    // No search field for the date column
                    if (column === "date") {
                      return <th key={column} className="min-w-36 px-3 py-2" />;
                    }

                    return (
                      <th key={column} className="min-w-36 px-3 py-2">
                        <SearchInput
                          value={(() => {
                            const key = columnSearchKeyByColumn[column];
                            return key ? columnSearch[key] ?? "" : "";
                          })()}
                          onChange={(value) => handleColumnFilterChange(column, value)}
                          placeholder={`بحث ${config.label}...`}
                        />
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {displayedVideos.map((video) => (
                  <VideoRow
                    key={video.Code}
                    video={video}
                    columns={tableColumns}
                    onView={onView}
                    onOpenModal={(selected) => setSelectedVideo(selected)}
                  />
                ))}
                {displayedVideos.length === 0 && <EmptyTableRow colSpan={tableColumns.length} />}
              </tbody>
            </table>
          </div>

          {/* MOBILE / TABLET */}
          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
            {displayedVideos.map((video) => (
              <VideoMobileCard
                key={video.Code}
                video={video}
                columns={tableColumns}
                onView={onView}
              />
            ))}

            {displayedVideos.length === 0 && <EmptyMobileCard />}
          </div>
        </>
      )}

      {/* VIDEO PREVIEW MODAL: AVAILABLE FOR VIEWER, ADMIN AND EMPLOYEE */}
      <ViewerVideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />

      {/* PAGINATION: BOTH MODES */}
      {total > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          total={total}
          limit={limit}
          hasNextPage={hasNextPage}
          hasPreviousPage={hasPreviousPage}
          onPageChange={onPageChange}
        />
      )}
    </section>
  );
}

/* =========================================================
   TOOLBAR
   ========================================================= */

function VideoToolbar({
  isViewer,
  total,
  search,
  dateFrom,
  dateTo,
  activeFilter,
  onSearchChange,
  onDateFromChange,
  onDateToChange,
  onAllVideos,
  onMyVideos,
  onAddVideo,
  showColumnMenu,
  setShowColumnMenu,
  visibleColumns,
  toggleColumn,
  reviewType,
  onReviewTypeChange,
  reviewColumnOptions,
}: {
  isViewer: boolean;
  total: number;
  search: string;
  dateFrom: string;
  dateTo: string;
  activeFilter: "all" | "mine";
  onSearchChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onAllVideos: () => void;
  onMyVideos: () => void;
  onAddVideo: () => void;
  showColumnMenu: boolean;
  setShowColumnMenu: (value: boolean | ((current: boolean) => boolean)) => void;
  visibleColumns: VideoTableColumn[];
  toggleColumn: (column: VideoTableColumn) => void;
  reviewType: "none" | "liturgies" | "shamss";
  onReviewTypeChange: (type: "none" | "liturgies" | "shamss") => void;
  reviewColumnOptions: typeof VIDEO_TABLE_COLUMN_OPTIONS;
}) {
  const darkMode = useSavedTheme();
  return (
    <div className={`border-b px-5 py-4 max-[600px]:px-4 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]"}`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className={`${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"} flex shrink-0 items-center gap-2`}>
          <FileVideo
            size={19}
            strokeWidth={2}
            className={`${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} `}
          />

          <span className={`whitespace-nowrap text-[17px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
            الفيديوهات
          </span>

          <span className={`${darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00]"} flex h-6 min-w-6 items-center justify-center rounded-full  px-1.5 text-[11px] font-semibold `}>
            {total}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
          {/* GENERAL SEARCH */}
          <div className="relative w-61.25 max-[700px]:w-50 max-[600px]:min-w-0 max-[600px]:flex-1">
            <Search
              size={16}
              className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 `}
            />

            <input
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث باسم المنتج أو الملف ..."
              className={`h-10 w-full rounded-lg border pr-9 pl-9 text-[12px] outline-none transition focus:ring-2 ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7D75A] focus:ring-[#F7D75A]/20" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] placeholder:text-[#766F63] focus:border-[#B86E00] focus:ring-[#B86E00]/15"}`}
            />

            {search && (
              <ClearButton
                onClick={() => onSearchChange("")}
                label="مسح البحث"
              />
            )}
          </div>

          {!isViewer && (
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setShowColumnMenu((value) => !value)}
                aria-expanded={showColumnMenu}
                className={`${darkMode ? "border-[#4A443B] bg-[#3D3320] text-[#F7D75A] hover:bg-[#48423A]" : "border-[#E6DCC6] bg-[#FFF0C7] text-[#9A5B00] hover:border-[#B86E00] hover:bg-[#FFF0C7]"} flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition `}
              >
                <Columns3 size={15} />
                مراجعة الانتاج
                <ChevronDown size={14} className={`transition-transform ${showColumnMenu ? "rotate-180" : ""}`} />
              </button>

              {showColumnMenu && (
                <div className={`${darkMode ? "border-[#4A443B] bg-[#38332D]" : "border-[#E6DCC6] bg-[#FFFFFF]"} absolute right-0 top-12 z-40 max-h-[min(70vh,520px)] w-64 overflow-y-auto rounded-xl border p-2 shadow-xl`}>
                  <p className={`${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"} px-2 pb-2 pt-1 text-[11px] font-bold `}>
                    الأعمدة الأساسية ثابتة (5)، والاختيار يضيف عمودين ليصبح الإجمالي 7
                  </p>

                  <div className={`mb-2 grid grid-cols-3 gap-1 rounded-lg p-1 ${darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}`}>
                    <button
                      type="button"
                      onClick={() => onReviewTypeChange("none")}
                      className={`rounded-md px-2 py-2 text-[10px] font-semibold transition ${
                        reviewType === "none"
                          ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00] shadow-sm"
                          : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
                      }`}
                    >
                      بدون تحديد
                    </button>
                    <button
                      type="button"
                      onClick={() => onReviewTypeChange("liturgies")}
                      className={`rounded-md px-2 py-2 text-[11px] font-semibold transition ${
                        reviewType === "liturgies"
                          ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00] shadow-sm"
                          : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
                      }`}
                    >
                      ليتورجيات وخدمات
                    </button>
                    <button
                      type="button"
                      onClick={() => onReviewTypeChange("shamss")}
                      className={`rounded-md px-2 py-2 text-[11px] font-semibold transition ${
                        reviewType === "shamss"
                          ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00] shadow-sm"
                          : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
                      }`}
                    >
                      شمس البر
                    </button>
                  </div>

                  <p className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} px-2 pb-2 text-[10px]`}>
                    الأعمدة الأساسية الخمسة ثابتة، ويمكن إضافة عمودين حسب جهة المراجعة
                  </p>
                  {reviewColumnOptions.map((option) => {
                    const checked = option.key === "productName" || visibleColumns.includes(option.key);
                    const disabled = option.key === "productName" || (!checked && visibleColumns.length >= 6);
                    return (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => toggleColumn(option.key)}
                        disabled={disabled}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-right text-xs transition ${
                          checked
                            ? darkMode
                              ? "bg-[#3D3320] font-semibold text-[#F7D75A]"
                              : "bg-[#FFF0C7] font-semibold text-[#9A5B00]"
                            : darkMode
                              ? "text-[#E6E0D3] hover:bg-[#38332D]"
                              : "text-[#5E5A52] hover:bg-[#FFF6E0]"
                        } ${disabled && option.key !== "productName" ? "cursor-not-allowed opacity-40" : ""}`}
                      >
                        <span>{option.label}</span>
                        {checked && <Check size={14} />}
                        {option.key === "productName" && <span className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} text-[9px]`}>ثابت</span>}
                      </button>
                    );
                  })}
                  <p className={`mt-2 border-t px-2 pt-2 text-[10px] ${darkMode ? "border-[#37322B] text-[#8F887A]" : "border-[#F0E8D6] text-[#766F63]"}`}>
                    الحد الأقصى 7 أعمدة في الجدول (بما فيها اسم المنتج).
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ADMIN / EMPLOYEE ONLY */}
          {!isViewer && (
            <>
              <div className={`${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFFFFF]"} flex h-10 shrink-0 items-center rounded-lg border p-1`}>
                <button
                  type="button"
                  onClick={onAllVideos}
                  className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${
                    activeFilter === "all"
                      ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00]"
                      : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
                  }`}
                >
                  كل الفيديوهات
                </button>

                <button
                  type="button"
                  onClick={onMyVideos}
                  className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${
                    activeFilter === "mine"
                      ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00]"
                      : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
                  }`}
                >
                  فيديوهاتي
                </button>
              </div>
            </>
          )}

          {/* DATE FILTERS: BOTH */}
          <DateFilter
            label="من التاريخ"
            value={dateFrom}
            onChange={onDateFromChange}
          />

          <DateFilter
            label="إلى التاريخ"
            value={dateTo}
            onChange={onDateToChange}
          />

          {/* ADD VIDEO: ADMIN / EMPLOYEE ONLY */}
          {!isViewer && (
            <button
              type="button"
              onClick={onAddVideo}
              className={`flex h-10 shrink-0 items-center gap-1.5 rounded-lg px-4 text-[12px] font-semibold  shadow-sm transition active:scale-[0.98] max-[600px]:w-full max-[600px]:justify-center
              ${`bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]`}`}
              // bg-indigo-600 hover:bg-indigo-700 text-white
            >
              <Plus size={16} />
              <span>إضافة منتج</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}


function ViewerVideoGrid({
  videos,
  onView,
}: {
  videos: VideoItem[];
  onView: (video: VideoItem) => void;
}) {
  const darkMode = useSavedTheme();

  if (videos.length === 0) return <EmptyMobileCard />;

  return (
    <div className={`grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 ${darkMode ? "bg-[#2E2A25]" : "bg-[#FFFFFF]"}`}>
      {videos.map((video) => (
        <button
          key={video.Code}
          type="button"
          onClick={() => onView(video)}
          className={`group overflow-hidden rounded-2xl border text-right shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 ${
            darkMode
              ? "border-[#4A443B] bg-[#2E2A25] text-[#FAF6EC] hover:border-[#F7B83E] hover:bg-[#38332D] focus:ring-[#F7D75A]/40"
              : "border-[#E6DCC6] bg-[#FFFFFF] text-[#363636] hover:border-[#B86E00] hover:bg-[#FFF6E0] focus:ring-[#B86E00]/30"
          }`}
        >
          <div className={`relative flex aspect-video items-center justify-center overflow-hidden ${
            darkMode ? "bg-[#26231F]" : "bg-linear-to-br from-[#FFF6E0] to-[#F0E8D6]"
          }`}>
            {video.ImageLink ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={getThumbnailUrl(video.ImageLink)}
                alt={getVideoName(video)}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                onError={(event) => {
                  const imageElement = event.currentTarget;
                  imageElement.style.display = "none";
                  const fallbackElement = imageElement.nextElementSibling;
                  if (fallbackElement instanceof HTMLElement) {
                    fallbackElement.classList.remove("hidden");
                  }
                }}
              />
            ) : null}

            <div className={`absolute inset-0 flex items-center justify-center ${video.ImageLink ? "hidden" : ""}`}>
              <FileVideo size={48} className={`transition group-hover:scale-110 ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`} />
            </div>

            {/* <span className={`absolute bottom-3 right-3 rounded-lg px-2.5 py-1 text-xs font-semibold ${
              darkMode ? "bg-[#1F1D1A]/90 text-[#E6E0D3]" : "bg-[#FFFDF8]/95 text-[#4A4A4A]"
            }`}>
              #{video.Code}
            </span> */}
          </div>

          <div className="space-y-3 p-4">
            <h3 className={`line-clamp-2 text-sm font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
              {getVideoName(video)}
            </h3>

            <div className={`flex items-center justify-between border-t pt-3 ${darkMode ? "border-[#37322B]" : "border-[#F0E8D6]"}`}>
              <span className={`flex items-center gap-1.5 text-xs ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`}>
                <CalendarDays size={14} />
                {getDate(video)}
              </span>
              <span className={`text-xs font-semibold ${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}`}>
                مشاهدة الفيديو ←
              </span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

/* ===== DATE FILTER ===== */
function DateFilter({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  
  const darkMode = useSavedTheme();
  
  return (
    <div className="relative shrink-0 max-[600px]:flex-1">
      <label className={`absolute -top-2 right-2 z-10 px-1 text-[9px] ${darkMode ? "bg-[#26231F] text-[#B8B0A0]" : "bg-[#FFFFFF] text-[#766F63]"}`}> {label} </label>
      <input type="date" value={value} onChange={(e) => onChange(e.target.value)} className={`${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3]" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#5E5A52]"} px-3 text-[11px] h-10 w-33.75 rounded-lg border outline-none focus:border-blue-400 max-[600px]:w-full`} />
    </div>
  );
}

/* =========================================================
   TABLE HEADER
   ========================================================= */

function TableHeader({
  title,
  sortColumn,
  currentSortColumn,
  sortDirection,
  onSort,
}: {
  title: string;
  sortColumn: SortColumn;
  currentSortColumn: SortColumn;
  sortDirection: SortDirection;
  onSort: (column: SortColumn) => void;
}) {
  const darkMode = useSavedTheme();
  const active = currentSortColumn === sortColumn;

  return (
    <button
      type="button"
      onClick={() => onSort(sortColumn)}
      className={`${darkMode ? "text-[#F7D75A]" : "hover:text-[#9A5B00]"} flex w-full items-center justify-between gap-2 text-right transition `}
    >
      <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#5E5A52]"} text-[12px] font-semibold `}>
        {title}
      </span>

      {!active && (
        <span className={`${darkMode ? "text-[#8F887A]" : ""} text-[15px] text-[#766F63]`}>↕</span>
      )}

      {active && sortDirection === "asc" && (
        <ArrowUp size={14} className={`${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}`} />
      )}

      {active && sortDirection === "desc" && (
        <ArrowDown size={14} className={`${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}`} />
      )}
    </button>
  );
}

/* =========================================================
   SEARCH INPUT
   ========================================================= */

function SearchInput({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  const darkMode = useSavedTheme();
  return (
    <div className="relative">
      <Search
        size={14}
        className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 `}
      />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`h-9 w-full rounded-md border pr-8 pl-8 text-[11px] outline-none ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7D75A] focus:ring-[#F7D75A]/20" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] placeholder:text-[#766F63] focus:border-[#B86E00] focus:ring-[#B86E00]/15"}`}
        />

      {value && (
        <ClearButton
          onClick={() => onChange("")}
          label="مسح البحث"
        />
      )}
    </div>
  );
}

/* =========================================================
   CLEAR BUTTON
   ========================================================= */

function ClearButton({
  onClick,
  label,
}: {
  onClick: () => void;
  label: string;
}) {
  const darkMode = useSavedTheme();
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} absolute left-2 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-[14px] leading-none text-[#766F63] transition hover:bg-[#FFF0C7] hover:text-[#6F4200]`}
      aria-label={label}
    >
      ×
    </button>
  );
}

/* =========================================================
   DESKTOP ROW
   ========================================================= */

type VideoTableColumn =
  | "productName" | "code" | "item" | "itemType" | "sector"
  | "event" | "eventType" | "speaker" | "song" | "production1"
  | "production2" | "productionLine" | "contentType" | "content1" | "channel"
  | "translation" | "itemSerial" | "employee" | "date"
  | "youtubeLink" | "facebookLink" | "instagramLink"  | "thumbnail";

const VIDEO_TABLE_COLUMN_OPTIONS: {
  key: VideoTableColumn;
  label: string;
  sortColumn: SortColumn;
}[] = [
  { key: "productName", label: "اسم المنتج", sortColumn: "ItemName" },
  // { key: "code", label: "كود الفيديو", sortColumn: "Code" },
  { key: "item", label: "الصنف", sortColumn: "Item" },
  { key: "itemType", label: "نوع المنتج", sortColumn: "ItemType" },
  { key: "sector", label: "القطاع", sortColumn: "Sector" },
  { key: "event", label: "اسم ال Event", sortColumn: "Event" },
  { key: "eventType", label: "نوع الحدث", sortColumn: "EventType" },
  { key: "speaker", label: "المتكلم", sortColumn: "Speaker" },
  { key: "song", label: "الترنيمة", sortColumn: "Song" },
  { key: "production1", label: "حركة الإنتاج", sortColumn: "ProdEntity1" },
  { key: "production2", label: "جهة الإنتاج", sortColumn: "ProdEntity2" },
  { key: "productionLine", label: "خط الإنتاج", sortColumn: "ProdLine" },
  { key: "contentType", label: "نوع المحتوى", sortColumn: "ContentType" },
  { key: "content1", label: "المحتوى 1", sortColumn: "Content1" },
  { key: "channel", label: "القناة", sortColumn: "Channel" },
  { key: "translation", label: "الترجمة", sortColumn: "Translation" },
  { key: "itemSerial", label: "مسلسل المنتج", sortColumn: "ItemSerialization" },
  { key: "employee", label: "الموظف", sortColumn: "Employee" },
  // { key: "status", label: "الحالة", sortColumn: "RecordStatus" },
  { key: "date", label: "التاريخ", sortColumn: "TDate" },
  { key: "youtubeLink", label: "YouTube LINK", sortColumn: "YouTubeLink" },
  { key: "facebookLink", label: "Facebook LINK", sortColumn: "FaceBookLink" },
  { key: "instagramLink", label: "Instagram LINK", sortColumn: "InstagramLink" },
  // { key: "videoFile", label: "ملف الفيديو", sortColumn: "Code" },
  { key: "thumbnail", label: "Thumbnail", sortColumn: "Code" },
];

function getColumnValue(video: VideoItem, column: VideoTableColumn): string {
  switch (column) {
    case "productName": return getVideoName(video);
    case "code": return String(video.Code ?? "-");
    case "item": return video.Item?.DescA?.trim() || "-";
    case "itemType": return video.Item_Type?.DescA?.trim() || "-";
    case "sector": return video.Sector?.DescA?.trim() || "-";
    case "event": return video.Event?.DescA?.trim() || "-";
    case "eventType": return video.Event_Type?.DescA?.trim() || "-";
    case "speaker": {
      const speakers = [
        ...(Array.isArray(video.VideoSpeakers) ? video.VideoSpeakers.map((entry) => entry.Speaker).filter((speaker): speaker is DropdownEntity => Boolean(speaker)) : []),
        ...(Array.isArray(video.Speakers) ? video.Speakers : []),
        ...(video.Speaker ? [video.Speaker] : []),
        ...(video.Speaker2 ? [video.Speaker2] : []),
      ];
      const uniqueNames = [...new Set(speakers.map((speaker) => speaker?.DescA?.trim()).filter(Boolean))];
      return uniqueNames.join(" / ") || "-";
    }
    case "song": return video.Song?.DescA?.trim() || "-";
    case "production1": return video.ProdEntity1?.DescA?.trim() || "-";
    case "production2": return video.ProdEntity2?.DescA?.trim() || "-";
    case "productionLine": return video.Prod_Line?.DescA?.trim() || "-";
    case "contentType": return video.Content_Type?.DescA?.trim() || "-";
    case "content1": return video.Content1?.trim() || "-";
    case "channel": return video.Channel?.DescA?.trim() || "-";
    case "translation": return video.Translation?.DescA?.trim() || "-";
    case "itemSerial": return video.ItemSerialization?.DescA?.trim() || "-";
    case "employee": return video.Employee?.DescA?.trim() || "-";
    case "youtubeLink": return video.YouTubeLink?.trim() || "-";
    case "facebookLink": return video.FaceBookLink?.trim() || "-";
    case "instagramLink": return video.InstagramLink?.trim() || "-";
    // case "videoFile": return video.FileName?.trim() || "-";
    case "thumbnail": return video.ImageLink?.trim() || "-";
    // case "status": return video.RecordStatus || "-";
    case "date": return getDate(video);
  }
}

function getColumnUrl(video: VideoItem, column: VideoTableColumn): string | null {
  switch (column) {
    case "youtubeLink": return video.YouTubeLink?.trim() || null;
    case "facebookLink": return video.FaceBookLink?.trim() || null;
    case "instagramLink": return video.InstagramLink?.trim() || null;
    default: return null;
  }
}

function VideoRow({
  video,
  columns,
  onView,
  onOpenModal,
}: {
  video: VideoItem;
  columns: VideoTableColumn[];
  onView: (video: VideoItem) => void;
  onOpenModal: (video: VideoItem) => void;
}) {
  const darkMode = useSavedTheme();

  return (
    <tr
      onClick={() => onView(video)}
      className={`${
        darkMode
          ? "border-[#37322B] hover:bg-[#38332D] border-b"
          : "hover:bg-[#FFF6E0] border-b border-[#F0E8D6]"
      } group cursor-pointer transition`}
      title="اضغط لفتح صفحة التعديل"
    >
      {columns.map((column) => (
        <td key={column} className="max-w-0 px-5 py-4">
          {column === "productName" ? (
            <div className="flex w-full min-w-0 items-center gap-3 text-right">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  darkMode
                    ? "bg-[#3D3320] text-[#F7B83E]"
                    : "bg-[#FFF0C7] text-[#C77A00]"
                }`}
              >
                <FileVideo size={20} />
              </div>

              <span
                className={`block min-w-0 flex-1 truncate text-[14px] font-bold ${
                  darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
                }`}
                title={getVideoName(video)}
              >
                {getVideoName(video)}
              </span>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onOpenModal(video);
                }}
                title="معاينة الفيديو"
                aria-label={`معاينة ${getVideoName(video)}`}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
                  darkMode
                    ? "text-[#F7B83E] hover:bg-[#3D3320] hover:text-[#F7D75A]"
                    : "text-[#C77A00] hover:bg-[#FFF0C7] hover:text-[#9A5B00]"
                }`}
              >
                <PlayCircle size={21} strokeWidth={1.8} />
              </button>
            </div>
          ) : column === "date" ? (
            <div
              className={`flex min-w-0 items-center gap-2 text-[14px] font-normal ${
                darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
              }`}
            >
              <CalendarDays size={14} className="shrink-0" />
              <span className="min-w-0 truncate">{getDate(video)}</span>
            </div>
          ) : getColumnUrl(video, column) ? (
            <a
              href={getColumnUrl(video, column)!}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className={`block max-w-56 truncate text-[12px] underline underline-offset-2 ${
                darkMode ? "text-[#F7D75A] hover:text-[#FFC95C]" : "text-[#9A5B00] hover:text-[#C77A00]"
              }`}
              title={getColumnUrl(video, column)!}
            >
              فتح الرابط
            </a>
          ) : (
            <InfoCell
              icon={<Folder size={15} />}
              value={getColumnValue(video, column)}
            />
          )}
        </td>
      ))}
    </tr>
  );
}

function VideoMobileCard({
  video,
  columns,
  onView,
}: {
  video: VideoItem;
  columns: VideoTableColumn[];
  onView: (video: VideoItem) => void;
}) {
  const darkMode = useSavedTheme();

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onView(video)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onView(video);
        }
      }}
      title="اضغط لفتح التعديل"
      className={`group w-full min-w-0 cursor-pointer rounded-2xl border p-4 text-right shadow-sm transition max-[480px]:p-3 ${
        darkMode
          ? "border-[#4A443B] bg-[#2E2A25] text-[#FAF6EC] hover:border-[#F7B83E] hover:bg-[#38332D]"
          : "border-[#E6DCC6] bg-[#FFFFFF] text-[#363636] hover:border-[#B86E00] hover:bg-[#FFF6E0]"
      }`}
    >
      <div className={`flex min-w-0 items-center gap-3 border-b pb-3 ${darkMode ? "border-[#37322B]" : "border-[#F0E8D6]"}`}>
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          darkMode ? "bg-[#3D3320] text-[#F7B83E]" : "bg-[#FFF0C7] text-[#C77A00]"
        }`}>
          <FileVideo size={20} />
        </div>

        <div className="min-w-0 flex-1">
          <div className={`block w-full truncate text-[13px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
            {getVideoName(video)}
          </div>
          <div className={`mt-1 text-[10px] ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`}>
            #{video.Code}
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {columns.filter((column) => column !== "productName").map((column) => {
          const option = VIDEO_TABLE_COLUMN_OPTIONS.find((item) => item.key === column)!;
          return (
            <MobileInfoRow
              key={column}
              icon={column === "date" ? <CalendarDays size={15} /> : <Folder size={15} />}
              label={option.label}
            >
              {getColumnUrl(video, column) ? (
                <a
                  href={getColumnUrl(video, column)!}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className={`block truncate text-[12px] underline underline-offset-2 ${
                    darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]"
                  }`}
                >
                  فتح الرابط
                </a>
              ) : (
                <span className={`block truncate text-[12px] ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]"}`}>
                  {getColumnValue(video, column)}
                </span>
              )}
            </MobileInfoRow>
          );
        })}
      </div>
    </div>
  );
}

// function StatusBadge({
//   status,
// }: {
//   status: string | null | undefined;
// }) {
//   const normalizedStatus = String(status ?? "")
//     .trim()
//     .toUpperCase();

//   const isDraft = normalizedStatus === "DRAFT";

//   return (
//     <span
//       className={`
//         inline-flex items-center justify-center whitespace-nowrap
//         rounded-full px-3 py-1.5 text-[11px] font-semibold
//         ${
//           isDraft
//             ? "bg-amber-50 text-amber-600"
//             : "bg-emerald-50 text-emerald-600"
//         }
//       `}
//     >
//       {isDraft ? "مسودة" : "تم الإرسال"}
//     </span>
//   );
// }

/* =========================================================
   INFO CELL
   ========================================================= */

function InfoCell({
  icon,
  value,
}: {
  icon: React.ReactNode;
  value: string;
}) {
  const darkMode = useSavedTheme();
  return (
    <div className={`text-[14px] font-normal ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"} flex min-w-0 items-center gap-2 `}>
      <span className={`${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}  shrink-0 `}>
        {icon}
      </span>

      <span
        className="min-w-0 truncate"
        title={value}
      >
        {value}
      </span>
    </div>
  );
}

/* =========================================================
   MOBILE INFO ROW
   ========================================================= */

function MobileInfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  const darkMode = useSavedTheme();
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className={`${darkMode ? "text-[#8F887A]" : ""} flex w-25 shrink-0 items-center gap-2 text-[11px] font-medium text-[#766F63] max-[480px]:w-21.25`}>
        <span className={`${darkMode ? "text-[#8F887A]" : ""} shrink-0 text-[#766F63]`}>
          {icon}
        </span>

        <span>{label}</span>
      </div>

      <div className="min-w-0 flex-1">
        {children}
      </div>
    </div>
  );
}

/* =========================================================
   EMPTY DESKTOP ROW
   ========================================================= */

function EmptyTableRow({ colSpan }: { colSpan: number }) {
  const darkMode = useSavedTheme();
  return (
    <tr>
      <td
        colSpan={colSpan}
        className={`${darkMode ? "text-[#8F887A]" : ""} py-14 text-center text-sm text-[#766F63]`}
      >
        لا توجد فيديوهات مطابقة للبحث
      </td>
    </tr>
  );
}

/* =========================================================
   EMPTY MOBILE
   ========================================================= */

function EmptyMobileCard() {
  const darkMode = useSavedTheme();
  return (
    <div className={`rounded-xl border py-12 text-center text-sm ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#8F887A]" : "border-[#E6DCC6] bg-[#FFF6E0] text-[#766F63]"}`}>
      لا توجد فيديوهات مطابقة للبحث
    </div>
  );
}

/* =========================================================
   PAGINATION
   ========================================================= */

function Pagination({
  page,
  totalPages,
  total,
  limit,
  hasNextPage,
  hasPreviousPage,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onPageChange: (page: number) => void;
}) {
  const darkMode = useSavedTheme();
  const startItem = total === 0 ? 0 : (page - 1) * limit + 1;
  const endItem = Math.min(page * limit, total);

  return (
    <div
      dir="rtl"
      className={`${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"} flex flex-wrap items-center justify-between gap-3 border-t  px-4 py-4`}
    >
      {/* RESULTS INFO */}

      <span className={`text-xs ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" }`}>
        عرض{" "}
        <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
          {startItem}-{endItem}
        </span>
        {" "}من{" "}
        <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
          {total}
        </span>
        {" "}فيديو
      </span>

      {/* NAVIGATION */}

      <div className="flex items-center justify-center gap-2">
        <button type="button" disabled={!hasPreviousPage} onClick={() => onPageChange(page - 1)} className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${
            darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] hover:bg-[#FFF6E0]" }`}>        
          السابق
        </button>

        <span className={`min-w-24 text-center text-xs font-medium ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" }`}>
          صفحة{" "}
          <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
            {page}
          </span>
          {" "}من{" "}
          <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
            {totalPages}
          </span>
        </span>

        <button type="button" disabled={!hasNextPage} onClick={() => onPageChange(page + 1)} className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${
            darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] hover:bg-[#FFF6E0]" }`}>
          التالي
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   DATA HELPERS
   ========================================================= */

function getVideoName(video: VideoItem): string {
  return video.ItemName?.trim() || "-";
}

// function getItem(video: VideoItem): string {
//   return video.Item?.DescA?.trim() || "-";
// }

// function getSection(video: VideoItem): string {
//   return video.Sector?.DescA?.trim() || "-";
// }

// function getProductionEntity1(video: VideoItem): string {
//   return video.ProdEntity1?.DescA?.trim() || "-";
// }

function getDate(video: VideoItem): string {
  if (!video.TDate) {
    return "-";
  }

  return getArabicDayName(video.TDate) || "-";
}



// "use client";

// import { ArrowDown, ArrowUp, CalendarDays, FileVideo, Folder, Plus, Search, Columns3, ChevronDown, Check, PlayCircle } from "lucide-react";

// import { getArabicDayName } from "@/app/helpers/getArabicDayName";
// import { getThumbnailUrl } from "@/app/helpers/edit-video/editVideo.helpers";
// import { useMemo, useState } from "react";
// import ViewerVideoModal from "@/app/components/ViewerVideoModal";
// import { useSavedTheme } from "@/app/components/Layout/navbar";

// /* =========================================================
//    TYPES
//    ========================================================= */

// export interface DropdownEntity {
//   Code: number;
//   DescA: string;
// }

// export interface Employee {
//   Code: number;
//   Company_Code: number;
//   DescA?: string;
// }

// export interface VideoItem {
//   Code: number;

//   TDate: string;

//   Item_Code: number;
//   ProdEntity1_Code: number;
//   ProdEntity2_Code: number | null;
//   Sec_Code: number;

//   ItemSer_Code: number | null;
//   ItemSerialization?: DropdownEntity | null;
//   Translation_Code: number | null;
//   Translation?: DropdownEntity | null;
//   Channel_Code: number | null;
//   Channel?: DropdownEntity | null;

//   ItemType_Code: number | null;
//   EventType_Code: number | null;
//   ProdLine_Code: number | null;
//   ContentType_Code: number | null;

//   ItemName: string;

//   Event_Code: number | null;
//   Song_Code: number | null;
//   Speaker_Code: number | null;
//   Speaker2_Code?: number | null;

//   YouTubeLink: string | null;
//   FaceBookLink: string | null;
//   InstagramLink: string | null;

//   FileName: string | null;
//   DisplayedName?: string | null;
//   ImageLink: string | null;

//   Emp_Code: number | null;
//   Company_Code: number;

//   Sector: DropdownEntity | null;

//   Item_Type: DropdownEntity | null;
//   Event_Type: DropdownEntity | null;
//   Prod_Line: DropdownEntity | null;

//   Event: DropdownEntity | null;
//   Song: DropdownEntity | null;
//   Speaker: DropdownEntity | null;
//   Speaker2?: DropdownEntity | null;
//   Speakers?: DropdownEntity[] | null;
//   VideoSpeakers?: Array<{ Speaker?: DropdownEntity | null; Speaker_Code?: number | null }> | null;

//   ProdEntity1: DropdownEntity | null;
//   ProdEntity2: DropdownEntity | null;

//   Item: DropdownEntity | null;

//   Content_Type: DropdownEntity | null;

//   Employee: Employee | null;
// }

// /* =========================================================
//    SORT
//    ========================================================= */

// export type SortColumn =
//   | "Code" | "ItemName" | "Item" | "Sector" | "ProdEntity1"
//   | "RecordStatus" | "TDate" | "ItemType" | "Event" | "Speaker";

// export type SortDirection = "asc" | "desc";

// /* =========================================================
//    COLUMN SEARCH
//    ========================================================= */

// export interface VideoColumnSearch {
//   video: string;
//   item: string;
//   sector: string;
//   production: string;
// }

// /* =========================================================
//    PROPS
//    ========================================================= */

// interface VideosCardProps {

//   isViewer: boolean;

//   videos?: VideoItem[];

//   /* General filters */
//   search: string;
//   dateFrom: string;
//   dateTo: string;

//   activeFilter: "all" | "mine";

//   /* Sorting */
//   sortBy: SortColumn;
//   sortOrder: SortDirection;

//   /* Pagination */
//   total: number;
//   page: number;
//   limit: number;
//   totalPages: number;
//   hasNextPage: boolean;
//   hasPreviousPage: boolean;

//   /* Column search */
//   columnSearch: VideoColumnSearch;

//   /* General events */
//   onSearchChange: (value: string) => void;
//   onDateFromChange: (value: string) => void;
//   onDateToChange: (value: string) => void;

//   /* Column search events */
//   onColumnSearchChange: (
//     column: keyof VideoColumnSearch,
//     value: string
//   ) => void;

//   /* Sorting */
//   onSort: (column: SortColumn) => void;

//   /* Pagination */
//   onPageChange: (page: number) => void;

//   /* Actions */
//   onClear: () => void;
//   onAllVideos: () => void;
//   onMyVideos: () => void;
//   onAddVideo: () => void;

//   /*
//     Kept as onView for compatibility with the parent.
//     It now opens the Edit screen.
//   */
//   onView: (video: VideoItem) => void;
// }

// /* =========================================================
//    MAIN COMPONENT
//    ========================================================= */

// export default function VideosCard({
//   isViewer = false,
//   videos = [],

//   search,
//   dateFrom,
//   dateTo,

//   activeFilter,

//   sortBy,
//   sortOrder,

//   total,
//   page,
//   limit,
//   totalPages,
//   hasNextPage,
//   hasPreviousPage,

//   onSearchChange,
//   onDateFromChange,
//   onDateToChange,

//   onSort,

//   onPageChange,

//   onAllVideos,
//   onMyVideos,

//   onAddVideo,

//   onView,
// }: VideosCardProps) {

//   const darkMode = useSavedTheme();
//   const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
//   const [showColumnMenu, setShowColumnMenu] = useState(false);
//   // Five columns are visible by default (ItemName + four selected columns).
//   // The table supports up to seven columns in total.
//   const [reviewType, setReviewType] = useState<"none" | "liturgies" | "shamss">("none");
//   // The five base columns are always present: ItemName + these four.
//   const baseColumns: VideoTableColumn[] = ["itemType", "event", "speaker", "date"];
//   const [visibleColumns, setVisibleColumns] = useState<VideoTableColumn[]>(baseColumns);
//   const [columnFilters, setColumnFilters] = useState<Partial<Record<VideoTableColumn, string>>>({});

//   const defaultReviewColumns: VideoTableColumn[] = [
//     "itemType",
//     "event",
//     "speaker",
//     "date",
//   ];

//   const handleReviewTypeChange = (type: "none" | "liturgies" | "shamss") => {
//     setReviewType(type);

//     const contextualColumns: VideoTableColumn[] =
//       type === "liturgies"
//         ? ["eventType", "production2"]
//         : type === "shamss"
//           ? ["translation", "productionLine"]
//           : [];

//     // Keep all five base columns and append the two columns for the selected review type.
//     setVisibleColumns([...defaultReviewColumns, ...contextualColumns]);
//   };

//   const reviewColumnOptions = VIDEO_TABLE_COLUMN_OPTIONS.filter((option) => {
//     const contextualColumns: VideoTableColumn[] = ["eventType", "production2", "translation", "productionLine"];
//     if (!contextualColumns.includes(option.key)) return true;
//     if (reviewType === "none") return false;
//     return reviewType === "liturgies"
//       ? ["eventType", "production2"].includes(option.key)
//       : ["translation", "productionLine"].includes(option.key);
//   });

//   const toggleColumn = (column: VideoTableColumn) => {
//     if (column === "productName") return;
//     setVisibleColumns((current) => {
//       if (current.includes(column)) return current.filter((item) => item !== column);
//       if (current.length >= 6) return current;
//       return [...current, column];
//     });
//   };

//   const tableColumns = useMemo<VideoTableColumn[]>(
//     () => ["productName", ...visibleColumns],
//     [visibleColumns]
//   );
//   const filteredVideos = useMemo(
//     () => videos.filter((video) =>
//       tableColumns.every((column) => {
//         const query = (columnFilters[column] ?? "").trim().toLocaleLowerCase();
//         if (!query) return true;
//         return getColumnValue(video, column).toLocaleLowerCase().includes(query);
//       })
//     ),
//     [videos, columnFilters, tableColumns]
//   );

//   const handleColumnFilterChange = (column: VideoTableColumn, value: string) => {
//     setColumnFilters((current) => ({ ...current, [column]: value }));
//   };

//   return (
//     <section dir="rtl" className={`mt-4 w-full min-w-0 overflow-visible rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors ${ darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] shadow-none" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A]" }`} >
//       <VideoToolbar
//         isViewer={isViewer}
//         total={total}
//         search={search}
//         dateFrom={dateFrom}
//         dateTo={dateTo}
//         activeFilter={activeFilter}
//         onSearchChange={onSearchChange}
//         onDateFromChange={onDateFromChange}
//         onDateToChange={onDateToChange}
//         onAllVideos={onAllVideos}
//         onMyVideos={onMyVideos}
//         onAddVideo={onAddVideo}
//         showColumnMenu={showColumnMenu}
//         setShowColumnMenu={setShowColumnMenu}
//         visibleColumns={visibleColumns}
//         toggleColumn={toggleColumn}
//         reviewType={reviewType}
//         onReviewTypeChange={handleReviewTypeChange}
//         reviewColumnOptions={reviewColumnOptions}
//       />

//       {isViewer ? (
//         /* =========================================
//            VIEWER: READ ONLY CARDS
//            ========================================= */
//         <ViewerVideoGrid
//           videos={videos}
//           onView={(video) => setSelectedVideo(video)}
//         />
//       ) : (
//         /* =========================================
//            ADMIN / EMPLOYEE: EXISTING TABLE
//            ========================================= */
//         <>
//           {/* DESKTOP TABLE */}
//           <div className="hidden w-full overflow-x-auto lg:block">
//             <table className="w-full min-w-212.5 border-collapse">
//               <thead>
//                 <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
//                   {tableColumns.map((column) => {
//                     const config = VIDEO_TABLE_COLUMN_OPTIONS.find((item) => item.key === column)!;
//                     return <th key={column} className="px-5 py-3 text-right">
//                       <TableHeader title={config.label} sortColumn={config.sortColumn} currentSortColumn={sortBy} sortDirection={sortOrder} onSort={onSort} />
//                     </th>;
//                   })}
//                 </tr>
//                 <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]"}`}>
//                   {tableColumns.map((column) => {
//                     const config = VIDEO_TABLE_COLUMN_OPTIONS.find((item) => item.key === column)!;
//                     return (
//                       <th key={column} className="min-w-36 px-3 py-2">
//                         <SearchInput
//                           value={columnFilters[column] ?? ""}
//                           onChange={(value) => handleColumnFilterChange(column, value)}
//                           placeholder={`بحث ${config.label}...`}
//                         />
//                       </th>
//                     );
//                   })}
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredVideos.map((video) => (
//                   <VideoRow
//                     key={video.Code}
//                     video={video}
//                     columns={tableColumns}
//                     onView={onView}
//                     onOpenModal={(selected) => setSelectedVideo(selected)}
//                   />
//                 ))}
//                 {filteredVideos.length === 0 && <EmptyTableRow colSpan={tableColumns.length} />}
//               </tbody>
//             </table>
//           </div>

//           {/* MOBILE / TABLET */}
//           <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
//             {filteredVideos.map((video) => (
//               <VideoMobileCard
//                 key={video.Code}
//                 video={video}
//                 columns={tableColumns}
//                 onView={onView}
//               />
//             ))}

//             {filteredVideos.length === 0 && <EmptyMobileCard />}
//           </div>
//         </>
//       )}

//       {/* VIDEO PREVIEW MODAL: AVAILABLE FOR VIEWER, ADMIN AND EMPLOYEE */}
//       <ViewerVideoModal
//         video={selectedVideo}
//         onClose={() => setSelectedVideo(null)}
//       />

//       {/* PAGINATION: BOTH MODES */}
//       {total > 0 && (
//         <Pagination
//           page={page}
//           totalPages={totalPages}
//           total={total}
//           limit={limit}
//           hasNextPage={hasNextPage}
//           hasPreviousPage={hasPreviousPage}
//           onPageChange={onPageChange}
//         />
//       )}
//     </section>
//   );
// }

// /* =========================================================
//    TOOLBAR
//    ========================================================= */

// function VideoToolbar({
//   isViewer,
//   total,
//   search,
//   dateFrom,
//   dateTo,
//   activeFilter,
//   onSearchChange,
//   onDateFromChange,
//   onDateToChange,
//   onAllVideos,
//   onMyVideos,
//   onAddVideo,
//   showColumnMenu,
//   setShowColumnMenu,
//   visibleColumns,
//   toggleColumn,
//   reviewType,
//   onReviewTypeChange,
//   reviewColumnOptions,
// }: {
//   isViewer: boolean;
//   total: number;
//   search: string;
//   dateFrom: string;
//   dateTo: string;
//   activeFilter: "all" | "mine";
//   onSearchChange: (value: string) => void;
//   onDateFromChange: (value: string) => void;
//   onDateToChange: (value: string) => void;
//   onAllVideos: () => void;
//   onMyVideos: () => void;
//   onAddVideo: () => void;
//   showColumnMenu: boolean;
//   setShowColumnMenu: (value: boolean | ((current: boolean) => boolean)) => void;
//   visibleColumns: VideoTableColumn[];
//   toggleColumn: (column: VideoTableColumn) => void;
//   reviewType: "none" | "liturgies" | "shamss";
//   onReviewTypeChange: (type: "none" | "liturgies" | "shamss") => void;
//   reviewColumnOptions: typeof VIDEO_TABLE_COLUMN_OPTIONS;
// }) {
//   const darkMode = useSavedTheme();
//   return (
//     <div className={`border-b px-5 py-4 max-[600px]:px-4 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]"}`}>
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div className={`${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"} flex shrink-0 items-center gap-2`}>
//           <FileVideo
//             size={19}
//             strokeWidth={2}
//             className={`${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} `}
//           />

//           <span className={`whitespace-nowrap text-[17px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//             الفيديوهات
//           </span>

//           <span className={`${darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00]"} flex h-6 min-w-6 items-center justify-center rounded-full  px-1.5 text-[11px] font-semibold `}>
//             {total}
//           </span>
//         </div>

//         <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
//           {/* GENERAL SEARCH */}
//           <div className="relative w-61.25 max-[700px]:w-50 max-[600px]:min-w-0 max-[600px]:flex-1">
//             <Search
//               size={16}
//               className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 `}
//             />

//             <input
//               value={search}
//               onChange={(e) => onSearchChange(e.target.value)}
//               placeholder="ابحث باسم المنتج (ItemName) أو الملف ..."
//               className={`h-10 w-full rounded-lg border pr-9 pl-9 text-[12px] outline-none transition focus:ring-2 ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7D75A] focus:ring-[#F7D75A]/20" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] placeholder:text-[#766F63] focus:border-[#B86E00] focus:ring-[#B86E00]/15"}`}
//             />

//             {search && (
//               <ClearButton
//                 onClick={() => onSearchChange("")}
//                 label="مسح البحث"
//               />
//             )}
//           </div>

//           {!isViewer && (
//             <div className="relative shrink-0">
//               <button
//                 type="button"
//                 onClick={() => setShowColumnMenu((value) => !value)}
//                 aria-expanded={showColumnMenu}
//                 className={`${darkMode ? "border-[#4A443B] bg-[#3D3320] text-[#F7D75A] hover:bg-[#48423A]" : "border-[#E6DCC6] bg-[#FFF0C7] text-[#9A5B00] hover:border-[#B86E00] hover:bg-[#FFF0C7]"} flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition `}
//               >
//                 <Columns3 size={15} />
//                 مراجعة الانتاج
//                 <ChevronDown size={14} className={`transition-transform ${showColumnMenu ? "rotate-180" : ""}`} />
//               </button>

//               {showColumnMenu && (
//                 <div className={`${darkMode ? "border-[#4A443B] bg-[#38332D]" : "border-[#E6DCC6] bg-[#FFFFFF]"} absolute right-0 top-12 z-40 max-h-[min(70vh,520px)] w-64 overflow-y-auto rounded-xl border p-2 shadow-xl`}>
//                   <p className={`${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"} px-2 pb-2 pt-1 text-[11px] font-bold `}>
//                     الأعمدة الأساسية ثابتة (5)، والاختيار يضيف عمودين ليصبح الإجمالي 7
//                   </p>

//                   <div className={`mb-2 grid grid-cols-3 gap-1 rounded-lg p-1 ${darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}`}>
//                     <button
//                       type="button"
//                       onClick={() => onReviewTypeChange("none")}
//                       className={`rounded-md px-2 py-2 text-[10px] font-semibold transition ${
//                         reviewType === "none"
//                           ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00] shadow-sm"
//                           : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                       }`}
//                     >
//                       بدون تحديد
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => onReviewTypeChange("liturgies")}
//                       className={`rounded-md px-2 py-2 text-[11px] font-semibold transition ${
//                         reviewType === "liturgies"
//                           ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00] shadow-sm"
//                           : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                       }`}
//                     >
//                       ليتورجيات وخدمات
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => onReviewTypeChange("shamss")}
//                       className={`rounded-md px-2 py-2 text-[11px] font-semibold transition ${
//                         reviewType === "shamss"
//                           ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00] shadow-sm"
//                           : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                       }`}
//                     >
//                       شمس البر
//                     </button>
//                   </div>

//                   <p className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} px-2 pb-2 text-[10px]`}>
//                     الأعمدة الأساسية الخمسة ثابتة، ويمكن إضافة عمودين حسب جهة المراجعة
//                   </p>
//                   {reviewColumnOptions.map((option) => {
//                     const checked = option.key === "productName" || visibleColumns.includes(option.key);
//                     const disabled = option.key === "productName" || (!checked && visibleColumns.length >= 6);
//                     return (
//                       <button
//                         key={option.key}
//                         type="button"
//                         onClick={() => toggleColumn(option.key)}
//                         disabled={disabled}
//                         className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-right text-xs transition ${
//                           checked
//                             ? darkMode
//                               ? "bg-[#3D3320] font-semibold text-[#F7D75A]"
//                               : "bg-[#FFF0C7] font-semibold text-[#9A5B00]"
//                             : darkMode
//                               ? "text-[#E6E0D3] hover:bg-[#38332D]"
//                               : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                         } ${disabled && option.key !== "productName" ? "cursor-not-allowed opacity-40" : ""}`}
//                       >
//                         <span>{option.label}</span>
//                         {checked && <Check size={14} />}
//                         {option.key === "productName" && <span className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} text-[9px]`}>ثابت</span>}
//                       </button>
//                     );
//                   })}
//                   <p className={`mt-2 border-t px-2 pt-2 text-[10px] ${darkMode ? "border-[#37322B] text-[#8F887A]" : "border-[#F0E8D6] text-[#766F63]"}`}>
//                     الحد الأقصى 7 أعمدة في الجدول (بما فيها اسم المنتج).
//                   </p>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* ADMIN / EMPLOYEE ONLY */}
//           {!isViewer && (
//             <>
//               <div className={`${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFFFFF]"} flex h-10 shrink-0 items-center rounded-lg border p-1`}>
//                 <button
//                   type="button"
//                   onClick={onAllVideos}
//                   className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${
//                     activeFilter === "all"
//                       ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00]"
//                       : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                   }`}
//                 >
//                   كل الفيديوهات
//                 </button>

//                 <button
//                   type="button"
//                   onClick={onMyVideos}
//                   className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${
//                     activeFilter === "mine"
//                       ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00]"
//                       : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                   }`}
//                 >
//                   فيديوهاتي
//                 </button>
//               </div>
//             </>
//           )}

//           {/* DATE FILTERS: BOTH */}
//           <DateFilter
//             label="من التاريخ"
//             value={dateFrom}
//             onChange={onDateFromChange}
//           />

//           <DateFilter
//             label="إلى التاريخ"
//             value={dateTo}
//             onChange={onDateToChange}
//           />

//           {/* ADD VIDEO: ADMIN / EMPLOYEE ONLY */}
//           {!isViewer && (
//             <button
//               type="button"
//               onClick={onAddVideo}
//               className={`flex h-10 shrink-0 items-center gap-1.5 rounded-lg px-4 text-[12px] font-semibold  shadow-sm transition active:scale-[0.98] max-[600px]:w-full max-[600px]:justify-center
//               ${`bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]`}`}
//               // bg-indigo-600 hover:bg-indigo-700 text-white
//             >
//               <Plus size={16} />
//               <span>إضافة منتج</span>
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


// function ViewerVideoGrid({
//   videos,
//   onView,
// }: {
//   videos: VideoItem[];
//   onView: (video: VideoItem) => void;
// }) {
//   const darkMode = useSavedTheme();

//   if (videos.length === 0) return <EmptyMobileCard />;

//   return (
//     <div className={`grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 ${darkMode ? "bg-[#2E2A25]" : "bg-[#FFFFFF]"}`}>
//       {videos.map((video) => (
//         <button
//           key={video.Code}
//           type="button"
//           onClick={() => onView(video)}
//           className={`group overflow-hidden rounded-2xl border text-right shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 ${
//             darkMode
//               ? "border-[#4A443B] bg-[#2E2A25] text-[#FAF6EC] hover:border-[#F7B83E] hover:bg-[#38332D] focus:ring-[#F7D75A]/40"
//               : "border-[#E6DCC6] bg-[#FFFFFF] text-[#363636] hover:border-[#B86E00] hover:bg-[#FFF6E0] focus:ring-[#B86E00]/30"
//           }`}
//         >
//           <div className={`relative flex aspect-video items-center justify-center overflow-hidden ${
//             darkMode ? "bg-[#26231F]" : "bg-linear-to-br from-[#FFF6E0] to-[#F0E8D6]"
//           }`}>
//             {video.ImageLink ? (
//               // eslint-disable-next-line @next/next/no-img-element
//               <img
//                 src={getThumbnailUrl(video.ImageLink)}
//                 alt={getVideoName(video)}
//                 className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
//                 onError={(event) => {
//                   const imageElement = event.currentTarget;
//                   imageElement.style.display = "none";
//                   const fallbackElement = imageElement.nextElementSibling;
//                   if (fallbackElement instanceof HTMLElement) {
//                     fallbackElement.classList.remove("hidden");
//                   }
//                 }}
//               />
//             ) : null}

//             <div className={`absolute inset-0 flex items-center justify-center ${video.ImageLink ? "hidden" : ""}`}>
//               <FileVideo size={48} className={`transition group-hover:scale-110 ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`} />
//             </div>

//             {/* <span className={`absolute bottom-3 right-3 rounded-lg px-2.5 py-1 text-xs font-semibold ${
//               darkMode ? "bg-[#1F1D1A]/90 text-[#E6E0D3]" : "bg-[#FFFDF8]/95 text-[#4A4A4A]"
//             }`}>
//               #{video.Code}
//             </span> */}
//           </div>

//           <div className="space-y-3 p-4">
//             <h3 className={`line-clamp-2 text-sm font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//               {getVideoName(video)}
//             </h3>

//             <div className={`flex items-center justify-between border-t pt-3 ${darkMode ? "border-[#37322B]" : "border-[#F0E8D6]"}`}>
//               <span className={`flex items-center gap-1.5 text-xs ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`}>
//                 <CalendarDays size={14} />
//                 {getDate(video)}
//               </span>
//               <span className={`text-xs font-semibold ${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}`}>
//                 مشاهدة الفيديو ←
//               </span>
//             </div>
//           </div>
//         </button>
//       ))}
//     </div>
//   );
// }

// /* ===== DATE FILTER ===== */
// function DateFilter({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  
//   const darkMode = useSavedTheme();
  
//   return (
//     <div className="relative shrink-0 max-[600px]:flex-1">
//       <label className={`absolute -top-2 right-2 z-10 px-1 text-[9px] ${darkMode ? "bg-[#26231F] text-[#B8B0A0]" : "bg-[#FFFFFF] text-[#766F63]"}`}> {label} </label>
//       <input type="date" value={value} onChange={(e) => onChange(e.target.value)} className={`${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3]" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#5E5A52]"} px-3 text-[11px] h-10 w-33.75 rounded-lg border outline-none focus:border-blue-400 max-[600px]:w-full`} />
//     </div>
//   );
// }

// /* =========================================================
//    TABLE HEADER
//    ========================================================= */

// function TableHeader({
//   title,
//   sortColumn,
//   currentSortColumn,
//   sortDirection,
//   onSort,
// }: {
//   title: string;
//   sortColumn: SortColumn;
//   currentSortColumn: SortColumn;
//   sortDirection: SortDirection;
//   onSort: (column: SortColumn) => void;
// }) {
//   const darkMode = useSavedTheme();
//   const active = currentSortColumn === sortColumn;

//   return (
//     <button
//       type="button"
//       onClick={() => onSort(sortColumn)}
//       className={`${darkMode ? "text-[#F7D75A]" : "hover:text-[#9A5B00]"} flex w-full items-center justify-between gap-2 text-right transition `}
//     >
//       <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#5E5A52]"} text-[12px] font-semibold `}>
//         {title}
//       </span>

//       {!active && (
//         <span className={`${darkMode ? "text-[#8F887A]" : ""} text-[15px] text-[#766F63]`}>↕</span>
//       )}

//       {active && sortDirection === "asc" && (
//         <ArrowUp size={14} className={`${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}`} />
//       )}

//       {active && sortDirection === "desc" && (
//         <ArrowDown size={14} className={`${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}`} />
//       )}
//     </button>
//   );
// }

// /* =========================================================
//    SEARCH INPUT
//    ========================================================= */

// function SearchInput({
//   value,
//   onChange,
//   placeholder,
// }: {
//   value: string;
//   onChange: (value: string) => void;
//   placeholder: string;
// }) {
//   const darkMode = useSavedTheme();
//   return (
//     <div className="relative">
//       <Search
//         size={14}
//         className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 `}
//       />

//       <input
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder={placeholder}
//         className={`h-9 w-full rounded-md border pr-8 pl-8 text-[11px] outline-none ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7D75A] focus:ring-[#F7D75A]/20" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] placeholder:text-[#766F63] focus:border-[#B86E00] focus:ring-[#B86E00]/15"}`}
//         />

//       {value && (
//         <ClearButton
//           onClick={() => onChange("")}
//           label="مسح البحث"
//         />
//       )}
//     </div>
//   );
// }

// /* =========================================================
//    CLEAR BUTTON
//    ========================================================= */

// function ClearButton({
//   onClick,
//   label,
// }: {
//   onClick: () => void;
//   label: string;
// }) {
//   const darkMode = useSavedTheme();
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} absolute left-2 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-[14px] leading-none text-[#766F63] transition hover:bg-[#FFF0C7] hover:text-[#6F4200]`}
//       aria-label={label}
//     >
//       ×
//     </button>
//   );
// }

// /* =========================================================
//    DESKTOP ROW
//    ========================================================= */

// type VideoTableColumn =
//   | "productName" | "code" | "item" | "itemType" | "sector"
//   | "event" | "eventType" | "speaker" | "song" | "production1"
//   | "production2" | "productionLine" | "contentType" | "channel"
//   | "translation" | "itemSerial" | "employee" | "date"
//   | "youtubeLink" | "facebookLink" | "instagramLink" | "videoFile" | "thumbnail";

// const VIDEO_TABLE_COLUMN_OPTIONS: {
//   key: VideoTableColumn;
//   label: string;
//   sortColumn: SortColumn;
// }[] = [
//   { key: "productName", label: "اسم المنتج", sortColumn: "ItemName" },
//   { key: "code", label: "كود الفيديو", sortColumn: "Code" },
//   { key: "item", label: "الصنف", sortColumn: "Item" },
//   { key: "itemType", label: "نوع المنتج", sortColumn: "ItemType" },
//   { key: "sector", label: "القطاع", sortColumn: "Sector" },
//   { key: "event", label: "اسم ال Event", sortColumn: "Event" },
//   { key: "eventType", label: "نوع الحدث", sortColumn: "Event" },
//   { key: "speaker", label: "المتكلم", sortColumn: "Speaker" },
//   { key: "song", label: "الترنيمة", sortColumn: "Speaker" },
//   { key: "production1", label: "جهة الإنتاج 1", sortColumn: "ProdEntity1" },
//   { key: "production2", label: "جهة الإنتاج 2", sortColumn: "ProdEntity1" },
//   { key: "productionLine", label: "خط الإنتاج", sortColumn: "ProdEntity1" },
//   { key: "contentType", label: "نوع المحتوى", sortColumn: "ItemType" },
//   { key: "channel", label: "القناة", sortColumn: "ItemType" },
//   { key: "translation", label: "الترجمة", sortColumn: "ItemType" },
//   { key: "itemSerial", label: "مسلسل المنتج", sortColumn: "Code" },
//   { key: "employee", label: "الموظف", sortColumn: "Code" },
//   // { key: "status", label: "الحالة", sortColumn: "RecordStatus" },
//   { key: "date", label: "التاريخ", sortColumn: "TDate" },
//   { key: "youtubeLink", label: "YouTube LINK", sortColumn: "Code" },
//   { key: "facebookLink", label: "Facebook LINK", sortColumn: "Code" },
//   { key: "instagramLink", label: "Instagram LINK", sortColumn: "Code" },
//   { key: "videoFile", label: "ملف الفيديو", sortColumn: "Code" },
//   { key: "thumbnail", label: "الصورة المصغرة", sortColumn: "Code" },
// ];

// function getColumnValue(video: VideoItem, column: VideoTableColumn): string {
//   switch (column) {
//     case "productName": return getVideoName(video);
//     case "code": return String(video.Code ?? "-");
//     case "item": return video.Item?.DescA?.trim() || "-";
//     case "itemType": return video.Item_Type?.DescA?.trim() || "-";
//     case "sector": return video.Sector?.DescA?.trim() || "-";
//     case "event": return video.Event?.DescA?.trim() || "-";
//     case "eventType": return video.Event_Type?.DescA?.trim() || "-";
//     case "speaker": {
//       const speakers = [
//         ...(Array.isArray(video.VideoSpeakers) ? video.VideoSpeakers.map((entry) => entry.Speaker).filter((speaker): speaker is DropdownEntity => Boolean(speaker)) : []),
//         ...(Array.isArray(video.Speakers) ? video.Speakers : []),
//         ...(video.Speaker ? [video.Speaker] : []),
//         ...(video.Speaker2 ? [video.Speaker2] : []),
//       ];
//       const uniqueNames = [...new Set(speakers.map((speaker) => speaker?.DescA?.trim()).filter(Boolean))];
//       return uniqueNames.join(" / ") || "-";
//     }
//     case "song": return video.Song?.DescA?.trim() || "-";
//     case "production1": return video.ProdEntity1?.DescA?.trim() || "-";
//     case "production2": return video.ProdEntity2?.DescA?.trim() || "-";
//     case "productionLine": return video.Prod_Line?.DescA?.trim() || "-";
//     case "contentType": return video.Content_Type?.DescA?.trim() || "-";
//     case "channel": return video.Channel?.DescA?.trim() || "-";
//     case "translation": return video.Translation?.DescA?.trim() || "-";
//     case "itemSerial": return video.ItemSerialization?.DescA?.trim() || "-";
//     case "employee": return video.Employee?.DescA?.trim() || "-";
//     case "youtubeLink": return video.YouTubeLink?.trim() || "-";
//     case "facebookLink": return video.FaceBookLink?.trim() || "-";
//     case "instagramLink": return video.InstagramLink?.trim() || "-";
//     case "videoFile": return video.FileName?.trim() || "-";
//     case "thumbnail": return video.ImageLink?.trim() || "-";
//     // case "status": return video.RecordStatus || "-";
//     case "date": return getDate(video);
//   }
// }

// function getColumnUrl(video: VideoItem, column: VideoTableColumn): string | null {
//   switch (column) {
//     case "youtubeLink": return video.YouTubeLink?.trim() || null;
//     case "facebookLink": return video.FaceBookLink?.trim() || null;
//     case "instagramLink": return video.InstagramLink?.trim() || null;
//     default: return null;
//   }
// }

// function VideoRow({
//   video,
//   columns,
//   onView,
//   onOpenModal,
// }: {
//   video: VideoItem;
//   columns: VideoTableColumn[];
//   onView: (video: VideoItem) => void;
//   onOpenModal: (video: VideoItem) => void;
// }) {
//   const darkMode = useSavedTheme();

//   return (
//     <tr
//       onClick={() => onView(video)}
//       className={`${
//         darkMode
//           ? "border-[#37322B] hover:bg-[#38332D] border-b"
//           : "hover:bg-[#FFF6E0] border-b border-[#F0E8D6]"
//       } group cursor-pointer transition`}
//       title="اضغط لفتح صفحة التعديل"
//     >
//       {columns.map((column) => (
//         <td key={column} className="max-w-0 px-5 py-4">
//           {column === "productName" ? (
//             <div className="flex w-full min-w-0 items-center gap-3 text-right">
//               <div
//                 className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
//                   darkMode
//                     ? "bg-[#3D3320] text-[#F7B83E]"
//                     : "bg-[#FFF0C7] text-[#C77A00]"
//                 }`}
//               >
//                 <FileVideo size={20} />
//               </div>

//               <span
//                 className={`block min-w-0 flex-1 truncate text-[14px] font-bold ${
//                   darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
//                 }`}
//                 title={getVideoName(video)}
//               >
//                 {getVideoName(video)}
//               </span>

//               <button
//                 type="button"
//                 onClick={(event) => {
//                   event.stopPropagation();
//                   onOpenModal(video);
//                 }}
//                 title="معاينة الفيديو"
//                 aria-label={`معاينة ${getVideoName(video)}`}
//                 className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
//                   darkMode
//                     ? "text-[#F7B83E] hover:bg-[#3D3320] hover:text-[#F7D75A]"
//                     : "text-[#C77A00] hover:bg-[#FFF0C7] hover:text-[#9A5B00]"
//                 }`}
//               >
//                 <PlayCircle size={21} strokeWidth={1.8} />
//               </button>
//             </div>
//           ) : column === "date" ? (
//             <div
//               className={`flex min-w-0 items-center gap-2 text-[14px] font-normal ${
//                 darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
//               }`}
//             >
//               <CalendarDays size={14} className="shrink-0" />
//               <span className="min-w-0 truncate">{getDate(video)}</span>
//             </div>
//           ) : getColumnUrl(video, column) ? (
//             <a
//               href={getColumnUrl(video, column)!}
//               target="_blank"
//               rel="noopener noreferrer"
//               onClick={(event) => event.stopPropagation()}
//               className={`block max-w-56 truncate text-[12px] underline underline-offset-2 ${
//                 darkMode ? "text-[#F7D75A] hover:text-[#FFC95C]" : "text-[#9A5B00] hover:text-[#C77A00]"
//               }`}
//               title={getColumnUrl(video, column)!}
//             >
//               فتح الرابط
//             </a>
//           ) : (
//             <InfoCell
//               icon={<Folder size={15} />}
//               value={getColumnValue(video, column)}
//             />
//           )}
//         </td>
//       ))}
//     </tr>
//   );
// }

// function VideoMobileCard({
//   video,
//   columns,
//   onView,
// }: {
//   video: VideoItem;
//   columns: VideoTableColumn[];
//   onView: (video: VideoItem) => void;
// }) {
//   const darkMode = useSavedTheme();

//   return (
//     <div
//       role="button"
//       tabIndex={0}
//       onClick={() => onView(video)}
//       onKeyDown={(event) => {
//         if (event.key === "Enter" || event.key === " ") {
//           event.preventDefault();
//           onView(video);
//         }
//       }}
//       title="اضغط لفتح التعديل"
//       className={`group w-full min-w-0 cursor-pointer rounded-2xl border p-4 text-right shadow-sm transition max-[480px]:p-3 ${
//         darkMode
//           ? "border-[#4A443B] bg-[#2E2A25] text-[#FAF6EC] hover:border-[#F7B83E] hover:bg-[#38332D]"
//           : "border-[#E6DCC6] bg-[#FFFFFF] text-[#363636] hover:border-[#B86E00] hover:bg-[#FFF6E0]"
//       }`}
//     >
//       <div className={`flex min-w-0 items-center gap-3 border-b pb-3 ${darkMode ? "border-[#37322B]" : "border-[#F0E8D6]"}`}>
//         <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
//           darkMode ? "bg-[#3D3320] text-[#F7B83E]" : "bg-[#FFF0C7] text-[#C77A00]"
//         }`}>
//           <FileVideo size={20} />
//         </div>

//         <div className="min-w-0 flex-1">
//           <div className={`block w-full truncate text-[13px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//             {getVideoName(video)}
//           </div>
//           <div className={`mt-1 text-[10px] ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`}>
//             #{video.Code}
//           </div>
//         </div>
//       </div>

//       <div className="mt-4 space-y-3">
//         {columns.filter((column) => column !== "productName").map((column) => {
//           const option = VIDEO_TABLE_COLUMN_OPTIONS.find((item) => item.key === column)!;
//           return (
//             <MobileInfoRow
//               key={column}
//               icon={column === "date" ? <CalendarDays size={15} /> : <Folder size={15} />}
//               label={option.label}
//             >
//               {getColumnUrl(video, column) ? (
//                 <a
//                   href={getColumnUrl(video, column)!}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   onClick={(event) => event.stopPropagation()}
//                   className={`block truncate text-[12px] underline underline-offset-2 ${
//                     darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]"
//                   }`}
//                 >
//                   فتح الرابط
//                 </a>
//               ) : (
//                 <span className={`block truncate text-[12px] ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]"}`}>
//                   {getColumnValue(video, column)}
//                 </span>
//               )}
//             </MobileInfoRow>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// // function StatusBadge({
// //   status,
// // }: {
// //   status: string | null | undefined;
// // }) {
// //   const normalizedStatus = String(status ?? "")
// //     .trim()
// //     .toUpperCase();

// //   const isDraft = normalizedStatus === "DRAFT";

// //   return (
// //     <span
// //       className={`
// //         inline-flex items-center justify-center whitespace-nowrap
// //         rounded-full px-3 py-1.5 text-[11px] font-semibold
// //         ${
// //           isDraft
// //             ? "bg-amber-50 text-amber-600"
// //             : "bg-emerald-50 text-emerald-600"
// //         }
// //       `}
// //     >
// //       {isDraft ? "مسودة" : "تم الإرسال"}
// //     </span>
// //   );
// // }

// /* =========================================================
//    INFO CELL
//    ========================================================= */

// function InfoCell({
//   icon,
//   value,
// }: {
//   icon: React.ReactNode;
//   value: string;
// }) {
//   const darkMode = useSavedTheme();
//   return (
//     <div className={`text-[14px] font-normal ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"} flex min-w-0 items-center gap-2 `}>
//       <span className={`${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}  shrink-0 `}>
//         {icon}
//       </span>

//       <span
//         className="min-w-0 truncate"
//         title={value}
//       >
//         {value}
//       </span>
//     </div>
//   );
// }

// /* =========================================================
//    MOBILE INFO ROW
//    ========================================================= */

// function MobileInfoRow({
//   icon,
//   label,
//   children,
// }: {
//   icon: React.ReactNode;
//   label: string;
//   children: React.ReactNode;
// }) {
//   const darkMode = useSavedTheme();
//   return (
//     <div className="flex min-w-0 items-center gap-3">
//       <div className={`${darkMode ? "text-[#8F887A]" : ""} flex w-25 shrink-0 items-center gap-2 text-[11px] font-medium text-[#766F63] max-[480px]:w-21.25`}>
//         <span className={`${darkMode ? "text-[#8F887A]" : ""} shrink-0 text-[#766F63]`}>
//           {icon}
//         </span>

//         <span>{label}</span>
//       </div>

//       <div className="min-w-0 flex-1">
//         {children}
//       </div>
//     </div>
//   );
// }

// /* =========================================================
//    EMPTY DESKTOP ROW
//    ========================================================= */

// function EmptyTableRow({ colSpan }: { colSpan: number }) {
//   const darkMode = useSavedTheme();
//   return (
//     <tr>
//       <td
//         colSpan={colSpan}
//         className={`${darkMode ? "text-[#8F887A]" : ""} py-14 text-center text-sm text-[#766F63]`}
//       >
//         لا توجد فيديوهات مطابقة للبحث
//       </td>
//     </tr>
//   );
// }

// /* =========================================================
//    EMPTY MOBILE
//    ========================================================= */

// function EmptyMobileCard() {
//   const darkMode = useSavedTheme();
//   return (
//     <div className={`rounded-xl border py-12 text-center text-sm ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#8F887A]" : "border-[#E6DCC6] bg-[#FFF6E0] text-[#766F63]"}`}>
//       لا توجد فيديوهات مطابقة للبحث
//     </div>
//   );
// }

// /* =========================================================
//    PAGINATION
//    ========================================================= */

// function Pagination({
//   page,
//   totalPages,
//   total,
//   limit,
//   hasNextPage,
//   hasPreviousPage,
//   onPageChange,
// }: {
//   page: number;
//   totalPages: number;
//   total: number;
//   limit: number;
//   hasNextPage: boolean;
//   hasPreviousPage: boolean;
//   onPageChange: (page: number) => void;
// }) {
//   const darkMode = useSavedTheme();
//   const startItem = total === 0 ? 0 : (page - 1) * limit + 1;
//   const endItem = Math.min(page * limit, total);

//   return (
//     <div
//       dir="rtl"
//       className={`${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"} flex flex-wrap items-center justify-between gap-3 border-t  px-4 py-4`}
//     >
//       {/* RESULTS INFO */}

//       <span className={`text-xs ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" }`}>
//         عرض{" "}
//         <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
//           {startItem}-{endItem}
//         </span>
//         {" "}من{" "}
//         <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
//           {total}
//         </span>
//         {" "}فيديو
//       </span>

//       {/* NAVIGATION */}

//       <div className="flex items-center justify-center gap-2">
//         <button type="button" disabled={!hasPreviousPage} onClick={() => onPageChange(page - 1)} className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${
//             darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] hover:bg-[#FFF6E0]" }`}>        
//           السابق
//         </button>

//         <span className={`min-w-24 text-center text-xs font-medium ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" }`}>
//           صفحة{" "}
//           <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
//             {page}
//           </span>
//           {" "}من{" "}
//           <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
//             {totalPages}
//           </span>
//         </span>

//         <button type="button" disabled={!hasNextPage} onClick={() => onPageChange(page + 1)} className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${
//             darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] hover:bg-[#FFF6E0]" }`}>
//           التالي
//         </button>
//       </div>
//     </div>
//   );
// }

// /* =========================================================
//    DATA HELPERS
//    ========================================================= */

// function getVideoName(video: VideoItem): string {
//   return video.ItemName?.trim() || "-";
// }

// // function getItem(video: VideoItem): string {
// //   return video.Item?.DescA?.trim() || "-";
// // }

// // function getSection(video: VideoItem): string {
// //   return video.Sector?.DescA?.trim() || "-";
// // }

// // function getProductionEntity1(video: VideoItem): string {
// //   return video.ProdEntity1?.DescA?.trim() || "-";
// // }

// function getDate(video: VideoItem): string {
//   if (!video.TDate) {
//     return "-";
//   }

//   return getArabicDayName(video.TDate) || "-";
// }




// "use client";

// import { ArrowDown, ArrowUp, CalendarDays, FileVideo, Folder, Plus, Search, Columns3, ChevronDown, Check, PlayCircle } from "lucide-react";

// import { getArabicDayName } from "@/app/helpers/getArabicDayName";
// import { getThumbnailUrl } from "@/app/helpers/edit-video/editVideo.helpers";
// import { useState } from "react";
// import ViewerVideoModal from "@/app/components/ViewerVideoModal";
// import { useSavedTheme } from "@/app/components/Layout/navbar";

// /* =========================================================
//    TYPES
//    ========================================================= */

// export interface DropdownEntity {
//   Code: number;
//   DescA: string;
// }

// export interface Employee {
//   Code: number;
//   Company_Code: number;
//   DescA?: string;
// }

// export interface VideoItem {
//   Code: number;

//   TDate: string;

//   Item_Code: number;
//   ProdEntity1_Code: number;
//   ProdEntity2_Code: number | null;
//   Sec_Code: number;

//   ItemSer_Code: number | null;
//   Translation_Code: number | null;
//   Channel_Code: number | null;

//   ItemType_Code: number | null;
//   EventType_Code: number | null;
//   ProdLine_Code: number | null;
//   ContentType_Code: number | null;

//   ItemName: string;

//   Event_Code: number | null;
//   Song_Code: number | null;
//   Speaker_Code: number | null;

//   YouTubeLink: string | null;
//   FaceBookLink: string | null;
//   InstagramLink: string | null;

//   FileName: string | null;
//   DisplayedName?: string | null;
//   ImageLink: string | null;

//   Emp_Code: number | null;
//   Company_Code: number;

//   Sector: DropdownEntity | null;

//   Item_Type: DropdownEntity | null;
//   Event_Type: DropdownEntity | null;
//   Prod_Line: DropdownEntity | null;

//   Event: DropdownEntity | null;
//   Song: DropdownEntity | null;
//   Speaker: DropdownEntity | null;

//   ProdEntity1: DropdownEntity | null;
//   ProdEntity2: DropdownEntity | null;

//   Item: DropdownEntity | null;

//   Content_Type: DropdownEntity | null;

//   Employee: Employee | null;
// }

// /* =========================================================
//    SORT
//    ========================================================= */

// export type SortColumn =
//   | "Code" | "ItemName" | "Item" | "Sector" | "ProdEntity1"
//   | "RecordStatus" | "TDate" | "ItemType" | "Event" | "Speaker";

// export type SortDirection = "asc" | "desc";

// /* =========================================================
//    COLUMN SEARCH
//    ========================================================= */

// export interface VideoColumnSearch {
//   video: string;
//   item: string;
//   sector: string;
//   production: string;
// }

// /* =========================================================
//    PROPS
//    ========================================================= */

// interface VideosCardProps {

//   isViewer: boolean;

//   videos?: VideoItem[];

//   /* General filters */
//   search: string;
//   dateFrom: string;
//   dateTo: string;

//   activeFilter: "all" | "mine";

//   /* Sorting */
//   sortBy: SortColumn;
//   sortOrder: SortDirection;

//   /* Pagination */
//   total: number;
//   page: number;
//   limit: number;
//   totalPages: number;
//   hasNextPage: boolean;
//   hasPreviousPage: boolean;

//   /* Column search */
//   columnSearch: VideoColumnSearch;

//   /* General events */
//   onSearchChange: (value: string) => void;
//   onDateFromChange: (value: string) => void;
//   onDateToChange: (value: string) => void;

//   /* Column search events */
//   onColumnSearchChange: (
//     column: keyof VideoColumnSearch,
//     value: string
//   ) => void;

//   /* Sorting */
//   onSort: (column: SortColumn) => void;

//   /* Pagination */
//   onPageChange: (page: number) => void;

//   /* Actions */
//   onClear: () => void;
//   onAllVideos: () => void;
//   onMyVideos: () => void;
//   onAddVideo: () => void;

//   /*
//     Kept as onView for compatibility with the parent.
//     It now opens the Edit screen.
//   */
//   onView: (video: VideoItem) => void;
// }

// /* =========================================================
//    MAIN COMPONENT
//    ========================================================= */

// export default function VideosCard({
//   isViewer = false,
//   videos = [],

//   search,
//   dateFrom,
//   dateTo,

//   activeFilter,

//   sortBy,
//   sortOrder,

//   total,
//   page,
//   limit,
//   totalPages,
//   hasNextPage,
//   hasPreviousPage,

//   columnSearch,

//   onSearchChange,
//   onDateFromChange,
//   onDateToChange,

//   onColumnSearchChange,

//   onSort,

//   onPageChange,

//   onAllVideos,
//   onMyVideos,

//   onAddVideo,

//   onView,
// }: VideosCardProps) {

//   const darkMode = useSavedTheme();
//   const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
//   const [showColumnMenu, setShowColumnMenu] = useState(false);
//   // Default view keeps the four columns selected before adding review groups.
//   // Choosing a review group swaps only the context-specific columns.
//   const [reviewType, setReviewType] = useState<"none" | "liturgies" | "shamss">("none");
//   const [visibleColumns, setVisibleColumns] = useState<VideoTableColumn[]>([
//     "itemType",
//     "event",
//     "speaker",
//     "date",
//   ]);

//   const defaultReviewColumns: VideoTableColumn[] = [
//     "itemType",
//     "event",
//     "speaker",
//     "date",
//   ];

//   const handleReviewTypeChange = (type: "none" | "liturgies" | "shamss") => {
//     setReviewType(type);

//     if (type === "none") {
//       setVisibleColumns(defaultReviewColumns);
//       return;
//     }

//     setVisibleColumns(
//       type === "liturgies"
//         ? ["itemType", "eventType", "production2", "date"]
//         : ["itemType", "translation", "productionLine", "date"]
//     );
//   };

//   const reviewColumnOptions = VIDEO_TABLE_COLUMN_OPTIONS.filter((option) => {
//     if (option.key === "production1") return false;

//     const allReviewSpecificColumns: VideoTableColumn[] = [
//       "eventType",
//       "production2",
//       "translation",
//       "productionLine",
//     ];

//     if (!allReviewSpecificColumns.includes(option.key)) return true;

//     if (reviewType === "none") return false;

//     const reviewSpecificColumns: VideoTableColumn[] =
//       reviewType === "liturgies"
//         ? ["eventType", "production2"]
//         : ["translation", "productionLine"];

//     return reviewSpecificColumns.includes(option.key);
//   });

//   const toggleColumn = (column: VideoTableColumn) => {
//     if (column === "productName") return;
//     setVisibleColumns((current) => {
//       if (current.includes(column)) return current.filter((item) => item !== column);
//       if (current.length >= 4) return current;
//       return [...current, column];
//     });
//   };

//   const tableColumns: VideoTableColumn[] = ["productName", ...visibleColumns];

//   return (
//     <section dir="rtl" className={`mt-4 w-full min-w-0 overflow-hidden rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors ${ darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] shadow-none" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A]" }`} >
//       <VideoToolbar
//         isViewer={isViewer}
//         total={total}
//         search={search}
//         dateFrom={dateFrom}
//         dateTo={dateTo}
//         activeFilter={activeFilter}
//         onSearchChange={onSearchChange}
//         onDateFromChange={onDateFromChange}
//         onDateToChange={onDateToChange}
//         onAllVideos={onAllVideos}
//         onMyVideos={onMyVideos}
//         onAddVideo={onAddVideo}
//         showColumnMenu={showColumnMenu}
//         setShowColumnMenu={setShowColumnMenu}
//         visibleColumns={visibleColumns}
//         toggleColumn={toggleColumn}
//         reviewType={reviewType}
//         onReviewTypeChange={handleReviewTypeChange}
//         reviewColumnOptions={reviewColumnOptions}
//       />

//       {isViewer ? (
//         /* =========================================
//            VIEWER: READ ONLY CARDS
//            ========================================= */
//         <ViewerVideoGrid
//           videos={videos}
//           onView={(video) => setSelectedVideo(video)}
//         />
//       ) : (
//         /* =========================================
//            ADMIN / EMPLOYEE: EXISTING TABLE
//            ========================================= */
//         <>
//           {/* DESKTOP TABLE */}
//           <div className="hidden w-full overflow-x-auto lg:block">
//             <table className="w-full min-w-212.5 border-collapse">
//               <thead>
//                 <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
//                   {tableColumns.map((column) => {
//                     const config = VIDEO_TABLE_COLUMN_OPTIONS.find((item) => item.key === column)!;
//                     return <th key={column} className="px-5 py-3 text-right">
//                       <TableHeader title={config.label} sortColumn={config.sortColumn} currentSortColumn={sortBy} sortDirection={sortOrder} onSort={onSort} />
//                     </th>;
//                   })}
//                 </tr>
//                 <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]"}`}>
//                   {tableColumns.map((column) => <th key={column} className="px-3 py-2">
//                     {column === "productName" ? <SearchInput value={columnSearch.video} onChange={(value) => onColumnSearchChange("video", value)} placeholder="بحث باسم المنتج..." /> : null}
//                   </th>)}
//                 </tr>
//               </thead>
//               <tbody>
//                 {videos.map((video) => (
//                   <VideoRow
//                     key={video.Code}
//                     video={video}
//                     columns={tableColumns}
//                     onView={onView}
//                     onOpenModal={(selected) => setSelectedVideo(selected)}
//                   />
//                 ))}
//                 {videos.length === 0 && <EmptyTableRow colSpan={tableColumns.length} />}
//               </tbody>
//             </table>
//           </div>

//           {/* MOBILE / TABLET */}
//           <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
//             {videos.map((video) => (
//               <VideoMobileCard
//                 key={video.Code}
//                 video={video}
//                 columns={tableColumns}
//                 onView={onView}
//               />
//             ))}

//             {videos.length === 0 && <EmptyMobileCard />}
//           </div>
//         </>
//       )}

//       {/* VIDEO PREVIEW MODAL: AVAILABLE FOR VIEWER, ADMIN AND EMPLOYEE */}
//       <ViewerVideoModal
//         video={selectedVideo}
//         onClose={() => setSelectedVideo(null)}
//       />

//       {/* PAGINATION: BOTH MODES */}
//       {total > 0 && (
//         <Pagination
//           page={page}
//           totalPages={totalPages}
//           total={total}
//           limit={limit}
//           hasNextPage={hasNextPage}
//           hasPreviousPage={hasPreviousPage}
//           onPageChange={onPageChange}
//         />
//       )}
//     </section>
//   );
// }

// /* =========================================================
//    TOOLBAR
//    ========================================================= */

// function VideoToolbar({
//   isViewer,
//   total,
//   search,
//   dateFrom,
//   dateTo,
//   activeFilter,
//   onSearchChange,
//   onDateFromChange,
//   onDateToChange,
//   onAllVideos,
//   onMyVideos,
//   onAddVideo,
//   showColumnMenu,
//   setShowColumnMenu,
//   visibleColumns,
//   toggleColumn,
//   reviewType,
//   onReviewTypeChange,
//   reviewColumnOptions,
// }: {
//   isViewer: boolean;
//   total: number;
//   search: string;
//   dateFrom: string;
//   dateTo: string;
//   activeFilter: "all" | "mine";
//   onSearchChange: (value: string) => void;
//   onDateFromChange: (value: string) => void;
//   onDateToChange: (value: string) => void;
//   onAllVideos: () => void;
//   onMyVideos: () => void;
//   onAddVideo: () => void;
//   showColumnMenu: boolean;
//   setShowColumnMenu: (value: boolean | ((current: boolean) => boolean)) => void;
//   visibleColumns: VideoTableColumn[];
//   toggleColumn: (column: VideoTableColumn) => void;
//   reviewType: "none" | "liturgies" | "shamss";
//   onReviewTypeChange: (type: "none" | "liturgies" | "shamss") => void;
//   reviewColumnOptions: typeof VIDEO_TABLE_COLUMN_OPTIONS;
// }) {
//   const darkMode = useSavedTheme();
//   return (
//     <div className={`border-b px-5 py-4 max-[600px]:px-4 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]"}`}>
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div className={`${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"} flex shrink-0 items-center gap-2`}>
//           <FileVideo
//             size={19}
//             strokeWidth={2}
//             className={`${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} `}
//           />

//           <span className={`whitespace-nowrap text-[17px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//             الفيديوهات
//           </span>

//           <span className={`${darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00]"} flex h-6 min-w-6 items-center justify-center rounded-full  px-1.5 text-[11px] font-semibold `}>
//             {total}
//           </span>
//         </div>

//         <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
//           {/* GENERAL SEARCH */}
//           <div className="relative w-61.25 max-[700px]:w-50 max-[600px]:min-w-0 max-[600px]:flex-1">
//             <Search
//               size={16}
//               className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 `}
//             />

//             <input
//               value={search}
//               onChange={(e) => onSearchChange(e.target.value)}
//               placeholder="ابحث باسم الفيديو أو الملف ..."
//               className={`h-10 w-full rounded-lg border pr-9 pl-9 text-[12px] outline-none transition focus:ring-2 ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7D75A] focus:ring-[#F7D75A]/20" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] placeholder:text-[#766F63] focus:border-[#B86E00] focus:ring-[#B86E00]/15"}`}
//             />

//             {search && (
//               <ClearButton
//                 onClick={() => onSearchChange("")}
//                 label="مسح البحث"
//               />
//             )}
//           </div>

//           {!isViewer && (
//             <div className="relative shrink-0">
//               <button
//                 type="button"
//                 onClick={() => setShowColumnMenu((value) => !value)}
//                 aria-expanded={showColumnMenu}
//                 className={`${darkMode ? "border-[#4A443B] bg-[#3D3320] text-[#F7D75A] hover:bg-[#48423A]" : "border-[#E6DCC6] bg-[#FFF0C7] text-[#9A5B00] hover:border-[#B86E00] hover:bg-[#FFF0C7]"} flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition `}
//               >
//                 <Columns3 size={15} />
//                 مراجعة الانتاج
//                 <ChevronDown size={14} className={`transition-transform ${showColumnMenu ? "rotate-180" : ""}`} />
//               </button>

//               {showColumnMenu && (
//                 <div className={`${darkMode ? "border-[#4A443B] bg-[#38332D]" : "border-[#E6DCC6] bg-[#FFFFFF]"} absolute right-0 top-12 z-40 max-h-[min(70vh,520px)] w-64 overflow-y-auto rounded-xl border p-2 shadow-xl`}>
//                   <p className={`${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"} px-2 pb-2 pt-1 text-[11px] font-bold `}>
//                     اختر جهة المراجعة
//                   </p>

//                   <div className={`mb-2 grid grid-cols-3 gap-1 rounded-lg p-1 ${darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}`}>
//                     <button
//                       type="button"
//                       onClick={() => onReviewTypeChange("none")}
//                       className={`rounded-md px-2 py-2 text-[10px] font-semibold transition ${
//                         reviewType === "none"
//                           ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00] shadow-sm"
//                           : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                       }`}
//                     >
//                       بدون تحديد
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => onReviewTypeChange("liturgies")}
//                       className={`rounded-md px-2 py-2 text-[11px] font-semibold transition ${
//                         reviewType === "liturgies"
//                           ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00] shadow-sm"
//                           : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                       }`}
//                     >
//                       ليتورجيات وخدمات
//                     </button>
//                     <button
//                       type="button"
//                       onClick={() => onReviewTypeChange("shamss")}
//                       className={`rounded-md px-2 py-2 text-[11px] font-semibold transition ${
//                         reviewType === "shamss"
//                           ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00] shadow-sm"
//                           : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                       }`}
//                     >
//                       شمس البر
//                     </button>
//                   </div>

//                   <p className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} px-2 pb-2 text-[10px]`}>
//                     اختر الأعمدة المطلوبة — اسم المنتج ثابت
//                   </p>
//                   {reviewColumnOptions.map((option) => {
//                     const checked = option.key === "productName" || visibleColumns.includes(option.key);
//                     const disabled = option.key === "productName" || (!checked && visibleColumns.length >= 4);
//                     return (
//                       <button
//                         key={option.key}
//                         type="button"
//                         onClick={() => toggleColumn(option.key)}
//                         disabled={disabled}
//                         className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-right text-xs transition ${
//                           checked
//                             ? darkMode
//                               ? "bg-[#3D3320] font-semibold text-[#F7D75A]"
//                               : "bg-[#FFF0C7] font-semibold text-[#9A5B00]"
//                             : darkMode
//                               ? "text-[#E6E0D3] hover:bg-[#38332D]"
//                               : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                         } ${disabled && option.key !== "productName" ? "cursor-not-allowed opacity-40" : ""}`}
//                       >
//                         <span>{option.label}</span>
//                         {checked && <Check size={14} />}
//                         {option.key === "productName" && <span className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} text-[9px]`}>ثابت</span>}
//                       </button>
//                     );
//                   })}
//                   <p className={`mt-2 border-t px-2 pt-2 text-[10px] ${darkMode ? "border-[#37322B] text-[#8F887A]" : "border-[#F0E8D6] text-[#766F63]"}`}>
//                     الحد الأقصى 5 أعمدة في الجدول.
//                   </p>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* ADMIN / EMPLOYEE ONLY */}
//           {!isViewer && (
//             <>
//               <div className={`${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFFFFF]"} flex h-10 shrink-0 items-center rounded-lg border p-1`}>
//                 <button
//                   type="button"
//                   onClick={onAllVideos}
//                   className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${
//                     activeFilter === "all"
//                       ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00]"
//                       : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                   }`}
//                 >
//                   كل الفيديوهات
//                 </button>

//                 <button
//                   type="button"
//                   onClick={onMyVideos}
//                   className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${
//                     activeFilter === "mine"
//                       ? darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00]"
//                       : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                   }`}
//                 >
//                   فيديوهاتي
//                 </button>
//               </div>
//             </>
//           )}

//           {/* DATE FILTERS: BOTH */}
//           <DateFilter
//             label="من التاريخ"
//             value={dateFrom}
//             onChange={onDateFromChange}
//           />

//           <DateFilter
//             label="إلى التاريخ"
//             value={dateTo}
//             onChange={onDateToChange}
//           />

//           {/* ADD VIDEO: ADMIN / EMPLOYEE ONLY */}
//           {!isViewer && (
//             <button
//               type="button"
//               onClick={onAddVideo}
//               className={`flex h-10 shrink-0 items-center gap-1.5 rounded-lg px-4 text-[12px] font-semibold  shadow-sm transition active:scale-[0.98] max-[600px]:w-full max-[600px]:justify-center
//               ${`bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]`}`}
//               // bg-indigo-600 hover:bg-indigo-700 text-white
//             >
//               <Plus size={16} />
//               <span>إضافة منتج</span>
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


// function ViewerVideoGrid({
//   videos,
//   onView,
// }: {
//   videos: VideoItem[];
//   onView: (video: VideoItem) => void;
// }) {
//   const darkMode = useSavedTheme();

//   if (videos.length === 0) return <EmptyMobileCard />;

//   return (
//     <div className={`grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 ${darkMode ? "bg-[#2E2A25]" : "bg-[#FFFFFF]"}`}>
//       {videos.map((video) => (
//         <button
//           key={video.Code}
//           type="button"
//           onClick={() => onView(video)}
//           className={`group overflow-hidden rounded-2xl border text-right shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 ${
//             darkMode
//               ? "border-[#4A443B] bg-[#2E2A25] text-[#FAF6EC] hover:border-[#F7B83E] hover:bg-[#38332D] focus:ring-[#F7D75A]/40"
//               : "border-[#E6DCC6] bg-[#FFFFFF] text-[#363636] hover:border-[#B86E00] hover:bg-[#FFF6E0] focus:ring-[#B86E00]/30"
//           }`}
//         >
//           <div className={`relative flex aspect-video items-center justify-center overflow-hidden ${
//             darkMode ? "bg-[#26231F]" : "bg-linear-to-br from-[#FFF6E0] to-[#F0E8D6]"
//           }`}>
//             {video.ImageLink ? (
//               // eslint-disable-next-line @next/next/no-img-element
//               <img
//                 src={getThumbnailUrl(video.ImageLink)}
//                 alt={getVideoName(video)}
//                 className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
//                 onError={(event) => {
//                   const imageElement = event.currentTarget;
//                   imageElement.style.display = "none";
//                   const fallbackElement = imageElement.nextElementSibling;
//                   if (fallbackElement instanceof HTMLElement) {
//                     fallbackElement.classList.remove("hidden");
//                   }
//                 }}
//               />
//             ) : null}

//             <div className={`absolute inset-0 flex items-center justify-center ${video.ImageLink ? "hidden" : ""}`}>
//               <FileVideo size={48} className={`transition group-hover:scale-110 ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`} />
//             </div>

//             {/* <span className={`absolute bottom-3 right-3 rounded-lg px-2.5 py-1 text-xs font-semibold ${
//               darkMode ? "bg-[#1F1D1A]/90 text-[#E6E0D3]" : "bg-[#FFFDF8]/95 text-[#4A4A4A]"
//             }`}>
//               #{video.Code}
//             </span> */}
//           </div>

//           <div className="space-y-3 p-4">
//             <h3 className={`line-clamp-2 text-sm font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//               {getVideoName(video)}
//             </h3>

//             <div className={`flex items-center justify-between border-t pt-3 ${darkMode ? "border-[#37322B]" : "border-[#F0E8D6]"}`}>
//               <span className={`flex items-center gap-1.5 text-xs ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`}>
//                 <CalendarDays size={14} />
//                 {getDate(video)}
//               </span>
//               <span className={`text-xs font-semibold ${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}`}>
//                 مشاهدة الفيديو ←
//               </span>
//             </div>
//           </div>
//         </button>
//       ))}
//     </div>
//   );
// }

// /* ===== DATE FILTER ===== */
// function DateFilter({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  
//   const darkMode = useSavedTheme();
  
//   return (
//     <div className="relative shrink-0 max-[600px]:flex-1">
//       <label className={`absolute -top-2 right-2 z-10 px-1 text-[9px] ${darkMode ? "bg-[#26231F] text-[#B8B0A0]" : "bg-[#FFFFFF] text-[#766F63]"}`}> {label} </label>
//       <input type="date" value={value} onChange={(e) => onChange(e.target.value)} className={`${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3]" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#5E5A52]"} px-3 text-[11px] h-10 w-33.75 rounded-lg border outline-none focus:border-blue-400 max-[600px]:w-full`} />
//     </div>
//   );
// }

// /* =========================================================
//    TABLE HEADER
//    ========================================================= */

// function TableHeader({
//   title,
//   sortColumn,
//   currentSortColumn,
//   sortDirection,
//   onSort,
// }: {
//   title: string;
//   sortColumn: SortColumn;
//   currentSortColumn: SortColumn;
//   sortDirection: SortDirection;
//   onSort: (column: SortColumn) => void;
// }) {
//   const darkMode = useSavedTheme();
//   const active = currentSortColumn === sortColumn;

//   return (
//     <button
//       type="button"
//       onClick={() => onSort(sortColumn)}
//       className={`${darkMode ? "text-[#F7D75A]" : "hover:text-[#9A5B00]"} flex w-full items-center justify-between gap-2 text-right transition `}
//     >
//       <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#5E5A52]"} text-[12px] font-semibold `}>
//         {title}
//       </span>

//       {!active && (
//         <span className={`${darkMode ? "text-[#8F887A]" : ""} text-[15px] text-[#766F63]`}>↕</span>
//       )}

//       {active && sortDirection === "asc" && (
//         <ArrowUp size={14} className={`${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}`} />
//       )}

//       {active && sortDirection === "desc" && (
//         <ArrowDown size={14} className={`${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}`} />
//       )}
//     </button>
//   );
// }

// /* =========================================================
//    SEARCH INPUT
//    ========================================================= */

// function SearchInput({
//   value,
//   onChange,
//   placeholder,
// }: {
//   value: string;
//   onChange: (value: string) => void;
//   placeholder: string;
// }) {
//   const darkMode = useSavedTheme();
//   return (
//     <div className="relative">
//       <Search
//         size={14}
//         className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 `}
//       />

//       <input
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder={placeholder}
//         className={`h-9 w-full rounded-md border pr-8 pl-8 text-[11px] outline-none ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7D75A] focus:ring-[#F7D75A]/20" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] placeholder:text-[#766F63] focus:border-[#B86E00] focus:ring-[#B86E00]/15"}`}
//         />

//       {value && (
//         <ClearButton
//           onClick={() => onChange("")}
//           label="مسح البحث"
//         />
//       )}
//     </div>
//   );
// }

// /* =========================================================
//    CLEAR BUTTON
//    ========================================================= */

// function ClearButton({
//   onClick,
//   label,
// }: {
//   onClick: () => void;
//   label: string;
// }) {
//   const darkMode = useSavedTheme();
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} absolute left-2 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-[14px] leading-none text-[#766F63] transition hover:bg-[#FFF0C7] hover:text-[#6F4200]`}
//       aria-label={label}
//     >
//       ×
//     </button>
//   );
// }

// /* =========================================================
//    DESKTOP ROW
//    ========================================================= */

// type VideoTableColumn =
//   | "productName" | "code" | "item" | "itemType" | "sector"
//   | "event" | "eventType" | "speaker" | "song" | "production1"
//   | "production2" | "productionLine" | "contentType" | "channel"
//   | "translation" | "itemSerial" | "employee"  | "date";

// const VIDEO_TABLE_COLUMN_OPTIONS: {
//   key: VideoTableColumn;
//   label: string;
//   sortColumn: SortColumn;
// }[] = [
//   { key: "productName", label: "اسم المنتج", sortColumn: "ItemName" },
//   { key: "code", label: "كود الفيديو", sortColumn: "Code" },
//   { key: "item", label: "الصنف", sortColumn: "Item" },
//   { key: "itemType", label: "نوع المنتج", sortColumn: "ItemType" },
//   { key: "sector", label: "القطاع", sortColumn: "Sector" },
//   { key: "event", label: "اسم ال Event", sortColumn: "Event" },
//   { key: "eventType", label: "نوع الحدث", sortColumn: "Event" },
//   { key: "speaker", label: "المتكلم", sortColumn: "Speaker" },
//   { key: "song", label: "الترنيمة", sortColumn: "Speaker" },
//   { key: "production1", label: "جهة الإنتاج 1", sortColumn: "ProdEntity1" },
//   { key: "production2", label: "جهة الإنتاج 2", sortColumn: "ProdEntity1" },
//   { key: "productionLine", label: "خط الإنتاج", sortColumn: "ProdEntity1" },
//   { key: "contentType", label: "نوع المحتوى", sortColumn: "ItemType" },
//   { key: "channel", label: "القناة", sortColumn: "ItemType" },
//   { key: "translation", label: "الترجمة", sortColumn: "ItemType" },
//   { key: "itemSerial", label: "مسلسل المنتج", sortColumn: "Code" },
//   { key: "employee", label: "الموظف", sortColumn: "Code" },
//   // { key: "status", label: "الحالة", sortColumn: "RecordStatus" },
//   { key: "date", label: "التاريخ", sortColumn: "TDate" },
// ];

// function getColumnValue(video: VideoItem, column: VideoTableColumn): string {
//   switch (column) {
//     case "productName": return getVideoName(video);
//     case "code": return String(video.Code ?? "-");
//     case "item": return video.Item?.DescA?.trim() || "-";
//     case "itemType": return video.Item_Type?.DescA?.trim() || "-";
//     case "sector": return video.Sector?.DescA?.trim() || "-";
//     case "event": return video.Event?.DescA?.trim() || "-";
//     case "eventType": return video.Event_Type?.DescA?.trim() || "-";
//     case "speaker": return video.Speaker?.DescA?.trim() || "-";
//     case "song": return video.Song?.DescA?.trim() || "-";
//     case "production1": return video.ProdEntity1?.DescA?.trim() || "-";
//     case "production2": return video.ProdEntity2?.DescA?.trim() || "-";
//     case "productionLine": return video.Prod_Line?.DescA?.trim() || "-";
//     case "contentType": return video.Content_Type?.DescA?.trim() || "-";
//     case "channel": return video.Channel_Code == null ? "-" : String(video.Channel_Code);
//     case "translation": return video.Translation_Code == null ? "-" : String(video.Translation_Code);
//     case "itemSerial": return video.ItemSer_Code == null ? "-" : String(video.ItemSer_Code);
//     case "employee": return video.Employee?.DescA?.trim() || "-";
//     // case "status": return video.RecordStatus || "-";
//     case "date": return getDate(video);
//   }
// }

// function VideoRow({
//   video,
//   columns,
//   onView,
//   onOpenModal,
// }: {
//   video: VideoItem;
//   columns: VideoTableColumn[];
//   onView: (video: VideoItem) => void;
//   onOpenModal: (video: VideoItem) => void;
// }) {
//   const darkMode = useSavedTheme();

//   return (
//     <tr
//       onClick={() => onView(video)}
//       className={`${
//         darkMode
//           ? "border-[#37322B] hover:bg-[#38332D] border-b"
//           : "hover:bg-[#FFF6E0] border-b border-[#F0E8D6]"
//       } group cursor-pointer transition`}
//       title="اضغط لفتح صفحة التعديل"
//     >
//       {columns.map((column) => (
//         <td key={column} className="max-w-0 px-5 py-4">
//           {column === "productName" ? (
//             <div className="flex w-full min-w-0 items-center gap-3 text-right">
//               <div
//                 className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
//                   darkMode
//                     ? "bg-[#3D3320] text-[#F7B83E]"
//                     : "bg-[#FFF0C7] text-[#C77A00]"
//                 }`}
//               >
//                 <FileVideo size={20} />
//               </div>

//               <span
//                 className={`block min-w-0 flex-1 truncate text-[14px] font-bold ${
//                   darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
//                 }`}
//                 title={getVideoName(video)}
//               >
//                 {getVideoName(video)}
//               </span>

//               <button
//                 type="button"
//                 onClick={(event) => {
//                   event.stopPropagation();
//                   onOpenModal(video);
//                 }}
//                 title="معاينة الفيديو"
//                 aria-label={`معاينة ${getVideoName(video)}`}
//                 className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
//                   darkMode
//                     ? "text-[#F7B83E] hover:bg-[#3D3320] hover:text-[#F7D75A]"
//                     : "text-[#C77A00] hover:bg-[#FFF0C7] hover:text-[#9A5B00]"
//                 }`}
//               >
//                 <PlayCircle size={21} strokeWidth={1.8} />
//               </button>
//             </div>
//           ) : column === "date" ? (
//             <div
//               className={`flex min-w-0 items-center gap-2 text-[14px] font-normal ${
//                 darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
//               }`}
//             >
//               <CalendarDays size={14} className="shrink-0" />
//               <span className="min-w-0 truncate">{getDate(video)}</span>
//             </div>
//           ) : (
//             <InfoCell
//               icon={<Folder size={15} />}
//               value={getColumnValue(video, column)}
//             />
//           )}
//         </td>
//       ))}
//     </tr>
//   );
// }

// function VideoMobileCard({
//   video,
//   columns,
//   onView,
// }: {
//   video: VideoItem;
//   columns: VideoTableColumn[];
//   onView: (video: VideoItem) => void;
// }) {
//   const darkMode = useSavedTheme();

//   return (
//     <button
//       type="button"
//       onClick={() => onView(video)}
//       title="اضغط لفتح التعديل"
//       className={`group w-full min-w-0 cursor-pointer rounded-2xl border p-4 text-right shadow-sm transition max-[480px]:p-3 ${
//         darkMode
//           ? "border-[#4A443B] bg-[#2E2A25] text-[#FAF6EC] hover:border-[#F7B83E] hover:bg-[#38332D]"
//           : "border-[#E6DCC6] bg-[#FFFFFF] text-[#363636] hover:border-[#B86E00] hover:bg-[#FFF6E0]"
//       }`}
//     >
//       <div className={`flex min-w-0 items-center gap-3 border-b pb-3 ${darkMode ? "border-[#37322B]" : "border-[#F0E8D6]"}`}>
//         <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
//           darkMode ? "bg-[#3D3320] text-[#F7B83E]" : "bg-[#FFF0C7] text-[#C77A00]"
//         }`}>
//           <FileVideo size={20} />
//         </div>

//         <div className="min-w-0 flex-1">
//           <div className={`block w-full truncate text-[13px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//             {getVideoName(video)}
//           </div>
//           <div className={`mt-1 text-[10px] ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`}>
//             #{video.Code}
//           </div>
//         </div>
//       </div>

//       <div className="mt-4 space-y-3">
//         {columns.filter((column) => column !== "productName").map((column) => {
//           const option = VIDEO_TABLE_COLUMN_OPTIONS.find((item) => item.key === column)!;
//           return (
//             <MobileInfoRow
//               key={column}
//               icon={column === "date" ? <CalendarDays size={15} /> : <Folder size={15} />}
//               label={option.label}
//             >
//               <span className={`truncate text-[12px] ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]"}`}>
//                 {getColumnValue(video, column)}
//               </span>
//             </MobileInfoRow>
//           );
//         })}
//       </div>
//     </button>
//   );
// }

// // function StatusBadge({
// //   status,
// // }: {
// //   status: string | null | undefined;
// // }) {
// //   const normalizedStatus = String(status ?? "")
// //     .trim()
// //     .toUpperCase();

// //   const isDraft = normalizedStatus === "DRAFT";

// //   return (
// //     <span
// //       className={`
// //         inline-flex items-center justify-center whitespace-nowrap
// //         rounded-full px-3 py-1.5 text-[11px] font-semibold
// //         ${
// //           isDraft
// //             ? "bg-amber-50 text-amber-600"
// //             : "bg-emerald-50 text-emerald-600"
// //         }
// //       `}
// //     >
// //       {isDraft ? "مسودة" : "تم الإرسال"}
// //     </span>
// //   );
// // }

// /* =========================================================
//    INFO CELL
//    ========================================================= */

// function InfoCell({
//   icon,
//   value,
// }: {
//   icon: React.ReactNode;
//   value: string;
// }) {
//   const darkMode = useSavedTheme();
//   return (
//     <div className={`text-[14px] font-normal ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"} flex min-w-0 items-center gap-2 `}>
//       <span className={`${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}  shrink-0 `}>
//         {icon}
//       </span>

//       <span
//         className="min-w-0 truncate"
//         title={value}
//       >
//         {value}
//       </span>
//     </div>
//   );
// }

// /* =========================================================
//    MOBILE INFO ROW
//    ========================================================= */

// function MobileInfoRow({
//   icon,
//   label,
//   children,
// }: {
//   icon: React.ReactNode;
//   label: string;
//   children: React.ReactNode;
// }) {
//   const darkMode = useSavedTheme();
//   return (
//     <div className="flex min-w-0 items-center gap-3">
//       <div className={`${darkMode ? "text-[#8F887A]" : ""} flex w-25 shrink-0 items-center gap-2 text-[11px] font-medium text-[#766F63] max-[480px]:w-21.25`}>
//         <span className={`${darkMode ? "text-[#8F887A]" : ""} shrink-0 text-[#766F63]`}>
//           {icon}
//         </span>

//         <span>{label}</span>
//       </div>

//       <div className="min-w-0 flex-1">
//         {children}
//       </div>
//     </div>
//   );
// }

// /* =========================================================
//    EMPTY DESKTOP ROW
//    ========================================================= */

// function EmptyTableRow({ colSpan }: { colSpan: number }) {
//   const darkMode = useSavedTheme();
//   return (
//     <tr>
//       <td
//         colSpan={colSpan}
//         className={`${darkMode ? "text-[#8F887A]" : ""} py-14 text-center text-sm text-[#766F63]`}
//       >
//         لا توجد فيديوهات مطابقة للبحث
//       </td>
//     </tr>
//   );
// }

// /* =========================================================
//    EMPTY MOBILE
//    ========================================================= */

// function EmptyMobileCard() {
//   const darkMode = useSavedTheme();
//   return (
//     <div className={`rounded-xl border py-12 text-center text-sm ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#8F887A]" : "border-[#E6DCC6] bg-[#FFF6E0] text-[#766F63]"}`}>
//       لا توجد فيديوهات مطابقة للبحث
//     </div>
//   );
// }

// /* =========================================================
//    PAGINATION
//    ========================================================= */

// function Pagination({
//   page,
//   totalPages,
//   total,
//   limit,
//   hasNextPage,
//   hasPreviousPage,
//   onPageChange,
// }: {
//   page: number;
//   totalPages: number;
//   total: number;
//   limit: number;
//   hasNextPage: boolean;
//   hasPreviousPage: boolean;
//   onPageChange: (page: number) => void;
// }) {
//   const darkMode = useSavedTheme();
//   const startItem = total === 0 ? 0 : (page - 1) * limit + 1;
//   const endItem = Math.min(page * limit, total);

//   return (
//     <div
//       dir="rtl"
//       className={`${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"} flex flex-wrap items-center justify-between gap-3 border-t  px-4 py-4`}
//     >
//       {/* RESULTS INFO */}

//       <span className={`text-xs ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" }`}>
//         عرض{" "}
//         <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
//           {startItem}-{endItem}
//         </span>
//         {" "}من{" "}
//         <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
//           {total}
//         </span>
//         {" "}فيديو
//       </span>

//       {/* NAVIGATION */}

//       <div className="flex items-center justify-center gap-2">
//         <button type="button" disabled={!hasPreviousPage} onClick={() => onPageChange(page - 1)} className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${
//             darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] hover:bg-[#FFF6E0]" }`}>        
//           السابق
//         </button>

//         <span className={`min-w-24 text-center text-xs font-medium ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" }`}>
//           صفحة{" "}
//           <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
//             {page}
//           </span>
//           {" "}من{" "}
//           <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
//             {totalPages}
//           </span>
//         </span>

//         <button type="button" disabled={!hasNextPage} onClick={() => onPageChange(page + 1)} className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${
//             darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] hover:bg-[#FFF6E0]" }`}>
//           التالي
//         </button>
//       </div>
//     </div>
//   );
// }

// /* =========================================================
//    DATA HELPERS
//    ========================================================= */

// function getVideoName(video: VideoItem): string {
//   return video.ItemName?.trim() || "-";
// }

// // function getItem(video: VideoItem): string {
// //   return video.Item?.DescA?.trim() || "-";
// // }

// // function getSection(video: VideoItem): string {
// //   return video.Sector?.DescA?.trim() || "-";
// // }

// // function getProductionEntity1(video: VideoItem): string {
// //   return video.ProdEntity1?.DescA?.trim() || "-";
// // }

// function getDate(video: VideoItem): string {
//   if (!video.TDate) {
//     return "-";
//   }

//   return getArabicDayName(video.TDate) || "-";
// }




