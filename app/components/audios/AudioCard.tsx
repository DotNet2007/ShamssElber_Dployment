/* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import {
//   ArrowDown,
//   ArrowUp,
//   CalendarDays,
//   AudioLines,
//   Folder,
//   Plus,
//   Search,
//   Headphones,
// } from "lucide-react";


// import { getArabicDayName } from "@/app/helpers/getArabicDayName";

// import type {
//   AudioItem,
//   AudiosCardProps,
//   SortColumn,
//   SortDirection,
// } from "@/app/interface/audio";

// export default function AudiosCard({
//   isViewer = false,
//   audios = [],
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
//   onAllAudios,
//   onMyAudios,
//   onAddAudio,
//   onView,
// }: AudiosCardProps) {
//   return (
//     <section
//       dir="rtl"
//       className="mt-4 w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]"
//     >
//       <AudioToolbar
//         isViewer={isViewer}
//         total={total}
//         search={search}
//         dateFrom={dateFrom}
//         dateTo={dateTo}
//         activeFilter={activeFilter}
//         onSearchChange={onSearchChange}
//         onDateFromChange={onDateFromChange}
//         onDateToChange={onDateToChange}
//         onAllAudios={onAllAudios}
//         onMyAudios={onMyAudios}
//         onAddAudio={onAddAudio}
//         onClear={onClear}
//       />

//       {isViewer ? (
//         <ViewerAudioGrid audios={audios} onView={onView} />
//       ) : (
//         <>
//           {/* DESKTOP TABLE */}
//           <div className="hidden w-full overflow-x-auto lg:block">
//             <table className="w-full min-w-262.5 border-collapse">
//               <thead>
//                 <tr className="border-b border-slate-200 bg-slate-50/70">
//                   <th className="w-[6%] px-3 py-3 text-center">
//                     <span className="text-[12px] font-semibold text-slate-700">
//                       #
//                     </span>
//                   </th>

//                   <th className="w-[20%] px-5 py-3 text-right">
//                     <TableHeader
//                       title="اسم المنتج"
//                       sortColumn="ItemName"
//                       currentSortColumn={sortBy}
//                       sortDirection={sortOrder}
//                       onSort={onSort}
//                     />
//                   </th>

//                   <th className="w-[16%] px-4 py-3 text-right">
//                     <TableHeader
//                       title="الصنف"
//                       sortColumn="Item"
//                       currentSortColumn={sortBy}
//                       sortDirection={sortOrder}
//                       onSort={onSort}
//                     />
//                   </th>

//                   <th className="w-[16%] px-4 py-3 text-right">
//                     <TableHeader
//                       title="القطاع"
//                       sortColumn="Sector"
//                       currentSortColumn={sortBy}
//                       sortDirection={sortOrder}
//                       onSort={onSort}
//                     />
//                   </th>

//                   <th className="w-[16%] px-4 py-3 text-right">
//                     <TableHeader
//                       title="جهة الإنتاج"
//                       sortColumn="ProdEntity1"
//                       currentSortColumn={sortBy}
//                       sortDirection={sortOrder}
//                       onSort={onSort}
//                     />
//                   </th>

//                   <th className="w-[12%] px-4 py-3 text-right">
//                     <TableHeader
//                       title="الحالة"
//                       sortColumn="RecordStatus"
//                       currentSortColumn={sortBy}
//                       sortDirection={sortOrder}
//                       onSort={onSort}
//                     />
//                   </th>

//                   <th className="w-[14%] px-4 py-3 text-right">
//                     <TableHeader
//                       title="التاريخ"
//                       sortColumn="TDate"
//                       currentSortColumn={sortBy}
//                       sortDirection={sortOrder}
//                       onSort={onSort}
//                     />
//                   </th>
//                 </tr>

//                 {/* COLUMN SEARCH */}
//                 <tr className="border-b border-slate-200 bg-white">
//                   <th className="px-2 py-2" />

//                   <th className="px-3 py-2">
//                     <SearchInput
//                       value={columnSearch.audio}
//                       onChange={(value) =>
//                         onColumnSearchChange("audio", value)
//                       }
//                       placeholder="بحث باسم المنتج..."
//                     />
//                   </th>

//                   <th className="px-3 py-2">
//                     <SearchInput
//                       value={columnSearch.item}
//                       onChange={(value) =>
//                         onColumnSearchChange("item", value)
//                       }
//                       placeholder="بحث في الصنف..."
//                     />
//                   </th>

//                   <th className="px-3 py-2">
//                     <SearchInput
//                       value={columnSearch.sector}
//                       onChange={(value) =>
//                         onColumnSearchChange("sector", value)
//                       }
//                       placeholder="بحث في القطاع..."
//                     />
//                   </th>

//                   <th className="px-3 py-2">
//                     <SearchInput
//                       value={columnSearch.production}
//                       onChange={(value) =>
//                         onColumnSearchChange("production", value)
//                       }
//                       placeholder="بحث في جهة الإنتاج..."
//                     />
//                   </th>

//                   <th className="px-3 py-2" />
//                   <th className="px-3 py-2" />
//                 </tr>
//               </thead>

//               <tbody>
//                 {audios.map((audio) => (
//                   <AudioRow
//                     key={audio.Code}
//                     audio={audio}
//                     onView={onView}
//                   />
//                 ))}

//                 {audios.length === 0 && <EmptyTableRow />}
//               </tbody>
//             </table>
//           </div>

//           {/* MOBILE / TABLET */}
//           <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
//             {audios.map((audio) => (
//               <AudioMobileCard
//                 key={audio.Code}
//                 audio={audio}
//                 onView={onView}
//               />
//             ))}

//             {audios.length === 0 && <EmptyMobileCard />}
//           </div>
//         </>
//       )}

//       {/* PAGINATION */}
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
// ========================================================= */

