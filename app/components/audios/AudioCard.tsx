// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import {
//   ArrowDown, ArrowUp, AudioLines, Archive, CalendarDays, Check,
//   ChevronDown, Columns3, Folder, Headphones, PlayCircle, Plus, Search, X,
// } from "lucide-react";
// import { getArabicDayName } from "@/app/helpers/getArabicDayName";
// import type {
//   AudioItem, AudiosCardProps, DropdownEntity, SortColumn, SortDirection,
// } from "@/app/interface/audio";
// import { useEffect, useMemo, useState } from "react";
// import type { ReactNode } from "react";
// import { useSavedTheme } from "@/app/components/Layout/navbar";

// /* =========================================================
//    AUDIO REVIEW COLUMNS
//    ========================================================= */

// type AudioReviewColumn =
//   | "productName"  
//   | "item"
//   | "itemType"
//   | "sector"
//   | "event"
//   | "eventType"
//   | "speaker"
//   | "sermon"
//   | "production1"
//   | "production2"
//   | "productionLine"
//   | "contentType"
//   | "content1"
//   | "channel"
//   | "remarks"
//   | "itemSerial"
//   | "employee"
//   | "date"
//   | "youtubeLink"
//   | "facebookLink"
//   | "instagramLink"
//   | "soundcloudLink"
//   | "contentWriter";

// type AudioTableColumn = AudioReviewColumn;

// const AUDIO_REVIEW_COLUMNS: { key: AudioReviewColumn; label: string }[] = [
//   { key: "productName", label: "اسم المنتج" },
//   { key: "item", label: "الصنف" },
//   { key: "itemType", label: "نوع المنتج" },
//   { key: "sector", label: "القطاع" },
//   { key: "event", label: "اسم ال Event" },
//   { key: "eventType", label: "نوع ال Event" },
//   { key: "speaker", label: "المتكلم" },  
//   { key: "sermon", label: "مصدر التقطيع" },
//   { key: "production1", label: "حركة الإنتاج" },
//   { key: "production2", label: "جهة الإنتاج" },
//   { key: "productionLine", label: "خط الإنتاج" },
//   { key: "contentType", label: "نوع المحتوى" },
//   { key: "content1", label: "المحتوى" },
//   { key: "channel", label: "قناة الرفع الرئيسية" },
//   { key: "remarks", label: "ملاحظات" },
//   { key: "itemSerial", label: "تسلسل المنتج" },
//   { key: "employee", label: "الموظف" },
//   { key: "date", label: "التاريخ" },
//   { key: "youtubeLink", label: "YouTube Link" },
//   { key: "facebookLink", label: "Facebook Link" },
//   { key: "instagramLink", label: "Instagram Link" },
//   { key: "soundcloudLink", label: "SoundCloud Link" },
//   { key: "contentWriter", label: "كاتب المحتوى" },
// ];

// function getAudioReviewColumnValue(
//   audio: AudioItem,
//   column: AudioReviewColumn
// ): string {
//   const row = audio as any;

//   const value = (...candidates: any[]): string => {
//     for (const candidate of candidates) {
//       const resolved =
//         candidate && typeof candidate === "object"
//           ? candidate.DescA ?? candidate.Name ?? candidate.name ?? candidate.Title
//           : candidate;
//       if (resolved !== undefined && resolved !== null && String(resolved).trim()) {
//         return String(resolved).trim();
//       }
//     }
//     return "-";
//   };

//   switch (column) {
//     case "date":
//       return audio.TDate ? getArabicDayName(audio.TDate) || "-" : "-";
//     case "item":
//       return value(row.Item);
//     case "production1":
//       return value(row.ProdEntity1);
//     case "production2":
//       return value(row.ProdEntity2);
//     case "sector":
//       return value(row.Sector);
//     case "itemType":
//       return value(row.ItemType, row.ProductType);
//     case "eventType":
//       return value(row.Event_Type, row.EventType);
//     case "productionLine":
//       return value(row.Prod_Line, row.ProductionLine);
//     case "productName":
//       return value(row.ItemName, row.ProductName);
//     case "itemSerial":
//       return value(row.ItemSer, row.ItemSerial, row.ItemSer_Code);
//     case "event":
//       return value(row.Event, row.EventName, row.Event_Code);
//     case "sermon":
//       return value(row.Song, row.Sermon, row.SongName, row.Song_Code);
//     // case "speaker":
//     //   return value(row.Speaker, row.SpeakerName, row.Speaker_Code);
//     case "speaker": {
//         const speakers = [
//           // Audio records use the AR_AudioSpeaker junction relation.
//           ...(Array.isArray(row.AudioSpeaker)
//             ? row.AudioSpeaker
//                 .map((entry: { Speaker?: DropdownEntity | null }) => entry.Speaker)
//                 .filter((speaker: DropdownEntity | null | undefined): speaker is DropdownEntity => Boolean(speaker))
//             : []),
//           // Keep compatibility with legacy/API shapes used elsewhere.
//           ...(Array.isArray(row.VideoSpeakers)
//             ? row.VideoSpeakers
//                 .map((entry: { Speaker?: DropdownEntity | null }) => entry.Speaker)
//                 .filter((speaker: DropdownEntity | null | undefined): speaker is DropdownEntity => Boolean(speaker))
//             : []),
//           ...(Array.isArray(row.Speakers) ? row.Speakers : []),
//           ...(row.Speaker ? [row.Speaker] : []),
//           ...(row.Speaker2 ? [row.Speaker2] : []),
//         ];
//         const uniqueNames = [...new Set(speakers.map((speaker) => speaker?.DescA?.trim()).filter(Boolean))];
//         return uniqueNames.join(" / ") || "-";
//       }
//     case "contentWriter":
//       return value(row.ContentWriter, row.ContentWriterName);
//     case "channel":
//       return value(row.Channel, row.ChannelName, row.Channel_Code);
//     case "youtubeLink":
//       return value(row.YouTubeLink, row.YoutubeLink);
//     case "facebookLink":
//       return value(row.FaceBookLink, row.FacebookLink);
//     case "instagramLink":
//       return value(row.InstagramLink);
//     case "soundcloudLink":
//       return value(row.SoundCloudLink, row.SoundcloudLink);
//     case "content1":
//       return value(row.Content1);
//     case "remarks":
//       return value(row.Remarks, row.Notes);
//     case "contentType":
//       return value(row.Content_Type, row.ContentType);
//     case "employee":
//       return value(row.Employee, row.EmployeeName, row.CreatedByName);
//     default:
//       return "-";
//   }
// }

// /* =========================================================
//    DATA HELPERS
//    ========================================================= */

// function getAudioName(audio: AudioItem): string { return audio.ItemName?.trim() || "-"; }
// function getItem(audio: AudioItem): string { return audio.Item?.DescA?.trim() || "-"; }
// // function getSection(audio: AudioItem): string { return audio.Sector?.DescA?.trim() || "-"; }
// // function getProductionEntity1(audio: AudioItem): string { return audio.ProdEntity1?.DescA?.trim() || "-"; }
// function getDate(audio: AudioItem): string {
//   if (!audio.TDate) return "-";
//   return getArabicDayName(audio.TDate) || "-";
// }

// function getColumnUrl(audio: AudioItem, column: AudioTableColumn): string | null {
//   switch (column) {
//     case "youtubeLink": return audio.YouTubeLink?.trim() || null;
//     case "facebookLink": return audio.FaceBookLink?.trim() || null;
//     case "instagramLink": return audio.InstagramLink?.trim() || null;
//     case "soundcloudLink": return audio.SoundCloudLink?.trim() || null;
//     default: return null;
//   }
// }

// /* =========================================================
//    MAIN COMPONENT
//    ========================================================= */

// export default function AudiosCard({
//   isViewer = false,
//   isAdmin = false,
//   isFetching = false,
//   isPageLoading = false,
//   audios = [],
//   search, dateFrom, dateTo, activeFilter,
//   sortBy, sortOrder,
//   total, page, limit, totalPages, hasNextPage, hasPreviousPage,
//   columnSearch,
//   onSearchChange, onDateFromChange, onDateToChange,
//   onColumnSearchChange, onSort, onPageChange, onClear,
//   onAllAudios, onMyAudios, onAddAudio,
//   onArchiveSelected, isArchiving = false, onView,
// }: AudiosCardProps) {
//   const darkMode = useSavedTheme();
//   const isEmployee = !isAdmin && !isViewer;
//   const canArchive = !isViewer && (isAdmin || (isEmployee && activeFilter === "mine"));

//   /* Selection and actions */
//   const [selectedCodes, setSelectedCodes] = useState<number[]>([]);
//   const [selectedAudio, setSelectedAudio] = useState<AudioItem | null>(null);
//   const [showColumnMenu, setShowColumnMenu] = useState(false);
//   const [reviewType, setReviewType] = useState<"none" | "liturgies" | "shamss">("none");
//   // Five default columns total: product name + item type + event + speaker + date.
//   // Up to two additional review columns can be selected (seven total).
//   const defaultReviewColumns: AudioReviewColumn[] = [
//     "itemType",
//     "event",
//     "speaker",
//     "date",
//   ];
//   const [visibleReviewColumns, setVisibleReviewColumns] =
//     useState<AudioReviewColumn[]>(defaultReviewColumns);
//   const toggleSelectedCode = (code: number) => {
//     setSelectedCodes((current) =>
//       current.includes(code) ? current.filter((item) => item !== code) : [...current, code]
//     );
//   };

