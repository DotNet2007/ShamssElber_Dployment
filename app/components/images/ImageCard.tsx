// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import {
//   ArrowDown,
//   ArrowUp,
//   CalendarDays,
//   Check,
//   ChevronDown,
//   Columns3,
//   Folder,
//   Image as ImageIcon,
//   Images,
//   Plus,
//   Search,
//   X,
//   Archive,
//   Eye,
//   Loader2,
//   Download,
// } from "lucide-react";
// import { useEffect, useMemo, useState } from "react";
// import type { ReactNode } from "react";
// import { useSavedTheme } from "@/app/components/Layout/navbar";
// import { getArabicDayName } from "@/app/helpers/getArabicDayName";
// import {
//   fetchImageDownload,
//   type ImageSortColumn,
// } from "@/app/services/images-api";
// import { toast } from "sonner";

// export type ImageRelation = {
//   Code?: number;
//   DescA?: string | null;
//   Name?: string | null;
// };

// export type ImageItem = {
//   Code: number;
//   TDate?: string | Date | null;
//   ItemName?: string | null;
//   DisplayedName?: string | null;
//   FileName?: string | null;
//   RecordStatus?: string | null;
//   EventStatus?: string | null;
//   Remarks?: string | null;
//   Content5?: string | null;
//   Item?: ImageRelation | null;
//   ProdEntity1?: ImageRelation | null;
//   ProdEntity2?: ImageRelation | null;
//   Sector?: ImageRelation | null;
//   Item_Type?: ImageRelation | null;
//   Event_Type?: ImageRelation | null;
//   Prod_Line?: ImageRelation | null;
//   Event?: ImageRelation | null;
//   Content_Type?: ImageRelation | null;
//   ItemSerialization?: ImageRelation | null;
//   Employee?: ImageRelation | null;
// };

// export type ImageColumnSearch = {
//   productName: string;
//   displayedName: string;
//   item: string;
//   itemType: string;
//   sector: string;
//   event: string;
//   eventType: string;
//   production1: string;
//   production2: string;
//   productionLine: string;
//   contentType: string;
//   remarks: string;
//   itemSerial: string;
//   employee: string;
//   date: string;
//   content5: string;
// };

// type ImageReviewColumn = keyof ImageColumnSearch;

// type ImagesCardProps = {
//   isViewer?: boolean;
//   isAdmin?: boolean;
//   isFetching?: boolean;
//   isPageLoading?: boolean;
//   isArchiving?: boolean;
//   images: ImageItem[];
//   search: string;
//   dateFrom: string;
//   dateTo: string;
//   activeFilter: "all" | "mine";
//   sortBy: ImageSortColumn;
//   sortOrder: "asc" | "desc";
//   total: number;
//   page: number;
//   limit: number;
//   totalPages: number;
//   hasNextPage: boolean;
//   hasPreviousPage: boolean;
//   columnSearch: ImageColumnSearch;
//   onSearchChange: (value: string) => void;
//   onDateFromChange: (value: string) => void;
//   onDateToChange: (value: string) => void;
//   onColumnSearchChange: (column: ImageReviewColumn, value: string) => void;
//   onSort: (column: ImageSortColumn) => void;
//   onPageChange: (page: number) => void;
//   onClear: () => void;
//   onAllImages: () => void;
//   onMyImages: () => void;
//   onAddImage: () => void;
//   onArchiveSelected: (codes: number[]) => Promise<void>;
//   onView: (image: ImageItem) => void;
// };

// const IMAGE_REVIEW_COLUMNS: {
//   key: ImageReviewColumn | "productName";
//   label: string;
//   sort: ImageSortColumn;
// }[] = [
//   { key: "productName", label: "اسم المنتج", sort: "ItemName" },
//   // { key: "displayedName", label: "اسم الملف", sort: "DisplayedName" },
//   { key: "item", label: "الصنف", sort: "Item" },
//   { key: "itemType", label: "نوع المنتج", sort: "ItemType" },
//   { key: "sector", label: "القطاع", sort: "Sector" },
//   { key: "event", label: "اسم ال Event", sort: "Event" },
//   { key: "eventType", label: "نوع ال Event", sort: "EventType" },
//   { key: "production1", label: "حركة الإنتاج", sort: "ProdEntity1" },
//   { key: "production2", label: "جهة الإنتاج", sort: "ProdEntity2" },
//   { key: "productionLine", label: "خط الإنتاج", sort: "ProdLine" },
//   { key: "contentType", label: "نوع المحتوى", sort: "ContentType" },
//   { key: "remarks", label: "ملاحظات", sort: "Remarks" },
//   { key: "itemSerial", label: "تسلسل المنتج", sort: "ItemSerialization" },
//   { key: "employee", label: "الموظف", sort: "Employee" },
//   { key: "date", label: "التاريخ", sort: "TDate" },
//   { key: "content5", label: "الشخصية المحورية", sort: "Content5" },
// ];

// const DEFAULT_REVIEW_COLUMNS: ImageReviewColumn[] = [
//   "itemType",
//   "event",
//   "production1",
//   "date",
// ];

// function resolveValue(...candidates: any[]): string {
//   for (const candidate of candidates) {
//     const value =
//       candidate && typeof candidate === "object"
//         ? candidate.DescA ?? candidate.Name ?? candidate.name
//         : candidate;
//     if (value !== undefined && value !== null && String(value).trim()) {
//       return String(value).trim();
//     }
//   }
//   return "-";
// }

// function getImageName(image: ImageItem): string {
//   return image.ItemName?.trim() || "-";
// }

// function getImageDate(image: ImageItem): string {
//   if (!image.TDate) return "-";
//   return getArabicDayName(String(image.TDate)) || "-";
// }

// function getImageColumnValue(
//   image: ImageItem,
//   column: ImageReviewColumn | "productName"
// ): string {
//   switch (column) {
//     case "productName":
//       return resolveValue(image.ItemName);
//     case "displayedName":
//       return resolveValue(image.DisplayedName, image.FileName);
//     case "item":
//       return resolveValue(image.Item);
//     case "itemType":
//       return resolveValue(image.Item_Type);
//     case "sector":
//       return resolveValue(image.Sector);
//     case "event":
//       return resolveValue(image.Event);
//     case "eventType":
//       return resolveValue(image.Event_Type);
//     case "production1":
//       return resolveValue(image.ProdEntity1);
//     case "production2":
//       return resolveValue(image.ProdEntity2);
//     case "productionLine":
//       return resolveValue(image.Prod_Line);
//     case "contentType":
//       return resolveValue(image.Content_Type);
//     case "remarks":
//       return resolveValue(image.Remarks);
//     case "itemSerial":
//       return resolveValue(image.ItemSerialization);
//     case "employee":
//       return resolveValue(image.Employee);
//     case "date":
//       return getImageDate(image);
//     case "content5":
//       return resolveValue(image.Content5);
//     default:
//       return "-";
//   }
// }

// export default function ImagesCard({
//   isViewer = false,
//   isAdmin = false,
//   isFetching = false,
//   isPageLoading = false,
//   isArchiving = false,
//   images = [],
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
//   onClear,
//   onAllImages,
//   onMyImages,
//   onAddImage,
//   onArchiveSelected,
//   onView,
// }: ImagesCardProps) {
//   const darkMode = useSavedTheme();
//   const isEmployee = !isAdmin && !isViewer;
//   const canArchive = !isViewer && (isAdmin || (isEmployee && activeFilter === "mine"));

//   const [selectedCodes, setSelectedCodes] = useState<number[]>([]);
//   const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
//   const [showColumnMenu, setShowColumnMenu] = useState(false);
//   const [visibleReviewColumns, setVisibleReviewColumns] =
//     useState<ImageReviewColumn[]>(DEFAULT_REVIEW_COLUMNS);

//   const theme = {
//     toolbar: darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white",
//     card: darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white",
//     heading: darkMode ? "text-[#FAF6EC]" : "text-[#363636]",
//     muted: darkMode ? "text-[#A69D8F]" : "text-[#766F63]",
//     border: darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]",
//     input: darkMode
//       ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7D75A] focus:ring-[#F7D75A]/20"
//       : "border-[#E6DCC6] bg-white text-[#4A4A4A] placeholder:text-[#766F63] focus:border-[#B86E00] focus:ring-[#B86E00]/15",
//     active: darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00]",
//     inactive: darkMode ? "text-[#A69D8F] hover:bg-[#383229]" : "text-[#766F63] hover:bg-[#FFF9EA]",
//     icon: darkMode ? "text-[#F7B83E]" : "text-[#C77A00]",
//     row: darkMode ? "border-[#4A443B] hover:bg-[#383229]" : "border-[#E6DCC6] hover:bg-[#FFF9EA]",
//     secondaryButton: darkMode
//       ? "border-[#4A443B] text-[#E6E0D3] hover:bg-[#383229]"
//       : "border-[#E6DCC6] text-[#766F63] hover:bg-[#FFF9EA]",
//     cover: darkMode
//       ? "bg-linear-to-br from-[#383025] to-[#29251F]"
//       : "bg-linear-to-br from-[#FFF1D1] to-[#F6E7C8]",
//   };

//   const columns = useMemo(
//     () => ["productName", ...visibleReviewColumns] as (ImageReviewColumn | "productName")[],
//     [visibleReviewColumns]
//   );

//   const columnOptions = useMemo(
//     () => IMAGE_REVIEW_COLUMNS.filter((column) => column.key !== "productName"),
//     []
//   );

//   const hasActiveFilters =
//     Boolean(search || dateFrom || dateTo) ||
//     Object.values(columnSearch).some(Boolean);

//   const toggleSelectedCode = (code: number) => {
//     setSelectedCodes((current) =>
//       current.includes(code)
//         ? current.filter((item) => item !== code)
//         : [...current, code]
//     );
//   };

//   const handleArchiveSelected = async () => {
//     if (!selectedCodes.length || isArchiving) return;
//     await onArchiveSelected(selectedCodes);
//     setSelectedCodes([]);
//   };

//   const toggleColumn = (column: ImageReviewColumn) => {
//     setVisibleReviewColumns((current) => {
//       if (current.includes(column)) {
//         return current.filter((item) => item !== column);
//       }
//       if (current.length >= 6) return current;
//       return [...current, column];
//     });
//   };

//   return (
//     <section
//       dir="rtl"
//       className={`mt-4 flex min-h-[60vh] w-full min-w-0 flex-col overflow-hidden rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors ${
//         darkMode
//           ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] shadow-none"
//           : "border-[#E6DCC6] bg-white text-[#4A4A4A]"
//       }`}
//     >
//       {isPageLoading ? (
//         <ImagesToolbarSkeleton isViewer={isViewer} isEmployee={isEmployee} />
//       ) : (
//         <div className={`rounded-t-2xl border-b px-5 py-4 ${theme.toolbar}`}>
//           <div className="flex flex-wrap items-center justify-between gap-4">
//             <div className="flex shrink-0 items-center gap-2">
//               <Images size={20} strokeWidth={2} className={theme.icon} />
//               <span className={`whitespace-nowrap text-[17px] font-bold ${theme.heading}`}>
//                 الصور
//               </span>
//               <span className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${theme.active}`}>
//                 {total}
//               </span>
//             </div>

//             <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
//               {!isEmployee && (
//                 <div className="relative w-61.25 max-[700px]:w-50 max-[600px]:w-full">
//                   <Search size={16} className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${theme.muted}`} />
//                   <input
//                     value={search}
//                     onChange={(event) => onSearchChange(event.target.value)}
//                     placeholder="ابحث باسم المنتج أو الملف..."
//                     className={`h-10 w-full rounded-lg border pr-9 pl-9 text-[12px] outline-none transition focus:ring-2 ${theme.input}`}
//                   />
//                   {search && <ClearButton onClick={() => onSearchChange("")} />}
//                 </div>
//               )}