// function AudioToolbar({
//   isViewer,
//   total,
//   search,
//   dateFrom,
//   dateTo,
//   activeFilter,
//   onSearchChange,
//   onDateFromChange,
//   onDateToChange,
//   onAllAudios,
//   onMyAudios,
//   onAddAudio,
//   onClear,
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
//   onAllAudios: () => void;
//   onMyAudios: () => void;
//   onAddAudio: () => void;
//   onClear: () => void;
// }) {
//   return (
//     <div className="border-b border-slate-200 bg-white px-5 py-4 max-[600px]:px-4">
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         {/* TITLE */}
//         <div className="flex shrink-0 items-center gap-2 text-slate-900">
//           <AudioLines
//             size={20}
//             strokeWidth={2}
//             className="text-purple-600"
//           />

//           <span className="whitespace-nowrap text-[17px] font-bold">
//             الملفات الصوتية
//           </span>

//           <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-purple-50 px-1.5 text-[11px] font-semibold text-purple-600">
//             {total}
//           </span>
//         </div>

//         <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
//           {/* GENERAL SEARCH */}
//           <div className="relative w-61.25 max-[700px]:w-50 max-[600px]:w-full">
//             <Search
//               size={16}
//               className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//             />

//             <input
//               value={search}
//               onChange={(e) => onSearchChange(e.target.value)}
//               placeholder="ابحث باسم الأوديو أو الملف..."
//               className="
//                 h-10 w-full rounded-lg border border-slate-200
//                 bg-white pr-9 pl-9 text-[12px] text-slate-700
//                 outline-none transition placeholder:text-slate-400
//                 focus:border-[#B29BD3] focus:ring-2 focus:ring-[#F0EAF7]
//               "
//             />

//             {search && (
//               <ClearButton
//                 onClick={() => onSearchChange("")}
//                 label="مسح البحث"
//               />
//             )}
//           </div>

//           {/* ADMIN / EMPLOYEE ONLY */}
//           {!isViewer && (
//             <div className="flex h-10 shrink-0 items-center rounded-lg border border-slate-200 bg-white p-1">
//               <button
//                 type="button"
//                 onClick={onAllAudios}
//                 className={`
//                   h-8 rounded-md px-3 text-[11px] font-medium transition
//                   ${
//                     activeFilter === "all"
//                       ? "bg-purple-50 text-purple-600"
//                       : "text-slate-500 hover:bg-slate-50"
//                   }
//                 `}
//               >
//                 كل الأوديوهات
//               </button>

//               <button
//                 type="button"
//                 onClick={onMyAudios}
//                 className={`
//                   h-8 rounded-md px-3 text-[11px] font-medium transition
//                   ${
//                     activeFilter === "mine"
//                       ? "bg-purple-50 text-purple-600"
//                       : "text-slate-500 hover:bg-slate-50"
//                   }
//                 `}
//               >
//                 أوديوهاتي
//               </button>
//             </div>
//           )}

//           {/* DATE FILTERS */}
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

//           {/* CLEAR FILTERS */}
//           {(search || dateFrom || dateTo) && (
//             <button
//               type="button"
//               onClick={onClear}
//               className="h-10 shrink-0 rounded-lg border border-slate-200 px-3 text-[11px] font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-700"
//             >
//               مسح الفلاتر
//             </button>
//           )}

//           {/* ADD AUDIO */}
//           {!isViewer && (
//             <button
//               type="button"
//               onClick={onAddAudio}
//               className="
//                 flex h-10 shrink-0 items-center gap-1.5 rounded-lg
//                 bg-purple-600 px-4 text-[12px] font-semibold text-white
//                 shadow-sm transition hover:bg-purple-500
//                 active:scale-[0.98]
//                 max-[600px]:w-full max-[600px]:justify-center
//               "
//             >
//               <Plus size={16} />
//               <span>إضافة أوديو</span>
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* =========================================================
//    VIEWER GRID
// ========================================================= */

// function ViewerAudioGrid({
//   audios,
//   onView,
// }: {
//   audios: AudioItem[];
//   onView: (audio: AudioItem) => void;
// }) {
//   if (audios.length === 0) {
//     return <EmptyMobileCard />;
//   }

//   return (
//     <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
//       {audios.map((audio) => (
//         <button
//           key={audio.Code}
//           type="button"
//           onClick={() => onView(audio)}
//           className="
//             group overflow-hidden rounded-2xl border border-slate-200
//             bg-white text-right shadow-sm transition
//             hover:-translate-y-1 hover:border-[#B29BD3]
//             hover:shadow-lg focus:outline-none
//             focus:ring-2 focus:ring-[#B29BD3]
//           "
//         >
//           {/* AUDIO COVER */}
//           <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-linear-to-br from-[#F0EAF7] to-[#E4D9F0]">
//             <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/80 text-[#9B82C4] shadow-sm transition group-hover:scale-110">
//               <AudioLines size={48} strokeWidth={1.5} />
//             </div>

//             <span className="absolute bottom-3 right-3 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-600">
//               #{audio.Code}
//             </span>

//             <span className="absolute left-3 top-3 rounded-lg bg-white/80 px-2 py-1 text-[10px] font-medium text-[#8065AC]">
//               ملف صوتي
//             </span>
//           </div>

//           {/* AUDIO INFORMATION */}
//           <div className="space-y-3 p-4">
//             <h3 className="line-clamp-2 text-sm font-bold text-slate-800">
//               {getAudioName(audio)}
//             </h3>

//             <div className="flex items-center gap-2 text-xs text-slate-500">
//               <Folder size={14} className="shrink-0" />
//               <span className="truncate">{getItem(audio)}</span>
//             </div>

//             <div className="flex items-center justify-between border-t border-slate-100 pt-3">
//               <span className="flex items-center gap-1.5 text-xs text-slate-400">
//                 <CalendarDays size={14} />
//                 {getDate(audio)}
//               </span>

//               <span className="text-xs font-semibold text-[#8065AC]">
//                 عرض الأوديو ←
//               </span>
//             </div>
//           </div>
//         </button>
//       ))}
//     </div>
//   );
// }

// /* =========================================================
//    DATE FILTER
// ========================================================= */

// function DateFilter({
//   label,
//   value,
//   onChange,
// }: {
//   label: string;
//   value: string;
//   onChange: (value: string) => void;
// }) {
//   return (
//     <div className="relative shrink-0 max-[600px]:flex-1">
//       <label className="absolute -top-2 right-2 z-10 bg-white px-1 text-[9px] text-slate-500">
//         {label}
//       </label>