//   const handleArchiveSelected = async () => {
//     if (!selectedCodes.length || isArchiving) return;
//     await onArchiveSelected(selectedCodes);
//     setSelectedCodes([]);
//   };

//   /* Review type and column selection */
//   const handleReviewTypeChange = (type: "none" | "liturgies" | "shamss") => {
//     setReviewType(type);
//     const contextualColumns: AudioReviewColumn[] =
//       type === "liturgies"
//         ? ["eventType", "production2"]
//         : type === "shamss"
//           ? ["productionLine"]
//           : [];

//     // Keep the four default columns after product name, then add up to two.
//     const allowedContextualColumns = contextualColumns.filter(
//       (column) => isAdmin || (column !== "contentType" && column !== "employee")
//     );
//     setVisibleReviewColumns([
//       ...defaultReviewColumns,
//       ...allowedContextualColumns.slice(0, 2),
//     ]);
//   };

//   const toggleReviewColumn = (column: AudioReviewColumn) => {
//     if (column === "productName") return;
//     if (!isAdmin && (column === "contentType" || column === "employee")) return;

//     setVisibleReviewColumns((current) => {
//       if (current.includes(column)) {
//         return current.filter((item) => item !== column);
//       }
//       if (current.length >= 6) return current;
//       return [...current, column];
//     });
//   };

//   const reviewColumnOptions = useMemo(() => {
//     return AUDIO_REVIEW_COLUMNS.filter((item) => {
//       if (item.key === "productName") return false; // Always visible; never toggleable.
//       if (!isAdmin && (item.key === "contentType" || item.key === "employee")) {
//         return false;
//       }
//       return true;
//     });
//   }, [isAdmin]);

//   // Product name is fixed. Four other columns are checked by default.
//   // Users may toggle them and select up to six review columns (seven total).
//   const audioTableColumns: AudioTableColumn[] = useMemo(
//     () => ["productName", ...visibleReviewColumns],
//     [visibleReviewColumns]
//   );

// /* Theme */
//   const theme = {
//     card: darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]" : "border-[#E6DCC6] bg-white text-[#4A4A4A]",
//     toolbar: darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white",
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
//     secondaryButton: darkMode ? "border-[#4A443B] text-[#E6E0D3] hover:bg-[#383229]" : "border-[#E6DCC6] text-[#766F63] hover:bg-[#FFF9EA]",
//     cover: darkMode ? "bg-linear-to-br from-[#383025] to-[#29251F]" : "bg-linear-to-br from-[#FFF1D1] to-[#F6E7C8]",
//   };

//   const hasActiveFilters = Boolean(search || dateFrom || dateTo) || Object.values(columnSearch).some(Boolean);

//   return (
//     <section dir="rtl" className={`mt-4 flex min-h-[60vh] w-full min-w-0 flex-col overflow-hidden rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] shadow-none" : "border-[#E6DCC6] bg-white text-[#4A4A4A]"}`}>
//       {/* TOOLBAR */}
//       {isPageLoading ? (
//         <AudioToolbarSkeleton isViewer={isViewer} isEmployee={isEmployee} />
//       ) : (
//         <AudioToolbar
//           darkMode={darkMode} theme={theme} isViewer={isViewer} isEmployee={isEmployee} total={total}
//           search={search} dateFrom={dateFrom} dateTo={dateTo} activeFilter={activeFilter}
//           clearFilters={hasActiveFilters}
//           onSearchChange={onSearchChange} onDateFromChange={onDateFromChange}
//           onDateToChange={onDateToChange} onAllAudios={onAllAudios}
//           onMyAudios={onMyAudios} onAddAudio={onAddAudio}
//           canArchive={canArchive} selectedCount={selectedCodes.length}
//           isArchiving={isArchiving} onArchiveSelected={handleArchiveSelected}
//           showColumnMenu={showColumnMenu} setShowColumnMenu={setShowColumnMenu}
//           reviewType={reviewType} onReviewTypeChange={handleReviewTypeChange}
//           visibleReviewColumns={visibleReviewColumns}
//           toggleReviewColumn={toggleReviewColumn}
//           reviewColumnOptions={reviewColumnOptions} onClear={onClear}
//         />
//       )}

//       {/* VIEWER GRID */}
//       {isViewer ? (
//         isFetching ? <AudioMobileSkeleton /> : (
//           <ViewerAudioGrid audios={audios} onView={onView} darkMode={darkMode} theme={theme} />
//         )
//       ) : (
//         <>
//           {/* DESKTOP TABLE */}
//           <div className="hidden w-full min-h-0 flex-1 flex-col overflow-x-auto lg:flex">
//             <table className="w-full min-w-212.5 border-collapse">
//               <thead>
//                 {isPageLoading ? <AudioTableHeaderSkeleton columns={audioTableColumns} isEmployee={isEmployee} /> : (
//                   <>
//                     <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
//                       {audioTableColumns.map((column) => {
//                         const config = AUDIO_REVIEW_COLUMNS.find((item) => item.key === column)!;
//                         // Every review column maps to a server-supported Prisma sort field.
//                         // Sorting is performed by the API before pagination (never locally).
//                         const serverSortColumns: Record<AudioTableColumn, SortColumn> = {
//                           productName: "ItemName",
//                           item: "Item",
//                           itemType: "ItemType",
//                           sector: "Sector",
//                           event: "Event",
//                           eventType: "EventType",
//                           speaker: "Speaker",
//                           sermon: "Sermon",
//                           production1: "ProdEntity1",
//                           production2: "ProdEntity2",
//                           productionLine: "ProdLine",
//                           contentType: "ContentType",
//                           content1: "Content1",
//                           channel: "Channel",
//                           remarks: "Remarks",
//                           itemSerial: "ItemSerialization",
//                           employee: "Employee",
//                           date: "TDate",
//                           youtubeLink: "YouTubeLink",
//                           facebookLink: "FaceBookLink",
//                           instagramLink: "InstagramLink",
//                           soundcloudLink: "SoundCloudLink",
//                           contentWriter: "ContentWriter",
//                         };
//                         const serverSortColumn = serverSortColumns[column];

//                         return (
//                           <th key={column} className="px-5 py-3 text-right">
//                             {serverSortColumn ? (
//                               <TableHeader
//                                 title={config.label}
//                                 sortColumn={serverSortColumn}
//                                 currentSortColumn={sortBy}
//                                 sortDirection={sortOrder}
//                                 onSort={onSort}
//                               />
//                             ) : (
//                               <span className={`text-[12px] font-semibold ${theme.heading}`}>
//                                 {config.label}
//                               </span>
//                             )}
//                           </th>
//                         );
//                       })}
//                     </tr>
//                     {/* Every visible column has its own server-side search cell.
//                         Search values are debounced in AudiosPage and sent to the API. */}
//                     {!isEmployee && (
//                       <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
//                         {audioTableColumns.map((column) => (
//                           <th key={column} className="min-w-36 px-3 py-2">
//                             <SearchHeading
//                               value={columnSearch[column] ?? ""}
//                               onChange={(value: string) =>
//                                 onColumnSearchChange(column, value)
//                               }
//                               placeholder={`بحث ${AUDIO_REVIEW_COLUMNS.find((item) => item.key === column)?.label ?? ""}...`}
//                               theme={theme}
//                             />
//                           </th>
//                         ))}
//                       </tr>
//                     )}
//                   </>
//                 )}
//               </thead>
//               {isFetching ? <AudioTableSkeleton columnCount={audioTableColumns.length} /> : audios.length ? (
//                 <tbody>
//                   {audios.map((audio) => (
//                     <AudioRow
//                       key={audio.Code}
//                       audio={audio}
//                       columns={audioTableColumns}
//                       onView={onView}
//                       onOpenPreview={setSelectedAudio}
//                       canArchive={canArchive}
//                       isSelected={selectedCodes.includes(audio.Code)}
//                       onToggleSelected={() => toggleSelectedCode(audio.Code)}
//                     />
//                   ))}
//                 </tbody>
//               ) : null}
//             </table>
//             {!isFetching && audios.length === 0 && <EmptyState darkMode={darkMode} message="لا توجد ملفات صوتية مطابقة للبحث" />}
//           </div>

//           {/* MOBILE / TABLET */}
//           <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
//             {isFetching ? <AudioMobileSkeleton /> : (
//               <>
//                 {audios.map((audio) => (
//                   <AudioMobileCard key={audio.Code} audio={audio} onView={onView}
//                     theme={theme} darkMode={darkMode} canArchive={canArchive}
//                     isSelected={selectedCodes.includes(audio.Code)}
//                     onToggleSelected={() => toggleSelectedCode(audio.Code)} />
//                 ))}
//                 {audios.length === 0 && <EmptyState darkMode={darkMode} message="لا توجد ملفات صوتية مطابقة للبحث" />}
//               </>
//             )}
//           </div>
//         </>
//       )}

//       <AudioPreviewModal
//         audio={selectedAudio}
//         onClose={() => setSelectedAudio(null)}
//         darkMode={darkMode}
//       />

//       {/* PAGINATION */}
//       {total > 0 && (
//         <Pagination page={page} totalPages={totalPages} total={total} limit={limit}
//           hasNextPage={hasNextPage} hasPreviousPage={hasPreviousPage}
//           onPageChange={onPageChange}/>
//       )}
//     </section>
//   );
// }

