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
//   Content1?: string | null;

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
//   | "Code" | "ItemName" | "Item" | "ItemType" | "Sector"
//   | "ProdEntity1" | "ProdEntity2" | "Event" | "EventType"
//   | "Speaker" | "Song" | "Channel" | "ItemSerialization"
//   | "ProdLine" | "Translation" | "YouTubeLink" | "FaceBookLink"
//   | "InstagramLink" | "Content1" | "ContentType" | "Employee"
//   | "RecordStatus" | "TDate";

// export type SortDirection = "asc" | "desc";

// /* =========================================================
//    COLUMN SEARCH
//    ========================================================= */

// export interface VideoColumnSearch {
//   itemName: string;
//   itemType: string;
//   productionLine: string;
//   translation: string;
//   item: string;
//   sector: string;
//   production1: string;
//   production2: string;
//   eventName: string;
//   speaker: string;
//   song: string;
//   channel: string;
//   productSerial: string;
//   youtubeLink: string;
//   facebookLink: string;
//   instagramLink: string;
//   content1: string;
// }

// /* =========================================================
//    PROPS
//    ========================================================= */

// interface VideosCardProps {

//   isViewer: boolean;
//   isAdmin?: boolean;
//   isFetching?: boolean;
//   isPageLoading?: boolean;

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
//   isAdmin = false,
//   isFetching = false,
//   isPageLoading = false,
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
//   // Five columns are visible by default (ItemName + four selected columns).
//   // The table supports up to seven columns in total.
//   const [reviewType, setReviewType] = useState<"none" | "liturgies" | "shamss">("none");
//   // The five base columns are always present: ItemName + these four.
//   const baseColumns: VideoTableColumn[] = ["itemType", "event", "speaker", "date"];
//   const [visibleColumns, setVisibleColumns] = useState<VideoTableColumn[]>(baseColumns);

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
//     // نوع المحتوى is available to admins only.
//     if (!isAdmin && (option.key === "contentType" || option.key === "employee")) return false;

//     const contextualColumns: VideoTableColumn[] = [];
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
//     () => [
//       "productName",
//       ...visibleColumns.filter(
//         (column) => isAdmin || (column !== "contentType" && column !== "employee")
//       ),
//     ],
//     [visibleColumns, isAdmin]
//   );
//   const columnSearchKeyByColumn: Partial<Record<VideoTableColumn, keyof VideoColumnSearch>> = {
//     productName: "itemName",
//     item: "item",
//     itemType: "itemType",
//     productionLine: "productionLine",
//     translation: "translation",
//     sector: "sector",
//     production1: "production1",
//     production2: "production2",
//     event: "eventName",
//     speaker: "speaker",
//     song: "song",
//     channel: "channel",
//     itemSerial: "productSerial",
//     youtubeLink: "youtubeLink",
//     facebookLink: "facebookLink",
//     instagramLink: "instagramLink",
//     content1: "content1",
//   };

//   const displayedVideos = videos;

//   const handleColumnFilterChange = (column: VideoTableColumn, value: string) => {
//     const searchKey = columnSearchKeyByColumn[column];
//     if (searchKey) onColumnSearchChange(searchKey, value);
//   };

//   return (
//     <section dir="rtl" className={`mt-4 flex w-full min-w-0 flex-col overflow-visible rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors lg:min-h-[60vh] ${ darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] shadow-none" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A]" }`} >
//       {isPageLoading ? (
//         <VideoToolbarSkeleton isViewer={isViewer} />
//       ) : (
//         <VideoToolbar
//           isViewer={isViewer}
//           total={total}
//           search={search}
//           dateFrom={dateFrom}
//           dateTo={dateTo}
//           activeFilter={activeFilter}
//           onSearchChange={onSearchChange}
//           onDateFromChange={onDateFromChange}
//           onDateToChange={onDateToChange}
//           onAllVideos={onAllVideos}
//           onMyVideos={onMyVideos}
//           onAddVideo={onAddVideo}
//           showColumnMenu={showColumnMenu}
//           setShowColumnMenu={setShowColumnMenu}
//           visibleColumns={visibleColumns}
//           toggleColumn={toggleColumn}
//           reviewType={reviewType}
//           onReviewTypeChange={handleReviewTypeChange}
//           reviewColumnOptions={reviewColumnOptions}
//         />
//       )}

//       {isViewer ? (
//         /* =========================================
//            VIEWER: READ ONLY CARDS
//            ========================================= */
//         <ViewerVideoGrid
//           videos={videos}
//           isFetching={isFetching}
//           onView={(video) => setSelectedVideo(video)}
//         />
//       ) : (
//         /* =========================================
//            ADMIN / EMPLOYEE: EXISTING TABLE
//            ========================================= */
//         <>
//           {/* DESKTOP TABLE */}
//           <div className="hidden w-full min-h-0 flex-1 flex-col overflow-x-auto lg:flex">
//             <table className="w-full min-w-212.5 border-collapse">
//               <thead>
//                 {isPageLoading ? (
//                   <VideoTableHeaderSkeleton columns={tableColumns} />
//                 ) : (
//                   <>
//                     <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
//                       {tableColumns.map((column) => {
//                         const config = VIDEO_TABLE_COLUMN_OPTIONS.find((item) => item.key === column)!;
//                         return <th key={column} className="px-5 py-3 text-right">
//                           <TableHeader title={config.label} sortColumn={config.sortColumn} currentSortColumn={sortBy} sortDirection={sortOrder} onSort={onSort} />
//                         </th>;
//                       })}
//                     </tr>
//                     <tr className={`border-b ${ darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]" }`} >
//                       {tableColumns.map((column) => {
//                         const config = VIDEO_TABLE_COLUMN_OPTIONS.find(
//                           (item) => item.key === column
//                         )!;
//                         // No search field for the date column
//                         if (column === "date") {
//                           return <th key={column} className="min-w-36 px-3 py-2" />;
//                         }

//                         return (
//                           <th key={column} className="min-w-36 px-3 py-2">
//                             <SearchInput
//                               value={(() => {
//                                 const key = columnSearchKeyByColumn[column];
//                                 return key ? columnSearch[key] ?? "" : "";
//                               })()}
//                               onChange={(value) => handleColumnFilterChange(column, value)}
//                               placeholder={`بحث ${config.label}...`}
//                             />
//                           </th>
//                         );
//                       })}
//                     </tr>
//                   </>
//                 )}
//               </thead>
//               {isFetching ? (
//                 <VideoTableSkeleton columnCount={tableColumns.length} />
//               ) : displayedVideos.length > 0 ? (
//                 <tbody>
//                   {displayedVideos.map((video) => (
//                     <VideoRow
//                       key={video.Code}
//                       video={video}
//                       columns={tableColumns}
//                       isAdmin={isAdmin}
//                       onView={onView}
//                       onOpenModal={(selected) => setSelectedVideo(selected)}
//                     />
//                   ))}
//                 </tbody>
//               ) : null}
//             </table>

//             {!isFetching && displayedVideos.length === 0 && (
//               <div className={`flex min-h-48 flex-1 items-center justify-center px-4 py-10 text-center text-sm lg:min-h-0 ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`}>
//                 لا توجد فيديوهات محفوظة حاليًا
//               </div>
//             )}
//           </div>