//       <input
//         type="date"
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         className="
//           h-10 w-33.75 rounded-lg border border-slate-200
//           bg-white px-3 text-[11px] text-slate-500 outline-none
//           focus:border-[#B29BD3] max-[600px]:w-full
//         "
//       />
//     </div>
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
//   sortColumn: SortColumn;
//   currentSortColumn: SortColumn;
//   sortDirection: SortDirection;
//   onSort: (column: SortColumn) => void;
// }) {
//   const active = currentSortColumn === sortColumn;

//   return (
//     <button
//       type="button"
//       onClick={() => onSort(sortColumn)}
//       className="flex w-full items-center justify-between gap-2 text-right transition hover:text-[#8065AC]"
//     >
//       <span className="text-[12px] font-semibold text-slate-700">
//         {title}
//       </span>

//       {!active && (
//         <span className="text-[15px] text-slate-400">↕</span>
//       )}

//       {active && sortDirection === "asc" && (
//         <ArrowUp size={14} className="text-[#9B82C4]" />
//       )}

//       {active && sortDirection === "desc" && (
//         <ArrowDown size={14} className="text-[#9B82C4]" />
//       )}
//     </button>
//   );
// }

// /* =========================================================
//    SEARCH INPUT
// ========================================================= */

// function SearchInput({
//   value,
//   onChange,
//   placeholder,
// }: {
//   value: string;
//   onChange: (value: string) => void;
//   placeholder: string;
// }) {
//   return (
//     <div className="relative">
//       <Search
//         size={14}
//         className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
//       />

//       <input
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder={placeholder}
//         className="
//           h-9 w-full rounded-md border border-slate-200 bg-white
//           pr-8 pl-8 text-[11px] text-slate-700 outline-none
//           placeholder:text-slate-400 focus:border-[#B29BD3]
//           focus:ring-1 focus:ring-[#F0EAF7]
//         "
//       />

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
// ========================================================= */

// function ClearButton({
//   onClick,
//   label,
// }: {
//   onClick: () => void;
//   label: string;
// }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className="
//         absolute left-2 top-1/2 flex h-5 w-5
//         -translate-y-1/2 items-center justify-center
//         rounded-full text-[14px] leading-none text-slate-400
//         transition hover:bg-slate-100 hover:text-slate-600
//       "
//       aria-label={label}
//     >
//       ×
//     </button>
//   );
// }

// /* =========================================================
//    DESKTOP ROW
// ========================================================= */

// function AudioRow({
//   audio,
//   onView,
// }: {
//   audio: AudioItem;
//   onView: (audio: AudioItem) => void;
// }) {
//   return (
//     <tr
//       onClick={() => onView(audio)}
//       className="group cursor-pointer border-b border-slate-100 transition hover:bg-[#F8F5FB]"
//       title="اضغط لفتح تفاصيل الأوديو"
//     >
//       <td className="px-3 py-4 text-center">
//         <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-slate-100 px-2 text-[11px] font-semibold text-slate-500">
//           {audio.Code}
//         </span>
//       </td>

//       <td className="max-w-0 px-5 py-4">
//         <div className="flex w-full min-w-0 items-center gap-3 text-right">
//           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0EAF7] text-[#9B82C4]">
//             <AudioLines size={20} />
//           </div>

//           <span
//             className="block min-w-0 truncate text-[13px] font-medium text-slate-700"
//             title={getAudioName(audio)}
//           >
//             {getAudioName(audio)}
//           </span>
//         </div>
//       </td>

//       <td className="max-w-0 px-4 py-4">
//         <InfoCell
//           icon={<Folder size={15} />}
//           value={getItem(audio)}
//         />
//       </td>

//       <td className="max-w-0 px-4 py-4">
//         <InfoCell
//           icon={<Folder size={15} />}
//           value={getSection(audio)}
//         />
//       </td>

//       <td className="max-w-0 px-4 py-4">
//         <InfoCell
//           icon={<Folder size={15} />}
//           value={getProductionEntity1(audio)}
//         />
//       </td>

//       <td className="max-w-0 px-4 py-4">
//         <StatusBadge status={audio.RecordStatus} />
//       </td>

//       <td className="max-w-0 bg-transparent px-4 py-4">
//         <div className="flex min-w-0 items-center gap-2 text-[11px] text-slate-500">
//           <CalendarDays size={14} className="shrink-0 text-slate-400" />

//           <span
//             className="min-w-0 truncate"
//             title={getDate(audio)}
//           >
//             {getDate(audio)}
//           </span>
//         </div>
//       </td>
//     </tr>
//   );
// }

// /* =========================================================
//    MOBILE CARD
// ========================================================= */

// function AudioMobileCard({
//   audio,
//   onView,
// }: {
//   audio: AudioItem;
//   onView: (audio: AudioItem) => void;
// }) {
//   return (
//     <button
//       type="button"
//       onClick={() => onView(audio)}
//       className="
//         w-full min-w-0 cursor-pointer rounded-2xl border
//         border-slate-200 bg-white p-4 text-right
//         shadow-[0_2px_8px_rgba(15,23,42,0.03)]
//         transition hover:border-[#B29BD3] hover:bg-[#F8F5FB]
//         focus:outline-none focus:ring-2 focus:ring-[#B29BD3]
//         max-[480px]:p-3
//       "
//       title="اضغط لفتح تفاصيل الأوديو"
//     >
//       {/* HEADER */}
//       <div className="flex min-w-0 items-center gap-3 border-b border-slate-100 pb-3">
//         <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 px-2 text-[10px] font-semibold text-slate-500">
//           {audio.Code}
//         </span>

//         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0EAF7] text-[#9B82C4]">
//           <AudioLines size={20} />
//         </div>

//         <div className="min-w-0 flex-1">
//           <div
//             className="block w-full truncate text-right text-[13px] font-semibold text-slate-800"
//             title={getAudioName(audio)}
//           >
//             {getAudioName(audio)}
//           </div>