// /* =========================================================
//    TOOLBAR SKELETON
//    ========================================================= */

// function AudioToolbarSkeleton({ isViewer, isEmployee }: { isViewer: boolean; isEmployee: boolean }) {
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

// /* =========================================================
//    TABLE SKELETONS
//    ========================================================= */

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

// function AudioTableHeaderSkeleton({
//   columns,
//   isEmployee,
// }: {
//   columns: AudioTableColumn[];
//   isEmployee: boolean;
// }) {
//   const darkMode = useSavedTheme();

//   return (
//     <>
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

//       {!isEmployee && (
//         <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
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

// function AudioTableSkeleton({ columnCount }: { columnCount: number }) {
//   const darkMode = useSavedTheme();
//   return (
//     <tbody aria-label="جاري تحميل الملفات الصوتية">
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

// function AudioMobileSkeleton() {
//   const darkMode = useSavedTheme();
//   const bg = darkMode ? "bg-[#48423A]" : "bg-[#EEE7D9]";
//   return <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => (
//     <div key={i} className={`space-y-3 rounded-2xl border p-4 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
//       <div className={`h-5 w-2/3 animate-pulse rounded ${bg}`} />
//       <div className={`h-4 w-full animate-pulse rounded ${bg}`} />
//       <div className={`h-4 w-4/5 animate-pulse rounded ${bg}`} />
//     </div>
//   ))}</div>;
// }


// /* =========================================================
//    TOOLBAR
// ========================================================= */

// function AudioToolbar({
//   darkMode,
//   theme,
//   isViewer,
//   isEmployee,
//   total,
//   search,
//   dateFrom,
//   dateTo,
//   activeFilter,
//   clearFilters,
//   onSearchChange,
//   onDateFromChange,
//   onDateToChange,
//   onAllAudios,
//   onMyAudios,
//   onAddAudio,
//   canArchive,
//   selectedCount,
//   isArchiving,
//   onArchiveSelected,
//   showColumnMenu,
//   setShowColumnMenu,
//   reviewType,
//   onReviewTypeChange,
//   visibleReviewColumns,
//   toggleReviewColumn,
//   reviewColumnOptions,
//   onClear,
// }: any) {
//   return (
//     <div
//       className={`rounded-t-2xl border-b px-5 py-4 max-[600px]:px-4 ${theme.toolbar}`}
//     >
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         {/* TITLE */}
//         <div className="flex shrink-0 items-center gap-2">
//           <AudioLines
//             size={20}
//             strokeWidth={2}
//             className={theme.icon}
//           />

//           <span
//             className={`whitespace-nowrap text-[17px] font-bold ${theme.heading}`}
//           >
//             الملفات الصوتية
//           </span>

//           <span
//             className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${theme.active}`}
//           >
//             {total}
//           </span>
//         </div>

//         {/* CONTROLS */}
//         <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
//           {/* GENERAL SEARCH: same permission condition as the table search row */}
//           {!isEmployee && (
//           <div className="relative w-61.25 max-[700px]:w-50 max-[600px]:w-full">
//             <Search
//               size={16}
//               className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${theme.muted}`}
//             />

//             <input
//               value={search}
//               onChange={(e) => onSearchChange(e.target.value)}
//               placeholder="ابحث باسم المنتج أو الملف..."
//               className={`h-10 w-full rounded-lg border pr-9 pl-9 text-[12px] outline-none transition focus:ring-2 ${theme.input}`}
//             />

//             {search && (
//               <ClearButton onClick={() => onSearchChange("")} />
//             )}
//           </div>
//           )}

//           {/* FILTER TABS */}
//           {!isViewer && (
//             <div
//               className={`flex h-10 shrink-0 items-center rounded-lg border p-1 ${theme.border} ${
//                 darkMode ? "bg-[#26231F]" : "bg-white"
//               }`}
//             >
//               <button
//                 type="button"
//                 onClick={onAllAudios}
//                 className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${
//                   activeFilter === "all"
//                     ? theme.active
//                     : theme.inactive
//                 }`}
//               >
//                 كل الأوديوهات
//               </button>

//               <button
//                 type="button"
//                 onClick={onMyAudios}
//                 className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${
//                   activeFilter === "mine"
//                     ? theme.active
//                     : theme.inactive
//                 }`}
//               >
//                 أوديوهاتي
//               </button>
//             </div>
//           )}

//           {/* REVIEW / COLUMN SELECTION */}
//           {!isViewer && (
//             <div className="relative shrink-0">
//               <button
//                 type="button"
//                 onClick={() => setShowColumnMenu((value: any) => !value)}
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
//                     اسم المنتج ثابت، وباقي الأعمدة يمكن تحديدها أو إلغاء تحديدها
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
//                     اسم المنتج ثابت، ويمكن تحديد أو إلغاء تحديد باقي الأعمدة
//                   </p>
//                   {reviewColumnOptions.map((option: { key: AudioReviewColumn; label: string }) => {
//                     const checked = visibleReviewColumns.includes(option.key);
//                     const disabled = !checked && visibleReviewColumns.length >= 6;
//                     return (
//                       <button
//                         key={option.key}
//                         type="button"
//                         onClick={() => toggleReviewColumn(option.key)}
//                         disabled={disabled}
//                         className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-right text-xs transition ${
//                           checked
//                             ? darkMode
//                               ? "bg-[#3D3320] font-semibold text-[#F7D75A]"
//                               : "bg-[#FFF0C7] font-semibold text-[#9A5B00]"
//                             : darkMode
//                               ? "text-[#E6E0D3] hover:bg-[#38332D]"
//                               : "text-[#5E5A52] hover:bg-[#FFF6E0]"
//                         } ${disabled ? "cursor-not-allowed opacity-40" : ""}`}
//                       >
//                         <span>{option.label}</span>
//                         {checked && <Check size={14} />}

//                       </button>
//                     );
//                   })}
//                   <p className={`mt-2 border-t px-2 pt-2 text-[10px] ${darkMode ? "border-[#37322B] text-[#8F887A]" : "border-[#F0E8D6] text-[#766F63]"}`}>
//                     الحد الأقصى 7 أعمدة إجمالًا، بما فيها اسم المنتج.
//                   </p>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* DATE FILTERS */}
//           <DateFilter
//             label="من التاريخ"
//             value={dateFrom}
//             onChange={onDateFromChange}
//             theme={theme}
//           />

//           <DateFilter
//             label="إلى التاريخ"
//             value={dateTo}
//             onChange={onDateToChange}
//             theme={theme}
//           />

//           {/* CLEAR */}
//           {clearFilters && (
//             <button
//               type="button"
//               onClick={onClear}
//               className={`h-10 shrink-0 rounded-lg border px-3 text-[11px] font-medium transition ${theme.secondaryButton}`}
//             >
//               مسح الفلاتر
//             </button>
//           )}

//           {/* ARCHIVE / SUBMIT SELECTED AUDIOS */}
//           {canArchive && (
//             <button
//               type="button"
//               onClick={onArchiveSelected}
//               disabled={selectedCount === 0 || isArchiving}
//               className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-emerald-600 px-4 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               <Archive size={15} />
//               <span>{isArchiving ? "جارٍ الأرشفة..." : `أرشفة${selectedCount ? ` (${selectedCount})` : ""}`}</span>
//             </button>
//           )}

//           {/* ADD */}
//           {!isViewer && (
//             <button
//               type="button"
//               onClick={onAddAudio}
//               className="flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-[#F7B83E] px-4 text-[12px] font-semibold text-[#2B2B2B] shadow-sm transition hover:bg-[#F0A81F] active:scale-[0.98] max-[600px]:w-full max-[600px]:justify-center"
//             >
//               <Plus size={16} />
//               إضافة منتج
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
//   darkMode,
//   theme,
// }: any) {
//   if (audios.length === 0) {
//     return (
//       <EmptyState
//         darkMode={darkMode}
//         message="لا توجد ملفات صوتية مطابقة للبحث"
//       />
//     );
//   }

//   return (
//     <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
//       {audios.map((audio: AudioItem) => (
//         <button
//           key={audio.Code}
//           type="button"
//           onClick={() => onView(audio)}
//           className={`group overflow-hidden rounded-2xl border text-right shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#F7B83E] ${
//             darkMode
//               ? "border-[#4A443B] bg-[#2E2A25] hover:border-[#F7B83E]/60"
//               : "border-[#E6DCC6] bg-white hover:border-[#D6A64C]"
//           }`}
//         >
//           <div
//             className={`relative flex aspect-video items-center justify-center overflow-hidden ${theme.cover}`}
//           >
//             <div
//               className={`flex h-20 w-20 items-center justify-center rounded-3xl shadow-sm transition group-hover:scale-110 ${
//                 darkMode
//                   ? "bg-[#443A2A] text-[#F7B83E]"
//                   : "bg-white/80 text-[#C77A00]"
//               }`}
//             >
//               <AudioLines size={48} strokeWidth={1.5} />
//             </div>

//             <span
//               className={`absolute bottom-3 right-3 rounded-lg px-2.5 py-1 text-xs font-semibold ${
//                 darkMode
//                   ? "bg-[#26231F]/90 text-[#E6E0D3]"
//                   : "bg-white/90 text-[#5E5A52]"
//               }`}
//             >
//               #{audio.Code}
//             </span>