//               {!isViewer && (
//                 <div className={`flex h-10 shrink-0 items-center rounded-lg border p-1 ${theme.border} ${darkMode ? "bg-[#26231F]" : "bg-white"}`}>
//                   <button
//                     type="button"
//                     onClick={onAllImages}
//                     className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${activeFilter === "all" ? theme.active : theme.inactive}`}
//                   >
//                     كل الصور
//                   </button>
//                   <button
//                     type="button"
//                     onClick={onMyImages}
//                     className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${activeFilter === "mine" ? theme.active : theme.inactive}`}
//                   >
//                     صوري
//                   </button>
//                 </div>
//               )}

//               {!isViewer && (
//                 <div className="relative shrink-0">
//                   <button
//                     type="button"
//                     onClick={() => setShowColumnMenu((value) => !value)}
//                     aria-expanded={showColumnMenu}
//                     className={`flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition ${
//                       darkMode
//                         ? "border-[#4A443B] bg-[#3D3320] text-[#F7D75A] hover:bg-[#48423A]"
//                         : "border-[#E6DCC6] bg-[#FFF0C7] text-[#9A5B00] hover:border-[#B86E00]"
//                     }`}
//                   >
//                     <Columns3 size={15} />
//                      مراجعة الانتاج  
//                     <ChevronDown size={14} className={`transition-transform ${showColumnMenu ? "rotate-180" : ""}`} />
//                   </button>

//                   {showColumnMenu && (
//                     <div className={`absolute right-0 top-12 z-40 max-h-100 w-64 overflow-y-auto rounded-xl border p-2 shadow-xl ${darkMode ? "border-[#4A443B] bg-[#38332D]" : "border-[#E6DCC6] bg-white"}`}>
//                       <p className={`px-2 pb-2 pt-1 text-[11px] font-bold ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
//                         اسم المنتج ثابت. يمكنك اختيار حتى 6 أعمدة إضافية (7 أعمدة إجمالاً).
//                       </p>
//                       {columnOptions.map((option) => {
//                         const checked = visibleReviewColumns.includes(option.key as ImageReviewColumn);
//                         const disabled = !checked && visibleReviewColumns.length >= 6;
//                         return (
//                           <button
//                             key={option.key}
//                             type="button"
//                             disabled={disabled}
//                             onClick={() => toggleColumn(option.key as ImageReviewColumn)}
//                             className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-right text-xs transition ${
//                               checked
//                                 ? darkMode
//                                   ? "bg-[#3D3320] font-semibold text-[#F7D75A]"
//                                   : "bg-[#FFF0C7] font-semibold text-[#9A5B00]"
//                                 : darkMode
//                                   ? "text-[#E6E0D3] hover:bg-[#38332D]"
//                                   : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                             } ${disabled ? "cursor-not-allowed opacity-40" : ""}`}
//                           >
//                             <span>{option.label}</span>
//                             {checked && <Check size={14} />}
//                           </button>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               )}

//               <DateFilter label="من تاريخ" value={dateFrom} onChange={onDateFromChange} theme={theme} />
//               <DateFilter label="إلى تاريخ" value={dateTo} onChange={onDateToChange} theme={theme} />


//               {canArchive && (
//                 <button
//                   type="button"
//                   onClick={handleArchiveSelected}
//                   disabled={!selectedCodes.length || isArchiving}
//                   className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-emerald-600 px-4 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   <Archive size={15} />
//                   {isArchiving ? "جاري الأرشفة..." : `أرشفة (${selectedCodes.length})`}
//                 </button>
//               )}

//               {!isViewer && (
//                 <button
//                   type="button"
//                   onClick={onAddImage}
//                   className="flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-[#F7B83E] px-4 text-[12px] font-semibold text-[#2B2B2B] shadow-sm transition hover:bg-[#F0A81F] active:scale-[0.98] max-[600px]:w-full max-[600px]:justify-center"
//                 >
//                   <Plus size={15} />
//                    إضافة منتج  
//                 </button>
//               )}

//               {hasActiveFilters && (
//                 <button
//                   type="button"
//                   onClick={onClear}
//                   className={`flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs transition ${theme.secondaryButton}`}
//                 >
//                   <X size={14} />
//                   مسح الفلاتر
//                 </button>
//               )}
//             </div>
//           </div>

        
//         </div>
//       )}

//       {/* VIEWER GRID */}
//       {isViewer ? (
//         isFetching ? (
//           <ImagesMobileSkeleton />
//         ) : (
//           <ViewerImageGrid
//             images={images}
//             darkMode={darkMode}
//             theme={theme}
//             onOpenPreview={setSelectedImage}
//           />
//         )
//       ) : (
//         <>
//           {/* DESKTOP TABLE */}
//           <div className="hidden w-full min-h-0 flex-1 flex-col overflow-x-auto lg:flex">
//             <table className="w-full min-w-212.5 border-collapse">
//               <thead>
//                 {isPageLoading ? (
//                   <ImagesTableHeaderSkeleton columns={columns} isEmployee={isEmployee} />
//                 ) : (
//                   <>
//                     <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
//                       {columns.map((column) => {
//                         const config = IMAGE_REVIEW_COLUMNS.find((item) => item.key === column)!;
//                         return (
//                           <th key={column} className="px-5 py-3 text-right">
//                             <TableHeader
//                               title={config.label}
//                               sortColumn={config.sort}
//                               currentSortColumn={sortBy}
//                               sortDirection={sortOrder}
//                               onSort={onSort}
//                             />
//                           </th>
//                         );
//                       })}
//                     </tr>
//                     {!isEmployee && (
//                       <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
//                         {columns.map((column) => (
//                           <th key={column} className="min-w-36 px-3 py-2">
//                             {column === "productName" ? (
//                               <SearchInput
//                                 value={columnSearch.productName}
//                                 onChange={(value: string) => onColumnSearchChange("productName", value)}
//                                 placeholder="بحث اسم المنتج..."
//                                 theme={theme}
//                               />
//                             ) : (
//                               <SearchInput
//                                 value={columnSearch[column as ImageReviewColumn] ?? ""}
//                                 onChange={(value: string) => onColumnSearchChange(column as ImageReviewColumn, value)}
//                                 placeholder={`بحث ${IMAGE_REVIEW_COLUMNS.find((item) => item.key === column)?.label ?? ""}...`}
//                                 theme={theme}
//                               />
//                             )}
//                           </th>
//                         ))}
//                       </tr>
//                     )}
//                   </>
//                 )}
//               </thead>

//               {isFetching ? (
//                 <ImagesTableSkeleton columnCount={columns.length} />
//               ) : images.length ? (
//                 <tbody>
//                   {images.map((image) => (
//                     <ImageRow
//                       key={image.Code}
//                       image={image}
//                       columns={columns}
//                       onView={onView}
//                       onOpenPreview={setSelectedImage}
//                       canArchive={canArchive}
//                       isSelected={selectedCodes.includes(image.Code)}
//                       onToggleSelected={() => toggleSelectedCode(image.Code)}
//                       theme={theme}
//                     />
//                   ))}
//                 </tbody>
//               ) : null}
//             </table>
//             {!isFetching && images.length === 0 && (
//               <EmptyState darkMode={darkMode} message="لا توجد صور مطابقة للبحث" />
//             )}
//           </div>

//           {/* MOBILE / TABLET */}
//           <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
//             {isFetching ? (
//               <ImagesMobileSkeleton />
//             ) : (
//               <>
//                 {images.map((image) => (
//                   <ImageMobileCard
//                     key={image.Code}
//                     image={image}
//                     theme={theme}
//                     darkMode={darkMode}
//                     canArchive={canArchive}
//                     isSelected={selectedCodes.includes(image.Code)}
//                     onToggleSelected={() => toggleSelectedCode(image.Code)}
//                     onView={onView}
//                     onOpenPreview={setSelectedImage}
//                   />
//                 ))}
//                 {images.length === 0 && (
//                   <EmptyState darkMode={darkMode} message="لا توجد صور مطابقة للبحث" />
//                 )}
//               </>
//             )}
//           </div>
//         </>
//       )}

//       <ImagePreviewModal image={selectedImage} onClose={() => setSelectedImage(null)} darkMode={darkMode} />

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
//    SKELETONS
// ========================================================= */

// function ImagesToolbarSkeleton({
//   isViewer,
//   isEmployee,
// }: {
//   isViewer: boolean;
//   isEmployee: boolean;
// }) {
//   const darkMode = useSavedTheme();
//   const bg = darkMode ? "bg-[#48423A]" : "bg-[#EEE7D9]";
//   return (
//     <div aria-hidden="true" className={`rounded-t-2xl border-b px-5 py-4 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div className="flex items-center gap-2">
//           <div className={`h-5 w-5 animate-pulse rounded ${bg}`} />
//           <div className={`h-4 w-28 animate-pulse rounded ${bg}`} />
//           <div className={`h-6 w-6 animate-pulse rounded-full ${bg}`} />
//         </div>
//         <div className="flex flex-1 flex-wrap justify-end gap-2">
//           {!isEmployee && <div className={`h-10 w-52 animate-pulse rounded-lg ${bg}`} />}
//           {!isViewer && <div className={`h-10 w-32 animate-pulse rounded-lg ${bg}`} />}
//           <div className={`h-10 w-32 animate-pulse rounded-lg ${bg}`} />
//           <div className={`h-10 w-32 animate-pulse rounded-lg ${bg}`} />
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
//       className={`animate-pulse rounded-md ${darkMode ? "bg-[#4A443B]" : "bg-[#EEE7D8]"} ${className}`}
//     />
//   );
// }

// function ImagesTableHeaderSkeleton({
//   columns,
//   isEmployee,
// }: {
//   columns: (ImageReviewColumn | "productName")[];
//   isEmployee: boolean;
// }) {
//   const darkMode = useSavedTheme();
//   return (
//     <>
//       <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
//         {columns.map((column, index) => (
//           <th key={column} className="px-5 py-3 text-right">
//             <div className="flex items-center justify-between gap-3">
//               <SkeletonLine className={`h-3 ${index === 0 ? "w-3/4" : "w-2/3"}`} />
//               <SkeletonLine className="h-4 w-4 shrink-0 rounded-sm" />
//             </div>
//           </th>
//         ))}
//       </tr>
//       {!isEmployee && (
//         <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
//           {columns.map((column) => (
//             <th key={column} className="min-w-36 px-3 py-2">
//               <SkeletonLine className="h-9 w-full rounded-md" />
//             </th>
//           ))}
//         </tr>
//       )}
//     </>
//   );
// }

// function ImagesTableSkeleton({ columnCount }: { columnCount: number }) {
//   const darkMode = useSavedTheme();
//   return (
//     <tbody aria-label="جاري تحميل الصور">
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

// function ImagesMobileSkeleton() {
//   const darkMode = useSavedTheme();
//   const card = darkMode
//     ? "border-[#4A443B] bg-[#2E2A25]"
//     : "border-[#E6DCC6] bg-white";

//   const skeleton = darkMode
//     ? "bg-[#48423A]"
//     : "bg-[#EEE7D9]";

//   return (
//     <div
//       aria-hidden="true"
//       className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 lg:grid-cols-4"
//     >
//       {Array.from({ length: 8 }).map((_, index) => (
//         <div
//           key={index}
//           className={`overflow-hidden rounded-2xl border shadow-sm ${card}`}
//         >
//           {/* IMAGE COVER */}
//           <div
//             className={`relative flex aspect-video items-center justify-center ${
//               darkMode
//                 ? "bg-linear-to-br from-[#383025] to-[#29251F]"
//                 : "bg-linear-to-br from-[#FFF1D1] to-[#F6E7C8]"
//             }`}
//           >
//             <div
//               className={`h-20 w-20 animate-pulse rounded-3xl ${skeleton}`}
//             />