//           <div className="mt-1 text-[10px] text-slate-400">
//             ملف صوتي
//           </div>
//         </div>
//       </div>

//       {/* INFORMATION */}
//       <div className="mt-4 space-y-3">
//         <MobileInfoRow
//           icon={<Folder size={15} />}
//           label="الصنف"
//         >
//           <span className="truncate text-[12px] text-slate-600">
//             {getItem(audio)}
//           </span>
//         </MobileInfoRow>

//         <MobileInfoRow
//           icon={<Folder size={15} />}
//           label="القطاع"
//         >
//           <span className="truncate text-[12px] text-slate-600">
//             {getSection(audio)}
//           </span>
//         </MobileInfoRow>

//         <MobileInfoRow
//           icon={<Folder size={15} />}
//           label="جهة الإنتاج"
//         >
//           <span className="truncate text-[12px] text-slate-600">
//             {getProductionEntity1(audio)}
//           </span>
//         </MobileInfoRow>

//         <MobileInfoRow
//           icon={<CalendarDays size={15} />}
//           label="التاريخ"
//         >
//           <span className="truncate text-[12px] font-medium text-slate-600">
//             {getDate(audio)}
//           </span>
//         </MobileInfoRow>
//       </div>
//     </button>
//   );
// }

// /* =========================================================
//    STATUS BADGE
// ========================================================= */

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

// /* =========================================================
//    INFO CELL
// ========================================================= */

// function InfoCell({
//   icon,
//   value,
// }: {
//   icon: React.ReactNode;
//   value: string;
// }) {
//   return (
//     <div className="flex min-w-0 items-center gap-2 text-[12px] text-slate-600">
//       <span className="shrink-0 text-slate-400">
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
// ========================================================= */

// function MobileInfoRow({
//   icon,
//   label,
//   children,
// }: {
//   icon: React.ReactNode;
//   label: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="flex min-w-0 items-center gap-3">
//       <div className="flex w-25 shrink-0 items-center gap-2 text-[11px] font-medium text-slate-400 max-[480px]:w-21.25">
//         <span className="shrink-0 text-slate-400">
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
// ========================================================= */

// function EmptyTableRow() {
//   return (
//     <tr>
//       <td
//         colSpan={7}
//         className="py-14 text-center text-sm text-slate-400"
//       >
//         لا توجد ملفات صوتية مطابقة للبحث
//       </td>
//     </tr>
//   );
// }

// /* =========================================================
//    EMPTY MOBILE
// ========================================================= */

// function EmptyMobileCard() {
//   return (
//     <div className="rounded-xl border border-slate-200 bg-slate-50 py-12 text-center">
//       <div className="mb-3 flex justify-center text-slate-300">
//         <Headphones size={36} strokeWidth={1.5} />
//       </div>

//       <p className="text-sm text-slate-400">
//         لا توجد ملفات صوتية مطابقة للبحث
//       </p>
//     </div>
//   );
// }

// /* =========================================================
//    PAGINATION
// ========================================================= */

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
//   const startItem = total === 0 ? 0 : (page - 1) * limit + 1;
//   const endItem = Math.min(page * limit, total);

//   return (
//     <div
//       dir="rtl"
//       className="
//         flex flex-wrap items-center justify-between gap-3
//         border-t border-slate-200 px-4 py-4
//       "
//     >
//       {/* RESULTS INFO */}
//       <span className="text-xs text-slate-500">
//         عرض{" "}
//         <span className="font-semibold text-slate-800">
//           {startItem}-{endItem}
//         </span>
//         {" "}من{" "}
//         <span className="font-semibold text-slate-800">
//           {total}
//         </span>
//         {" "}ملف صوتي
//       </span>

//       {/* NAVIGATION */}
//       <div className="flex items-center justify-center gap-2">
//         <button
//           type="button"
//           disabled={!hasPreviousPage}
//           onClick={() => onPageChange(page - 1)}
//           className="
//             rounded-lg border border-slate-200 px-3 py-2
//             text-xs text-slate-600 transition hover:bg-slate-50
//             disabled:cursor-not-allowed disabled:opacity-40
//           "
//         >
//           السابق
//         </button>

//         <span className="min-w-24 text-center text-xs font-medium text-slate-500">
//           صفحة{" "}
//           <span className="font-semibold text-slate-800">
//             {page}
//           </span>
//           {" "}من{" "}
//           <span className="font-semibold text-slate-800">
//             {totalPages}
//           </span>
//         </span>

//         <button
//           type="button"
//           disabled={!hasNextPage}
//           onClick={() => onPageChange(page + 1)}
//           className="
//             rounded-lg border border-slate-200 px-3 py-2
//             text-xs text-slate-600 transition hover:bg-slate-50
//             disabled:cursor-not-allowed disabled:opacity-40
//           "
//         >
//           التالي
//         </button>
//       </div>
//     </div>
//   );
// }

// /* =========================================================
//    DATA HELPERS
// ========================================================= */

// function getAudioName(audio: AudioItem): string {
//   return audio.ItemName?.trim() || "-";
// }

// function getItem(audio: AudioItem): string {
//   return audio.Item?.DescA?.trim() || "-";
// }

// function getSection(audio: AudioItem): string {
//   return audio.Sector?.DescA?.trim() || "-";
// }

// function getProductionEntity1(audio: AudioItem): string {
//   return audio.ProdEntity1?.DescA?.trim() || "-";
// }

// function getDate(audio: AudioItem): string {
//   if (!audio.TDate) {
//     return "-";
//   }

//   return getArabicDayName(audio.TDate) || "-";
// }







"use client";

import {
  ArrowDown,
  ArrowUp,
  AudioLines,
  CalendarDays,
  Folder,
  Headphones,
  Plus,
  Search,
  X,
} from "lucide-react";

import { getArabicDayName } from "@/app/helpers/getArabicDayName";

import type {
  AudioItem,
  AudiosCardProps,
  SortColumn,
  SortDirection,
} from "@/app/interface/audio";

import { useSavedTheme } from "@/app/components/Layout/navbar";