//             <span
//               className={`absolute left-3 top-3 rounded-lg px-2 py-1 text-[10px] font-medium ${
//                 darkMode
//                   ? "bg-[#443A2A] text-[#F7B83E]"
//                   : "bg-white/80 text-[#9A5B00]"
//               }`}
//             >
//               ملف صوتي
//             </span>
//           </div>

//           <div className="space-y-3 p-4">
//             <h3
//               className={`line-clamp-2 text-sm font-bold ${theme.heading}`}
//             >
//               {getAudioName(audio)}
//             </h3>

//             <InfoCell
//               icon={<Folder size={14} />}
//               value={getItem(audio)}
//               theme={theme}
//             />

//             <div
//               className={`flex items-center justify-between border-t pt-3 ${theme.border}`}
//             >
//               <span className={`flex items-center gap-1.5 text-xs ${theme.muted}`}>
//                 <CalendarDays size={14} />
//                 {getDate(audio)}
//               </span>

//               <span className="text-xs font-semibold text-[#F0AD32]">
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
//    SEARCH HEADING
// ========================================================= */

// function SearchHeading({
//   value,
//   onChange,
//   placeholder,
//   theme,
// }: any) {
//   // The caller already renders the <th>; this component must only render its content.
//   return (
//     <SearchInput
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       theme={theme}
//     />
//   );
// }

// /* =========================================================
//    SEARCH INPUT
// ========================================================= */

// function SearchInput({
//   value,
//   onChange,
//   placeholder,
//   theme,
// }: any) {
//   return (
//     <div className="relative">
//       <Search
//         size={14}
//         className={`pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 ${theme.muted}`}
//       />

//       <input
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         placeholder={placeholder}
//         className={`h-9 w-full rounded-md border pr-8 pl-8 text-[11px] outline-none focus:ring-1 ${theme.input}`}
//       />

//       {value && (
//         <ClearButton onClick={() => onChange("")} />
//       )}
//     </div>
//   );
// }

// /* =========================================================
//    CLEAR BUTTON
// ========================================================= */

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

// /* =========================================================
//    DATE FILTER
// ========================================================= */

// function DateFilter({
//   label,
//   value,
//   onChange,
//   theme,
// }: any) {
//   return (
//     <div className="relative shrink-0 max-[600px]:flex-1">
//       <label
//         className={`absolute -top-2 right-2 z-10 px-1 text-[9px] ${
//           theme.card.includes("bg-[#2E2A25]")
//             ? "bg-[#2E2A25] text-[#A69D8F]"
//             : "bg-white text-[#766F63]"
//         }`}
//       >
//         {label}
//       </label>

//       <input
//         type="date"
//         value={value}
//         onChange={(e) => onChange(e.target.value)}
//         className={`h-10 w-33.75 rounded-lg border px-3 text-[11px] outline-none focus:ring-1 max-[600px]:w-full ${theme.input}`}
//       />
//     </div>
//   );
// }

// /* =========================================================
//    AUDIO ROW
// ========================================================= */


// function AudioRow({
//   audio, columns, onView, onOpenPreview, canArchive, isSelected, onToggleSelected,
// }: {
//   audio: AudioItem;
//   columns: AudioTableColumn[];
//   canArchive: boolean;
//   isSelected: boolean;
//   onToggleSelected: () => void;
//   onView: (audio: AudioItem) => void;
//   onOpenPreview: (audio: AudioItem) => void;
// }) {
//   const darkMode = useSavedTheme();
//   const cellTheme = { heading: darkMode ? "text-[#FAF6EC]" : "text-[#363636]" };

//   return (
//     <tr
//       onClick={() => onView(audio)}
//       className={`border-b cursor-pointer transition ${
//         darkMode ? "border-[#4A443B] hover:bg-[#383229]" : "border-[#E6DCC6] hover:bg-[#FFF9EA]"
//       }`}
//       title="اضغط لفتح تفاصيل الأوديو"
//     >
//       {columns.map((column) => {
//         const url = getColumnUrl(audio, column);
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
//                   aria-label={`تحديد ${getAudioName(audio)} للأرشفة`}
//                   className="h-4 w-4 shrink-0 cursor-pointer accent-[#C77A00]"
//                 />
//               )}
//               <AudioIcon darkMode={darkMode} size={40} />
//               <span className={`block min-w-0 flex-1 truncate text-[14px] font-bold ${cellTheme.heading}`} title={getAudioName(audio)}>
//                 {getAudioName(audio)}
//               </span>
//               <button
//                 type="button"
//                 onClick={(event) => {
//                   event.stopPropagation();
//                   onOpenPreview(audio);
//                 }}
//                 title="معاينة الصوت"
//                 aria-label={`تشغيل ${getAudioName(audio)}`}
//                 disabled={!audio.FileName}
//                 className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition disabled:cursor-not-allowed disabled:opacity-35 ${
//                   darkMode
//                     ? "text-[#F7B83E] hover:bg-[#3D3320] hover:text-[#F7D75A]"
//                     : "text-[#C77A00] hover:bg-[#FFF0C7] hover:text-[#9A5B00]"
//                 }`}
//               >
//                 <PlayCircle size={21} strokeWidth={1.8} />
//               </button>
//             </div>
//           );
//         } else if (column === "date") {
//           content = (
//             <div className={`flex min-w-0 items-center gap-2 text-[14px] ${cellTheme.heading}`}>
//               <CalendarDays size={14} className="shrink-0" />
//               <span className="min-w-0 truncate">{getDate(audio)}</span>
//             </div>
//           );
//         } else if (url) {
//           content = (
//             <a
//               href={url}
//               target="_blank"
//               rel="noopener noreferrer"
//               onClick={(event) => event.stopPropagation()}
//               className={`block max-w-56 truncate text-[12px] underline underline-offset-2 ${
//                 darkMode ? "text-[#F7D75A] hover:text-[#FFC95C]" : "text-[#9A5B00] hover:text-[#C77A00]"
//               }`}
//               title={url}
//             >
//               فتح الرابط
//             </a>
//           );
//         } else {
//           content = (
//             <InfoCell
//               icon={<Folder size={15} />}
//               value={getAudioReviewColumnValue(audio, column)}
//               theme={cellTheme}
//             />
//           );
//         }

//         return <td key={column} className="max-w-0 px-5 py-4">{content}</td>;
//       })}
//     </tr>
//   );
// }


// /* =========================================================
//    TABLE HEADER - MATCHES VIDEOS CARD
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
//       className={`${darkMode ? "text-[#F7D75A]" : "hover:text-[#9A5B00]"} flex w-full items-center justify-between gap-2 text-right transition`}
//     >
//       <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#5E5A52]"} text-[12px] font-semibold`}>
//         {title}
//       </span>
//       {!active && (
//         <span className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} text-[15px]`}>
//           ↕
//         </span>
//       )}
//       {active && sortDirection === "asc" && (
//         <ArrowUp size={14} className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} />
//       )}
//       {active && sortDirection === "desc" && (
//         <ArrowDown size={14} className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} />
//       )}
//     </button>
//   );
// }

// /* =========================================================
//    AUDIO PREVIEW MODAL
//    ========================================================= */

// function AudioPreviewModal({
//   audio,
//   onClose,
//   darkMode,
// }: {
//   audio: AudioItem | null;
//   onClose: () => void;
//   darkMode: boolean;
// }) {
//   const [audioUrl, setAudioUrl] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let cancelled = false;
//     let objectUrl = "";

//     const loadAudio = async () => {
//       if (!audio) return;

//       if (!audio.FileName) {
//         setError("لا يوجد ملف صوتي مرتبط بهذا المنتج.");
//         return;
//       }

//       setLoading(true);
//       setError("");
//       setAudioUrl("");

//       try {
//         const token = localStorage.getItem("userToken");
//         if (!token) {
//           throw new Error("يرجى تسجيل الدخول أولاً.");
//         }

//         const response = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/audios/${audio.Code}/download`,
//           {
//             method: "GET",
//             headers: {
//               Authorization: `Bearer ${token}`,
//               "ngrok-skip-browser-warning": "true",
//             },
//           }
//         );

//         if (!response.ok) {
//           throw new Error(`تعذر تحميل معاينة الصوت (${response.status}).`);
//         }

//         const blob = await response.blob();
//         if (cancelled) return;

//         objectUrl = URL.createObjectURL(blob);
//         setAudioUrl(objectUrl);
//       } catch (err) {
//         if (!cancelled) {
//           setError(err instanceof Error ? err.message : "حدث خطأ أثناء تحميل الصوت.");
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     void loadAudio();

//     return () => {
//       cancelled = true;
//       if (objectUrl) URL.revokeObjectURL(objectUrl);
//     };
//   }, [audio]);

//   if (!audio) return null;