//             {/* CODE BADGE */}
//             <div
//               className={`absolute bottom-3 right-3 h-6 w-16 animate-pulse rounded-lg ${skeleton}`}
//             />

//             {/* TYPE BADGE */}
//             <div
//               className={`absolute left-3 top-3 h-5 w-14 animate-pulse rounded-lg ${skeleton}`}
//             />
//           </div>

//           {/* CARD CONTENT */}
//           <div className="space-y-4 p-4">
//             {/* TITLE */}
//             <div className={`h-5 w-3/4 animate-pulse rounded-md ${skeleton}`} />

//             {/* ITEM */}
//             <div className="flex items-center justify-between gap-3">
//               <div className={`h-3 w-14 animate-pulse rounded ${skeleton}`} />
//               <div className={`h-4 w-1/2 animate-pulse rounded ${skeleton}`} />
//             </div>

//             {/* DATE */}
//             <div className="flex items-center justify-between gap-3">
//               <div className={`h-3 w-14 animate-pulse rounded ${skeleton}`} />
//               <div className={`h-4 w-1/3 animate-pulse rounded ${skeleton}`} />
//             </div>

//             {/* ACTION BUTTON */}
//             <div
//               className={`h-10 w-full animate-pulse rounded-xl ${skeleton}`}
//             />
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// /* =========================================================
//    VIEWER GRID
// ========================================================= */

// function ViewerImageGrid({
//   images,
//   darkMode,
//   theme,
//   onOpenPreview,
// }: {
//   images: ImageItem[];
//   darkMode: boolean;
//   theme: any;
//   onOpenPreview: (image: ImageItem) => void;
// }) {
//   if (!images.length) {
//     return <EmptyState darkMode={darkMode} message="لا توجد صور مطابقة للبحث" />;
//   }

//   return (
//     <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
//       {images.map((image) => (
//         <button
//           key={image.Code}
//           type="button"
//           onClick={() => onOpenPreview(image)}
//           className={`group overflow-hidden rounded-2xl border text-right shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#F7B83E] ${
//             darkMode
//               ? "border-[#4A443B] bg-[#2E2A25] hover:border-[#F7B83E]/60"
//               : "border-[#E6DCC6] bg-white hover:border-[#D6A64C]"
//           }`}
//         >
//           <div className={`relative flex aspect-4/3 items-center justify-center overflow-hidden ${theme.cover}`}>
//             <ImageThumbnail image={image} darkMode={darkMode} iconSize={48} />
//             <span className={`absolute bottom-3 right-3 rounded-lg px-2.5 py-1 text-xs font-semibold ${darkMode ? "bg-[#26231F]/90 text-[#E6E0D3]" : "bg-white/90 text-[#5E5A52]"}`}>
//               #{image.Code}
//             </span>
//             <span className={`absolute left-3 top-3 rounded-lg px-2 py-1 text-[10px] font-medium ${darkMode ? "bg-[#443A2A] text-[#F7B83E]" : "bg-white/80 text-[#9A5B00]"}`}>
//               صورة
//             </span>
//             <span className={`absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-black/55 py-3 text-xs font-semibold text-white transition group-hover:translate-y-0`}>
//               <Eye size={15} />
//               معاينة الصورة
//             </span>
//           </div>
//           <div className="space-y-3 p-4">
//             <h3 className={`line-clamp-2 text-sm font-bold ${theme.heading}`}>
//               {getImageName(image)}
//             </h3>
//             <InfoCell icon={<Folder size={14} />} value={resolveValue(image.Item)} theme={theme} />
//             <div className={`flex items-center justify-between border-t pt-3 ${theme.border}`}>
//               <span className={`flex items-center gap-1.5 text-xs ${theme.muted}`}>
//                 <CalendarDays size={14} />
//                 {getImageDate(image)}
//               </span>
//               <span className="text-xs font-semibold text-[#F0AD32]">عرض الصورة ←</span>
//             </div>
//           </div>
//         </button>
//       ))}
//     </div>
//   );
// }

// /* =========================================================
//    AUTHENTICATED IMAGE THUMBNAIL
// ========================================================= */

// function ImageThumbnail({
//   image,
//   darkMode,
//   iconSize = 48,
// }: {
//   image: ImageItem;
//   darkMode: boolean;
//   iconSize?: number;
// }) {
//   const [src, setSrc] = useState("");

//   useEffect(() => {
//     let cancelled = false;
//     let objectUrl = "";

//     fetchImageDownload(image.Code)
//       .then((blob) => {
//         if (cancelled) return;
//         objectUrl = URL.createObjectURL(blob);
//         setSrc(objectUrl);
//       })
//       .catch(() => {
//         // Keep the image placeholder when a thumbnail cannot be loaded.
//       });

//     return () => {
//       cancelled = true;
//       if (objectUrl) URL.revokeObjectURL(objectUrl);
//     };
//   }, [image.Code]);

//   if (!src) {
//     return (
//       <div className={`flex h-full w-full items-center justify-center ${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}`}>
//         <ImageIcon size={iconSize} strokeWidth={1.5} />
//       </div>
//     );
//   }

//   return (
//     // Authenticated endpoint response is converted to a temporary local Blob URL.
//     // eslint-disable-next-line @next/next/no-img-element
//     <img
//       src={src}
//       alt={getImageName(image)}
//       loading="lazy"
//       className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
//     />
//   );
// }

// /* =========================================================
//    SEARCH + FILTER HELPERS
// ========================================================= */

// function SearchInput({ value, onChange, placeholder, theme }: any) {
//   return (
//     <div className="relative">
//       <Search size={14} className={`pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 ${theme.muted}`} />
//       <input
//         value={value}
//         onChange={(event) => onChange(event.target.value)}
//         placeholder={placeholder}
//         className={`h-9 w-full rounded-md border pr-8 pl-8 text-[11px] outline-none focus:ring-1 ${theme.input}`}
//       />
//       {value && <ClearButton onClick={() => onChange("")} />}
//     </div>
//   );
// }

// function ClearButton({ onClick }: { onClick: () => void }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       aria-label="مسح"
//       className="absolute left-2 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
//     >
//       <X size={13} />
//     </button>
//   );
// }

// function DateFilter({ label, value, onChange, theme }: any) {
//   return (
//     <div className="relative shrink-0 max-[600px]:flex-1">
//       <label className={`absolute -top-2 right-2 z-10 px-1 text-[9px] ${theme.card?.includes("bg-[#2E2A25]") ? "bg-[#2E2A25] text-[#A69D8F]" : "bg-white text-[#766F63]"}`}>
//         {label}
//       </label>
//       <input
//         type="date"
//         value={value}
//         onChange={(event) => onChange(event.target.value)}
//         className={`h-10 w-33.75 rounded-lg border px-3 text-[11px] outline-none focus:ring-1 max-[600px]:w-full ${theme.input}`}
//       />
//     </div>
//   );
// }

// function InfoCell({
//   icon,
//   value,
//   theme,
// }: {
//   icon: ReactNode;
//   value: string;
//   theme: any;
// }) {
//   return (
//     <div className={`flex min-w-0 items-center gap-2 text-[12px] ${theme.muted}`}>
//       <span className="shrink-0">{icon}</span>
//       <span className="min-w-0 truncate" title={value}>{value}</span>
//     </div>
//   );
// }

// /* =========================================================
//    IMAGE TABLE ROW
// ========================================================= */

// function ImageRow({
//   image,
//   columns,
//   onView,
//   onOpenPreview,
//   canArchive,
//   isSelected,
//   onToggleSelected,
// }: {
//   image: ImageItem;
//   columns: (ImageReviewColumn | "productName")[];
//   canArchive: boolean;
//   isSelected: boolean;
//   onToggleSelected: () => void;
//   onView: (image: ImageItem) => void;
//   onOpenPreview: (image: ImageItem) => void;
//   theme: any;
// }) {
//   const darkMode = useSavedTheme();

//   return (
//     <tr
//       onClick={() => onView(image)}
//       className={`cursor-pointer border-b transition ${darkMode ? "border-[#4A443B] hover:bg-[#383229]" : "border-[#E6DCC6] hover:bg-[#FFF9EA]"}`}
//       title="اضغط لفتح تفاصيل الصورة"
//     >
//       {columns.map((column) => {
//         let content: ReactNode;
//         if (column === "productName") {
//           content = (
//             <div className="flex w-full min-w-0 items-center gap-3 text-right">
//               {canArchive && (
//                 <input
//                   type="checkbox"
//                   checked={isSelected}
//                   onChange={onToggleSelected}
//                   onClick={(event) => event.stopPropagation()}
//                   aria-label={`تحديد ${getImageName(image)} للأرشفة`}
//                   className="h-4 w-4 shrink-0 cursor-pointer accent-[#C77A00]"
//                 />
//               )}
//               <button
//                 type="button"
//                 onClick={(event) => {
//                   event.stopPropagation();
//                   onOpenPreview(image);
//                 }}
//                 title="معاينة الصورة"
//                 aria-label={`معاينة ${getImageName(image)}`}
//                 className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${darkMode ? "bg-[#3D3320] text-[#F7B83E] hover:bg-[#48423A]" : "bg-[#FFF0C7] text-[#C77A00] hover:bg-[#FFE6A8]"}`}
//               >
//                 <ImageIcon size={21} strokeWidth={1.8} />
//               </button>
//               <span className={`block min-w-0 flex-1 truncate text-[14px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`} title={getImageName(image)}>
//                 {getImageName(image)}
//               </span>
//               <button
//                 type="button"
//                 onClick={(event) => {
//                   event.stopPropagation();
//                   onOpenPreview(image);
//                 }}
//                 title="فتح المعاينة"
//                 className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${darkMode ? "text-[#F7B83E] hover:bg-[#3D3320]" : "text-[#C77A00] hover:bg-[#FFF0C7]"}`}
//               >
//                 <Eye size={18} />
//               </button>
//             </div>
//           );
//         } else if (column === "date") {
//           content = (
//             <div className={`flex min-w-0 items-center gap-2 text-[14px] ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//               <CalendarDays size={14} className="shrink-0" />
//               <span className="min-w-0 truncate">{getImageDate(image)}</span>
//             </div>
//           );
//         } else {
//           content = (
//             <InfoCell
//               icon={<Folder size={15} />}
//               value={getImageColumnValue(image, column)}
//               theme={{ muted: darkMode ? "text-[#D2CABB]" : "text-[#5E5A52]" }}
//             />
//           );
//         }
//         return <td key={column} className="max-w-0 px-5 py-4">{content}</td>;
//       })}
//     </tr>
//   );
// }

// /* =========================================================
//    TABLE HEADER
// ========================================================= */

// function TableHeader({
//   title,
//   sortColumn,
//   currentSortColumn,
//   sortDirection,
//   onSort,
// }: {
//   title: string;
//   sortColumn: ImageSortColumn;
//   currentSortColumn: ImageSortColumn;
//   sortDirection: "asc" | "desc";
//   onSort: (column: ImageSortColumn) => void;
// }) {
//   const darkMode = useSavedTheme();
//   const active = currentSortColumn === sortColumn;