export default function AudiosCard(props: AudiosCardProps) {
  const darkMode = useSavedTheme();

  const {
    isViewer = false,
    audios = [],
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
    onAllAudios,
    onMyAudios,
    onAddAudio,
    onView,
  } = props;

  const theme = {
    card: darkMode
      ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
      : "border-[#E6DCC6] bg-white text-[#4A4A4A]",

    toolbar: darkMode
      ? "border-[#4A443B] bg-[#2E2A25]"
      : "border-[#E6DCC6] bg-white",

    heading: darkMode ? "text-[#FAF6EC]" : "text-[#363636]",

    muted: darkMode ? "text-[#A69D8F]" : "text-[#766F63]",

    border: darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]",

    input: darkMode
      ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7D75A] focus:ring-[#F7D75A]/20"
      : "border-[#E6DCC6] bg-white text-[#4A4A4A] placeholder:text-[#766F63] focus:border-[#B86E00] focus:ring-[#B86E00]/15",

    active: darkMode
      ? "bg-[#3D3320] text-[#F7D75A]"
      : "bg-[#FFF0C7] text-[#9A5B00]",

    inactive: darkMode
      ? "text-[#A69D8F] hover:bg-[#383229]"
      : "text-[#766F63] hover:bg-[#FFF9EA]",

    icon: darkMode ? "text-[#F7B83E]" : "text-[#C77A00]",

    row: darkMode
      ? "border-[#4A443B] hover:bg-[#383229]"
      : "border-[#E6DCC6] hover:bg-[#FFF9EA]",

    secondaryButton: darkMode
      ? "border-[#4A443B] text-[#E6E0D3] hover:bg-[#383229]"
      : "border-[#E6DCC6] text-[#766F63] hover:bg-[#FFF9EA]",

    cover: darkMode
      ? "bg-linear-to-br from-[#383025] to-[#29251F]"
      : "bg-linear-to-br from-[#FFF1D1] to-[#F6E7C8]",
  };

  const clearFilters =
    Boolean(search || dateFrom || dateTo);

  return (
    <section
      dir="rtl"
      className={`mt-4 w-full min-w-0 overflow-hidden rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors ${
        theme.card
      } ${darkMode ? "shadow-none" : ""}`}
    >
      <AudioToolbar
        darkMode={darkMode}
        theme={theme}
        isViewer={isViewer}
        total={total}
        search={search}
        dateFrom={dateFrom}
        dateTo={dateTo}
        activeFilter={activeFilter}
        clearFilters={clearFilters}
        onSearchChange={onSearchChange}
        onDateFromChange={onDateFromChange}
        onDateToChange={onDateToChange}
        onAllAudios={onAllAudios}
        onMyAudios={onMyAudios}
        onAddAudio={onAddAudio}
        onClear={onClear}
      />

      {isViewer ? (
        <ViewerAudioGrid
          audios={audios}
          onView={onView}
          darkMode={darkMode}
          theme={theme}
        />
      ) : (
        <>
          {/* DESKTOP TABLE */}
          <div className="hidden w-full overflow-x-auto lg:block">
            <table className="w-full min-w-262.5 border-collapse">
              <thead>
                <tr
                  className={`border-b ${
                    darkMode
                      ? "border-[#4A443B] bg-[#26231F]"
                      : "border-[#E6DCC6] bg-[#FFF6E0]"
                  }`}
                >
                  <th className="w-[6%] px-3 py-3 text-center">
                    <span
                      className={`text-xs font-semibold ${theme.heading}`}
                    >
                      #
                    </span>
                  </th>

                  <TableHeading
                    title="اسم المنتج"
                    column="ItemName"
                    sortBy={sortBy}
                    sortOrder={sortOrder}
                    onSort={onSort}
                    theme={theme}
                  />

                  <TableHeading
                    title="الصنف"
                    column="Item"
                    sortBy={sortBy}
                    sortOrder={sortOrder}
                    onSort={onSort}
                    theme={theme}
                  />

                  <TableHeading
                    title="القطاع"
                    column="Sector"
                    sortBy={sortBy}
                    sortOrder={sortOrder}
                    onSort={onSort}
                    theme={theme}
                  />

                  <TableHeading
                    title="جهة الإنتاج"
                    column="ProdEntity1"
                    sortBy={sortBy}
                    sortOrder={sortOrder}
                    onSort={onSort}
                    theme={theme}
                  />

                  <TableHeading
                    title="الحالة"
                    column="RecordStatus"
                    sortBy={sortBy}
                    sortOrder={sortOrder}
                    onSort={onSort}
                    theme={theme}
                  />

                  <TableHeading
                    title="التاريخ"
                    column="TDate"
                    sortBy={sortBy}
                    sortOrder={sortOrder}
                    onSort={onSort}
                    theme={theme}
                  />
                </tr>

                {/* COLUMN SEARCH */}
                <tr
                  className={`border-b ${
                    darkMode
                      ? "border-[#4A443B] bg-[#2E2A25]"
                      : "border-[#E6DCC6] bg-white"
                  }`}
                >
                  <th className="px-2 py-2" />

                  <SearchHeading
                    value={columnSearch.audio}
                    onChange={(v: string) =>
                      onColumnSearchChange("audio", v)
                    }
                    placeholder="بحث باسم المنتج..."
                    theme={theme}
                  />

                  <SearchHeading
                    value={columnSearch.item}
                    onChange={(v: string) =>
                      onColumnSearchChange("item", v)
                    }
                    placeholder="بحث في الصنف..."
                    theme={theme}
                  />

                  <SearchHeading
                    value={columnSearch.sector}
                    onChange={(v: string) =>
                      onColumnSearchChange("sector", v)
                    }
                    placeholder="بحث في القطاع..."
                    theme={theme}
                  />

                  <SearchHeading
                    value={columnSearch.production}
                    onChange={(v: string) =>
                      onColumnSearchChange("production", v)
                    }
                    placeholder="بحث في جهة الإنتاج..."
                    theme={theme}
                  />

                  <th className="px-3 py-2" />
                  <th className="px-3 py-2" />
                </tr>
              </thead>

              <tbody>
                {audios.map((audio) => (
                  <AudioRow
                    key={audio.Code}
                    audio={audio}
                    onView={onView}
                    theme={theme}
                    darkMode={darkMode}
                  />
                ))}
              </tbody>
            </table>

            {audios.length === 0 && (
              <EmptyState
                darkMode={darkMode}
                message="لا توجد ملفات صوتية مطابقة للبحث"
              />
            )}
          </div>

          {/* MOBILE / TABLET */}
          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
            {audios.map((audio) => (
              <AudioMobileCard
                key={audio.Code}
                audio={audio}
                onView={onView}
                theme={theme}
                darkMode={darkMode}
              />
            ))}

            {audios.length === 0 && (
              <EmptyState
                darkMode={darkMode}
                message="لا توجد ملفات صوتية مطابقة للبحث"
              />
            )}
          </div>
        </>
      )}

      {/* PAGINATION */}
      {total > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          total={total}
          limit={limit}
          hasNextPage={hasNextPage}
          hasPreviousPage={hasPreviousPage}
          onPageChange={onPageChange}
          theme={theme}
        />
      )}
    </section>
  );
}