//   return (
//     <div
//       className="fixed inset-0 z-10000 flex items-center justify-center bg-black/60 p-4"
//       onMouseDown={(event) => {
//         if (event.target === event.currentTarget) onClose();
//       }}
//     >
//       <div
//         dir="rtl"
//         role="dialog"
//         aria-modal="true"
//         aria-label="معاينة الملف الصوتي"
//         className={`w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl ${
//           darkMode
//             ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
//             : "border-[#E6DCC6] bg-white text-[#363636]"
//         }`}
//       >
//         <div className={`flex items-center justify-between border-b px-5 py-4 ${
//           darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
//         }`}>
//           <div className="flex min-w-0 items-center gap-3">
//             <AudioIcon darkMode={darkMode} size={40} />
//             <div className="min-w-0">
//               <h3 className="truncate text-sm font-bold">{getAudioName(audio)}</h3>
//               <p className={`mt-1 text-xs ${darkMode ? "text-[#A69D8F]" : "text-[#766F63]"}`}>
//                 معاينة الملف الصوتي
//               </p>
//             </div>
//           </div>
//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="إغلاق"
//             className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
//               darkMode ? "hover:bg-[#383229]" : "hover:bg-[#FFF6E0]"
//             }`}
//           >
//             <X size={18} />
//           </button>
//         </div>

//         <div className="p-5">
//           {loading ? (
//             <p className="py-5 text-center text-sm">جارٍ تحميل الملف الصوتي...</p>
//           ) : error ? (
//             <p className="py-5 text-center text-sm text-red-500">{error}</p>
//           ) : audioUrl ? (
//             <audio controls autoPlay src={audioUrl} className="w-full">
//               متصفحك لا يدعم تشغيل الملف الصوتي.
//             </audio>
//           ) : null}
//         </div>
//       </div>
//     </div>
//   );
// }

// function AudioMobileCard({
//   audio, onView, theme, darkMode, canArchive, isSelected, onToggleSelected,
// }: {
//   audio: AudioItem;
//   onView: (audio: AudioItem) => void;
//   theme: any;
//   darkMode: boolean;
//   canArchive: boolean;
//   isSelected: boolean;
//   onToggleSelected: () => void;
// }) {
//   return (
//     <div
//       role="button"
//       tabIndex={0}
//       onClick={() => onView(audio)}
//       onKeyDown={(event) => {
//         if (event.key === "Enter" || event.key === " ") {
//           event.preventDefault();
//           onView(audio);
//         }
//       }}
//       title="اضغط لفتح تفاصيل الأوديو"
//       className={`w-full min-w-0 cursor-pointer rounded-2xl border p-4 text-right shadow-sm transition hover:border-[#F7B83E] focus:outline-none focus:ring-2 focus:ring-[#F7B83E] max-[480px]:p-3 ${theme.card}`}
//     >
//       <div className={`flex min-w-0 items-center gap-3 ${theme.border}`}>
//         {canArchive && (
//           <input
//             type="checkbox"
//             checked={isSelected}
//             onChange={onToggleSelected}
//             onClick={(event) => event.stopPropagation()}
//             aria-label={`تحديد ${getAudioName(audio)} للأرشفة`}
//             className="h-4 w-4 shrink-0 cursor-pointer accent-[#C77A00]"
//           />
//         )}
//         <span className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-[10px] font-semibold ${
//           darkMode ? "bg-[#3B352C] text-[#BDB3A2]" : "bg-[#F5F1E8] text-[#766F63]"
//         }`}>
//           {audio.Code}
//         </span>
//         <AudioIcon darkMode={darkMode} size={40} />
//         <div className="min-w-0 flex-1">
//           <div className={`w-full truncate text-right text-[14px] font-bold ${theme.heading}`} title={getAudioName(audio)}>
//             {getAudioName(audio)}
//           </div>
//           <div className={`mt-1 text-[10px] ${theme.muted}`}>ملف صوتي</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function AudioIcon({
//   darkMode,
//   size = 40,
// }: {
//   darkMode: boolean;
//   size?: number;
// }) {
//   return (
//     <div
//       style={{ width: size, height: size }}
//       className={`flex shrink-0 items-center justify-center rounded-xl ${
//         darkMode
//           ? "bg-[#443A2A] text-[#F7B83E]"
//           : "bg-[#FFF0C7] text-[#C77A00]"
//       }`}
//     >
//       <AudioLines size={20} strokeWidth={1.8} />
//     </div>
//   );
// }

// /* =========================================================
//    STATUS BADGE
// ========================================================= */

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
//     <div className={`flex min-w-0 items-center gap-2 text-[14px] ${theme.heading}`}>
//       <span className="shrink-0">{icon}</span>

//       <span className="min-w-0 truncate" title={value}>
//         {value}
//       </span>
//     </div>
//   );
// }

// /* =========================================================
//    EMPTY STATE
// ========================================================= */

// function EmptyState({
//   darkMode,
//   message,
// }: {
//   darkMode: boolean;
//   message: string;
// }) {
//   return (
//     <div
//       className={`flex min-h-56 flex-col items-center justify-center gap-3 px-4 py-12 text-center ${
//         darkMode ? "text-[#8F887A]" : "text-[#766F63]"
//       }`}
//     >
//       <Headphones
//         size={38}
//         strokeWidth={1.5}
//         className={darkMode ? "text-[#665D4E]" : "text-[#D6CBB8]"}
//       />

//       <p className="text-sm">{message}</p>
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
//         {" "}ملف صوتي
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
  ArrowDown, ArrowUp, AudioLines, Archive, CalendarDays, Check,
  ChevronDown, Columns3, Folder, Headphones, PlayCircle, Plus, Search, X,
} from "lucide-react";
import { getArabicDayName } from "@/app/helpers/getArabicDayName";
import type {
  AudioItem, AudiosCardProps, DropdownEntity, SortColumn, SortDirection,
} from "@/app/interface/audio";
import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import ViewerAudioModal from "../ViewerAudioModal";

/* =========================================================
   AUDIO REVIEW COLUMNS
   ========================================================= */

type AudioReviewColumn =
  | "productName"  
  | "item"
  | "itemType"
  | "sector"
  | "event"
  | "eventType"
  | "speaker"
  | "sermon"
  | "production1"
  | "production2"
  | "productionLine"
  | "contentType"
  | "content1"
  | "channel"
  | "remarks"
  | "itemSerial"
  | "employee"
  | "date"
  | "youtubeLink"
  | "facebookLink"
  | "instagramLink"
  | "soundcloudLink"
  | "contentWriter";

type AudioTableColumn = AudioReviewColumn;

const AUDIO_REVIEW_COLUMNS: { key: AudioReviewColumn; label: string }[] = [
  { key: "productName", label: "اسم المنتج" },
  { key: "item", label: "الصنف" },
  { key: "itemType", label: "نوع المنتج" },
  { key: "sector", label: "القطاع" },
  { key: "event", label: "اسم ال Event" },
  { key: "eventType", label: "نوع ال Event" },
  { key: "speaker", label: "المتكلم" },  
  { key: "sermon", label: "مصدر التقطيع" },
  { key: "production1", label: "حركة الإنتاج" },
  { key: "production2", label: "جهة الإنتاج" },
  { key: "productionLine", label: "خط الإنتاج" },
  { key: "contentType", label: "نوع المحتوى" },
  { key: "content1", label: "المحتوى" },
  { key: "channel", label: "قناة الرفع الرئيسية" },
  { key: "remarks", label: "ملاحظات" },
  { key: "itemSerial", label: "تسلسل المنتج" },
  { key: "employee", label: "الموظف" },
  { key: "date", label: "التاريخ" },
  { key: "youtubeLink", label: "YouTube Link" },
  { key: "facebookLink", label: "Facebook Link" },
  { key: "instagramLink", label: "Instagram Link" },
  { key: "soundcloudLink", label: "SoundCloud Link" },
  { key: "contentWriter", label: "كاتب المحتوى" },
];

function getAudioReviewColumnValue(
  audio: AudioItem,
  column: AudioReviewColumn
): string {
  const row = audio as any;

  const value = (...candidates: any[]): string => {
    for (const candidate of candidates) {
      const resolved =
        candidate && typeof candidate === "object"
          ? candidate.DescA ?? candidate.Name ?? candidate.name ?? candidate.Title
          : candidate;
      if (resolved !== undefined && resolved !== null && String(resolved).trim()) {
        return String(resolved).trim();
      }
    }
    return "-";
  };

  switch (column) {
    case "date":
      return audio.TDate ? getArabicDayName(audio.TDate) || "-" : "-";
    case "item":
      return value(row.Item);
    case "production1":
      return value(row.ProdEntity1);
    case "production2":
      return value(row.ProdEntity2);
    case "sector":
      return value(row.Sector);
    case "itemType":
      return value(row.ItemType, row.ProductType);
    case "eventType":
      return value(row.Event_Type, row.EventType);
    case "productionLine":
      return value(row.Prod_Line, row.ProductionLine);
    case "productName":
      return value(row.ItemName, row.ProductName);
    case "itemSerial":
      return value(row.ItemSer, row.ItemSerial, row.ItemSer_Code);
    case "event":
      return value(row.Event, row.EventName, row.Event_Code);
    case "sermon":
      return value(row.Song, row.Sermon, row.SongName, row.Song_Code);
    // case "speaker":
    //   return value(row.Speaker, row.SpeakerName, row.Speaker_Code);
    case "speaker": {
        const speakers = [
          // Audio records use the AR_AudioSpeaker junction relation.
          ...(Array.isArray(row.AudioSpeaker)
            ? row.AudioSpeaker
                .map((entry: { Speaker?: DropdownEntity | null }) => entry.Speaker)
                .filter((speaker: DropdownEntity | null | undefined): speaker is DropdownEntity => Boolean(speaker))
            : []),
          // Keep compatibility with legacy/API shapes used elsewhere.
          ...(Array.isArray(row.VideoSpeakers)
            ? row.VideoSpeakers
                .map((entry: { Speaker?: DropdownEntity | null }) => entry.Speaker)
                .filter((speaker: DropdownEntity | null | undefined): speaker is DropdownEntity => Boolean(speaker))
            : []),
          ...(Array.isArray(row.Speakers) ? row.Speakers : []),
          ...(row.Speaker ? [row.Speaker] : []),
          ...(row.Speaker2 ? [row.Speaker2] : []),
        ];
        const uniqueNames = [...new Set(speakers.map((speaker) => speaker?.DescA?.trim()).filter(Boolean))];
        return uniqueNames.join(" / ") || "-";
      }
    case "contentWriter":
      return value(row.ContentWriter, row.ContentWriterName);
    case "channel":
      return value(row.Channel, row.ChannelName, row.Channel_Code);
    case "youtubeLink":
      return value(row.YouTubeLink, row.YoutubeLink);
    case "facebookLink":
      return value(row.FaceBookLink, row.FacebookLink);
    case "instagramLink":
      return value(row.InstagramLink);
    case "soundcloudLink":
      return value(row.SoundCloudLink, row.SoundcloudLink);
    case "content1":
      return value(row.Content1);
    case "remarks":
      return value(row.Remarks, row.Notes);
    case "contentType":
      return value(row.Content_Type, row.ContentType);
    case "employee":
      return value(row.Employee, row.EmployeeName, row.CreatedByName);
    default:
      return "-";
  }
}