//   return (
//     <button
//       type="button"
//       onClick={() => onSort(sortColumn)}
//       className={`${darkMode ? "text-[#F7D75A]" : "hover:text-[#9A5B00]"} flex w-full items-center justify-between gap-2 text-right transition`}
//     >
//       <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#5E5A52]"} text-[12px] font-semibold`}>
//         {title}
//       </span>
//       {!active && <span className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} text-[15px]`}>↕</span>}
//       {active && sortDirection === "asc" && <ArrowUp size={14} className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} />}
//       {active && sortDirection === "desc" && <ArrowDown size={14} className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} />}
//     </button>
//   );
// }

// /* =========================================================
//    MOBILE CARD
// ========================================================= */

// function ImageMobileCard({
//   image,
//   theme,
//   darkMode,
//   canArchive,
//   isSelected,
//   onToggleSelected,
//   onView,
//   onOpenPreview,
// }: {
//   image: ImageItem;
//   theme: any;
//   darkMode: boolean;
//   canArchive: boolean;
//   isSelected: boolean;
//   onToggleSelected: () => void;
//   onView: (image: ImageItem) => void;
//   onOpenPreview: (image: ImageItem) => void;
// }) {
//   return (
//     <article
//       onClick={() => onView(image)}
//       className={`cursor-pointer overflow-hidden rounded-2xl border transition ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}
//     >
//       <div className={`relative flex aspect-video items-center justify-center overflow-hidden ${theme.cover}`}>
//         <ImageThumbnail image={image} darkMode={darkMode} iconSize={52} />
//         <span className={`absolute bottom-3 right-3 rounded-lg px-2.5 py-1 text-xs font-semibold ${darkMode ? "bg-[#26231F]/90 text-[#E6E0D3]" : "bg-white/90 text-[#5E5A52]"}`}>
//           #{image.Code}
//         </span>
//         <button
//           type="button"
//           onClick={(event) => {
//             event.stopPropagation();
//             onOpenPreview(image);
//           }}
//           className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-black/50 text-white"
//           aria-label="معاينة الصورة"
//         >
//           <Eye size={18} />
//         </button>
//       </div>

//       <div className="space-y-3 p-4">
//         <div className="flex items-start justify-between gap-3">
//           <h3 className={`min-w-0 flex-1 text-sm font-bold ${theme.heading}`}>{getImageName(image)}</h3>
//           {canArchive && (
//             <input
//               type="checkbox"
//               checked={isSelected}
//               onChange={onToggleSelected}
//               onClick={(event) => event.stopPropagation()}
//               aria-label={`تحديد ${getImageName(image)} للأرشفة`}
//               className="mt-0.5 h-4 w-4 shrink-0 accent-[#C77A00]"
//             />
//           )}
//         </div>
//         <InfoCell icon={<Folder size={14} />} value={resolveValue(image.Item)} theme={theme} />
//         <InfoCell icon={<CalendarDays size={14} />} value={getImageDate(image)} theme={theme} />
//         <div className={`flex items-center justify-between border-t pt-3 ${theme.border}`}>
//           <span className={`text-xs ${theme.muted}`}>{resolveValue(image.Sector)}</span>
//           <span className="text-xs font-semibold text-[#F0AD32]">فتح التفاصيل ←</span>
//         </div>
//       </div>
//     </article>
//   );
// }

// /* =========================================================
//    IMAGE PREVIEW MODAL
// ========================================================= */

// // function ImagePreviewModal({
// //   image,
// //   onClose,
// //   darkMode,
// // }: {
// //   image: ImageItem | null;
// //   onClose: () => void;
// //   darkMode: boolean;
// // }) {
// //   const [preview, setPreview] = useState<{ code: number; url: string } | null>(null);
// //   const [loadError, setLoadError] = useState<{ code: number; message: string } | null>(null);

// //   useEffect(() => {
// //     if (!image) return;

// //     let cancelled = false;
// //     let objectUrl = "";
// //     const imageCode = image.Code;

// //     fetchImageDownload(imageCode)
// //       .then((blob) => {
// //         if (cancelled) return;
// //         objectUrl = URL.createObjectURL(blob);
// //         setPreview({ code: imageCode, url: objectUrl });
// //         setLoadError(null);
// //       })
// //       .catch(() => {
// //         if (!cancelled) {
// //           setLoadError({ code: imageCode, message: "تعذر تحميل معاينة الصورة." });
// //         }
// //       });

// //     return () => {
// //       cancelled = true;
// //       if (objectUrl) URL.revokeObjectURL(objectUrl);
// //     };
// //   }, [image]);

// //   if (!image) return null;

// //   const currentPreview = preview?.code === image.Code ? preview.url : "";
// //   const currentError = loadError?.code === image.Code ? loadError.message : "";

// //   return (
// //     <div
// //       className="fixed inset-0 z-100 flex items-center justify-center bg-black/75 p-3 sm:p-6"
// //       role="dialog"
// //       aria-modal="true"
// //       aria-label="معاينة الصورة"
// //       onMouseDown={(event) => {
// //         if (event.target === event.currentTarget) onClose();
// //       }}
// //     >
// //       <div className={`relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
// //         <div className={`flex items-center justify-between gap-3 border-b px-4 py-3 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
// //           <div className="min-w-0">
// //             <h3 className={`truncate text-sm font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>{getImageName(image)}</h3>
// //             <p className={`mt-1 text-[11px] ${darkMode ? "text-[#A69D8F]" : "text-[#766F63]"}`}>#{image.Code} · {getImageDate(image)}</p>
// //           </div>
// //           <button
// //             type="button"
// //             onClick={onClose}
// //             aria-label="إغلاق المعاينة"
// //             className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${darkMode ? "text-[#E6E0D3] hover:bg-[#383229]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"}`}
// //           >
// //             <X size={19} />
// //           </button>
// //         </div>

// //         <div className={`flex min-h-64 flex-1 items-center justify-center overflow-auto p-3 sm:p-5 ${darkMode ? "bg-[#1F1D1A]" : "bg-[#F7F4ED]"}`}>
// //           {!currentPreview && !currentError && (
// //             <div className={`text-sm ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>جاري تحميل الصورة...</div>
// //           )}
// //           {currentPreview && (
// //             // The image is a blob URL returned by the authenticated image download endpoint.
// //             // eslint-disable-next-line @next/next/no-img-element
// //             <img src={currentPreview} alt={getImageName(image)} className="max-h-[72vh] max-w-full object-contain" />
// //           )}
// //           {currentError && <p className="text-sm text-red-500">{currentError}</p>}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// /* =========================================================
//    IMAGE PREVIEW MODAL
// ========================================================= */

// function ImagePreviewModal({
//   image,
//   onClose,
//   darkMode,
// }: {
//   image: ImageItem | null;
//   onClose: () => void;
//   darkMode: boolean;
// }) {
//   const [preview, setPreview] = useState<{ code: number; url: string } | null>(null);
//   const [loadError, setLoadError] = useState<{ code: number; message: string } | null>(null);
//   const [downloading, setDownloading] = useState(false);

//   const imageCode = image?.Code;

//   useEffect(() => {
//     if (!imageCode) return;

//     let cancelled = false;
//     let objectUrl = "";

//     fetchImageDownload(imageCode)
//       .then((blob) => {
//         if (cancelled) return;

//         objectUrl = URL.createObjectURL(blob);
//         setPreview({ code: imageCode, url: objectUrl });
//         setLoadError(null);
//       })
//       .catch(() => {
//         if (!cancelled) {
//           setLoadError({
//             code: imageCode,
//             message: "تعذر تحميل معاينة الصورة.",
//           });
//         }
//       });

//     return () => {
//       cancelled = true;

//       if (objectUrl) {
//         URL.revokeObjectURL(objectUrl);
//       }
//     };
//   }, [imageCode]);

//   if (!image) return null;

//   const currentPreview = preview?.code === image.Code ? preview.url : "";
//   const currentError = loadError?.code === image.Code ? loadError.message : "";

//   const handleDownload = async () => {
//     try {
//       setDownloading(true);

//       // Fetch the authenticated download response.
//       const blob = await fetchImageDownload(image.Code);

//       const objectUrl = URL.createObjectURL(blob);
//       const link = document.createElement("a");

//       link.href = objectUrl;

//       // Use the displayed name and preserve the image extension.
//       // link.download = getImageName(image);

//       const displayedName = image.DisplayedName?.trim();

//       link.download = displayedName || `Image-${image.Code}`;

//       document.body.appendChild(link);
//       link.click();
//       link.remove();

//       URL.revokeObjectURL(objectUrl);
//     } catch (error) {
//       console.error("Image download failed:", error);
//       toast.error("تعذر تحميل الصورة.");
//     } finally {
//       setDownloading(false);
//     }
//   };

//   return (
//     <div
//       className="fixed inset-0 z-10000 flex items-center justify-center bg-black/70 p-3 sm:p-6 backdrop-blur-sm"
//       role="dialog"
//       aria-modal="true"
//       aria-label="معاينة الصورة"
//       onMouseDown={(event) => {
//         if (event.target === event.currentTarget) onClose();
//       }}
//     >
//       <div
//         className={`relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${
//           darkMode
//             ? "border-[#4A443B] bg-[#2E2A25]"
//             : "border-[#E6DCC6] bg-white"
//         }`}
//       >
//         {/* Header */}
//         <div
//           className={`flex items-center justify-between gap-3 border-b px-4 py-3 ${
//             darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
//           }`}
//         >
//           <div className="min-w-0">
//             <h3
//               className={`truncate text-sm font-bold ${
//                 darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
//               }`}
//             >
//               {getImageName(image)}
//             </h3>

//             <p
//               className={`mt-1 text-[11px] ${
//                 darkMode ? "text-[#A69D8F]" : "text-[#766F63]"
//               }`}
//             >
//               #{image.Code} · {getImageDate(image)}
//             </p>
//           </div>

//           <div className="flex shrink-0 items-center gap-2">
//             {/* Download Button */}
//             <button
//               type="button"
//               onClick={handleDownload}
//               disabled={downloading}
//               title="تحميل الصورة"
//               aria-label="تحميل الصورة"
//               className={`flex h-9 items-center justify-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
//                 darkMode
//                   ? "bg-[#B89A5A] text-[#25211B] hover:bg-[#C9AC70]"
//                   : "bg-[#8C7548] text-white hover:bg-[#75613B]"
//               }`}
//             >
//               {downloading ? (
//                 <Loader2 size={16} className="animate-spin" />
//               ) : (
//                 <Download size={16} />
//               )}

//               <span>{downloading ? "جاري التحميل..." : "تحميل"}</span>
//             </button>

//             {/* Close Button */}
//             <button
//               type="button"
//               onClick={onClose}
//               aria-label="إغلاق المعاينة"
//               className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
//                 darkMode
//                   ? "text-[#E6E0D3] hover:bg-[#383229]"
//                   : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//               }`}
//             >
//               <X size={19} />
//             </button>
//           </div>
//         </div>

//         {/* Preview */}
//         <div
//           className={`flex min-h-64 flex-1 items-center justify-center overflow-auto p-3 sm:p-5 ${
//             darkMode ? "bg-[#1F1D1A]" : "bg-[#F7F4ED]"
//           }`}
//         >
//           {!currentPreview && !currentError && (
//             <div
//               className={`text-sm ${
//                 darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"
//               }`}
//             >
//               جاري تحميل الصورة...
//             </div>
//           )}

//           {currentPreview && (
//             // eslint-disable-next-line @next/next/no-img-element
//             <img
//               src={currentPreview}
//               alt={getImageName(image)}
//               className="max-h-[72vh] max-w-full object-contain"
//             />
//           )}

//           {currentError && (
//             <p className="text-sm text-red-500">{currentError}</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }





// /* =========================================================
//    EMPTY STATE + PAGINATION
// ========================================================= */