//           {/* MOBILE / TABLET */}
//           <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
//             {isFetching ? (
//               <VideoMobileSkeleton />
//             ) : (
//               <>
//                 {displayedVideos.map((video) => (
//                   <VideoMobileCard
//                     key={video.Code}
//                     video={video}
//                     columns={tableColumns}
//                     isAdmin={isAdmin}
//                     onView={onView}
//                   />
//                 ))}

//                 {displayedVideos.length === 0 && <EmptyMobileCard />}
//               </>
//             )}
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
//    TOOLBAR SKELETON
//    ========================================================= */

// function VideoToolbarSkeleton({ isViewer }: { isViewer: boolean }) {
//   const darkMode = useSavedTheme();

//   return (
//     <div
//       aria-hidden="true"
//       className={`border-b rounded-t-2xl px-5 py-4 max-[600px]:px-4 ${
//         darkMode
//           ? "border-[#4A443B] bg-[#2E2A25]"
//           : "border-[#E6DCC6] bg-[#FFFFFF]"
//       }`}
//     >
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         {/* Title and count */}
//         <div className="flex shrink-0 items-center gap-2">
//           <SkeletonLine className="h-4.75 w-4.75 rounded-md" />
//           <SkeletonLine className="h-4 w-20" />
//           <SkeletonLine className="h-6 w-6 rounded-full" />
//         </div>

//         {/* Search, filters and actions */}
//         <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
//           <SkeletonLine className="h-10 w-61.25 max-[700px]:w-50 max-[600px]:min-w-0 max-[600px]:flex-1" />

//           {!isViewer && (
//             <>
//               <SkeletonLine className="h-10 w-32 rounded-lg" />
//               <SkeletonLine className="h-10 w-36 rounded-lg" />
//             </>
//           )}

//           <SkeletonLine className="h-10 w-33.75 rounded-lg max-[600px]:flex-1" />
//           <SkeletonLine className="h-10 w-33.75 rounded-lg max-[600px]:flex-1" />

//           {!isViewer && (
//             <SkeletonLine className="h-10 w-28 rounded-lg max-[600px]:w-full" />
//           )}
//         </div>
//       </div>
//     </div>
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
//     <div className={`border-b rounded-t-2xl px-5 py-4 max-[600px]:px-4 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]"}`}>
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
//               placeholder="ابحث باسم المنتج أو الملف ..."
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


// function SkeletonLine({ className = "" }: { className?: string }) {
//   const darkMode = useSavedTheme();
//   return (
//     <div
//       aria-hidden="true"
//       className={`animate-pulse rounded-md ${
//         darkMode ? "bg-[#4A443B]" : "bg-[#EEE7D8]"
//       } ${className}`}
//     />
//   );
// }

// function VideoTableHeaderSkeleton({ columns }: { columns: VideoTableColumn[] }) {
//   const darkMode = useSavedTheme();

//   return (
//     <>
//       {/* Column titles row */}
//       <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
//         {columns.map((column, index) => (
//           <th key={column} className="px-5 py-3 text-right">
//             <div className="flex items-center justify-between gap-3">
//               <SkeletonLine
//                 className={`h-3 ${index === 0 ? "w-3/4" : index % 2 === 0 ? "w-2/3" : "w-1/2"}`}
//               />
//               <SkeletonLine className="h-4 w-4 shrink-0 rounded-sm" />
//             </div>
//           </th>
//         ))}
//       </tr>

//       {/* Column search row */}
//       <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]"}`}>
//         {columns.map((column) => (
//           <th key={column} className="min-w-36 px-3 py-2">
//             {column === "date" ? null : (
//               <SkeletonLine className="h-9 w-full rounded-md" />
//             )}
//           </th>
//         ))}
//       </tr>
//     </>
//   );
// }

// function VideoTableSkeleton({ columnCount }: { columnCount: number }) {
//   const darkMode = useSavedTheme();
//   return (
//     <tbody aria-label="جاري تحميل الفيديوهات">
//       {Array.from({ length: 6 }).map((_, rowIndex) => (
//         <tr key={rowIndex} className={`border-b ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]/70"}`}>
//           {Array.from({ length: columnCount }).map((__, cellIndex) => (
//             <td key={cellIndex} className="px-5 py-5">
//               <SkeletonLine className={`h-3 ${cellIndex === 0 ? "w-3/4" : "w-2/3"}`} />
//             </td>
//           ))}
//         </tr>
//       ))}
//     </tbody>
//   );
// }

// function VideoMobileSkeleton() {
//   const darkMode = useSavedTheme();
//   return (
//     <div className="space-y-3" aria-label="جاري تحميل الفيديوهات">
//       {Array.from({ length: 3 }).map((_, index) => (
//         <div key={index} className={`rounded-2xl border p-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//           <div className="mb-4 flex items-center justify-between">
//             <SkeletonLine className="h-5 w-24" />
//             <SkeletonLine className="h-9 w-9 rounded-xl" />
//           </div>
//           <div className={`mb-4 border-t ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`} />
//           <div className="space-y-3">
//             {Array.from({ length: 4 }).map((__, lineIndex) => (
//               <SkeletonLine key={lineIndex} className={`h-3 ${lineIndex % 2 === 0 ? "w-4/5" : "w-3/5"}`} />
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// function ViewerGridSkeleton() {
//   const darkMode = useSavedTheme();
//   return (
//     <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" aria-label="جاري تحميل الفيديوهات">
//       {Array.from({ length: 6 }).map((_, index) => (
//         <div key={index} className={`overflow-hidden rounded-2xl border p-3 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//           <SkeletonLine className="aspect-video w-full rounded-xl" />
//           <div className="space-y-3 p-2 pt-4">
//             <SkeletonLine className="h-4 w-3/4" />
//             <SkeletonLine className="h-3 w-1/2" />
//             <SkeletonLine className="h-3 w-2/3" />
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// function ViewerVideoGrid({
//   videos,
//   isFetching,
//   onView,
// }: {
//   videos: VideoItem[];
//   isFetching: boolean;
//   onView: (video: VideoItem) => void;
// }) {
//   const darkMode = useSavedTheme();

//   if (isFetching) {
//     return <ViewerGridSkeleton />;
//   }

//   if (videos.length === 0) {
//     return (
//       <div className="flex flex-1 items-center justify-center p-4 lg:py-0">
//         <EmptyMobileCard />
//       </div>
//     );
//   }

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
//   | "production2" | "productionLine" | "contentType" | "content1" | "channel"
//   | "translation" | "itemSerial" | "employee" | "date"
//   | "youtubeLink" | "facebookLink" | "instagramLink"  | "thumbnail";