/* =========================================================
   TOOLBAR
========================================================= */

function AudioToolbar({
  darkMode,
  theme,
  isViewer,
  total,
  search,
  dateFrom,
  dateTo,
  activeFilter,
  clearFilters,
  onSearchChange,
  onDateFromChange,
  onDateToChange,
  onAllAudios,
  onMyAudios,
  onAddAudio,
  onClear,
}: any) {
  return (
    <div
      className={`rounded-t-2xl border-b px-5 py-4 max-[600px]:px-4 ${theme.toolbar}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* TITLE */}
        <div className="flex shrink-0 items-center gap-2">
          <AudioLines
            size={20}
            strokeWidth={2}
            className={theme.icon}
          />

          <span
            className={`whitespace-nowrap text-[17px] font-bold ${theme.heading}`}
          >
            الملفات الصوتية
          </span>

          <span
            className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${theme.active}`}
          >
            {total}
          </span>
        </div>

        {/* CONTROLS */}
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
          {/* GENERAL SEARCH */}
          <div className="relative w-61.25 max-[700px]:w-50 max-[600px]:w-full">
            <Search
              size={16}
              className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${theme.muted}`}
            />

            <input
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث باسم الأوديو أو الملف..."
              className={`h-10 w-full rounded-lg border pr-9 pl-9 text-[12px] outline-none transition focus:ring-2 ${theme.input}`}
            />

            {search && (
              <ClearButton onClick={() => onSearchChange("")} />
            )}
          </div>

          {/* FILTER TABS */}
          {!isViewer && (
            <div
              className={`flex h-10 shrink-0 items-center rounded-lg border p-1 ${theme.border} ${
                darkMode ? "bg-[#26231F]" : "bg-white"
              }`}
            >
              <button
                type="button"
                onClick={onAllAudios}
                className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${
                  activeFilter === "all"
                    ? theme.active
                    : theme.inactive
                }`}
              >
                كل الأوديوهات
              </button>

              <button
                type="button"
                onClick={onMyAudios}
                className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${
                  activeFilter === "mine"
                    ? theme.active
                    : theme.inactive
                }`}
              >
                أوديوهاتي
              </button>
            </div>
          )}

          {/* DATE FILTERS */}
          <DateFilter
            label="من التاريخ"
            value={dateFrom}
            onChange={onDateFromChange}
            theme={theme}
          />

          <DateFilter
            label="إلى التاريخ"
            value={dateTo}
            onChange={onDateToChange}
            theme={theme}
          />

          {/* CLEAR */}
          {clearFilters && (
            <button
              type="button"
              onClick={onClear}
              className={`h-10 shrink-0 rounded-lg border px-3 text-[11px] font-medium transition ${theme.secondaryButton}`}
            >
              مسح الفلاتر
            </button>
          )}

          {/* ADD */}
          {!isViewer && (
            <button
              type="button"
              onClick={onAddAudio}
              className="flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-[#F7B83E] px-4 text-[12px] font-semibold text-[#2B2B2B] shadow-sm transition hover:bg-[#F0A81F] active:scale-[0.98] max-[600px]:w-full max-[600px]:justify-center"
            >
              <Plus size={16} />
              إضافة أوديو
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   VIEWER GRID
========================================================= */

function ViewerAudioGrid({
  audios,
  onView,
  darkMode,
  theme,
}: any) {
  if (audios.length === 0) {
    return (
      <EmptyState
        darkMode={darkMode}
        message="لا توجد ملفات صوتية مطابقة للبحث"
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {audios.map((audio: AudioItem) => (
        <button
          key={audio.Code}
          type="button"
          onClick={() => onView(audio)}
          className={`group overflow-hidden rounded-2xl border text-right shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#F7B83E] ${
            darkMode
              ? "border-[#4A443B] bg-[#2E2A25] hover:border-[#F7B83E]/60"
              : "border-[#E6DCC6] bg-white hover:border-[#D6A64C]"
          }`}
        >
          <div
            className={`relative flex aspect-video items-center justify-center overflow-hidden ${theme.cover}`}
          >
            <div
              className={`flex h-20 w-20 items-center justify-center rounded-3xl shadow-sm transition group-hover:scale-110 ${
                darkMode
                  ? "bg-[#443A2A] text-[#F7B83E]"
                  : "bg-white/80 text-[#C77A00]"
              }`}
            >
              <AudioLines size={48} strokeWidth={1.5} />
            </div>

            <span
              className={`absolute bottom-3 right-3 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                darkMode
                  ? "bg-[#26231F]/90 text-[#E6E0D3]"
                  : "bg-white/90 text-[#5E5A52]"
              }`}
            >
              #{audio.Code}
            </span>

            <span
              className={`absolute left-3 top-3 rounded-lg px-2 py-1 text-[10px] font-medium ${
                darkMode
                  ? "bg-[#443A2A] text-[#F7B83E]"
                  : "bg-white/80 text-[#9A5B00]"
              }`}
            >
              ملف صوتي
            </span>
          </div>

          <div className="space-y-3 p-4">
            <h3
              className={`line-clamp-2 text-sm font-bold ${theme.heading}`}
            >
              {getAudioName(audio)}
            </h3>

            <InfoCell
              icon={<Folder size={14} />}
              value={getItem(audio)}
              theme={theme}
            />

            <div
              className={`flex items-center justify-between border-t pt-3 ${theme.border}`}
            >
              <span className={`flex items-center gap-1.5 text-xs ${theme.muted}`}>
                <CalendarDays size={14} />
                {getDate(audio)}
              </span>

              <span className="text-xs font-semibold text-[#F0AD32]">
                عرض الأوديو ←
              </span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

/* =========================================================
   TABLE HEADING
========================================================= */

function TableHeading({
  title,
  column,
  sortBy,
  sortOrder,
  onSort,
  theme,
}: {
  title: string;
  column: SortColumn;
  sortBy: SortColumn;
  sortOrder: SortDirection;
  onSort: (column: SortColumn) => void;
  theme: any;
}) {
  const active = sortBy === column;

  return (
    <th className="px-4 py-3 text-right">
      <button
        type="button"
        onClick={() => onSort(column)}
        className={`flex w-full items-center justify-between gap-2 text-right transition hover:text-[#F0AD32] ${theme.heading}`}
      >
        <span className="text-[12px] font-semibold">
          {title}
        </span>

        {!active && (
          <span className={`text-sm ${theme.muted}`}>↕</span>
        )}

        {active && sortOrder === "asc" && (
          <ArrowUp size={14} className="text-[#F7B83E]" />
        )}

        {active && sortOrder === "desc" && (
          <ArrowDown size={14} className="text-[#F7B83E]" />
        )}
      </button>
    </th>
  );
}