// function EmptyState({
//   darkMode,
//   message,
// }: {
//   darkMode: boolean;
//   message: string;
// }) {
//   return (
//     <div className={`flex min-h-64 flex-col items-center justify-center gap-3 p-8 text-center ${darkMode ? "text-[#A69D8F]" : "text-[#766F63]"}`}>
//       <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${darkMode ? "bg-[#383229]" : "bg-[#FFF6E0]"}`}>
//         <ImageIcon size={30} className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} />
//       </div>
//       <p className="text-sm font-medium">{message}</p>
//     </div>
//   );
// }

// // function Pagination({
// //   page,
// //   totalPages,
// //   total,
// //   limit,
// //   hasNextPage,
// //   hasPreviousPage,
// //   onPageChange,
// // }: {
// //   page: number;
// //   totalPages: number;
// //   total: number;
// //   limit: number;
// //   hasNextPage: boolean;
// //   hasPreviousPage: boolean;
// //   onPageChange: (page: number) => void;
// // }) {
// //   const darkMode = useSavedTheme();
// //   const start = total === 0 ? 0 : (page - 1) * limit + 1;
// //   const end = Math.min(page * limit, total);

// //   return (
// //     <div className={`flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
// //       <p className={`text-xs ${darkMode ? "text-[#A69D8F]" : "text-[#766F63]"}`}>
// //         عرض <span className="font-semibold">{start}-{end}</span> من <span className="font-semibold">{total}</span>
// //       </p>
// //       <div className="flex items-center gap-2">
// //         <button
// //           type="button"
// //           disabled={!hasPreviousPage}
// //           onClick={() => onPageChange(Math.max(1, page - 1))}
// //           className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]" : "border-[#E6DCC6] bg-white text-[#4A4A4A] hover:bg-[#FFF6E0]"}`}
// //         >
// //           السابق
// //         </button>
// //         <span className={`min-w-20 text-center text-xs font-semibold ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]"}`}>
// //           {page} / {Math.max(totalPages, 1)}
// //         </span>
// //         <button
// //           type="button"
// //           disabled={!hasNextPage}
// //           onClick={() => onPageChange(page + 1)}
// //           className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]" : "border-[#E6DCC6] bg-white text-[#4A4A4A] hover:bg-[#FFF6E0]"}`}
// //         >
// //           التالي
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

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
//       <span className={`text-xs ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" }`}>
//         عرض{" "}
//         <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
//           {startItem}-{endItem}
//         </span>
//         {" "}من{" "}
//         <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
//           {total}
//         </span>
//         {" "}الصور 
//       </span>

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




/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  ArrowDown,
  ArrowUp,
  CalendarDays,
  Check,
  ChevronDown,
  Columns3,
  Folder,
  Image as ImageIcon,
  Images,
  Plus,
  Search,
  X,
  Archive,
  Eye,
  Loader2,
  Download,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import { getArabicDayName } from "@/app/helpers/getArabicDayName";
import {
  fetchImageDownload,
  type ImageSortColumn,
} from "@/app/services/images-api";
import { toast } from "sonner";

export type ImageRelation = {
  Code?: number;
  DescA?: string | null;
  Name?: string | null;
};

export type ImageItem = {
  Code: number;
  TDate?: string | Date | null;
  ItemName?: string | null;
  DisplayedName?: string | null;
  FileName?: string | null;
  RecordStatus?: string | null;
  EventStatus?: string | null;
  Remarks?: string | null;
  Content5?: string | null;
  Item?: ImageRelation | null;
  ProdEntity1?: ImageRelation | null;
  ProdEntity2?: ImageRelation | null;
  Sector?: ImageRelation | null;
  Item_Type?: ImageRelation | null;
  Event_Type?: ImageRelation | null;
  Prod_Line?: ImageRelation | null;
  Event?: ImageRelation | null;
  Content_Type?: ImageRelation | null;
  ItemSerialization?: ImageRelation | null;
  Employee?: ImageRelation | null;
};

export type ImageColumnSearch = {
  productName: string;
  displayedName: string;
  item: string;
  itemType: string;
  sector: string;
  event: string;
  eventType: string;
  production1: string;
  production2: string;
  productionLine: string;
  contentType: string;
  remarks: string;
  itemSerial: string;
  employee: string;
  date: string;
  content5: string;
};

type ImageReviewColumn = keyof ImageColumnSearch;

type ImagesCardProps = {
  isViewer?: boolean;
  isAdmin?: boolean;
  isFetching?: boolean;
  isPageLoading?: boolean;
  isArchiving?: boolean;
  images: ImageItem[];
  search: string;
  dateFrom: string;
  dateTo: string;
  activeFilter: "all" | "mine";
  sortBy: ImageSortColumn;
  sortOrder: "asc" | "desc";
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  columnSearch: ImageColumnSearch;
  onSearchChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onColumnSearchChange: (column: ImageReviewColumn, value: string) => void;
  onSort: (column: ImageSortColumn) => void;
  onPageChange: (page: number) => void;
  onClear: () => void;
  onAllImages: () => void;
  onMyImages: () => void;
  onAddImage: () => void;
  onArchiveSelected: (codes: number[]) => Promise<void>;
  onView: (image: ImageItem) => void;
};

const IMAGE_REVIEW_COLUMNS: {
  key: ImageReviewColumn | "productName";
  label: string;
  sort: ImageSortColumn;
}[] = [
  { key: "productName", label: "اسم المنتج", sort: "ItemName" },
  // { key: "displayedName", label: "اسم الملف", sort: "DisplayedName" },
  { key: "item", label: "الصنف", sort: "Item" },
  { key: "itemType", label: "نوع المنتج", sort: "ItemType" },
  { key: "sector", label: "القطاع", sort: "Sector" },
  { key: "event", label: "اسم ال Event", sort: "Event" },
  { key: "eventType", label: "نوع ال Event", sort: "EventType" },
  { key: "production1", label: "حركة الإنتاج", sort: "ProdEntity1" },
  { key: "production2", label: "جهة الإنتاج", sort: "ProdEntity2" },
  { key: "productionLine", label: "خط الإنتاج", sort: "ProdLine" },
  { key: "contentType", label: "نوع المحتوى", sort: "ContentType" },
  { key: "remarks", label: "ملاحظات", sort: "Remarks" },
  { key: "itemSerial", label: "تسلسل المنتج", sort: "ItemSerialization" },
  { key: "employee", label: "الموظف", sort: "Employee" },
  { key: "date", label: "التاريخ", sort: "TDate" },
  { key: "content5", label: "الشخصية المحورية", sort: "Content5" },
];

const DEFAULT_REVIEW_COLUMNS: ImageReviewColumn[] = [
  "itemType",
  "event",
  "production1",
  "date",
];

function resolveValue(...candidates: any[]): string {
  for (const candidate of candidates) {
    const value =
      candidate && typeof candidate === "object"
        ? candidate.DescA ?? candidate.Name ?? candidate.name
        : candidate;
    if (value !== undefined && value !== null && String(value).trim()) {
      return String(value).trim();
    }
  }
  return "-";
}

function getImageName(image: ImageItem): string {
  return image.ItemName?.trim() || "-";
}

function getImageDate(image: ImageItem): string {
  if (!image.TDate) return "-";
  return getArabicDayName(String(image.TDate)) || "-";
}

function getImageColumnValue(
  image: ImageItem,
  column: ImageReviewColumn | "productName"
): string {
  switch (column) {
    case "productName":
      return resolveValue(image.ItemName);
    case "displayedName":
      return resolveValue(image.DisplayedName, image.FileName);
    case "item":
      return resolveValue(image.Item);
    case "itemType":
      return resolveValue(image.Item_Type);
    case "sector":
      return resolveValue(image.Sector);
    case "event":
      return resolveValue(image.Event);
    case "eventType":
      return resolveValue(image.Event_Type);
    case "production1":
      return resolveValue(image.ProdEntity1);
    case "production2":
      return resolveValue(image.ProdEntity2);
    case "productionLine":
      return resolveValue(image.Prod_Line);
    case "contentType":
      return resolveValue(image.Content_Type);
    case "remarks":
      return resolveValue(image.Remarks);
    case "itemSerial":
      return resolveValue(image.ItemSerialization);
    case "employee":
      return resolveValue(image.Employee);
    case "date":
      return getImageDate(image);
    case "content5":
      return resolveValue(image.Content5);
    default:
      return "-";
  }
}