// const VIDEO_TABLE_COLUMN_OPTIONS: {
//   key: VideoTableColumn;
//   label: string;
//   sortColumn: SortColumn;
// }[] = [
//   { key: "productName", label: "اسم المنتج", sortColumn: "ItemName" },
//   // { key: "code", label: "كود الفيديو", sortColumn: "Code" },
//   { key: "item", label: "الصنف", sortColumn: "Item" },
//   { key: "itemType", label: "نوع المنتج", sortColumn: "ItemType" },
//   { key: "sector", label: "القطاع", sortColumn: "Sector" },
//   { key: "event", label: "اسم ال Event", sortColumn: "Event" },
//   { key: "eventType", label: "نوع الحدث", sortColumn: "EventType" },
//   { key: "speaker", label: "المتكلم", sortColumn: "Speaker" },
//   { key: "song", label: "الترنيمة", sortColumn: "Song" },
//   { key: "production1", label: "حركة الإنتاج", sortColumn: "ProdEntity1" },
//   { key: "production2", label: "جهة الإنتاج", sortColumn: "ProdEntity2" },
//   { key: "productionLine", label: "خط الإنتاج", sortColumn: "ProdLine" },
//   { key: "contentType", label: "نوع المحتوى", sortColumn: "ContentType" },
//   { key: "content1", label: "المحتوى 1", sortColumn: "Content1" },
//   { key: "channel", label: "القناة", sortColumn: "Channel" },
//   { key: "translation", label: "الترجمة", sortColumn: "Translation" },
//   { key: "itemSerial", label: "مسلسل المنتج", sortColumn: "ItemSerialization" },
//   { key: "employee", label: "الموظف", sortColumn: "Employee" },
//   // { key: "status", label: "الحالة", sortColumn: "RecordStatus" },
//   { key: "date", label: "التاريخ", sortColumn: "TDate" },
//   { key: "youtubeLink", label: "YouTube LINK", sortColumn: "YouTubeLink" },
//   { key: "facebookLink", label: "Facebook LINK", sortColumn: "FaceBookLink" },
//   { key: "instagramLink", label: "Instagram LINK", sortColumn: "InstagramLink" },
//   // { key: "videoFile", label: "ملف الفيديو", sortColumn: "Code" },
//   { key: "thumbnail", label: "Thumbnail", sortColumn: "Code" },
// ];

// function getColumnValue(video: VideoItem, column: VideoTableColumn, isAdmin: boolean): string {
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
//     case "contentType": return isAdmin ? video.Content_Type?.DescA?.trim() || "-" : "-";
//     case "content1": return video.Content1?.trim() || "-";
//     case "channel": return video.Channel?.DescA?.trim() || "-";
//     case "translation": return video.Translation?.DescA?.trim() || "-";
//     case "itemSerial": return video.ItemSerialization?.DescA?.trim() || "-";
//     case "employee": return isAdmin ? video.Employee?.DescA?.trim() || "-" : "-";
//     case "youtubeLink": return video.YouTubeLink?.trim() || "-";
//     case "facebookLink": return video.FaceBookLink?.trim() || "-";
//     case "instagramLink": return video.InstagramLink?.trim() || "-";
//     // case "videoFile": return video.FileName?.trim() || "-";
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
//   isAdmin,
// }: {
//   video: VideoItem;
//   columns: VideoTableColumn[];
//   isAdmin: boolean;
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
//               value={getColumnValue(video, column, isAdmin)}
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
//   isAdmin,
//   onView,
// }: {
//   video: VideoItem;
//   columns: VideoTableColumn[];
//   isAdmin: boolean;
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
//                   {getColumnValue(video, column, isAdmin)}
//                 </span>
//               )}
//             </MobileInfoRow>
//           );
//         })}
//       </div>
//     </div>
//   );
// }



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
//    EMPTY MOBILE
//    ========================================================= */

// function EmptyMobileCard() {
//   const darkMode = useSavedTheme();
//   return (
//     <div className={`rounded-xl border py-12 text-center text-sm ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#8F887A]" : "border-[#E6DCC6] bg-[#FFF6E0] text-[#766F63]"}`}>
//       لا توجد فيديوهات محفوظة حاليًا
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














"use client";