/* =========================================================
   SEARCH HEADING
========================================================= */

function SearchHeading({
  value,
  onChange,
  placeholder,
  theme,
}: any) {
  return (
    <th className="min-w-36 px-3 py-2">
      <SearchInput
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        theme={theme}
      />
    </th>
  );
}

/* =========================================================
   SEARCH INPUT
========================================================= */

function SearchInput({
  value,
  onChange,
  placeholder,
  theme,
}: any) {
  return (
    <div className="relative">
      <Search
        size={14}
        className={`pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 ${theme.muted}`}
      />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`h-9 w-full rounded-md border pr-8 pl-8 text-[11px] outline-none focus:ring-1 ${theme.input}`}
      />

      {value && (
        <ClearButton onClick={() => onChange("")} />
      )}
    </div>
  );
}

/* =========================================================
   CLEAR BUTTON
========================================================= */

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

/* =========================================================
   DATE FILTER
========================================================= */

function DateFilter({
  label,
  value,
  onChange,
  theme,
}: any) {
  return (
    <div className="relative shrink-0 max-[600px]:flex-1">
      <label
        className={`absolute -top-2 right-2 z-10 px-1 text-[9px] ${
          theme.card.includes("bg-[#2E2A25]")
            ? "bg-[#2E2A25] text-[#A69D8F]"
            : "bg-white text-[#766F63]"
        }`}
      >
        {label}
      </label>

      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`h-10 w-33.75 rounded-lg border px-3 text-[11px] outline-none focus:ring-1 max-[600px]:w-full ${theme.input}`}
      />
    </div>
  );
}

/* =========================================================
   AUDIO ROW
========================================================= */

function AudioRow({
  audio,
  onView,
  theme,
  darkMode,
}: {
  audio: AudioItem;
  onView: (audio: AudioItem) => void;
  theme: any;
  darkMode: boolean;
}) {
  return (
    <tr
      onClick={() => onView(audio)}
      title="اضغط لفتح تفاصيل الأوديو"
      className={`group cursor-pointer border-b transition ${theme.row}`}
    >
      <td className="px-3 py-4 text-center">
        <span
          className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-[11px] font-semibold ${
            darkMode
              ? "bg-[#3B352C] text-[#BDB3A2]"
              : "bg-[#F5F1E8] text-[#766F63]"
          }`}
        >
          {audio.Code}
        </span>
      </td>

      <td className="max-w-0 px-5 py-4">
        <div className="flex w-full min-w-0 items-center gap-3 text-right">
          <AudioIcon darkMode={darkMode} size={40} />

          <span
            className={`block min-w-0 truncate text-[13px] font-medium ${theme.heading}`}
            title={getAudioName(audio)}
          >
            {getAudioName(audio)}
          </span>
        </div>
      </td>

      <td className="max-w-0 px-4 py-4">
        <InfoCell
          icon={<Folder size={15} />}
          value={getItem(audio)}
          theme={theme}
        />
      </td>

      <td className="max-w-0 px-4 py-4">
        <InfoCell
          icon={<Folder size={15} />}
          value={getSection(audio)}
          theme={theme}
        />
      </td>

      <td className="max-w-0 px-4 py-4">
        <InfoCell
          icon={<Folder size={15} />}
          value={getProductionEntity1(audio)}
          theme={theme}
        />
      </td>

      <td className="max-w-0 px-4 py-4">
        <StatusBadge
          status={audio.RecordStatus}
          darkMode={darkMode}
        />
      </td>

      <td className="max-w-0 px-4 py-4">
        <InfoCell
          icon={<CalendarDays size={14} />}
          value={getDate(audio)}
          theme={theme}
        />
      </td>
    </tr>
  );
}

/* =========================================================
   MOBILE AUDIO CARD
========================================================= */

function AudioMobileCard({
  audio,
  onView,
  theme,
  darkMode,
}: {
  audio: AudioItem;
  onView: (audio: AudioItem) => void;
  theme: any;
  darkMode: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onView(audio)}
      title="اضغط لفتح تفاصيل الأوديو"
      className={`w-full min-w-0 rounded-2xl border p-4 text-right shadow-sm transition hover:border-[#F7B83E] focus:outline-none focus:ring-2 focus:ring-[#F7B83E] max-[480px]:p-3 ${theme.card}`}
    >
      <div
        className={`flex min-w-0 items-center gap-3 border-b pb-3 ${theme.border}`}
      >
        <span
          className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-[10px] font-semibold ${
            darkMode
              ? "bg-[#3B352C] text-[#BDB3A2]"
              : "bg-[#F5F1E8] text-[#766F63]"
          }`}
        >
          {audio.Code}
        </span>

        <AudioIcon darkMode={darkMode} size={40} />

        <div className="min-w-0 flex-1">
          <div
            className={`w-full truncate text-right text-[13px] font-semibold ${theme.heading}`}
            title={getAudioName(audio)}
          >
            {getAudioName(audio)}
          </div>

          <div className={`mt-1 text-[10px] ${theme.muted}`}>
            ملف صوتي
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <MobileInfoRow
          icon={<Folder size={15} />}
          label="الصنف"
          value={getItem(audio)}
          theme={theme}
        />

        <MobileInfoRow
          icon={<Folder size={15} />}
          label="القطاع"
          value={getSection(audio)}
          theme={theme}
        />

        <MobileInfoRow
          icon={<Folder size={15} />}
          label="جهة الإنتاج"
          value={getProductionEntity1(audio)}
          theme={theme}
        />

        <MobileInfoRow
          icon={<CalendarDays size={15} />}
          label="التاريخ"
          value={getDate(audio)}
          theme={theme}
        />

        <div className="flex justify-end pt-1">
          <StatusBadge
            status={audio.RecordStatus}
            darkMode={darkMode}
          />
        </div>
      </div>
    </button>
  );
}

/* =========================================================
   AUDIO ICON
========================================================= */

function AudioIcon({
  darkMode,
  size = 40,
}: {
  darkMode: boolean;
  size?: number;
}) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`flex shrink-0 items-center justify-center rounded-xl ${
        darkMode
          ? "bg-[#443A2A] text-[#F7B83E]"
          : "bg-[#FFF0C7] text-[#C77A00]"
      }`}
    >
      <AudioLines size={20} strokeWidth={1.8} />
    </div>
  );
}

/* =========================================================
   STATUS BADGE
========================================================= */

function StatusBadge({
  status,
  darkMode,
}: {
  status: string | null | undefined;
  darkMode: boolean;
}) {
  const isDraft =
    String(status ?? "").trim().toUpperCase() === "DRAFT";

  return (
    <span
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold ${
        isDraft
          ? darkMode
            ? "bg-[#493A20] text-[#F7C66B]"
            : "bg-amber-50 text-amber-600"
          : darkMode
            ? "bg-[#243D30] text-[#7DD6A2]"
            : "bg-emerald-50 text-emerald-600"
      }`}
    >
      {isDraft ? "مسودة" : "تم الإرسال"}
    </span>
  );
}