export default function ImagesCard({
  isViewer = false,
  isAdmin = false,
  isFetching = false,
  isPageLoading = false,
  isArchiving = false,
  images = [],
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
  onClear,
  onAllImages,
  onMyImages,
  onAddImage,
  onArchiveSelected,
  onView,
}: ImagesCardProps) {
  const darkMode = useSavedTheme();
  const isEmployee = !isAdmin && !isViewer;
  const canArchive = !isViewer && (isAdmin || (isEmployee && activeFilter === "mine"));

  const [selectedCodes, setSelectedCodes] = useState<number[]>([]);
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
  const [showColumnMenu, setShowColumnMenu] = useState(false);
  const [reviewType, setReviewType] = useState<"none" | "liturgies" | "shamss">("none");
  const [visibleReviewColumns, setVisibleReviewColumns] =
    useState<ImageReviewColumn[]>(DEFAULT_REVIEW_COLUMNS);

  // Presets follow the same behavior as the Audio page.
  const handleReviewTypeChange = (type: "none" | "liturgies" | "shamss") => {
    setReviewType(type);

    const contextualColumns: ImageReviewColumn[] =
      type === "liturgies"
        ? ["eventType", "production2"]
        : type === "shamss"
          ? ["productionLine"]
          : [];

    setVisibleReviewColumns([
      ...DEFAULT_REVIEW_COLUMNS,
      ...contextualColumns,
    ]);
  };

  const theme = {
    toolbar: darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white",
    card: darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white",
    heading: darkMode ? "text-[#FAF6EC]" : "text-[#363636]",
    muted: darkMode ? "text-[#A69D8F]" : "text-[#766F63]",
    border: darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]",
    input: darkMode
      ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7D75A] focus:ring-[#F7D75A]/20"
      : "border-[#E6DCC6] bg-white text-[#4A4A4A] placeholder:text-[#766F63] focus:border-[#B86E00] focus:ring-[#B86E00]/15",
    active: darkMode ? "bg-[#3D3320] text-[#F7D75A]" : "bg-[#FFF0C7] text-[#9A5B00]",
    inactive: darkMode ? "text-[#A69D8F] hover:bg-[#383229]" : "text-[#766F63] hover:bg-[#FFF9EA]",
    icon: darkMode ? "text-[#F7B83E]" : "text-[#C77A00]",
    row: darkMode ? "border-[#4A443B] hover:bg-[#383229]" : "border-[#E6DCC6] hover:bg-[#FFF9EA]",
    secondaryButton: darkMode
      ? "border-[#4A443B] text-[#E6E0D3] hover:bg-[#383229]"
      : "border-[#E6DCC6] text-[#766F63] hover:bg-[#FFF9EA]",
    cover: darkMode
      ? "bg-linear-to-br from-[#383025] to-[#29251F]"
      : "bg-linear-to-br from-[#FFF1D1] to-[#F6E7C8]",
  };

  const columns = useMemo(
    () =>
      [
        "productName",
        ...visibleReviewColumns.filter((column) => isAdmin || column !== "employee"),
      ] as (ImageReviewColumn | "productName")[],
    [visibleReviewColumns, isAdmin]
  );

  const columnOptions = useMemo(
    () =>
      IMAGE_REVIEW_COLUMNS.filter((column) => {
        if (column.key === "productName") return false;
        if (column.key === "employee" && !isAdmin) return false;
        return true;
      }),
    [isAdmin]
  );

  const hasActiveFilters =
    Boolean(search || dateFrom || dateTo) ||
    Object.values(columnSearch).some(Boolean);

  const toggleSelectedCode = (code: number) => {
    setSelectedCodes((current) =>
      current.includes(code)
        ? current.filter((item) => item !== code)
        : [...current, code]
    );
  };

  const handleArchiveSelected = async () => {
    if (!selectedCodes.length || isArchiving) return;
    await onArchiveSelected(selectedCodes);
    setSelectedCodes([]);
  };

  const toggleColumn = (column: ImageReviewColumn) => {
    if (column === "employee" && !isAdmin) return;

    setVisibleReviewColumns((current) => {
      if (current.includes(column)) {
        return current.filter((item) => item !== column);
      }
      if (current.length >= 6) return current;
      return [...current, column];
    });
  };

  return (
    <section
      dir="rtl"
      className={`mt-4 flex min-h-[60vh] w-full min-w-0 flex-col overflow-hidden rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors ${
        darkMode
          ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] shadow-none"
          : "border-[#E6DCC6] bg-white text-[#4A4A4A]"
      }`}
    >
      {isPageLoading ? (
        <ImagesToolbarSkeleton isViewer={isViewer} isEmployee={isEmployee} />
      ) : (
        <div className={`rounded-t-2xl border-b px-5 py-4 ${theme.toolbar}`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex shrink-0 items-center gap-2">
              <Images size={20} strokeWidth={2} className={theme.icon} />
              <span className={`whitespace-nowrap text-[17px] font-bold ${theme.heading}`}>
                الصور
              </span>
              <span className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${theme.active}`}>
                {total}
              </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
              {!isEmployee && (
                <div className="relative w-61.25 max-[700px]:w-50 max-[600px]:w-full">
                  <Search size={16} className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${theme.muted}`} />
                  <input
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="ابحث باسم المنتج أو الملف..."
                    className={`h-10 w-full rounded-lg border pr-9 pl-9 text-[12px] outline-none transition focus:ring-2 ${theme.input}`}
                  />
                  {search && <ClearButton onClick={() => onSearchChange("")} />}
                </div>
              )}

              {!isViewer && (
                <div className={`flex h-10 shrink-0 items-center rounded-lg border p-1 ${theme.border} ${darkMode ? "bg-[#26231F]" : "bg-white"}`}>
                  <button
                    type="button"
                    onClick={onAllImages}
                    className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${activeFilter === "all" ? theme.active : theme.inactive}`}
                  >
                    كل الصور
                  </button>
                  <button
                    type="button"
                    onClick={onMyImages}
                    className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${activeFilter === "mine" ? theme.active : theme.inactive}`}
                  >
                    صوري
                  </button>
                </div>
              )}

              {!isViewer && (
                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowColumnMenu((value) => !value)}
                    aria-expanded={showColumnMenu}
                    className={`flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition ${
                      darkMode
                        ? "border-[#4A443B] bg-[#3D3320] text-[#F7D75A] hover:bg-[#48423A]"
                        : "border-[#E6DCC6] bg-[#FFF0C7] text-[#9A5B00] hover:border-[#B86E00]"
                    }`}
                  >
                    <Columns3 size={15} />
                     مراجعة الانتاج  
                    <ChevronDown size={14} className={`transition-transform ${showColumnMenu ? "rotate-180" : ""}`} />
                  </button>

                  {showColumnMenu && (
                    <div className={`absolute right-0 top-12 z-40 max-h-100 w-64 overflow-y-auto rounded-xl border p-2 shadow-xl ${darkMode ? "border-[#4A443B] bg-[#38332D]" : "border-[#E6DCC6] bg-white"}`}>
                      <p className={`px-2 pb-2 pt-1 text-[11px] font-bold ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
                        اسم المنتج ثابت. يمكنك اختيار حتى 6 أعمدة إضافية (7 أعمدة إجمالاً).
                      </p>

                      
                      <div className={`mb-2 grid grid-cols-3 gap-1 rounded-lg p-1 ${darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}`}>
                        {([
                          { value: "none", label: "بدون تحديد" },
                          { value: "liturgies", label: "ليتورجيات وخدمات" },
                          { value: "shamss", label: "شمس البر" },
                        ] as const).map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => handleReviewTypeChange(option.value)}
                            className={`rounded-md px-2 py-2 text-[10px] font-semibold transition ${
                              reviewType === option.value
                                ? darkMode
                                  ? "bg-[#3D3320] text-[#F7D75A]"
                                  : "bg-[#FFF0C7] text-[#9A5B00] shadow-sm"
                                : darkMode
                                  ? "text-[#B8B0A0] hover:bg-[#38332D]"
                                  : "text-[#5E5A52] hover:bg-[#FFF6E0]"
                            }`}
                          >
                            {option.label}
                          </button>

                          
                        ))}
                      </div>

                      <p className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} px-2 pb-2 text-[10px]`}>
                        اسم المنتج ثابت، ويمكن تحديد أو إلغاء تحديد باقي الأعمدة
                      </p>
                      

                      {columnOptions.map((option) => {
                        const checked = visibleReviewColumns.includes(option.key as ImageReviewColumn);
                        const disabled =
                          (!checked && visibleReviewColumns.length >= 6) ||
                          (option.key === "employee" && !isAdmin);
                        return (
                          <button
                            key={option.key}
                            type="button"
                            disabled={disabled}
                            onClick={() => toggleColumn(option.key as ImageReviewColumn)}
                            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-right text-xs transition ${
                              checked
                                ? darkMode
                                  ? "bg-[#3D3320] font-semibold text-[#F7D75A]"
                                  : "bg-[#FFF0C7] font-semibold text-[#9A5B00]"
                                : darkMode
                                  ? "text-[#E6E0D3] hover:bg-[#38332D]"
                                  : "text-[#5E5A52] hover:bg-[#FFF6E0]"
                            } ${disabled ? "cursor-not-allowed opacity-40" : ""}`}
                          >
                            <span>{option.label}</span>
                            {checked && <Check size={14} />}
                          </button>
                        );
                      })}
                      <p className={`mt-2 border-t px-2 pt-2 text-[10px] ${darkMode ? "border-[#37322B] text-[#8F887A]" : "border-[#F0E8D6] text-[#766F63]"}`}>
                        الحد الأقصى 7 أعمدة إجمالًا، بما فيها اسم المنتج.
                      </p>
                    </div>
                  )}
                </div>
              )}

              <DateFilter label="من تاريخ" value={dateFrom} onChange={onDateFromChange} theme={theme} />
              <DateFilter label="إلى تاريخ" value={dateTo} onChange={onDateToChange} theme={theme} />


              {canArchive && (
                <button
                  type="button"
                  onClick={handleArchiveSelected}
                  disabled={!selectedCodes.length || isArchiving}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-emerald-600 px-4 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Archive size={15} />
                  {isArchiving ? "جاري الأرشفة..." : `أرشفة (${selectedCodes.length})`}
                </button>
              )}

              {!isViewer && (
                <button
                  type="button"
                  onClick={onAddImage}
                  className="flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-[#F7B83E] px-4 text-[12px] font-semibold text-[#2B2B2B] shadow-sm transition hover:bg-[#F0A81F] active:scale-[0.98] max-[600px]:w-full max-[600px]:justify-center"
                >
                  <Plus size={15} />
                   إضافة منتج  
                </button>
              )}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={onClear}
                  className={`flex h-10 items-center gap-1.5 rounded-lg border px-3 text-xs transition ${theme.secondaryButton}`}
                >
                  <X size={14} />
                  مسح الفلاتر
                </button>
              )}
            </div>
          </div>

        
        </div>
      )}

      {/* VIEWER GRID */}
      {isViewer ? (
        isFetching ? (
          <ImagesMobileSkeleton />
        ) : (
          <ViewerImageGrid
            images={images}
            darkMode={darkMode}
            theme={theme}
            onOpenPreview={setSelectedImage}
          />
        )
      ) : (
        <>
          {/* DESKTOP TABLE */}
          <div className="hidden w-full min-h-0 flex-1 flex-col overflow-x-auto lg:flex">
            <table className="w-full min-w-212.5 border-collapse">
              <thead>
                {isPageLoading ? (
                  <ImagesTableHeaderSkeleton columns={columns} isEmployee={isEmployee} />
                ) : (
                  <>
                    <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
                      {columns.map((column) => {
                        const config = IMAGE_REVIEW_COLUMNS.find((item) => item.key === column)!;
                        return (
                          <th key={column} className="px-5 py-3 text-right">
                            <TableHeader
                              title={config.label}
                              sortColumn={config.sort}
                              currentSortColumn={sortBy}
                              sortDirection={sortOrder}
                              onSort={onSort}
                            />
                          </th>
                        );
                      })}
                    </tr>
                    {!isEmployee && (
                      <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
                        {columns.map((column) => (
                          <th key={column} className="min-w-36 px-3 py-2">
                            {column === "productName" ? (
                              <SearchInput
                                value={columnSearch.productName}
                                onChange={(value: string) => onColumnSearchChange("productName", value)}
                                placeholder="بحث اسم المنتج..."
                                theme={theme}
                              />
                            ) : (
                              <SearchInput
                                value={columnSearch[column as ImageReviewColumn] ?? ""}
                                onChange={(value: string) => onColumnSearchChange(column as ImageReviewColumn, value)}
                                placeholder={`بحث ${IMAGE_REVIEW_COLUMNS.find((item) => item.key === column)?.label ?? ""}...`}
                                theme={theme}
                              />
                            )}
                          </th>
                        ))}
                      </tr>
                    )}
                  </>
                )}
              </thead>

              {isFetching ? (
                <ImagesTableSkeleton columnCount={columns.length} />
              ) : images.length ? (
                <tbody>
                  {images.map((image) => (
                    <ImageRow
                      key={image.Code}
                      image={image}
                      columns={columns}
                      onView={onView}
                      onOpenPreview={setSelectedImage}
                      canArchive={canArchive}
                      isSelected={selectedCodes.includes(image.Code)}
                      onToggleSelected={() => toggleSelectedCode(image.Code)}
                      theme={theme}
                    />
                  ))}
                </tbody>
              ) : null}
            </table>
            {!isFetching && images.length === 0 && (
              <EmptyState darkMode={darkMode} message="لا توجد صور مطابقة للبحث" />
            )}
          </div>

          {/* MOBILE / TABLET */}
          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
            {isFetching ? (
              <ImagesMobileSkeleton />
            ) : (
              <>
                {images.map((image) => (
                  <ImageMobileCard
                    key={image.Code}
                    image={image}
                    theme={theme}
                    darkMode={darkMode}
                    canArchive={canArchive}
                    isSelected={selectedCodes.includes(image.Code)}
                    onToggleSelected={() => toggleSelectedCode(image.Code)}
                    onView={onView}
                    onOpenPreview={setSelectedImage}
                  />
                ))}
                {images.length === 0 && (
                  <EmptyState darkMode={darkMode} message="لا توجد صور مطابقة للبحث" />
                )}
              </>
            )}
          </div>
        </>
      )}

      <ImagePreviewModal image={selectedImage} onClose={() => setSelectedImage(null)} darkMode={darkMode} />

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
   SKELETONS
========================================================= */

function ImagesToolbarSkeleton({
  isViewer,
  isEmployee,
}: {
  isViewer: boolean;
  isEmployee: boolean;
}) {
  const darkMode = useSavedTheme();
  const bg = darkMode ? "bg-[#48423A]" : "bg-[#EEE7D9]";
  return (
    <div aria-hidden="true" className={`rounded-t-2xl border-b px-5 py-4 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className={`h-5 w-5 animate-pulse rounded ${bg}`} />
          <div className={`h-4 w-28 animate-pulse rounded ${bg}`} />
          <div className={`h-6 w-6 animate-pulse rounded-full ${bg}`} />
        </div>
        <div className="flex flex-1 flex-wrap justify-end gap-2">
          {!isEmployee && <div className={`h-10 w-52 animate-pulse rounded-lg ${bg}`} />}
          {!isViewer && <div className={`h-10 w-32 animate-pulse rounded-lg ${bg}`} />}
          <div className={`h-10 w-32 animate-pulse rounded-lg ${bg}`} />
          <div className={`h-10 w-32 animate-pulse rounded-lg ${bg}`} />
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
      className={`animate-pulse rounded-md ${darkMode ? "bg-[#4A443B]" : "bg-[#EEE7D8]"} ${className}`}
    />
  );
}

function ImagesTableHeaderSkeleton({
  columns,
  isEmployee,
}: {
  columns: (ImageReviewColumn | "productName")[];
  isEmployee: boolean;
}) {
  const darkMode = useSavedTheme();
  return (
    <>
      <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
        {columns.map((column, index) => (
          <th key={column} className="px-5 py-3 text-right">
            <div className="flex items-center justify-between gap-3">
              <SkeletonLine className={`h-3 ${index === 0 ? "w-3/4" : "w-2/3"}`} />
              <SkeletonLine className="h-4 w-4 shrink-0 rounded-sm" />
            </div>
          </th>
        ))}
      </tr>
      {!isEmployee && (
        <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
          {columns.map((column) => (
            <th key={column} className="min-w-36 px-3 py-2">
              <SkeletonLine className="h-9 w-full rounded-md" />
            </th>
          ))}
        </tr>
      )}
    </>
  );
}

function ImagesTableSkeleton({ columnCount }: { columnCount: number }) {
  const darkMode = useSavedTheme();
  return (
    <tbody aria-label="جاري تحميل الصور">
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

function ImagesMobileSkeleton() {
  const darkMode = useSavedTheme();
  const card = darkMode
    ? "border-[#4A443B] bg-[#2E2A25]"
    : "border-[#E6DCC6] bg-white";

  const skeleton = darkMode
    ? "bg-[#48423A]"
    : "bg-[#EEE7D9]";

  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 lg:grid-cols-4"
    >
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className={`overflow-hidden rounded-2xl border shadow-sm ${card}`}
        >
          {/* IMAGE COVER */}
          <div
            className={`relative flex aspect-video items-center justify-center ${
              darkMode
                ? "bg-linear-to-br from-[#383025] to-[#29251F]"
                : "bg-linear-to-br from-[#FFF1D1] to-[#F6E7C8]"
            }`}
          >
            <div
              className={`h-20 w-20 animate-pulse rounded-3xl ${skeleton}`}
            />

            {/* CODE BADGE */}
            <div
              className={`absolute bottom-3 right-3 h-6 w-16 animate-pulse rounded-lg ${skeleton}`}
            />

            {/* TYPE BADGE */}
            <div
              className={`absolute left-3 top-3 h-5 w-14 animate-pulse rounded-lg ${skeleton}`}
            />
          </div>

          {/* CARD CONTENT */}
          <div className="space-y-4 p-4">
            {/* TITLE */}
            <div className={`h-5 w-3/4 animate-pulse rounded-md ${skeleton}`} />

            {/* ITEM */}
            <div className="flex items-center justify-between gap-3">
              <div className={`h-3 w-14 animate-pulse rounded ${skeleton}`} />
              <div className={`h-4 w-1/2 animate-pulse rounded ${skeleton}`} />
            </div>

            {/* DATE */}
            <div className="flex items-center justify-between gap-3">
              <div className={`h-3 w-14 animate-pulse rounded ${skeleton}`} />
              <div className={`h-4 w-1/3 animate-pulse rounded ${skeleton}`} />
            </div>

            {/* ACTION BUTTON */}
            <div
              className={`h-10 w-full animate-pulse rounded-xl ${skeleton}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   VIEWER GRID
========================================================= */

function ViewerImageGrid({
  images,
  darkMode,
  theme,
  onOpenPreview,
}: {
  images: ImageItem[];
  darkMode: boolean;
  theme: any;
  onOpenPreview: (image: ImageItem) => void;
}) {
  if (!images.length) {
    return <EmptyState darkMode={darkMode} message="لا توجد صور مطابقة للبحث" />;
  }

  return (
    <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {images.map((image) => (
        <button
          key={image.Code}
          type="button"
          onClick={() => onOpenPreview(image)}
          className={`group overflow-hidden rounded-2xl border text-right shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#F7B83E] ${
            darkMode
              ? "border-[#4A443B] bg-[#2E2A25] hover:border-[#F7B83E]/60"
              : "border-[#E6DCC6] bg-white hover:border-[#D6A64C]"
          }`}
        >
          <div className={`relative flex aspect-4/3 items-center justify-center overflow-hidden ${theme.cover}`}>
            <ImageThumbnail image={image} darkMode={darkMode} iconSize={48} />
            <span className={`absolute bottom-3 right-3 rounded-lg px-2.5 py-1 text-xs font-semibold ${darkMode ? "bg-[#26231F]/90 text-[#E6E0D3]" : "bg-white/90 text-[#5E5A52]"}`}>
              #{image.Code}
            </span>
            <span className={`absolute left-3 top-3 rounded-lg px-2 py-1 text-[10px] font-medium ${darkMode ? "bg-[#443A2A] text-[#F7B83E]" : "bg-white/80 text-[#9A5B00]"}`}>
              صورة
            </span>
            <span className={`absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-black/55 py-3 text-xs font-semibold text-white transition group-hover:translate-y-0`}>
              <Eye size={15} />
              معاينة الصورة
            </span>
          </div>
          <div className="space-y-3 p-4">
            <h3 className={`line-clamp-2 text-sm font-bold ${theme.heading}`}>
              {getImageName(image)}
            </h3>
            <InfoCell icon={<Folder size={14} />} value={resolveValue(image.Item)} theme={theme} />
            <div className={`flex items-center justify-between border-t pt-3 ${theme.border}`}>
              <span className={`flex items-center gap-1.5 text-xs ${theme.muted}`}>
                <CalendarDays size={14} />
                {getImageDate(image)}
              </span>
              <span className="text-xs font-semibold text-[#F0AD32]">عرض الصورة ←</span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

/* =========================================================
   AUTHENTICATED IMAGE THUMBNAIL
========================================================= */

function ImageThumbnail({
  image,
  darkMode,
  iconSize = 48,
}: {
  image: ImageItem;
  darkMode: boolean;
  iconSize?: number;
}) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    let cancelled = false;
    let objectUrl = "";

    fetchImageDownload(image.Code)
      .then((blob) => {
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        setSrc(objectUrl);
      })
      .catch(() => {
        // Keep the image placeholder when a thumbnail cannot be loaded.
      });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [image.Code]);

  if (!src) {
    return (
      <div className={`flex h-full w-full items-center justify-center ${darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}`}>
        <ImageIcon size={iconSize} strokeWidth={1.5} />
      </div>
    );
  }

  return (
    // Authenticated endpoint response is converted to a temporary local Blob URL.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={getImageName(image)}
      loading="lazy"
      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
    />
  );
}

/* =========================================================
   SEARCH + FILTER HELPERS
========================================================= */

function SearchInput({ value, onChange, placeholder, theme }: any) {
  return (
    <div className="relative">
      <Search size={14} className={`pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 ${theme.muted}`} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`h-9 w-full rounded-md border pr-8 pl-8 text-[11px] outline-none focus:ring-1 ${theme.input}`}
      />
      {value && <ClearButton onClick={() => onChange("")} />}
    </div>
  );
}

function ClearButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="مسح"
      className="absolute left-2 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
    >
      <X size={13} />
    </button>
  );
}

function DateFilter({ label, value, onChange, theme }: any) {
  return (
    <div className="relative shrink-0 max-[600px]:flex-1">
      <label className={`absolute -top-2 right-2 z-10 px-1 text-[9px] ${theme.card?.includes("bg-[#2E2A25]") ? "bg-[#2E2A25] text-[#A69D8F]" : "bg-white text-[#766F63]"}`}>
        {label}
      </label>
      <input
        type="date"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`h-10 w-33.75 rounded-lg border px-3 text-[11px] outline-none focus:ring-1 max-[600px]:w-full ${theme.input}`}
      />
    </div>
  );
}

function InfoCell({
  icon,
  value,
  theme,
}: {
  icon: ReactNode;
  value: string;
  theme: any;
}) {
  return (
    <div className={`flex min-w-0 items-center gap-2 text-[12px] ${theme.muted}`}>
      <span className="shrink-0">{icon}</span>
      <span className="min-w-0 truncate" title={value}>{value}</span>
    </div>
  );
}

/* =========================================================
   IMAGE TABLE ROW
========================================================= */

function ImageRow({
  image,
  columns,
  onView,
  onOpenPreview,
  canArchive,
  isSelected,
  onToggleSelected,
}: {
  image: ImageItem;
  columns: (ImageReviewColumn | "productName")[];
  canArchive: boolean;
  isSelected: boolean;
  onToggleSelected: () => void;
  onView: (image: ImageItem) => void;
  onOpenPreview: (image: ImageItem) => void;
  theme: any;
}) {
  const darkMode = useSavedTheme();

  return (
    <tr
      onClick={() => onView(image)}
      className={`cursor-pointer border-b transition ${darkMode ? "border-[#4A443B] hover:bg-[#383229]" : "border-[#E6DCC6] hover:bg-[#FFF9EA]"}`}
      title="اضغط لفتح تفاصيل الصورة"
    >
      {columns.map((column) => {
        let content: ReactNode;
        if (column === "productName") {
          content = (
            <div className="flex w-full min-w-0 items-center gap-3 text-right">
              {canArchive && (
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={onToggleSelected}
                  onClick={(event) => event.stopPropagation()}
                  aria-label={`تحديد ${getImageName(image)} للأرشفة`}
                  className="h-4 w-4 shrink-0 cursor-pointer accent-[#C77A00]"
                />
              )}
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onOpenPreview(image);
                }}
                title="معاينة الصورة"
                aria-label={`معاينة ${getImageName(image)}`}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${darkMode ? "bg-[#3D3320] text-[#F7B83E] hover:bg-[#48423A]" : "bg-[#FFF0C7] text-[#C77A00] hover:bg-[#FFE6A8]"}`}
              >
                <ImageIcon size={21} strokeWidth={1.8} />
              </button>
              <span className={`block min-w-0 flex-1 truncate text-[14px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`} title={getImageName(image)}>
                {getImageName(image)}
              </span>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onOpenPreview(image);
                }}
                title="فتح المعاينة"
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${darkMode ? "text-[#F7B83E] hover:bg-[#3D3320]" : "text-[#C77A00] hover:bg-[#FFF0C7]"}`}
              >
                <Eye size={18} />
              </button>
            </div>
          );
        } else if (column === "date") {
          content = (
            <div className={`flex min-w-0 items-center gap-2 text-[14px] ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
              <CalendarDays size={14} className="shrink-0" />
              <span className="min-w-0 truncate">{getImageDate(image)}</span>
            </div>
          );
        } else {
          content = (
            <InfoCell
              icon={<Folder size={15} />}
              value={getImageColumnValue(image, column)}
              theme={{ muted: darkMode ? "text-[#D2CABB]" : "text-[#5E5A52]" }}
            />
          );
        }
        return <td key={column} className="max-w-0 px-5 py-4">{content}</td>;
      })}
    </tr>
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
  sortColumn: ImageSortColumn;
  currentSortColumn: ImageSortColumn;
  sortDirection: "asc" | "desc";
  onSort: (column: ImageSortColumn) => void;
}) {
  const darkMode = useSavedTheme();
  const active = currentSortColumn === sortColumn;

  return (
    <button
      type="button"
      onClick={() => onSort(sortColumn)}
      className={`${darkMode ? "text-[#F7D75A]" : "hover:text-[#9A5B00]"} flex w-full items-center justify-between gap-2 text-right transition`}
    >
      <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#5E5A52]"} text-[12px] font-semibold`}>
        {title}
      </span>
      {!active && <span className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} text-[15px]`}>↕</span>}
      {active && sortDirection === "asc" && <ArrowUp size={14} className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} />}
      {active && sortDirection === "desc" && <ArrowDown size={14} className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} />}
    </button>
  );
}

/* =========================================================
   MOBILE CARD
========================================================= */

function ImageMobileCard({
  image,
  theme,
  darkMode,
  canArchive,
  isSelected,
  onToggleSelected,
  onView,
  onOpenPreview,
}: {
  image: ImageItem;
  theme: any;
  darkMode: boolean;
  canArchive: boolean;
  isSelected: boolean;
  onToggleSelected: () => void;
  onView: (image: ImageItem) => void;
  onOpenPreview: (image: ImageItem) => void;
}) {
  return (
    <article
      onClick={() => onView(image)}
      className={`cursor-pointer overflow-hidden rounded-2xl border transition ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}
    >
      <div className={`relative flex aspect-video items-center justify-center overflow-hidden ${theme.cover}`}>
        <ImageThumbnail image={image} darkMode={darkMode} iconSize={52} />
        <span className={`absolute bottom-3 right-3 rounded-lg px-2.5 py-1 text-xs font-semibold ${darkMode ? "bg-[#26231F]/90 text-[#E6E0D3]" : "bg-white/90 text-[#5E5A52]"}`}>
          #{image.Code}
        </span>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onOpenPreview(image);
          }}
          className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-black/50 text-white"
          aria-label="معاينة الصورة"
        >
          <Eye size={18} />
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className={`min-w-0 flex-1 text-sm font-bold ${theme.heading}`}>{getImageName(image)}</h3>
          {canArchive && (
            <input
              type="checkbox"
              checked={isSelected}
              onChange={onToggleSelected}
              onClick={(event) => event.stopPropagation()}
              aria-label={`تحديد ${getImageName(image)} للأرشفة`}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#C77A00]"
            />
          )}
        </div>
        <InfoCell icon={<Folder size={14} />} value={resolveValue(image.Item)} theme={theme} />
        <InfoCell icon={<CalendarDays size={14} />} value={getImageDate(image)} theme={theme} />
        <div className={`flex items-center justify-between border-t pt-3 ${theme.border}`}>
          <span className={`text-xs ${theme.muted}`}>{resolveValue(image.Sector)}</span>
          <span className="text-xs font-semibold text-[#F0AD32]">فتح التفاصيل ←</span>
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   IMAGE PREVIEW MODAL
========================================================= */