/* =========================================================
   DATA HELPERS
   ========================================================= */

function getAudioName(audio: AudioItem): string { return audio.ItemName?.trim() || "-"; }
function getItem(audio: AudioItem): string { return audio.Item?.DescA?.trim() || "-"; }
// function getSection(audio: AudioItem): string { return audio.Sector?.DescA?.trim() || "-"; }
// function getProductionEntity1(audio: AudioItem): string { return audio.ProdEntity1?.DescA?.trim() || "-"; }
function getDate(audio: AudioItem): string {
  if (!audio.TDate) return "-";
  return getArabicDayName(audio.TDate) || "-";
}

function getColumnUrl(audio: AudioItem, column: AudioTableColumn): string | null {
  switch (column) {
    case "youtubeLink": return audio.YouTubeLink?.trim() || null;
    case "facebookLink": return audio.FaceBookLink?.trim() || null;
    case "instagramLink": return audio.InstagramLink?.trim() || null;
    case "soundcloudLink": return audio.SoundCloudLink?.trim() || null;
    default: return null;
  }
}

/* =========================================================
   MAIN COMPONENT
   ========================================================= */

export default function AudiosCard({
  isViewer = false,
  isAdmin = false,
  isFetching = false,
  isPageLoading = false,
  audios = [],
  search, dateFrom, dateTo, activeFilter,
  sortBy, sortOrder,
  total, page, limit, totalPages, hasNextPage, hasPreviousPage,
  columnSearch,
  onSearchChange, onDateFromChange, onDateToChange,
  onColumnSearchChange, onSort, onPageChange, onClear,
  onAllAudios, onMyAudios, onAddAudio,
  onArchiveSelected, isArchiving = false, onView,
}: AudiosCardProps) {
  const darkMode = useSavedTheme();
  const isEmployee = !isAdmin && !isViewer;
  const canArchive = !isViewer && (isAdmin || (isEmployee && activeFilter === "mine"));

  /* Selection and actions */
  const [selectedCodes, setSelectedCodes] = useState<number[]>([]);
  const [selectedAudio, setSelectedAudio] = useState<AudioItem | null>(null);
  const [showColumnMenu, setShowColumnMenu] = useState(false);
  const [reviewType, setReviewType] = useState<"none" | "liturgies" | "shamss">("none");
  // Five default columns total: product name + item type + event + speaker + date.
  // Up to two additional review columns can be selected (seven total).
  const defaultReviewColumns: AudioReviewColumn[] = [
    "itemType",
    "event",
    "speaker",
    "date",
  ];
  const [visibleReviewColumns, setVisibleReviewColumns] =
    useState<AudioReviewColumn[]>(defaultReviewColumns);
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

  /* Review type and column selection */
  const handleReviewTypeChange = (type: "none" | "liturgies" | "shamss") => {
    setReviewType(type);
    const contextualColumns: AudioReviewColumn[] =
      type === "liturgies"
        ? ["eventType", "production2"]
        : type === "shamss"
          ? ["productionLine"]
          : [];

    // Keep the four default columns after product name, then add up to two.
    const allowedContextualColumns = contextualColumns.filter(
      (column) => isAdmin || (column !== "contentType" && column !== "employee")
    );
    setVisibleReviewColumns([
      ...defaultReviewColumns,
      ...allowedContextualColumns.slice(0, 2),
    ]);
  };

  const toggleReviewColumn = (column: AudioReviewColumn) => {
    if (column === "productName") return;
    if (!isAdmin && (column === "contentType" || column === "employee")) return;

    setVisibleReviewColumns((current) => {
      if (current.includes(column)) {
        return current.filter((item) => item !== column);
      }
      if (current.length >= 6) return current;
      return [...current, column];
    });
  };

  const reviewColumnOptions = useMemo(() => {
    return AUDIO_REVIEW_COLUMNS.filter((item) => {
      if (item.key === "productName") return false; // Always visible; never toggleable.
      if (!isAdmin && (item.key === "contentType" || item.key === "employee")) {
        return false;
      }
      return true;
    });
  }, [isAdmin]);

  // Product name is fixed. Four other columns are checked by default.
  // Users may toggle them and select up to six review columns (seven total).
  const audioTableColumns: AudioTableColumn[] = useMemo(
    () => ["productName", ...visibleReviewColumns],
    [visibleReviewColumns]
  );

/* Theme */
  const theme = {
    card: darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]" : "border-[#E6DCC6] bg-white text-[#4A4A4A]",
    toolbar: darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white",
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
    secondaryButton: darkMode ? "border-[#4A443B] text-[#E6E0D3] hover:bg-[#383229]" : "border-[#E6DCC6] text-[#766F63] hover:bg-[#FFF9EA]",
    cover: darkMode ? "bg-linear-to-br from-[#383025] to-[#29251F]" : "bg-linear-to-br from-[#FFF1D1] to-[#F6E7C8]",
  };

  const hasActiveFilters = Boolean(search || dateFrom || dateTo) || Object.values(columnSearch).some(Boolean);

  return (
    <section dir="rtl" className={`mt-4 flex min-h-[60vh] w-full min-w-0 flex-col overflow-hidden rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] shadow-none" : "border-[#E6DCC6] bg-white text-[#4A4A4A]"}`}>
      {/* TOOLBAR */}
      {isPageLoading ? (
        <AudioToolbarSkeleton isViewer={isViewer} isEmployee={isEmployee} />
      ) : (
        <AudioToolbar
          darkMode={darkMode} theme={theme} isViewer={isViewer} isEmployee={isEmployee} total={total}
          search={search} dateFrom={dateFrom} dateTo={dateTo} activeFilter={activeFilter}
          clearFilters={hasActiveFilters}
          onSearchChange={onSearchChange} onDateFromChange={onDateFromChange}
          onDateToChange={onDateToChange} onAllAudios={onAllAudios}
          onMyAudios={onMyAudios} onAddAudio={onAddAudio}
          canArchive={canArchive} selectedCount={selectedCodes.length}
          isArchiving={isArchiving} onArchiveSelected={handleArchiveSelected}
          showColumnMenu={showColumnMenu} setShowColumnMenu={setShowColumnMenu}
          reviewType={reviewType} onReviewTypeChange={handleReviewTypeChange}
          visibleReviewColumns={visibleReviewColumns}
          toggleReviewColumn={toggleReviewColumn}
          reviewColumnOptions={reviewColumnOptions} onClear={onClear}
        />
      )}

      {/* VIEWER GRID */}
      {isViewer ? (
        isFetching ? <AudioMobileSkeleton /> : (
          <ViewerAudioGrid
            audios={audios}
            onOpenPreview={setSelectedAudio}
            darkMode={darkMode}
            theme={theme}
          />
        )
      ) : (
        <>
          {/* DESKTOP TABLE */}
          <div className="hidden w-full min-h-0 flex-1 flex-col overflow-x-auto lg:flex">
            <table className="w-full min-w-212.5 border-collapse">
              <thead>
                {isPageLoading ? <AudioTableHeaderSkeleton columns={audioTableColumns} isEmployee={isEmployee} /> : (
                  <>
                    <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFF6E0]"}`}>
                      {audioTableColumns.map((column) => {
                        const config = AUDIO_REVIEW_COLUMNS.find((item) => item.key === column)!;
                        // Every review column maps to a server-supported Prisma sort field.
                        // Sorting is performed by the API before pagination (never locally).
                        const serverSortColumns: Record<AudioTableColumn, SortColumn> = {
                          productName: "ItemName",
                          item: "Item",
                          itemType: "ItemType",
                          sector: "Sector",
                          event: "Event",
                          eventType: "EventType",
                          speaker: "Speaker",
                          sermon: "Sermon",
                          production1: "ProdEntity1",
                          production2: "ProdEntity2",
                          productionLine: "ProdLine",
                          contentType: "ContentType",
                          content1: "Content1",
                          channel: "Channel",
                          remarks: "Remarks",
                          itemSerial: "ItemSerialization",
                          employee: "Employee",
                          date: "TDate",
                          youtubeLink: "YouTubeLink",
                          facebookLink: "FaceBookLink",
                          instagramLink: "InstagramLink",
                          soundcloudLink: "SoundCloudLink",
                          contentWriter: "ContentWriter",
                        };
                        const serverSortColumn = serverSortColumns[column];

                        return (
                          <th key={column} className="px-5 py-3 text-right">
                            {serverSortColumn ? (
                              <TableHeader
                                title={config.label}
                                sortColumn={serverSortColumn}
                                currentSortColumn={sortBy}
                                sortDirection={sortOrder}
                                onSort={onSort}
                              />
                            ) : (
                              <span className={`text-[12px] font-semibold ${theme.heading}`}>
                                {config.label}
                              </span>
                            )}
                          </th>
                        );
                      })}
                    </tr>
                    {/* Every visible column has its own server-side search cell.
                        Search values are debounced in AudiosPage and sent to the API. */}
                    {!isEmployee && (
                      <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
                        {audioTableColumns.map((column) => (
                          <th key={column} className="min-w-36 px-3 py-2">
                            <SearchHeading
                              value={columnSearch[column] ?? ""}
                              onChange={(value: string) =>
                                onColumnSearchChange(column, value)
                              }
                              placeholder={`بحث ${AUDIO_REVIEW_COLUMNS.find((item) => item.key === column)?.label ?? ""}...`}
                              theme={theme}
                            />
                          </th>
                        ))}
                      </tr>
                    )}
                  </>
                )}
              </thead>
              {isFetching ? <AudioTableSkeleton columnCount={audioTableColumns.length} /> : audios.length ? (
                <tbody>
                  {audios.map((audio) => (
                    <AudioRow
                      key={audio.Code}
                      audio={audio}
                      columns={audioTableColumns}
                      onView={onView}
                      onOpenPreview={setSelectedAudio}
                      canArchive={canArchive}
                      isSelected={selectedCodes.includes(audio.Code)}
                      onToggleSelected={() => toggleSelectedCode(audio.Code)}
                    />
                  ))}
                </tbody>
              ) : null}
            </table>
            {!isFetching && audios.length === 0 && <EmptyState darkMode={darkMode} message="لا توجد ملفات صوتية مطابقة للبحث" />}
          </div>

          {/* MOBILE / TABLET */}
          <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
            {isFetching ? <AudioMobileSkeleton /> : (
              <>
                {audios.map((audio) => (
                  <AudioMobileCard key={audio.Code} audio={audio} onView={onView}
                    theme={theme} darkMode={darkMode} canArchive={canArchive}
                    isSelected={selectedCodes.includes(audio.Code)}
                    onToggleSelected={() => toggleSelectedCode(audio.Code)} />
                ))}
                {audios.length === 0 && <EmptyState darkMode={darkMode} message="لا توجد ملفات صوتية مطابقة للبحث" />}
              </>
            )}
          </div>
        </>
      )}

      <ViewerAudioModal
        audio={selectedAudio}
        onClose={() => setSelectedAudio(null)}
        darkMode={darkMode}
      />

      {/* PAGINATION */}
      {total > 0 && (
        <Pagination page={page} totalPages={totalPages} total={total} limit={limit}
          hasNextPage={hasNextPage} hasPreviousPage={hasPreviousPage}
          onPageChange={onPageChange}/>
      )}
    </section>
  );
}