/* =========================================================
   INFO CELL
========================================================= */

function InfoCell({
  icon,
  value,
  theme,
}: {
  icon: React.ReactNode;
  value: string;
  theme: any;
}) {
  return (
    <div className={`flex min-w-0 items-center gap-2 text-[12px] ${theme.muted}`}>
      <span className="shrink-0">{icon}</span>

      <span className="min-w-0 truncate" title={value}>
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
  value,
  theme,
}: any) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div
        className={`flex w-25 shrink-0 items-center gap-2 text-[11px] font-medium max-[480px]:w-21.25 ${theme.muted}`}
      >
        <span className="shrink-0">{icon}</span>
        <span>{label}</span>
      </div>

      <div className={`min-w-0 flex-1 truncate text-[12px] ${theme.heading}`}>
        {value}
      </div>
    </div>
  );
}

/* =========================================================
   EMPTY STATE
========================================================= */

function EmptyState({
  darkMode,
  message,
}: {
  darkMode: boolean;
  message: string;
}) {
  return (
    <div
      className={`flex min-h-56 flex-col items-center justify-center gap-3 px-4 py-12 text-center ${
        darkMode ? "text-[#8F887A]" : "text-[#766F63]"
      }`}
    >
      <Headphones
        size={38}
        strokeWidth={1.5}
        className={darkMode ? "text-[#665D4E]" : "text-[#D6CBB8]"}
      />

      <p className="text-sm">{message}</p>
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
  theme,
}: {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onPageChange: (page: number) => void;
  theme: any;
}) {
  const startItem =
    total === 0 ? 0 : (page - 1) * limit + 1;

  const endItem = Math.min(page * limit, total);

  return (
    <div
      dir="rtl"
      className={`flex flex-wrap items-center justify-between gap-3 border-t px-4 py-4 ${theme.border}`}
    >
      <span className={`text-xs ${theme.muted}`}>
        عرض{" "}
        <span className={`font-semibold ${theme.heading}`}>
          {startItem}-{endItem}
        </span>
        {" "}من{" "}
        <span className={`font-semibold ${theme.heading}`}>
          {total}
        </span>
        {" "}ملف صوتي
      </span>

      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          disabled={!hasPreviousPage}
          onClick={() => onPageChange(page - 1)}
          className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${theme.secondaryButton}`}
        >
          السابق
        </button>

        <span className={`min-w-24 text-center text-xs ${theme.muted}`}>
          صفحة{" "}
          <span className={`font-semibold ${theme.heading}`}>
            {page}
          </span>
          {" "}من{" "}
          <span className={`font-semibold ${theme.heading}`}>
            {Math.max(totalPages, 1)}
          </span>
        </span>

        <button
          type="button"
          disabled={!hasNextPage}
          onClick={() => onPageChange(page + 1)}
          className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${theme.secondaryButton}`}
        >
          التالي
        </button>
      </div>
    </div>
  );
}

/* =========================================================
   DATA HELPERS
========================================================= */

function getAudioName(audio: AudioItem): string {
  return audio.ItemName?.trim() || "-";
}

function getItem(audio: AudioItem): string {
  return audio.Item?.DescA?.trim() || "-";
}

function getSection(audio: AudioItem): string {
  return audio.Sector?.DescA?.trim() || "-";
}

function getProductionEntity1(audio: AudioItem): string {
  return audio.ProdEntity1?.DescA?.trim() || "-";
}

function getDate(audio: AudioItem): string {
  if (!audio.TDate) return "-";

  return getArabicDayName(audio.TDate) || "-";
}