// function ImagePreviewModal({
//   image,
//   onClose,
//   darkMode,
// }: {
//   image: ImageItem | null;
//   onClose: () => void;
//   darkMode: boolean;
// }) {
//   const [preview, setPreview] = useState<{ code: number; url: string } | null>(null);
//   const [loadError, setLoadError] = useState<{ code: number; message: string } | null>(null);

//   useEffect(() => {
//     if (!image) return;

//     let cancelled = false;
//     let objectUrl = "";
//     const imageCode = image.Code;

//     fetchImageDownload(imageCode)
//       .then((blob) => {
//         if (cancelled) return;
//         objectUrl = URL.createObjectURL(blob);
//         setPreview({ code: imageCode, url: objectUrl });
//         setLoadError(null);
//       })
//       .catch(() => {
//         if (!cancelled) {
//           setLoadError({ code: imageCode, message: "تعذر تحميل معاينة الصورة." });
//         }
//       });

//     return () => {
//       cancelled = true;
//       if (objectUrl) URL.revokeObjectURL(objectUrl);
//     };
//   }, [image]);

//   if (!image) return null;

//   const currentPreview = preview?.code === image.Code ? preview.url : "";
//   const currentError = loadError?.code === image.Code ? loadError.message : "";

//   return (
//     <div
//       className="fixed inset-0 z-100 flex items-center justify-center bg-black/75 p-3 sm:p-6"
//       role="dialog"
//       aria-modal="true"
//       aria-label="معاينة الصورة"
//       onMouseDown={(event) => {
//         if (event.target === event.currentTarget) onClose();
//       }}
//     >
//       <div className={`relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
//         <div className={`flex items-center justify-between gap-3 border-b px-4 py-3 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//           <div className="min-w-0">
//             <h3 className={`truncate text-sm font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>{getImageName(image)}</h3>
//             <p className={`mt-1 text-[11px] ${darkMode ? "text-[#A69D8F]" : "text-[#766F63]"}`}>#{image.Code} · {getImageDate(image)}</p>
//           </div>
//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="إغلاق المعاينة"
//             className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${darkMode ? "text-[#E6E0D3] hover:bg-[#383229]" : "text-[#5E5A52] hover:bg-[#FFF6E0]"}`}
//           >
//             <X size={19} />
//           </button>
//         </div>