/* =========================================================
   TOOLBAR SKELETON
   ========================================================= */

function AudioToolbarSkeleton({ isViewer, isEmployee }: { isViewer: boolean; isEmployee: boolean }) {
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

/* =========================================================
   TABLE SKELETONS
   ========================================================= */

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

function AudioTableHeaderSkeleton({
  columns,
  isEmployee,
}: {
  columns: AudioTableColumn[];
  isEmployee: boolean;
}) {
  const darkMode = useSavedTheme();

  return (
    <>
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

      {!isEmployee && (
        <tr className={`border-b ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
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

function AudioTableSkeleton({ columnCount }: { columnCount: number }) {
  const darkMode = useSavedTheme();
  return (
    <tbody aria-label="جاري تحميل الملفات الصوتية">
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

// function AudioMobileSkeleton() {
//   const darkMode = useSavedTheme();
//   const bg = darkMode ? "bg-[#48423A]" : "bg-[#EEE7D9]";
//   return <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => (
//     <div key={i} className={`space-y-3 rounded-2xl border p-4 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
//       <div className={`h-5 w-2/3 animate-pulse rounded ${bg}`} />
//       <div className={`h-4 w-full animate-pulse rounded ${bg}`} />
//       <div className={`h-4 w-4/5 animate-pulse rounded ${bg}`} />
//     </div>
//   ))}</div>;
// }



function AudioMobileSkeleton() {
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
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className={`overflow-hidden rounded-2xl border shadow-sm ${card}`}
        >
          {/* AUDIO COVER */}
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
   TOOLBAR
========================================================= */

function AudioToolbar({
  darkMode,
  theme,
  isViewer,
  isEmployee,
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
  canArchive,
  selectedCount,
  isArchiving,
  onArchiveSelected,
  showColumnMenu,
  setShowColumnMenu,
  reviewType,
  onReviewTypeChange,
  visibleReviewColumns,
  toggleReviewColumn,
  reviewColumnOptions,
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
          {/* GENERAL SEARCH: same permission condition as the table search row */}
          {!isEmployee && (
          <div className="relative w-61.25 max-[700px]:w-50 max-[600px]:w-full">
            <Search
              size={16}
              className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${theme.muted}`}
            />

            <input
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث باسم المنتج أو الملف..."
              className={`h-10 w-full rounded-lg border pr-9 pl-9 text-[12px] outline-none transition focus:ring-2 ${theme.input}`}
            />

            {search && (
              <ClearButton onClick={() => onSearchChange("")} />
            )}
          </div>
          )}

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

          {/* REVIEW / COLUMN SELECTION */}
          {!isViewer && (
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setShowColumnMenu((value: any) => !value)}
                aria-expanded={showColumnMenu}
                className={`${darkMode ? "border-[#4A443B] bg-[#3D3320] text-[#F7D75A] hover:bg-[#48423A]" : "border-[#E6DCC6] bg-[#FFF0C7] text-[#9A5B00] hover:border-[#B86E00] hover:bg-[#FFF0C7]"} flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition `}
              >
                <Columns3 size={15} />
                مراجعة الانتاج
                <ChevronDown size={14} className={`transition-transform ${showColumnMenu ? "rotate-180" : ""}`} />
              </button>

              {showColumnMenu && (
                <div className={`${darkMode ? "border-[#4A443B] bg-[#38332D]" : "border-[#E6DCC6] bg-[#FFFFFF]"} absolute right-0 top-12 z-40 max-h-100 w-64 overflow-y-auto rounded-xl border p-2 shadow-xl`}>
                  <p className={`${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"} px-2 pb-2 pt-1 text-[11px] font-bold `}>
                    اسم المنتج ثابت. يمكنك اختيار حتى 6 أعمدة إضافية (7 أعمدة إجمالاً).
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
                    اسم المنتج ثابت، ويمكن تحديد أو إلغاء تحديد باقي الأعمدة
                  </p>
                  {reviewColumnOptions.map((option: { key: AudioReviewColumn; label: string }) => {
                    const checked = visibleReviewColumns.includes(option.key);
                    const disabled = !checked && visibleReviewColumns.length >= 6;
                    return (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => toggleReviewColumn(option.key)}
                        disabled={disabled}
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

          {/* DATE FILTERS */}
          <DateFilter
            label="من تاريخ"
            value={dateFrom}
            onChange={onDateFromChange}
            theme={theme}
          />

          <DateFilter
            label="إلى تاريخ"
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

          {/* ARCHIVE / SUBMIT SELECTED AUDIOS */}
          {canArchive && (
            <button
              type="button"
              onClick={onArchiveSelected}
              disabled={selectedCount === 0 || isArchiving}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-emerald-600 px-4 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Archive size={15} />
              {isArchiving ? "جاري الأرشفة..." : `أرشفة (${selectedCount})`}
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
              إضافة منتج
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
  onOpenPreview,
  darkMode,
  theme,
}: {
  audios: AudioItem[];
  onOpenPreview: (audio: AudioItem) => void;
  darkMode: boolean;
  theme: any;
}) {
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
          onClick={() => onOpenPreview(audio)}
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
   SEARCH HEADING
========================================================= */

function SearchHeading({
  value,
  onChange,
  placeholder,
  theme,
}: any) {
  // The caller already renders the <th>; this component must only render its content.
  return (
    <SearchInput
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      theme={theme}
    />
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
  audio, columns, onView, onOpenPreview, canArchive, isSelected, onToggleSelected,
}: {
  audio: AudioItem;
  columns: AudioTableColumn[];
  canArchive: boolean;
  isSelected: boolean;
  onToggleSelected: () => void;
  onView: (audio: AudioItem) => void;
  onOpenPreview: (audio: AudioItem) => void;
}) {
  const darkMode = useSavedTheme();
  const cellTheme = { heading: darkMode ? "text-[#FAF6EC]" : "text-[#363636]" };

  return (
    <tr
      onClick={() => onView(audio)}
      className={`border-b cursor-pointer transition ${
        darkMode ? "border-[#4A443B] hover:bg-[#383229]" : "border-[#E6DCC6] hover:bg-[#FFF9EA]"
      }`}
      title="اضغط لفتح تفاصيل الأوديو"
    >
      {columns.map((column) => {
        const url = getColumnUrl(audio, column);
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
                  aria-label={`تحديد ${getAudioName(audio)} للأرشفة`}
                  className="h-4 w-4 shrink-0 cursor-pointer accent-[#C77A00]"
                />
              )}
              <AudioIcon darkMode={darkMode} size={40} />
              <span className={`block min-w-0 flex-1 truncate text-[14px] font-bold ${cellTheme.heading}`} title={getAudioName(audio)}>
                {getAudioName(audio)}
              </span>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onOpenPreview(audio);
                }}
                title="معاينة الصوت"
                aria-label={`تشغيل ${getAudioName(audio)}`}
                disabled={!audio.FileName}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition disabled:cursor-not-allowed disabled:opacity-35 ${
                  darkMode
                    ? "text-[#F7B83E] hover:bg-[#3D3320] hover:text-[#F7D75A]"
                    : "text-[#C77A00] hover:bg-[#FFF0C7] hover:text-[#9A5B00]"
                }`}
              >
                <PlayCircle size={21} strokeWidth={1.8} />
              </button>
            </div>
          );
        } else if (column === "date") {
          content = (
            <div className={`flex min-w-0 items-center gap-2 text-[14px] ${cellTheme.heading}`}>
              <CalendarDays size={14} className="shrink-0" />
              <span className="min-w-0 truncate">{getDate(audio)}</span>
            </div>
          );
        } else if (url) {
          content = (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className={`block max-w-56 truncate text-[12px] underline underline-offset-2 ${
                darkMode ? "text-[#F7D75A] hover:text-[#FFC95C]" : "text-[#9A5B00] hover:text-[#C77A00]"
              }`}
              title={url}
            >
              فتح الرابط
            </a>
          );
        } else {
          content = (
            <InfoCell
              icon={<Folder size={15} />}
              value={getAudioReviewColumnValue(audio, column)}
              theme={cellTheme}
            />
          );
        }

        return <td key={column} className="max-w-0 px-5 py-4">{content}</td>;
      })}
    </tr>
  );
}


/* =========================================================
   TABLE HEADER - MATCHES VIDEOS CARD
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
      className={`${darkMode ? "text-[#F7D75A]" : "hover:text-[#9A5B00]"} flex w-full items-center justify-between gap-2 text-right transition`}
    >
      <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#5E5A52]"} text-[12px] font-semibold`}>
        {title}
      </span>
      {!active && (
        <span className={`${darkMode ? "text-[#8F887A]" : "text-[#766F63]"} text-[15px]`}>
          ↕
        </span>
      )}
      {active && sortDirection === "asc" && (
        <ArrowUp size={14} className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} />
      )}
      {active && sortDirection === "desc" && (
        <ArrowDown size={14} className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} />
      )}
    </button>
  );
}

/* =========================================================
   AUDIO PREVIEW MODAL
   ========================================================= */

// function ViewerAudioModal({
//   audio,
//   onClose,
//   darkMode,
// }: {
//   audio: AudioItem | null;
//   onClose: () => void;
//   darkMode: boolean;
// }) {
//   const [audioUrl, setAudioUrl] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let cancelled = false;
//     let objectUrl = "";

//     const loadAudio = async () => {
//       if (!audio) return;

//       if (!audio.FileName) {
//         setError("لا يوجد ملف صوتي مرتبط بهذا المنتج.");
//         return;
//       }

//       setLoading(true);
//       setError("");
//       setAudioUrl("");

//       try {
//         const token = localStorage.getItem("userToken");
//         if (!token) {
//           throw new Error("يرجى تسجيل الدخول أولاً.");
//         }

//         const response = await fetch(
//           `${process.env.NEXT_PUBLIC_API_URL}/api/audios/${audio.Code}/download`,
//           {
//             method: "GET",
//             headers: {
//               Authorization: `Bearer ${token}`,
//               "ngrok-skip-browser-warning": "true",
//             },
//           }
//         );

//         if (!response.ok) {
//           throw new Error(`تعذر تحميل معاينة الصوت (${response.status}).`);
//         }

//         const blob = await response.blob();
//         if (cancelled) return;

//         objectUrl = URL.createObjectURL(blob);
//         setAudioUrl(objectUrl);
//       } catch (err) {
//         if (!cancelled) {
//           setError(err instanceof Error ? err.message : "حدث خطأ أثناء تحميل الصوت.");
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     void loadAudio();

//     return () => {
//       cancelled = true;
//       if (objectUrl) URL.revokeObjectURL(objectUrl);
//     };
//   }, [audio]);

//   if (!audio) return null;

//   return (
//     <div
//       className="fixed inset-0 z-10000 flex items-center justify-center bg-black/60 p-4"
//       onMouseDown={(event) => {
//         if (event.target === event.currentTarget) onClose();
//       }}
//     >
//       <div
//         dir="rtl"
//         role="dialog"
//         aria-modal="true"
//         aria-label="معاينة الملف الصوتي"
//         className={`w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl ${
//           darkMode
//             ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
//             : "border-[#E6DCC6] bg-white text-[#363636]"
//         }`}
//       >
//         <div className={`flex items-center justify-between border-b px-5 py-4 ${
//           darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
//         }`}>
//           <div className="flex min-w-0 items-center gap-3">
//             <AudioIcon darkMode={darkMode} size={40} />
//             <div className="min-w-0">
//               <h3 className="truncate text-sm font-bold">{getAudioName(audio)}</h3>
//               <p className={`mt-1 text-xs ${darkMode ? "text-[#A69D8F]" : "text-[#766F63]"}`}>
//                 معاينة الملف الصوتي
//               </p>
//             </div>
//           </div>
//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="إغلاق"
//             className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
//               darkMode ? "hover:bg-[#383229]" : "hover:bg-[#FFF6E0]"
//             }`}
//           >
//             <X size={18} />
//           </button>
//         </div>

//         <div className="p-5">
//           {loading ? (
//             <p className="py-5 text-center text-sm">جارٍ تحميل الملف الصوتي...</p>
//           ) : error ? (
//             <p className="py-5 text-center text-sm text-red-500">{error}</p>
//           ) : audioUrl ? (
//             <div className="space-y-4">
//               <audio controls autoPlay src={audioUrl} className="w-full">
//                 متصفحك لا يدعم تشغيل الملف الصوتي.
//               </audio>

//               <a
//                 href={audioUrl}
//                 download={(() => {
//                   const audioData = audio as AudioItem & {
//                     DisplayedName?: string | null;
//                   };
//                   const storedName = audio.FileName || "";
//                   const extension = storedName.includes(".")
//                     ? storedName.slice(storedName.lastIndexOf("."))
//                     : "";
//                   const displayedName =
//                     audioData.DisplayedName?.trim() ||
//                     audio.ItemName?.trim() ||
//                     `audio-${audio.Code}`;
//                   return displayedName.toLowerCase().endsWith(extension.toLowerCase())
//                     ? displayedName
//                     : `${displayedName}${extension}`;
//                 })()}
//                 className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F7B83E] px-4 py-3 text-sm font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F]"
//               >
//                 <Download size={17} />
//                 تحميل الملف الصوتي
//               </a>
//             </div>
//           ) : null}
//         </div>
//       </div>
//     </div>
//   );
// }

function AudioMobileCard({
  audio, onView, theme, darkMode, canArchive, isSelected, onToggleSelected,
}: {
  audio: AudioItem;
  onView: (audio: AudioItem) => void;
  theme: any;
  darkMode: boolean;
  canArchive: boolean;
  isSelected: boolean;
  onToggleSelected: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onView(audio)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onView(audio);
        }
      }}
      title="اضغط لفتح تفاصيل الأوديو"
      className={`w-full min-w-0 cursor-pointer rounded-2xl border p-4 text-right shadow-sm transition hover:border-[#F7B83E] focus:outline-none focus:ring-2 focus:ring-[#F7B83E] max-[480px]:p-3 ${theme.card}`}
    >
      <div className={`flex min-w-0 items-center gap-3 ${theme.border}`}>
        {canArchive && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggleSelected}
            onClick={(event) => event.stopPropagation()}
            aria-label={`تحديد ${getAudioName(audio)} للأرشفة`}
            className="h-4 w-4 shrink-0 cursor-pointer accent-[#C77A00]"
          />
        )}
        <span className={`flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full px-2 text-[10px] font-semibold ${
          darkMode ? "bg-[#3B352C] text-[#BDB3A2]" : "bg-[#F5F1E8] text-[#766F63]"
        }`}>
          {audio.Code}
        </span>
        <AudioIcon darkMode={darkMode} size={40} />
        <div className="min-w-0 flex-1">
          <div className={`w-full truncate text-right text-[14px] font-bold ${theme.heading}`} title={getAudioName(audio)}>
            {getAudioName(audio)}
          </div>
          <div className={`mt-1 text-[10px] ${theme.muted}`}>ملف صوتي</div>
        </div>
      </div>
    </div>
  );
}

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
    <div className={`flex min-w-0 items-center gap-2 text-[14px] ${theme.heading}`}>
      <span className="shrink-0">{icon}</span>

      <span className="min-w-0 truncate" title={value}>
        {value}
      </span>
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
        {" "}ملف صوتي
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