import { ArrowDown, ArrowUp, CalendarDays, FileVideo, Folder, Plus, Search, Columns3, ChevronDown, Check, PlayCircle, Archive } from "lucide-react";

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
  Remarks?: string | null;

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
  isAdmin?: boolean;
  isFetching?: boolean;
  isPageLoading?: boolean;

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
  onArchiveSelected: (codes: number[]) => Promise<void> | void;
  isArchiving?: boolean;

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
  isAdmin = false,
  isFetching = false,
  isPageLoading = false,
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
  onArchiveSelected,
  isArchiving = false,

  onView,
}: VideosCardProps) {

  const darkMode = useSavedTheme();
  const isEmployee = !isAdmin && !isViewer;
  const canArchive = !isViewer && (isAdmin || (isEmployee && activeFilter === "mine"));
  const [selectedCodes, setSelectedCodes] = useState<number[]>([]);
  const toggleSelectedCode = (code: number) => {
    setSelectedCodes((current) =>
      current.includes(code) ? current.filter((item) => item !== code) : [...current, code]
    );
  };
  const handleArchiveSelected = async () => {
    if (!selectedCodes.length || isArchiving) return;
    await onArchiveSelected(selectedCodes);
    setSelectedCodes([]);
  };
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
    // نوع المحتوى is available to admins only.
    if (!isAdmin && (option.key === "contentType" || option.key === "employee")) return false;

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
    () => [
      "productName",
      ...visibleColumns.filter(
        (column) => isAdmin || (column !== "contentType" && column !== "employee")
      ),
    ],
    [visibleColumns, isAdmin]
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
    <section dir="rtl" className={`mt-4 flex min-h-[60vh] w-full min-w-0 flex-col overflow-hidden rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] shadow-none" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A]"}`} >
      {isPageLoading ? (
        <VideoToolbarSkeleton isViewer={isViewer} isEmployee={isEmployee} />
      ) : (
        <VideoToolbar
          isViewer={isViewer}
          isEmployee={isEmployee}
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
          canArchive={canArchive}
          selectedCount={selectedCodes.length}
          isArchiving={isArchiving}
          onArchiveSelected={handleArchiveSelected}
          showColumnMenu={showColumnMenu}
          setShowColumnMenu={setShowColumnMenu}
          visibleColumns={visibleColumns}
          toggleColumn={toggleColumn}
          reviewType={reviewType}
          onReviewTypeChange={handleReviewTypeChange}
          reviewColumnOptions={reviewColumnOptions}
        />
      )}

      {isViewer ? (
        /* =========================================
           VIEWER: READ ONLY CARDS
           ========================================= */
        <ViewerVideoGrid
          videos={videos}
          isFetching={isFetching}
          onView={(video) => setSelectedVideo(video)}
        />
      ) : (
        /* =========================================
           ADMIN / EMPLOYEE: EXISTING TABLE
           ========================================= */
        <>
          {/* DESKTOP TABLE */}
          <div className="hidden w-full min-h-0 flex-1 flex-col overflow-x-auto lg:flex">
            <table className="w-full min-w-212.5 border-collapse">
              <thead>
                {isPageLoading ? (
                  <VideoTableHeaderSkeleton columns={tableColumns} isEmployee={isEmployee} />
                ) : (
                  <>
                    <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
                      {tableColumns.map((column) => {
                        const config = VIDEO_TABLE_COLUMN_OPTIONS.find((item) => item.key === column)!;
                        return (
                          <th key={column} className="px-5 py-3 text-right">
                            {config.sortColumn ? (
                              <TableHeader
                                title={config.label}
                                sortColumn={config.sortColumn}
                                currentSortColumn={sortBy}
                                sortDirection={sortOrder}
                                onSort={onSort}
                              />
                            ) : (
                              <span className={`text-[12px] font-semibold ${darkMode ? "text-[#E6E0D3]" : "text-[#5E5A52]"}`}>
                                {config.label}
                              </span>
                            )}
                          </th>
                        );
                      })}
                    </tr>
                    {!isEmployee && (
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
                    )}
                  </>
                )}
              </thead>
              {isFetching ? (
                <VideoTableSkeleton columnCount={tableColumns.length} />
              ) : displayedVideos.length > 0 ? (
                <tbody>
                  {displayedVideos.map((video) => (
                    <VideoRow
                      key={video.Code}
                      video={video}
                      columns={tableColumns}
                      isAdmin={isAdmin}
                      canArchive={canArchive}
                      isSelected={selectedCodes.includes(video.Code)}
                      onToggleSelected={() => toggleSelectedCode(video.Code)}
                      onView={onView}
                      onOpenModal={(selected) => setSelectedVideo(selected)}
                    />
                  ))}
                </tbody>
              ) : null}
            </table>

            {!isFetching && displayedVideos.length === 0 && (
              <div className={`flex min-h-48 flex-1 items-center justify-center px-4 py-10 text-center text-sm lg:min-h-0 ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`}>
                لا توجد فيديوهات محفوظة حاليًا
              </div>
            )}
          </div>

          {/* MOBILE / TABLET */}
          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
            {isFetching ? (
              <VideoMobileSkeleton />
            ) : (
              <>
                {displayedVideos.map((video) => (
                  <VideoMobileCard
                    key={video.Code}
                    video={video}
                    columns={tableColumns}
                    isAdmin={isAdmin}
                    canArchive={canArchive}
                    isSelected={selectedCodes.includes(video.Code)}
                    onToggleSelected={() => toggleSelectedCode(video.Code)}
                    onView={onView}
                  />
                ))}

                {displayedVideos.length === 0 && <EmptyMobileCard />}
              </>
            )}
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
   TOOLBAR SKELETON
   ========================================================= */

function VideoToolbarSkeleton({ isViewer, isEmployee }: { isViewer: boolean; isEmployee: boolean }) {
  const darkMode = useSavedTheme();

  return (
    <div
      aria-hidden="true"
      className={`border-b rounded-t-2xl px-5 py-4 max-[600px]:px-4 ${
        darkMode
          ? "border-[#4A443B] bg-[#2E2A25]"
          : "border-[#E6DCC6] bg-[#FFFFFF]"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Title and count */}
        <div className="flex shrink-0 items-center gap-2">
          <SkeletonLine className="h-4.75 w-4.75 rounded-md" />
          <SkeletonLine className="h-4 w-20" />
          <SkeletonLine className="h-6 w-6 rounded-full" />
        </div>

        {/* Search, filters and actions */}
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
          {!isEmployee && (
            <SkeletonLine className="h-10 w-61.25 max-[700px]:w-50 max-[600px]:min-w-0 max-[600px]:flex-1" />
          )}

          {!isViewer && (
            <>
              <SkeletonLine className="h-10 w-32 rounded-lg" />
              <SkeletonLine className="h-10 w-36 rounded-lg" />
            </>
          )}

          <SkeletonLine className="h-10 w-33.75 rounded-lg max-[600px]:flex-1" />
          <SkeletonLine className="h-10 w-33.75 rounded-lg max-[600px]:flex-1" />

          {!isViewer && (
            <SkeletonLine className="h-10 w-28 rounded-lg max-[600px]:w-full" />
          )}
        </div>
      </div>
    </div>
  );
}


/* =========================================================
   TOOLBAR
   ========================================================= */

function VideoToolbar({
  isViewer,
  isEmployee,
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
  canArchive,
  selectedCount,
  isArchiving,
  onArchiveSelected,
  showColumnMenu,
  setShowColumnMenu,
  visibleColumns,
  toggleColumn,
  reviewType,
  onReviewTypeChange,
  reviewColumnOptions,
}: {
  isViewer: boolean;
  isEmployee: boolean;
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
  canArchive: boolean;
  selectedCount: number;
  isArchiving: boolean;
  onArchiveSelected: () => void;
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
    <div className={`border-b rounded-t-2xl px-5 py-4 max-[600px]:px-4 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]"}`}>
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
          {/* GENERAL SEARCH: admins and viewers keep the existing search; employees do not see it. */}
          {!isEmployee && (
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

          {/* ARCHIVE / SUBMIT SELECTED VIDEOS */}
          {canArchive && (
            <button
              type="button"
              onClick={onArchiveSelected}
              disabled={selectedCount === 0 || isArchiving}
              className="
                    inline-flex h-10 items-center justify-center gap-2
                    rounded-[9px] bg-emerald-600 px-4 text-xs
                    font-semibold text-white transition
                    hover:bg-emerald-700 disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
            >
              <Archive size={15} />
              <span>{isArchiving ? "جارٍ الأرشفة..." : `أرشفة${selectedCount ? ` (${selectedCount})` : ""}`}</span>
            </button>
          )}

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


function SkeletonLine({ className = "" }: { className?: string }) {
  const darkMode = useSavedTheme();
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md ${
        darkMode ? "bg-[#4A443B]" : "bg-[#EEE7D8]"
      } ${className}`}
    />
  );
}

function VideoTableHeaderSkeleton({ columns, isEmployee }: { columns: VideoTableColumn[]; isEmployee: boolean }) {
  const darkMode = useSavedTheme();

  return (
    <>
      {/* Column titles row */}
      <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
        {columns.map((column, index) => (
          <th key={column} className="px-5 py-3 text-right">
            <div className="flex items-center justify-between gap-3">
              <SkeletonLine
                className={`h-3 ${index === 0 ? "w-3/4" : index % 2 === 0 ? "w-2/3" : "w-1/2"}`}
              />
              <SkeletonLine className="h-4 w-4 shrink-0 rounded-sm" />
            </div>
          </th>
        ))}
      </tr>

      {/* Column search row: hidden for regular employees */}
      {!isEmployee && (
        <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]"}`}>
          {columns.map((column) => (
            <th key={column} className="min-w-36 px-3 py-2">
              {column === "date" ? null : (
                <SkeletonLine className="h-9 w-full rounded-md" />
              )}
            </th>
          ))}
        </tr>
      )}
    </>
  );
}

function VideoTableSkeleton({ columnCount }: { columnCount: number }) {
  const darkMode = useSavedTheme();
  return (
    <tbody aria-label="جاري تحميل الفيديوهات">
      {Array.from({ length: 6 }).map((_, rowIndex) => (
        <tr key={rowIndex} className={`border-b ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]/70"}`}>
          {Array.from({ length: columnCount }).map((__, cellIndex) => (
            <td key={cellIndex} className="px-5 py-5">
              <SkeletonLine className={`h-3 ${cellIndex === 0 ? "w-3/4" : "w-2/3"}`} />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}

function VideoMobileSkeleton() {
  const darkMode = useSavedTheme();
  return (
    <div className="space-y-3" aria-label="جاري تحميل الفيديوهات">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className={`rounded-2xl border p-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
          <div className="mb-4 flex items-center justify-between">
            <SkeletonLine className="h-5 w-24" />
            <SkeletonLine className="h-9 w-9 rounded-xl" />
          </div>
          <div className={`mb-4 border-t ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`} />
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((__, lineIndex) => (
              <SkeletonLine key={lineIndex} className={`h-3 ${lineIndex % 2 === 0 ? "w-4/5" : "w-3/5"}`} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ViewerGridSkeleton() {
  const darkMode = useSavedTheme();
  return (
    <div className="grid flex-1 content-start grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" aria-label="جاري تحميل الفيديوهات">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className={`overflow-hidden rounded-2xl border p-3 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
          <SkeletonLine className="aspect-video w-full rounded-xl" />
          <div className="space-y-3 p-2 pt-4">
            <SkeletonLine className="h-4 w-3/4" />
            <SkeletonLine className="h-3 w-1/2" />
            <SkeletonLine className="h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ViewerVideoGrid({
  videos,
  isFetching,
  onView,
}: {
  videos: VideoItem[];
  isFetching: boolean;
  onView: (video: VideoItem) => void;
}) {
  const darkMode = useSavedTheme();

  if (isFetching) {
    return <ViewerGridSkeleton />;
  }

  if (videos.length === 0) {
    return (
      <div
        className={`flex min-h-80 flex-1 items-center justify-center px-5 py-10 ${
          darkMode ? "bg-[#2E2A25]" : "bg-[#FFFFFF]"
        }`}
      >
        <div
          className={`flex w-full max-w-md flex-col items-center rounded-2xl border px-6 py-10 text-center shadow-sm ${
            darkMode
              ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3]"
              : "border-[#E6DCC6] bg-[#FFFCF5] text-[#4A4A4A]"
          }`}
        >
          <div
            className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${
              darkMode ? "bg-[#F7B83E]/10 text-[#F7B83E]" : "bg-[#F7B83E]/15 text-[#B87912]"
            }`}
          >
            <FileVideo size={30} strokeWidth={1.7} />
          </div>
          <h3 className={`text-base font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
            لا توجد فيديوهات لعرضها
          </h3>
          <p className={`mt-2 max-w-xs text-sm leading-7 ${
            darkMode ? "text-[#A9A191]" : "text-[#81796B]"
          }`}>
            لم يتم العثور على فيديوهات تطابق البحث أو الفلاتر الحالية. جرّب تعديل البحث أو نطاق التاريخ.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`grid flex-1 content-start grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 ${darkMode ? "bg-[#2E2A25]" : "bg-[#FFFFFF]"}`}>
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
  | "youtubeLink" | "facebookLink" | "instagramLink" | "thumbnail" | "remarks";

const VIDEO_TABLE_COLUMN_OPTIONS: {
  key: VideoTableColumn;
  label: string;
  sortColumn?: SortColumn;
}[] = [
  { key: "productName", label: "اسم المنتج", sortColumn: "ItemName" },
  // { key: "code", label: "كود الفيديو", sortColumn: "Code" },
  { key: "item", label: "الصنف", sortColumn: "Item" },
  { key: "itemType", label: "نوع المنتج", sortColumn: "ItemType" },
  { key: "sector", label: "القطاع", sortColumn: "Sector" },
  { key: "event", label: "اسم ال Event", sortColumn: "Event" },
  { key: "eventType", label: "نوع ال Event", sortColumn: "EventType" },
  { key: "speaker", label: "المتكلم", sortColumn: "Speaker" },
  { key: "song", label: "الترنيمة", sortColumn: "Song" },
  { key: "production1", label: "حركة الإنتاج", sortColumn: "ProdEntity1" },
  { key: "production2", label: "جهة الإنتاج", sortColumn: "ProdEntity2" },
  { key: "productionLine", label: "خط الإنتاج", sortColumn: "ProdLine" },
  { key: "contentType", label: "نوع المحتوى", sortColumn: "ContentType" },
  { key: "content1", label: "المحتوى 1", sortColumn: "Content1" },
  { key: "channel", label: "قناة الرفع الرئيسية", sortColumn: "Channel" },
  { key: "remarks", label: "ملاحظات" },
  { key: "translation", label: "الترجمة", sortColumn: "Translation" },
  { key: "itemSerial", label: "تسلسل المنتج", sortColumn: "ItemSerialization" },
  { key: "employee", label: "الموظف", sortColumn: "Employee" },
  // { key: "status", label: "الحالة", sortColumn: "RecordStatus" },
  { key: "date", label: "التاريخ", sortColumn: "TDate" },
  { key: "youtubeLink", label: "YouTube Link", sortColumn: "YouTubeLink" },
  { key: "facebookLink", label: "Facebook Link", sortColumn: "FaceBookLink" },
  { key: "instagramLink", label: "Instagram Link", sortColumn: "InstagramLink" },
  // { key: "videoFile", label: "ملف الفيديو", sortColumn: "Code" },
  { key: "thumbnail", label: "Thumbnail", sortColumn: "Code" },
];

function getColumnValue(video: VideoItem, column: VideoTableColumn, isAdmin: boolean): string {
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
    case "contentType": return isAdmin ? video.Content_Type?.DescA?.trim() || "-" : "-";
    case "content1": return video.Content1?.trim() || "-";
    case "remarks": return video.Remarks?.trim() || "-";
    case "channel": return video.Channel?.DescA?.trim() || "-";
    case "translation": return video.Translation?.DescA?.trim() || "-";
    case "itemSerial": return video.ItemSerialization?.DescA?.trim() || "-";
    case "employee": return isAdmin ? video.Employee?.DescA?.trim() || "-" : "-";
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
  isAdmin,
  canArchive,
  isSelected,
  onToggleSelected,
}: {
  video: VideoItem;
  columns: VideoTableColumn[];
  isAdmin: boolean;
  canArchive: boolean;
  isSelected: boolean;
  onToggleSelected: () => void;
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
              {canArchive && (
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={onToggleSelected}
                  onClick={(event) => event.stopPropagation()}
                  aria-label={`تحديد ${getVideoName(video)} للأرشفة`}
                  className="h-4 w-4 shrink-0 cursor-pointer accent-[#C77A00]"
                />
              )}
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
              value={getColumnValue(video, column, isAdmin)}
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
  isAdmin,
  canArchive,
  isSelected,
  onToggleSelected,
  onView,
}: {
  video: VideoItem;
  columns: VideoTableColumn[];
  isAdmin: boolean;
  canArchive: boolean;
  isSelected: boolean;
  onToggleSelected: () => void;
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
        {canArchive && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggleSelected}
            onClick={(event) => event.stopPropagation()}
            aria-label={`تحديد ${getVideoName(video)} للأرشفة`}
            className="h-4 w-4 shrink-0 cursor-pointer accent-[#C77A00]"
          />
        )}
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
                  {getColumnValue(video, column, isAdmin)}
                </span>
              )}
            </MobileInfoRow>
          );
        })}
      </div>
    </div>
  );
}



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
   EMPTY MOBILE
   ========================================================= */

function EmptyMobileCard() {
  const darkMode = useSavedTheme();
  return (
    <div className={`rounded-xl border py-12 text-center text-sm ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#8F887A]" : "border-[#E6DCC6] bg-[#FFF6E0] text-[#766F63]"}`}>
      لا توجد فيديوهات محفوظة حاليًا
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
      className={`${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"} mt-auto flex shrink-0 flex-wrap items-center justify-between gap-3 border-t px-4 py-4`}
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
//   Content1?: string | null;
//   Remarks?: string | null;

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
//   | "Code" | "ItemName" | "Item" | "ItemType" | "Sector"
//   | "ProdEntity1" | "ProdEntity2" | "Event" | "EventType"
//   | "Speaker" | "Song" | "Channel" | "ItemSerialization"
//   | "ProdLine" | "Translation" | "YouTubeLink" | "FaceBookLink"
//   | "InstagramLink" | "Content1" | "ContentType" | "Employee"
//   | "RecordStatus" | "TDate";

// export type SortDirection = "asc" | "desc";

// /* =========================================================
//    COLUMN SEARCH
//    ========================================================= */

// export interface VideoColumnSearch {
//   itemName: string;
//   itemType: string;
//   productionLine: string;
//   translation: string;
//   item: string;
//   sector: string;
//   production1: string;
//   production2: string;
//   eventName: string;
//   speaker: string;
//   song: string;
//   channel: string;
//   productSerial: string;
//   youtubeLink: string;
//   facebookLink: string;
//   instagramLink: string;
//   content1: string;
// }

// /* =========================================================
//    PROPS
//    ========================================================= */

// interface VideosCardProps {

//   isViewer: boolean;
//   isAdmin?: boolean;
//   isFetching?: boolean;
//   isPageLoading?: boolean;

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
//   isAdmin = false,
//   isFetching = false,
//   isPageLoading = false,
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
//   const isEmployee = !isAdmin && !isViewer;
//   const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
//   const [showColumnMenu, setShowColumnMenu] = useState(false);
//   // Five columns are visible by default (ItemName + four selected columns).
//   // The table supports up to seven columns in total.
//   const [reviewType, setReviewType] = useState<"none" | "liturgies" | "shamss">("none");
//   // The five base columns are always present: ItemName + these four.
//   const baseColumns: VideoTableColumn[] = ["itemType", "event", "speaker", "date"];
//   const [visibleColumns, setVisibleColumns] = useState<VideoTableColumn[]>(baseColumns);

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
//     // نوع المحتوى is available to admins only.
//     if (!isAdmin && (option.key === "contentType" || option.key === "employee")) return false;

//     const contextualColumns: VideoTableColumn[] = [];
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
//     () => [
//       "productName",
//       ...visibleColumns.filter(
//         (column) => isAdmin || (column !== "contentType" && column !== "employee")
//       ),
//     ],
//     [visibleColumns, isAdmin]
//   );
//   const columnSearchKeyByColumn: Partial<Record<VideoTableColumn, keyof VideoColumnSearch>> = {
//     productName: "itemName",
//     item: "item",
//     itemType: "itemType",
//     productionLine: "productionLine",
//     translation: "translation",
//     sector: "sector",
//     production1: "production1",
//     production2: "production2",
//     event: "eventName",
//     speaker: "speaker",
//     song: "song",
//     channel: "channel",
//     itemSerial: "productSerial",
//     youtubeLink: "youtubeLink",
//     facebookLink: "facebookLink",
//     instagramLink: "instagramLink",
//     content1: "content1",
//   };

//   const displayedVideos = videos;

//   const handleColumnFilterChange = (column: VideoTableColumn, value: string) => {
//     const searchKey = columnSearchKeyByColumn[column];
//     if (searchKey) onColumnSearchChange(searchKey, value);
//   };

//   return (
//     <section dir="rtl" className={`mt-4 flex min-h-[60vh] w-full min-w-0 flex-col overflow-hidden rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] shadow-none" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A]"}`} >
//       {isPageLoading ? (
//         <VideoToolbarSkeleton isViewer={isViewer} isEmployee={isEmployee} />
//       ) : (
//         <VideoToolbar
//           isViewer={isViewer}
//           isEmployee={isEmployee}
//           total={total}
//           search={search}
//           dateFrom={dateFrom}
//           dateTo={dateTo}
//           activeFilter={activeFilter}
//           onSearchChange={onSearchChange}
//           onDateFromChange={onDateFromChange}
//           onDateToChange={onDateToChange}
//           onAllVideos={onAllVideos}
//           onMyVideos={onMyVideos}
//           onAddVideo={onAddVideo}
//           showColumnMenu={showColumnMenu}
//           setShowColumnMenu={setShowColumnMenu}
//           visibleColumns={visibleColumns}
//           toggleColumn={toggleColumn}
//           reviewType={reviewType}
//           onReviewTypeChange={handleReviewTypeChange}
//           reviewColumnOptions={reviewColumnOptions}
//         />
//       )}

//       {isViewer ? (
//         /* =========================================
//            VIEWER: READ ONLY CARDS
//            ========================================= */
//         <ViewerVideoGrid
//           videos={videos}
//           isFetching={isFetching}
//           onView={(video) => setSelectedVideo(video)}
//         />
//       ) : (
//         /* =========================================
//            ADMIN / EMPLOYEE: EXISTING TABLE
//            ========================================= */
//         <>
//           {/* DESKTOP TABLE */}
//           <div className="hidden w-full min-h-0 flex-1 flex-col overflow-x-auto lg:flex">
//             <table className="w-full min-w-212.5 border-collapse">
//               <thead>
//                 {isPageLoading ? (
//                   <VideoTableHeaderSkeleton columns={tableColumns} isEmployee={isEmployee} />
//                 ) : (
//                   <>
//                     <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
//                       {tableColumns.map((column) => {
//                         const config = VIDEO_TABLE_COLUMN_OPTIONS.find((item) => item.key === column)!;
//                         return (
//                           <th key={column} className="px-5 py-3 text-right">
//                             {config.sortColumn ? (
//                               <TableHeader
//                                 title={config.label}
//                                 sortColumn={config.sortColumn}
//                                 currentSortColumn={sortBy}
//                                 sortDirection={sortOrder}
//                                 onSort={onSort}
//                               />
//                             ) : (
//                               <span className={`text-[12px] font-semibold ${darkMode ? "text-[#E6E0D3]" : "text-[#5E5A52]"}`}>
//                                 {config.label}
//                               </span>
//                             )}
//                           </th>
//                         );
//                       })}
//                     </tr>
//                     {!isEmployee && (
//                     <tr className={`border-b ${ darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]" }`} >
//                       {tableColumns.map((column) => {
//                         const config = VIDEO_TABLE_COLUMN_OPTIONS.find(
//                           (item) => item.key === column
//                         )!;
//                         // No search field for the date column
//                         if (column === "date") {
//                           return <th key={column} className="min-w-36 px-3 py-2" />;
//                         }

//                         return (
//                           <th key={column} className="min-w-36 px-3 py-2">
//                             <SearchInput
//                               value={(() => {
//                                 const key = columnSearchKeyByColumn[column];
//                                 return key ? columnSearch[key] ?? "" : "";
//                               })()}
//                               onChange={(value) => handleColumnFilterChange(column, value)}
//                               placeholder={`بحث ${config.label}...`}
//                             />
//                           </th>
//                         );
//                       })}
//                     </tr>
//                     )}
//                   </>
//                 )}
//               </thead>
//               {isFetching ? (
//                 <VideoTableSkeleton columnCount={tableColumns.length} />
//               ) : displayedVideos.length > 0 ? (
//                 <tbody>
//                   {displayedVideos.map((video) => (
//                     <VideoRow
//                       key={video.Code}
//                       video={video}
//                       columns={tableColumns}
//                       isAdmin={isAdmin}
//                       onView={onView}
//                       onOpenModal={(selected) => setSelectedVideo(selected)}
//                     />
//                   ))}
//                 </tbody>
//               ) : null}
//             </table>

//             {!isFetching && displayedVideos.length === 0 && (
//               <div className={`flex min-h-48 flex-1 items-center justify-center px-4 py-10 text-center text-sm lg:min-h-0 ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`}>
//                 لا توجد فيديوهات محفوظة حاليًا
//               </div>
//             )}
//           </div>

//           {/* MOBILE / TABLET */}
//           <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
//             {isFetching ? (
//               <VideoMobileSkeleton />
//             ) : (
//               <>
//                 {displayedVideos.map((video) => (
//                   <VideoMobileCard
//                     key={video.Code}
//                     video={video}
//                     columns={tableColumns}
//                     isAdmin={isAdmin}
//                     onView={onView}
//                   />
//                 ))}

//                 {displayedVideos.length === 0 && <EmptyMobileCard />}
//               </>
//             )}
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
//    TOOLBAR SKELETON
//    ========================================================= */

// function VideoToolbarSkeleton({ isViewer, isEmployee }: { isViewer: boolean; isEmployee: boolean }) {
//   const darkMode = useSavedTheme();

//   return (
//     <div
//       aria-hidden="true"
//       className={`border-b rounded-t-2xl px-5 py-4 max-[600px]:px-4 ${
//         darkMode
//           ? "border-[#4A443B] bg-[#2E2A25]"
//           : "border-[#E6DCC6] bg-[#FFFFFF]"
//       }`}
//     >
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         {/* Title and count */}
//         <div className="flex shrink-0 items-center gap-2">
//           <SkeletonLine className="h-4.75 w-4.75 rounded-md" />
//           <SkeletonLine className="h-4 w-20" />
//           <SkeletonLine className="h-6 w-6 rounded-full" />
//         </div>

//         {/* Search, filters and actions */}
//         <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
//           {!isEmployee && (
//             <SkeletonLine className="h-10 w-61.25 max-[700px]:w-50 max-[600px]:min-w-0 max-[600px]:flex-1" />
//           )}

//           {!isViewer && (
//             <>
//               <SkeletonLine className="h-10 w-32 rounded-lg" />
//               <SkeletonLine className="h-10 w-36 rounded-lg" />
//             </>
//           )}

//           <SkeletonLine className="h-10 w-33.75 rounded-lg max-[600px]:flex-1" />
//           <SkeletonLine className="h-10 w-33.75 rounded-lg max-[600px]:flex-1" />

//           {!isViewer && (
//             <SkeletonLine className="h-10 w-28 rounded-lg max-[600px]:w-full" />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


// /* =========================================================
//    TOOLBAR
//    ========================================================= */

// function VideoToolbar({
//   isViewer,
//   isEmployee,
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
//   isEmployee: boolean;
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
//     <div className={`border-b rounded-t-2xl px-5 py-4 max-[600px]:px-4 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]"}`}>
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
//           {/* GENERAL SEARCH: admins and viewers keep the existing search; employees do not see it. */}
//           {!isEmployee && (
//           <div className="relative w-61.25 max-[700px]:w-50 max-[600px]:min-w-0 max-[600px]:flex-1">
//             <Search
//               size={16}
//               className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 `}
//             />

//             <input
//               value={search}
//               onChange={(e) => onSearchChange(e.target.value)}
//               placeholder="ابحث باسم المنتج أو الملف ..."
//               className={`h-10 w-full rounded-lg border pr-9 pl-9 text-[12px] outline-none transition focus:ring-2 ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7D75A] focus:ring-[#F7D75A]/20" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] placeholder:text-[#766F63] focus:border-[#B86E00] focus:ring-[#B86E00]/15"}`}
//             />

//             {search && (
//               <ClearButton
//                 onClick={() => onSearchChange("")}
//                 label="مسح البحث"
//               />
//             )}
//           </div>
//           )}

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


// function SkeletonLine({ className = "" }: { className?: string }) {
//   const darkMode = useSavedTheme();
//   return (
//     <div
//       aria-hidden="true"
//       className={`animate-pulse rounded-md ${
//         darkMode ? "bg-[#4A443B]" : "bg-[#EEE7D8]"
//       } ${className}`}
//     />
//   );
// }

// function VideoTableHeaderSkeleton({ columns, isEmployee }: { columns: VideoTableColumn[]; isEmployee: boolean }) {
//   const darkMode = useSavedTheme();

//   return (
//     <>
//       {/* Column titles row */}
//       <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
//         {columns.map((column, index) => (
//           <th key={column} className="px-5 py-3 text-right">
//             <div className="flex items-center justify-between gap-3">
//               <SkeletonLine
//                 className={`h-3 ${index === 0 ? "w-3/4" : index % 2 === 0 ? "w-2/3" : "w-1/2"}`}
//               />
//               <SkeletonLine className="h-4 w-4 shrink-0 rounded-sm" />
//             </div>
//           </th>
//         ))}
//       </tr>

//       {/* Column search row: hidden for regular employees */}
//       {!isEmployee && (
//         <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-[#FFFFFF]"}`}>
//           {columns.map((column) => (
//             <th key={column} className="min-w-36 px-3 py-2">
//               {column === "date" ? null : (
//                 <SkeletonLine className="h-9 w-full rounded-md" />
//               )}
//             </th>
//           ))}
//         </tr>
//       )}
//     </>
//   );
// }

// function VideoTableSkeleton({ columnCount }: { columnCount: number }) {
//   const darkMode = useSavedTheme();
//   return (
//     <tbody aria-label="جاري تحميل الفيديوهات">
//       {Array.from({ length: 6 }).map((_, rowIndex) => (
//         <tr key={rowIndex} className={`border-b ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]/70"}`}>
//           {Array.from({ length: columnCount }).map((__, cellIndex) => (
//             <td key={cellIndex} className="px-5 py-5">
//               <SkeletonLine className={`h-3 ${cellIndex === 0 ? "w-3/4" : "w-2/3"}`} />
//             </td>
//           ))}
//         </tr>
//       ))}
//     </tbody>
//   );
// }

// function VideoMobileSkeleton() {
//   const darkMode = useSavedTheme();
//   return (
//     <div className="space-y-3" aria-label="جاري تحميل الفيديوهات">
//       {Array.from({ length: 3 }).map((_, index) => (
//         <div key={index} className={`rounded-2xl border p-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//           <div className="mb-4 flex items-center justify-between">
//             <SkeletonLine className="h-5 w-24" />
//             <SkeletonLine className="h-9 w-9 rounded-xl" />
//           </div>
//           <div className={`mb-4 border-t ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`} />
//           <div className="space-y-3">
//             {Array.from({ length: 4 }).map((__, lineIndex) => (
//               <SkeletonLine key={lineIndex} className={`h-3 ${lineIndex % 2 === 0 ? "w-4/5" : "w-3/5"}`} />
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// function ViewerGridSkeleton() {
//   const darkMode = useSavedTheme();
//   return (
//     <div className="grid flex-1 content-start grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" aria-label="جاري تحميل الفيديوهات">
//       {Array.from({ length: 6 }).map((_, index) => (
//         <div key={index} className={`overflow-hidden rounded-2xl border p-3 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//           <SkeletonLine className="aspect-video w-full rounded-xl" />
//           <div className="space-y-3 p-2 pt-4">
//             <SkeletonLine className="h-4 w-3/4" />
//             <SkeletonLine className="h-3 w-1/2" />
//             <SkeletonLine className="h-3 w-2/3" />
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// function ViewerVideoGrid({
//   videos,
//   isFetching,
//   onView,
// }: {
//   videos: VideoItem[];
//   isFetching: boolean;
//   onView: (video: VideoItem) => void;
// }) {
//   const darkMode = useSavedTheme();

//   if (isFetching) {
//     return <ViewerGridSkeleton />;
//   }

//   if (videos.length === 0) {
//     return (
//       <div
//         className={`flex min-h-80 flex-1 items-center justify-center px-5 py-10 ${
//           darkMode ? "bg-[#2E2A25]" : "bg-[#FFFFFF]"
//         }`}
//       >
//         <div
//           className={`flex w-full max-w-md flex-col items-center rounded-2xl border px-6 py-10 text-center shadow-sm ${
//             darkMode
//               ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3]"
//               : "border-[#E6DCC6] bg-[#FFFCF5] text-[#4A4A4A]"
//           }`}
//         >
//           <div
//             className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${
//               darkMode ? "bg-[#F7B83E]/10 text-[#F7B83E]" : "bg-[#F7B83E]/15 text-[#B87912]"
//             }`}
//           >
//             <FileVideo size={30} strokeWidth={1.7} />
//           </div>
//           <h3 className={`text-base font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//             لا توجد فيديوهات لعرضها
//           </h3>
//           <p className={`mt-2 max-w-xs text-sm leading-7 ${
//             darkMode ? "text-[#A9A191]" : "text-[#81796B]"
//           }`}>
//             لم يتم العثور على فيديوهات تطابق البحث أو الفلاتر الحالية. جرّب تعديل البحث أو نطاق التاريخ.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className={`grid flex-1 content-start grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 ${darkMode ? "bg-[#2E2A25]" : "bg-[#FFFFFF]"}`}>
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
//   | "production2" | "productionLine" | "contentType" | "content1" | "channel"
//   | "translation" | "itemSerial" | "employee" | "date"
//   | "youtubeLink" | "facebookLink" | "instagramLink" | "thumbnail" | "remarks";

// const VIDEO_TABLE_COLUMN_OPTIONS: {
//   key: VideoTableColumn;
//   label: string;
//   sortColumn?: SortColumn;
// }[] = [
//   { key: "productName", label: "اسم المنتج", sortColumn: "ItemName" },
//   // { key: "code", label: "كود الفيديو", sortColumn: "Code" },
//   { key: "item", label: "الصنف", sortColumn: "Item" },
//   { key: "itemType", label: "نوع المنتج", sortColumn: "ItemType" },
//   { key: "sector", label: "القطاع", sortColumn: "Sector" },
//   { key: "event", label: "اسم ال Event", sortColumn: "Event" },
//   { key: "eventType", label: "نوع الحدث", sortColumn: "EventType" },
//   { key: "speaker", label: "المتكلم", sortColumn: "Speaker" },
//   { key: "song", label: "الترنيمة", sortColumn: "Song" },
//   { key: "production1", label: "حركة الإنتاج", sortColumn: "ProdEntity1" },
//   { key: "production2", label: "جهة الإنتاج", sortColumn: "ProdEntity2" },
//   { key: "productionLine", label: "خط الإنتاج", sortColumn: "ProdLine" },
//   { key: "contentType", label: "نوع المحتوى", sortColumn: "ContentType" },
//   { key: "content1", label: "المحتوى 1", sortColumn: "Content1" },
//   { key: "channel", label: "قناة الرفع الرئيسية", sortColumn: "Channel" },
//   { key: "remarks", label: "ملاحظات" },
//   { key: "translation", label: "الترجمة", sortColumn: "Translation" },
//   { key: "itemSerial", label: "مسلسل المنتج", sortColumn: "ItemSerialization" },
//   { key: "employee", label: "الموظف", sortColumn: "Employee" },
//   // { key: "status", label: "الحالة", sortColumn: "RecordStatus" },
//   { key: "date", label: "التاريخ", sortColumn: "TDate" },
//   { key: "youtubeLink", label: "YouTube LINK", sortColumn: "YouTubeLink" },
//   { key: "facebookLink", label: "Facebook LINK", sortColumn: "FaceBookLink" },
//   { key: "instagramLink", label: "Instagram LINK", sortColumn: "InstagramLink" },
//   // { key: "videoFile", label: "ملف الفيديو", sortColumn: "Code" },
//   { key: "thumbnail", label: "Thumbnail", sortColumn: "Code" },
// ];

// function getColumnValue(video: VideoItem, column: VideoTableColumn, isAdmin: boolean): string {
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
//     case "contentType": return isAdmin ? video.Content_Type?.DescA?.trim() || "-" : "-";
//     case "content1": return video.Content1?.trim() || "-";
//     case "remarks": return video.Remarks?.trim() || "-";
//     case "channel": return video.Channel?.DescA?.trim() || "-";
//     case "translation": return video.Translation?.DescA?.trim() || "-";
//     case "itemSerial": return video.ItemSerialization?.DescA?.trim() || "-";
//     case "employee": return isAdmin ? video.Employee?.DescA?.trim() || "-" : "-";
//     case "youtubeLink": return video.YouTubeLink?.trim() || "-";
//     case "facebookLink": return video.FaceBookLink?.trim() || "-";
//     case "instagramLink": return video.InstagramLink?.trim() || "-";
//     // case "videoFile": return video.FileName?.trim() || "-";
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
//   isAdmin,
// }: {
//   video: VideoItem;
//   columns: VideoTableColumn[];
//   isAdmin: boolean;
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
//               value={getColumnValue(video, column, isAdmin)}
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
//   isAdmin,
//   onView,
// }: {
//   video: VideoItem;
//   columns: VideoTableColumn[];
//   isAdmin: boolean;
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
//                   {getColumnValue(video, column, isAdmin)}
//                 </span>
//               )}
//             </MobileInfoRow>
//           );
//         })}
//       </div>
//     </div>
//   );
// }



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
//    EMPTY MOBILE
//    ========================================================= */

// function EmptyMobileCard() {
//   const darkMode = useSavedTheme();
//   return (
//     <div className={`rounded-xl border py-12 text-center text-sm ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#8F887A]" : "border-[#E6DCC6] bg-[#FFF6E0] text-[#766F63]"}`}>
//       لا توجد فيديوهات محفوظة حاليًا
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
//       className={`${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"} mt-auto flex shrink-0 flex-wrap items-center justify-between gap-3 border-t px-4 py-4`}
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