//         <div className={`flex min-h-64 flex-1 items-center justify-center overflow-auto p-3 sm:p-5 ${darkMode ? "bg-[#1F1D1A]" : "bg-[#F7F4ED]"}`}>
//           {!currentPreview && !currentError && (
//             <div className={`text-sm ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>جاري تحميل الصورة...</div>
//           )}
//           {currentPreview && (
//             // The image is a blob URL returned by the authenticated image download endpoint.
//             // eslint-disable-next-line @next/next/no-img-element
//             <img src={currentPreview} alt={getImageName(image)} className="max-h-[72vh] max-w-full object-contain" />
//           )}
//           {currentError && <p className="text-sm text-red-500">{currentError}</p>}
//         </div>
//       </div>
//     </div>
//   );
// }


/* =========================================================
   IMAGE PREVIEW MODAL
========================================================= */

function ImagePreviewModal({
  image,
  onClose,
  darkMode,
}: {
  image: ImageItem | null;
  onClose: () => void;
  darkMode: boolean;
}) {
  const [preview, setPreview] = useState<{ code: number; url: string } | null>(null);
  const [loadError, setLoadError] = useState<{ code: number; message: string } | null>(null);
  const [downloading, setDownloading] = useState(false);

  const imageCode = image?.Code;

  useEffect(() => {
    if (!imageCode) return;

    let cancelled = false;
    let objectUrl = "";

    fetchImageDownload(imageCode)
      .then((blob) => {
        if (cancelled) return;

        objectUrl = URL.createObjectURL(blob);
        setPreview({ code: imageCode, url: objectUrl });
        setLoadError(null);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError({
            code: imageCode,
            message: "تعذر تحميل معاينة الصورة.",
          });
        }
      });

    return () => {
      cancelled = true;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [imageCode]);

  if (!image) return null;

  const currentPreview = preview?.code === image.Code ? preview.url : "";
  const currentError = loadError?.code === image.Code ? loadError.message : "";

  const handleDownload = async () => {
    try {
      setDownloading(true);

      // Fetch the authenticated download response.
      const blob = await fetchImageDownload(image.Code);

      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = objectUrl;

      // Use the displayed name and preserve the image extension.
      // link.download = getImageName(image);

      const displayedName = image.DisplayedName?.trim();

      link.download = displayedName || `Image-${image.Code}`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(objectUrl);
    } catch (error) {
      console.error("Image download failed:", error);
      toast.error("تعذر تحميل الصورة.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-10000 flex items-center justify-center bg-black/70 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="معاينة الصورة"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${
          darkMode
            ? "border-[#4A443B] bg-[#2E2A25]"
            : "border-[#E6DCC6] bg-white"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between gap-3 border-b px-4 py-3 ${
            darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
          }`}
        >
          <div className="min-w-0">
            <h3
              className={`truncate text-sm font-bold ${
                darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
              }`}
            >
              {getImageName(image)}
            </h3>

            <p
              className={`mt-1 text-[11px] ${
                darkMode ? "text-[#A69D8F]" : "text-[#766F63]"
              }`}
            >
              #{image.Code} · {getImageDate(image)}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* Download Button */}
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              title="تحميل الصورة"
              aria-label="تحميل الصورة"
              className={`flex h-9 items-center justify-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                darkMode
                  ? "bg-[#B89A5A] text-[#25211B] hover:bg-[#C9AC70]"
                  : "bg-[#8C7548] text-white hover:bg-[#75613B]"
              }`}
            >
              {downloading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Download size={16} />
              )}

              <span>{downloading ? "جاري التحميل..." : "تحميل"}</span>
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق المعاينة"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                darkMode
                  ? "text-[#E6E0D3] hover:bg-[#383229]"
                  : "text-[#5E5A52] hover:bg-[#FFF6E0]"
              }`}
            >
              <X size={19} />
            </button>
          </div>
        </div>

        {/* Preview */}
        <div
          className={`flex min-h-64 flex-1 items-center justify-center overflow-auto p-3 sm:p-5 ${
            darkMode ? "bg-[#1F1D1A]" : "bg-[#F7F4ED]"
          }`}
        >
          {!currentPreview && !currentError && (
            <div
              className={`text-sm ${
                darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"
              }`}
            >
              جاري تحميل الصورة...
            </div>
          )}

          {currentPreview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={currentPreview}
              alt={getImageName(image)}
              className="max-h-[72vh] max-w-full object-contain"
            />
          )}

          {currentError && (
            <p className="text-sm text-red-500">{currentError}</p>
          )}
        </div>
      </div>
    </div>
  );
}





/* =========================================================
   EMPTY STATE + PAGINATION
========================================================= */

function EmptyState({
  darkMode,
  message,
}: {
  darkMode: boolean;
  message: string;
}) {
  return (
    <div className={`flex min-h-64 flex-col items-center justify-center gap-3 p-8 text-center ${darkMode ? "text-[#A69D8F]" : "text-[#766F63]"}`}>
      <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${darkMode ? "bg-[#383229]" : "bg-[#FFF6E0]"}`}>
        <ImageIcon size={30} className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} />
      </div>
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}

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
//   const start = total === 0 ? 0 : (page - 1) * limit + 1;
//   const end = Math.min(page * limit, total);

//   return (
//     <div className={`flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//       <p className={`text-xs ${darkMode ? "text-[#A69D8F]" : "text-[#766F63]"}`}>
//         عرض <span className="font-semibold">{start}-{end}</span> من <span className="font-semibold">{total}</span>
//       </p>
//       <div className="flex items-center gap-2">
//         <button
//           type="button"
//           disabled={!hasPreviousPage}
//           onClick={() => onPageChange(Math.max(1, page - 1))}
//           className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]" : "border-[#E6DCC6] bg-white text-[#4A4A4A] hover:bg-[#FFF6E0]"}`}
//         >
//           السابق
//         </button>
//         <span className={`min-w-20 text-center text-xs font-semibold ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]"}`}>
//           {page} / {Math.max(totalPages, 1)}
//         </span>
//         <button
//           type="button"
//           disabled={!hasNextPage}
//           onClick={() => onPageChange(page + 1)}
//           className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]" : "border-[#E6DCC6] bg-white text-[#4A4A4A] hover:bg-[#FFF6E0]"}`}
//         >
//           التالي
//         </button>
//       </div>
//     </div>
//   );
// }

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
      <span className={`text-xs ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" }`}>
        عرض{" "}
        <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
          {startItem}-{endItem}
        </span>
        {" "}من{" "}
        <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
          {total}
        </span>
        {" "}الصور 
      </span>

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

