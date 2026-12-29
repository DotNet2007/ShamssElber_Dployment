// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useRef } from "react";
// import Link from "next/link";
// import {
//   Home,
//   ChevronLeft,
//   ChevronDown,
//   Video,
//   Calendar,
//   Folder,
//   Layers,
//   Camera,
//   Plus,
//   Trash2,
//   UploadCloud,
//   FileVideo,
//   RefreshCw,
//   Save,
//   X,
//   Clapperboard,
//   Grid2X2,
//   Rows3,
//   Grid3X3,
// } from "lucide-react";

// import { useSavedTheme } from "@/app/components/Layout/navbar";
// import { useAddBts } from "@/app/hooks/useAddBTS";
// import { getArabicDayName } from "@/app/helpers/getArabicDayName";

// function formatFileSize(bytes: number) {
//   if (!Number.isFinite(bytes) || bytes <= 0) return "0 MB";
//   const mb = bytes / (1024 * 1024);
//   return mb < 1024 ? `${mb.toFixed(2)} MB` : `${(mb / 1024).toFixed(2)} GB`;
// }

// function getSubmittedVideoLabel(entry: any): string {
//   return (
//     entry?.ItemName ??
//     entry?.Item?.DescA ??
//     entry?.Item?.ItemName ??
//     entry?.DescA ??
//     entry?.Title ??
//     entry?.Name ??
//     `فيديو رقم ${entry?.Code ?? ""}`
//   );
// }

// function FormGroup({
//   label,
//   children,
//   required = false,
// }: {
//   label: string;
//   children: React.ReactNode;
//   required?: boolean;
// }) {
//   return (
//     <div className="flex flex-col gap-1.75">
//       <label className="text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3]">
//         {label}
//         {required && (
//           <span
//             className="mr-1 text-[14px] font-bold text-red-500"
//             aria-label="حقل مطلوب"
//           >
//             *
//           </span>
//         )}
//       </label>
//       {children}
//     </div>
//   );
// }

// function InputWrapper({
//   icon,
//   children,
// }: {
//   icon: React.ReactNode;
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="group relative w-full">
//       <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center text-[#8F887A] group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0]">
//         {icon}
//       </span>
//       {children}
//     </div>
//   );
// }

// function SelectWrapper({
//   icon,
//   children,
//   onAdd,
//   isAdmin,
//   disabled = false,
// }: {
//   icon: React.ReactNode;
//   children: React.ReactNode;
//   onAdd?: () => void;
//   isAdmin: boolean;
//   disabled?: boolean;
// }) {
//   return (
//     <div className="flex w-full items-center gap-2">
//       <div className="group relative min-w-0 flex-1">
//         <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 text-[#8F887A]">
//           {icon}
//         </span>
//         <span className="pointer-events-none absolute left-3 top-1/2 z-10 flex -translate-y-1/2 text-[#766F63] dark:text-[#B8B0A0]">
//           <ChevronDown size={16} />
//         </span>
//         {children}
//       </div>
//       {isAdmin && onAdd && (
//         <button
//           type="button"
//           onClick={onAdd}
//           disabled={disabled}
//           title="إضافة"
//           aria-label="إضافة"
//           className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E6DCC6] bg-white text-[#766F63] transition-all duration-200 hover:border-[#F7B83E] hover:bg-[#FFF6E0] hover:text-[#F7B83E] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#B8B0A0] dark:hover:border-[#F7B83E] dark:hover:bg-[#26231F] dark:hover:text-[#F7B83E]"
//         >
//           <Plus size={18} />
//         </button>
//       )}
//     </div>
//   );
// }

// const inputClass = `
//   h-11
//   w-full
//   rounded-lg
//   border
//   border-[#E6DCC6] dark:border-[#4A443B]
//   bg-[#FFFFFF] dark:bg-[#26231F]
//   pr-[42px]
//   pl-3
//   text-xs
//   font-medium
//   text-[#363636] dark:text-[#FAF6EC]
//   outline-none
//   transition-colors duration-200
//   placeholder:text-[#8F887A] dark:placeholder:text-[#B8B0A0]
//   focus:border-[#B86E00] dark:focus:border-[#B86E00]
//   focus:bg-white dark:focus:bg-[#26231F]
// `;

// const selectClass = `${inputClass} appearance-none cursor-pointer pl-[38px]`;

// export default function AddBtsPage() {
//   const darkMode = useSavedTheme();

//   const {
//     authLoading,
//     isAuthenticated,
//     isAdmin,

//     date,
//     setDate,
//     dateInputRef,
//     openDatePicker,
//     nextInputRef,
//     focusNextInput,

//     itemTypeCode,
//     setItemTypeCode,
//     itemNameCode,
//     setItemNameCode,
//     itemCoverageCode,
//     setItemCoverageCode,
//     itemCoverages,
//     itemCoveragesLoading,
//     remarks,
//     setRemarks,

//     cameras,
//     camerasLoading,
//     itemTypes,
//     itemTypesLoading,
//     items,
//     itemsLoading,

//     cameraSlots,
//     addCameraSlot,
//     removeCameraSlot,
//     updateCameraSlot,
//     addFilesToSlot,
//     removeFileFromSlot,

//     formLayout,
//     changeFormLayout,

//     isAddModalOpen,
//     newValue,
//     setNewValue,
//     isAddingLookup,
//     openAddModal,
//     closeAddModal,
//     getAddModalTitle,
//     handleAddItem,

//     totalFiles,
//     uploadProgress,
//     uploadPhase,
//     isSaving,
//     error,

//     handleRefresh,
//     handleSave,
//   } = useAddBts();

//   const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

//   if (authLoading) {
//     return (
//       <main
//         dir="rtl"
//         className={`min-h-screen p-6 ${
//           darkMode
//             ? "dark bg-[#1F1D1A] text-[#FAF6EC]"
//             : "bg-[#FFFDF8] text-[#363636]"
//         }`}
//       >
//         <div className="mx-auto max-w-6xl animate-pulse space-y-5">
//           <div className="h-8 w-48 rounded bg-current/10" />
//           <div className="h-64 rounded-xl bg-current/5" />
//           <div className="h-64 rounded-xl bg-current/5" />
//         </div>
//       </main>
//     );
//   }

//   if (!isAuthenticated) return null;

//   const gridClass =
//     formLayout === "grid3"
//       ? "grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1"
//       : formLayout === "grid2"
//         ? "grid-cols-2 max-[600px]:grid-cols-1"
//         : "grid-cols-1";

//   return (
//     <main
//       dir="rtl"
//       className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`}
//     >
//       <div className="mb-6.25 flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
//         <nav
//           aria-label="مسار التنقل"
//           className="flex flex-wrap items-center gap-2 text-sm"
//         >
//           <Link
//             href="/"
//             className={`flex items-center gap-1.5 transition-colors ${darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-[#5E5A52] hover:text-[#9A5B00]"}`}          >
//             <Home size={15} />
//             الرئيسية
//           </Link>
//           <ChevronLeft size={15} />
//           <Link href="/bts" className={`flex items-center gap-1.5 font-semibold ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
//             <Clapperboard size={15} />
//             كواليس التصوير
//           </Link>
//           <ChevronLeft size={15} />
//           <span className={`flex items-center gap-1.5 font-semibold ${darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]"}`}>
//             <Plus size={15} />
//             إضافة BTS
//           </span>
//         </nav>

//         <div className="flex items-center gap-2.5 max-[600px]:w-full">
//           <button
//             type="button"
//             onClick={handleRefresh}
//             disabled={isSaving}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#9A5B00] dark:hover:text-[#F7B83E] disabled:opacity-50"
//           >
//             <RefreshCw size={15} />
//             تحديث
//           </button>
//           <button
//             type="button"
//             onClick={() => void handleSave()}
//             disabled={isSaving}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {isSaving ? (
//               <RefreshCw size={16} className="animate-spin" />
//             ) : (
//               <Save size={16} />
//             )}
//             {isSaving ? "جاري الحفظ..." : "حفظ المنتج"}
//           </button>
//         </div>
//       </div>

//       {error && (
//         <div
//           role="alert"
//           className="mb-5 flex items-start gap-2 rounded-[9px] border border-red-200 bg-red-50 px-4 py-3 text-xs leading-7 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
//         >
//           <X size={16} className="mt-1 shrink-0" />
//           {error}
//         </div>
//       )}

//       {isSaving && (
//         <section className="mb-5 rounded-[14px] border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25]">
//           <div className="mb-3 flex items-center justify-between">
//             <div className="flex items-center gap-2 text-sm font-semibold">
//               {uploadPhase === "uploading" ? (
//                 <UploadCloud size={19} className="text-[#F7B83E]" />
//               ) : (
//                 <RefreshCw size={19} className="animate-spin text-[#F7B83E]" />
//               )}
//               {uploadPhase === "creating"
//                 ? "جاري إنشاء مسودة BTS..."
//                 : "جاري رفع فيديوهات الكاميرات..."}
//             </div>
//             <span className="text-sm font-bold text-[#F7B83E]">
//               {uploadProgress}%
//             </span>
//           </div>
//           <div className="h-2.5 overflow-hidden rounded-full bg-[#F0E8D6] dark:bg-[#38332D]">
//             <div
//               className="h-full rounded-full bg-[#F7B83E] transition-[width]"
//               style={{ width: `${uploadProgress}%` }}
//             />
//           </div>
//           <p className="mt-3 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//             {totalFiles} ملف فيديو سيتم رفعه إلى مجموعة التخزين VIDEOS.
//           </p>
//         </section>
//       )}

//       <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] bg-white shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25]">
//         <div className="flex items-center justify-between border-b border-[#E6DCC6] px-6 py-5 dark:border-[#4A443B]">
//           <div className="flex items-center gap-3">
//             <span className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F]">
//               <Video size={20} />
//             </span>
//             <div>
//               <h2 className="text-[15px] font-bold">بيانات المنتج</h2>
//               <p className="mt-0.5 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                 المعلومات الأساسية لتسجيل كواليس التصوير
//               </p>
//             </div>
//           </div>

//           <div className="hidden shrink-0 items-center gap-1 md:flex">
//             <button
//               type="button"
//               onClick={() => changeFormLayout("grid3")}
//               title="ثلاثة أعمدة"
//               className={`rounded-md p-1.5 transition ${
//                 formLayout === "grid3"
//                   ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7B83E]"
//                   : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
//               }`}
//             >
//               <Grid3X3 size={17} />
//             </button>

//             <button
//               type="button"
//               onClick={() => changeFormLayout("grid2")}
//               title="عمودين"
//               className={`rounded-md p-1.5 transition ${
//                 formLayout === "grid2"
//                   ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7B83E]"
//                   : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
//               }`}
//             >
//               <Grid2X2 size={17} />
//             </button>

//             <button
//               type="button"
//               onClick={() => changeFormLayout("full")}
//               title="عرض كامل"
//               className={`rounded-md p-1.5 transition ${
//                 formLayout === "full"
//                   ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7B83E]"
//                   : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
//               }`}
//             >
//               <Rows3 size={17} />
//             </button>
//           </div>
//         </div>

//         <div className="p-6.25 max-[600px]:p-4">
//           <div className={`grid gap-5 ${gridClass}`}>

//             <FormGroup label="التاريخ" required>
//               <InputWrapper icon={<Calendar size={16} />}>
//                 <div
//                   className={`${inputClass} relative w-full cursor-pointer`}
//                   onClick={openDatePicker}
//                 >
//                   <div className="pointer-events-none flex h-full w-full items-center overflow-hidden whitespace-nowrap text-[13px] text-[#363636] dark:text-[#FAF6EC]">
//                     {getArabicDayName(date)}
//                   </div>

//                   <input
//                     ref={dateInputRef}
//                     type="date"
//                     value={date}
//                     onChange={(event) => {
//                       setDate(event.target.value);
//                       focusNextInput();
//                     }}
//                     className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
//                     tabIndex={-1}
//                     aria-label="تاريخ التصوير"
//                   />
//                 </div>
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="نوع المنتج" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Layers size={16} />}
//                 onAdd={() => openAddModal("productType")}
//                 disabled={isSaving}
//               >
//                 <select
//                   ref={nextInputRef}
//                   value={itemTypeCode}
//                   onChange={(event) => setItemTypeCode(event.target.value)}
//                   className={selectClass}
//                   disabled={itemTypesLoading || isSaving}
//                 >
//                   <option value="">
//                     {itemTypesLoading
//                       ? "جاري تحميل أنواع المنتجات..."
//                       : "اختر نوع المنتج"}
//                   </option>
//                   {itemTypes.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             <FormGroup label="اسم المنتج" required>
//               <SelectWrapper isAdmin={false} icon={<Folder size={16} />}>
//                 <select
//                   value={itemNameCode}
//                   onChange={(event) => setItemNameCode(event.target.value)}
//                   className={selectClass}
//                   disabled={itemsLoading || isSaving}
//                 >
//                   <option value="">
//                     {itemsLoading
//                       ? "جاري تحميل الفيديوهات المعتمدة..."
//                       : items.length
//                         ? "اختر المنتج"
//                         : "لا توجد فيديوهات معتمدة"}
//                   </option>
//                   {items.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {getSubmittedVideoLabel(entry)}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             <FormGroup label="تغطية المنتج" required>
//               <SelectWrapper isAdmin={true} icon={<Layers size={16} />}>
//                 <select
//                   value={itemCoverageCode}
//                   onChange={(event) => setItemCoverageCode(event.target.value)}
//                   className={selectClass}
//                   disabled={itemCoveragesLoading || isSaving}
//                 >
//                   <option value="">
//                     {itemCoveragesLoading
//                       ? "جاري تحميل أنواع التغطية..."
//                       : "اختر تغطية المنتج"}
//                   </option>
//                   {itemCoverages.map((coverage: any) => (
//                     <option key={coverage.Code} value={String(coverage.Code)}>
//                       {coverage.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             <div className="col-span-full">
//               <FormGroup label="ملاحظات">
//                 <textarea
//                   value={remarks}
//                   onChange={(event) => setRemarks(event.target.value)}
//                   maxLength={1000}
//                   rows={4}
//                   placeholder="اكتب أي ملاحظات إضافية..."
//                   className={`w-full resize-y rounded-[9px] border px-3 py-2.5 text-sm outline-none transition-colors ${
//                     darkMode
//                       ? "border-[#4A443B] bg-[#26231F] text-[#FAF6EC] placeholder:text-[#8F887A] focus:border-[#F7B83E]"
//                       : "border-[#E6DCC6] bg-white text-[#363636] placeholder:text-[#A39A8B] focus:border-[#F7B83E]"
//                   } disabled:cursor-not-allowed disabled:opacity-60`}
//                 />
//               </FormGroup>
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="mb-6 overflow-hidden rounded-[14px] border border-[#E6DCC6] bg-white shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25]">
//         <div className="flex items-center justify-between gap-3 border-b border-[#E6DCC6] px-6 py-5 dark:border-[#4A443B] max-[600px]:px-4">
//           <div className="flex items-center gap-3">
//             <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F]">
//               <Camera size={20} />
//             </span>
//             <div>
//               <h2 className="text-[15px] font-bold">الكاميرات والفيديوهات</h2>
//               <p className="mt-1 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                 أضف الكاميرات وارفع فيديو أو أكثر لكل كاميرا
//               </p>
//             </div>
//           </div>
//           <button
//             type="button"
//             onClick={addCameraSlot}
//             disabled={isSaving}
//             className="inline-flex h-9 shrink-0 items-center gap-2 rounded-[9px] border border-[#F7B83E]/50 bg-[#FFF6E0] px-3 text-xs font-bold text-[#9A5B00] disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#F7B83E]"
//           >
//             <Plus size={15} />
//             إضافة كاميرا
//           </button>
//         </div>

//         <div className="space-y-4 p-6 max-[600px]:p-4">
//           {cameraSlots.map((slot) => (
//             <article
//               key={slot.localId}
//               className="overflow-hidden rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] dark:border-[#4A443B] dark:bg-[#26231F]"
//             >
//               <div className="flex items-center justify-between gap-3 border-b border-[#E6DCC6] px-4 py-3 dark:border-[#4A443B]">
//                 <div className="flex items-center gap-2">
//                   <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0CC] text-[#A66B00] dark:bg-[#38332D] dark:text-[#F7B83E]">
//                     <Camera size={16} />
//                   </span>
//                   <div>
//                     <h3 className="text-sm font-bold">
//                       كاميرا {slot.slotNumber}
//                     </h3>
//                     <p className="text-[10px] text-[#766F63] dark:text-[#B8B0A0]">
//                       {slot.files.length} ملف فيديو
//                     </p>
//                   </div>
//                 </div>
//                 {cameraSlots.length > 1 && (
//                   <button
//                     type="button"
//                     onClick={() => removeCameraSlot(slot.localId)}
//                     disabled={isSaving}
//                     title="حذف الكاميرا"
//                     className="rounded-lg p-2 text-[#A66B00] hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
//                   >
//                     <Trash2 size={16} />
//                   </button>
//                 )}
//               </div>

//               <div className="space-y-4 p-4">
//                 <FormGroup label="اختيار الكاميرا" required>
//                   <InputWrapper icon={<Camera size={16} />}>
//                     <select
//                       value={slot.cameraId}
//                       onChange={(event) =>
//                         updateCameraSlot(slot.localId, event.target.value)
//                       }
//                       disabled={camerasLoading || isSaving}
//                       className={inputClass}
//                     >
//                       <option value="">
//                         {camerasLoading
//                           ? "جاري تحميل الكاميرات..."
//                           : "اختر الكاميرا"}
//                       </option>
//                       {cameras.map((camera: any) => (
//                         <option key={camera.Code} value={camera.Code}>
//                           {camera.DescA}
//                         </option>
//                       ))}
//                     </select>
//                   </InputWrapper>
//                 </FormGroup>

//                 <input
//                   ref={(element) => {
//                     fileInputRefs.current[slot.localId] = element;
//                   }}
//                   type="file"
//                   accept="video/mp4,video/quicktime,video/x-msvideo,video/x-matroska,video/webm,.m4v,.mpeg,.mpg"
//                   multiple
//                   className="hidden"
//                   disabled={isSaving}
//                   onChange={(event) => {
//                     if (event.target.files) {
//                       addFilesToSlot(slot.localId, event.target.files);
//                     }
//                     event.target.value = "";
//                   }}
//                 />

//                 <button
//                   type="button"
//                   onClick={() => fileInputRefs.current[slot.localId]?.click()}
//                   disabled={isSaving}
//                   className="flex min-h-32 w-full flex-col items-center justify-center rounded-[10px] border-2 border-dashed border-[#E6DCC6] bg-white px-4 py-5 text-center hover:border-[#F7B83E] hover:bg-[#FFF9EB] disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#2E2A25]"
//                 >
//                   <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#38332D]">
//                     <UploadCloud size={20} />
//                   </span>
//                   <span className="text-sm font-bold">
//                     اختر فيديوهات من جهازك
//                   </span>
//                   <span className="mt-1 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                     يمكنك تحديد عدة ملفات في نفس الوقت
//                   </span>
//                 </button>

//                 {slot.files.length > 0 && (
//                   <div className="space-y-2">
//                     <div className="flex items-center justify-between">
//                       <h4 className="text-xs font-bold">الملفات المحددة</h4>
//                       <span className="text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                         {slot.files.length} فيديو
//                       </span>
//                     </div>
//                     {slot.files.map((file, index) => (
//                       <div
//                         key={`${file.name}-${file.size}-${file.lastModified}`}
//                         className="flex min-w-0 items-center gap-3 rounded-[9px] border border-[#E6DCC6] bg-white p-3 dark:border-[#4A443B] dark:bg-[#2E2A25]"
//                       >
//                         <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF6E0] text-[#F7B83E]">
//                           <FileVideo size={18} />
//                         </span>
//                         <div className="min-w-0 flex-1">
//                           <p
//                             className="truncate text-xs font-semibold"
//                             title={file.name}
//                           >
//                             {file.name}
//                           </p>
//                           <p className="mt-1 text-[10px] text-[#766F63] dark:text-[#B8B0A0]">
//                             {formatFileSize(file.size)}
//                           </p>
//                         </div>
//                         <button
//                           type="button"
//                           onClick={() =>
//                             removeFileFromSlot(slot.localId, index)
//                           }
//                           disabled={isSaving}
//                           title="إزالة الملف"
//                           className="shrink-0 rounded-lg p-2 text-[#A69D8E] hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
//                         >
//                           <X size={16} />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>

//       {isAddModalOpen && (
//         <div
//           className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4"
//           role="presentation"
//           onMouseDown={(event) => {
//             if (event.target === event.currentTarget) closeAddModal();
//           }}
//         >
//           <section
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="add-lookup-title"
//             className="w-full max-w-md rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-2xl dark:border-[#4A443B] dark:bg-[#2E2A25]"
//           >
//             <div className="mb-4 flex items-center justify-between">
//               <h2 id="add-lookup-title" className="text-base font-bold">
//                 {getAddModalTitle()}
//               </h2>
//               <button
//                 type="button"
//                 onClick={closeAddModal}
//                 disabled={isAddingLookup}
//                 aria-label="إغلاق"
//                 className="rounded-lg p-2 text-[#766F63] hover:bg-[#FFF6E0] disabled:opacity-50 dark:text-[#B8B0A0]"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             <FormGroup label="الاسم" required>
//               <input
//                 autoFocus
//                 value={newValue}
//                 onChange={(event) => setNewValue(event.target.value)}
//                 onKeyDown={(event) => {
//                   if (event.key === "Enter") {
//                     event.preventDefault();
//                     void handleAddItem();
//                   }
//                 }}
//                 placeholder="اكتب اسم نوع المنتج"
//                 className="h-11 w-full rounded-lg border border-[#E6DCC6] bg-white px-3 text-sm outline-none focus:border-[#B86E00] dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC]"
//               />
//             </FormGroup>

//             <div className="mt-5 flex justify-end gap-2">
//               <button
//                 type="button"
//                 onClick={closeAddModal}
//                 disabled={isAddingLookup}
//                 className="h-10 rounded-lg border border-[#E6DCC6] px-4 text-xs font-semibold dark:border-[#4A443B]"
//               >
//                 إلغاء
//               </button>
//               <button
//                 type="button"
//                 onClick={() => void handleAddItem()}
//                 disabled={isAddingLookup || !newValue.trim()}
//                 className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#F7B83E] px-5 text-xs font-bold text-[#2B2B2B] disabled:opacity-50"
//               >
//                 {isAddingLookup && (
//                   <RefreshCw size={14} className="animate-spin" />
//                 )}
//                 إضافة
//               </button>
//             </div>
//           </section>
//         </div>
//       )}
//     </main>
//   );
// }




/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  Home,
  ChevronLeft,
  ChevronDown,
  Video,
  Calendar,
  Folder,
  Layers,
  Camera,
  Plus,
  Trash2,
  UploadCloud,
  FileVideo,
  RefreshCw,
  Save,
  X,
  Clapperboard,
  Grid2X2,
  Rows3,
  Grid3X3,
} from "lucide-react";

import { useSavedTheme } from "@/app/components/Layout/navbar";
import { useAddBts } from "@/app/hooks/useAddBTS";
import { getArabicDayName } from "@/app/helpers/getArabicDayName";

function formatFileSize(bytes: number) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 MB";
  const mb = bytes / (1024 * 1024);
  return mb < 1024 ? `${mb.toFixed(2)} MB` : `${(mb / 1024).toFixed(2)} GB`;
}

function getSubmittedVideoLabel(entry: any): string {
  return (
    entry?.ItemName ??
    entry?.Item?.DescA ??
    entry?.Item?.ItemName ??
    entry?.DescA ??
    entry?.Title ??
    entry?.Name ??
    `فيديو رقم ${entry?.Code ?? ""}`
  );
}

function FormGroup({
  label,
  children,
  required = false,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.75">
      <label className="text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3]">
        {label}
        {required && (
          <span
            className="mr-1 text-[14px] font-bold text-red-500"
            aria-label="حقل مطلوب"
          >
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

function InputWrapper({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative w-full">
      <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center text-[#8F887A] group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0]">
        {icon}
      </span>
      {children}
    </div>
  );
}

function SelectWrapper({
  icon,
  children,
  onAdd,
  isAdmin,
  disabled = false,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  onAdd?: () => void;
  isAdmin: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="flex w-full items-center gap-2">
      <div className="group relative min-w-0 flex-1">
        <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 text-[#8F887A]">
          {icon}
        </span>
        <span className="pointer-events-none absolute left-3 top-1/2 z-10 flex -translate-y-1/2 text-[#766F63] dark:text-[#B8B0A0]">
          <ChevronDown size={16} />
        </span>
        {children}
      </div>
      {isAdmin && onAdd && (
        <button
          type="button"
          onClick={onAdd}
          disabled={disabled}
          title="إضافة"
          aria-label="إضافة"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E6DCC6] bg-white text-[#766F63] transition-all duration-200 hover:border-[#F7B83E] hover:bg-[#FFF6E0] hover:text-[#F7B83E] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#B8B0A0] dark:hover:border-[#F7B83E] dark:hover:bg-[#26231F] dark:hover:text-[#F7B83E]"
        >
          <Plus size={18} />
        </button>
      )}
    </div>
  );
}

const inputClass = `
  h-11
  w-full
  rounded-lg
  border
  border-[#E6DCC6] dark:border-[#4A443B]
  bg-[#FFFFFF] dark:bg-[#26231F]
  pr-[42px]
  pl-3
  text-xs
  font-medium
  text-[#363636] dark:text-[#FAF6EC]
  outline-none
  transition-colors duration-200
  placeholder:text-[#8F887A] dark:placeholder:text-[#B8B0A0]
  focus:border-[#B86E00] dark:focus:border-[#B86E00]
  focus:bg-white dark:focus:bg-[#26231F]
`;

const selectClass = `${inputClass} appearance-none cursor-pointer pl-[38px]`;

export default function AddBtsPage() {
  const darkMode = useSavedTheme();

  const {
    authLoading,
    isAuthenticated,
    isAdmin,

    date,
    setDate,
    dateInputRef,
    openDatePicker,
    nextInputRef,
    focusNextInput,

    itemTypeCode,
    setItemTypeCode,
    itemNameCode,
    setItemNameCode,
    itemCoverageCode,
    setItemCoverageCode,
    itemCoverages,
    itemCoveragesLoading,
    remarks,
    setRemarks,

    cameras,
    camerasLoading,
    itemTypes,
    itemTypesLoading,
    items,
    itemsLoading,

    cameraSlots,
    addCameraSlot,
    removeCameraSlot,
    updateCameraSlot,
    addFilesToSlot,
    removeFileFromSlot,

    formLayout,
    changeFormLayout,

    isAddModalOpen,
    newValue,
    setNewValue,
    isAddingLookup,
    openAddModal,
    closeAddModal,
    getAddModalTitle,
    handleAddItem,

    totalFiles,
    uploadProgress,
    uploadPhase,
    isSaving,
    error,

    handleRefresh,
    handleSave,
  } = useAddBts();

  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  if (authLoading) {
    return (
      <main
        dir="rtl"
        className={`min-h-screen p-6 ${
          darkMode
            ? "dark bg-[#1F1D1A] text-[#FAF6EC]"
            : "bg-[#FFFDF8] text-[#363636]"
        }`}
      >
        <div className="mx-auto max-w-6xl animate-pulse space-y-5">
          <div className="h-8 w-48 rounded bg-current/10" />
          <div className="h-64 rounded-xl bg-current/5" />
          <div className="h-64 rounded-xl bg-current/5" />
        </div>
      </main>
    );
  }

  if (!isAuthenticated) return null;

  const gridClass =
    formLayout === "grid3"
      ? "grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1"
      : formLayout === "grid2"
        ? "grid-cols-2 max-[600px]:grid-cols-1"
        : "grid-cols-1";

  return (
    <main
      dir="rtl"
      className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`}
    >
      <div className="mb-6.25 flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
        <nav
          aria-label="مسار التنقل"
          className="flex flex-wrap items-center gap-2 text-sm"
        >
          <Link
            href="/"
            className={`flex items-center gap-1.5 transition-colors ${darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-[#5E5A52] hover:text-[#9A5B00]"}`}          >
            <Home size={15} />
            الرئيسية
          </Link>
          <ChevronLeft size={15} />
          <Link href="/bts" className={`flex items-center gap-1.5 font-semibold ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
            <Clapperboard size={15} />
            كواليس التصوير
          </Link>
          <ChevronLeft size={15} />
          <span className={`flex items-center gap-1.5 font-semibold ${darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]"}`}>
            <Plus size={15} />
            إضافة BTS
          </span>
        </nav>

        <div className="flex items-center gap-2.5 max-[600px]:w-full">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isSaving}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#9A5B00] dark:hover:text-[#F7B83E] disabled:opacity-50"
          >
            <RefreshCw size={15} />
            تحديث
          </button>
          <button
            type="button"
            onClick={() => void handleSave()}
            disabled={isSaving}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? (
              <RefreshCw size={16} className="animate-spin" />
            ) : (
              <Save size={16} />
            )}
            {isSaving ? "جاري الحفظ..." : "حفظ المنتج"}
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2 rounded-[9px] border border-red-200 bg-red-50 px-4 py-3 text-xs leading-7 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
        >
          <X size={16} className="mt-1 shrink-0" />
          {error}
        </div>
      )}

      {isSaving && (
        <section className="mb-5 rounded-[14px] border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25]">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold">
              {uploadPhase === "uploading" ? (
                <UploadCloud size={19} className="text-[#F7B83E]" />
              ) : (
                <RefreshCw size={19} className="animate-spin text-[#F7B83E]" />
              )}
              {uploadPhase === "creating"
                ? "جاري إنشاء مسودة BTS..."
                : "جاري رفع فيديوهات الكاميرات..."}
            </div>
            <span className="text-sm font-bold text-[#F7B83E]">
              {uploadProgress}%
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[#F0E8D6] dark:bg-[#38332D]">
            <div
              className="h-full rounded-full bg-[#F7B83E] transition-[width]"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          <p className="mt-3 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
            {totalFiles} ملف فيديو سيتم رفعه إلى مجموعة التخزين VIDEOS.
          </p>
        </section>
      )}

      <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] bg-white shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25]">
        <div className="flex items-center justify-between border-b border-[#E6DCC6] px-6 py-5 dark:border-[#4A443B]">
          <div className="flex items-center gap-3">
            <span className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F]">
              <Video size={20} />
            </span>
            <div>
              <h2 className="text-[15px] font-bold">بيانات المنتج</h2>
              <p className="mt-0.5 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
                المعلومات الأساسية لتسجيل كواليس التصوير
              </p>
            </div>
          </div>

          <div className="hidden shrink-0 items-center gap-1 md:flex">
            <button
              type="button"
              onClick={() => changeFormLayout("grid3")}
              title="ثلاثة أعمدة"
              className={`rounded-md p-1.5 transition ${
                formLayout === "grid3"
                  ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7B83E]"
                  : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
              }`}
            >
              <Grid3X3 size={17} />
            </button>

            <button
              type="button"
              onClick={() => changeFormLayout("grid2")}
              title="عمودين"
              className={`rounded-md p-1.5 transition ${
                formLayout === "grid2"
                  ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7B83E]"
                  : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
              }`}
            >
              <Grid2X2 size={17} />
            </button>

            <button
              type="button"
              onClick={() => changeFormLayout("full")}
              title="عرض كامل"
              className={`rounded-md p-1.5 transition ${
                formLayout === "full"
                  ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7B83E]"
                  : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
              }`}
            >
              <Rows3 size={17} />
            </button>
          </div>
        </div>

        <div className="p-6.25 max-[600px]:p-4">
          <div className={`grid gap-5 ${gridClass}`}>

            <FormGroup label="التاريخ" required>
              <InputWrapper icon={<Calendar size={16} />}>
                <div
                  className={`${inputClass} relative w-full cursor-pointer`}
                  onClick={openDatePicker}
                >
                  <div className="pointer-events-none flex h-full w-full items-center overflow-hidden whitespace-nowrap text-[13px] text-[#363636] dark:text-[#FAF6EC]">
                    {getArabicDayName(date)}
                  </div>

                  <input
                    ref={dateInputRef}
                    type="date"
                    value={date}
                    onChange={(event) => {
                      setDate(event.target.value);
                      focusNextInput();
                    }}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    tabIndex={-1}
                    aria-label="تاريخ التصوير"
                  />
                </div>
              </InputWrapper>
            </FormGroup>

            <FormGroup label="نوع المنتج" required>
              <SelectWrapper
                isAdmin={isAdmin}
                icon={<Layers size={16} />}
                onAdd={() => openAddModal("productType")}
                disabled={isSaving}
              >
                <select
                  ref={nextInputRef}
                  value={itemTypeCode}
                  onChange={(event) => setItemTypeCode(event.target.value)}
                  className={selectClass}
                  disabled={itemTypesLoading || isSaving}
                >
                  <option value="">
                    {itemTypesLoading
                      ? "جاري تحميل أنواع المنتجات..."
                      : "اختر نوع المنتج"}
                  </option>
                  {itemTypes.map((entry: any) => (
                    <option key={entry.Code} value={entry.Code}>
                      {entry.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            <FormGroup label="اسم المنتج" required>
              <SelectWrapper isAdmin={false} icon={<Folder size={16} />}>
                <select
                  value={itemNameCode}
                  onChange={(event) => setItemNameCode(event.target.value)}
                  className={selectClass}
                  disabled={itemsLoading || isSaving}
                >
                  <option value="">
                    {itemsLoading
                      ? "جاري تحميل الفيديوهات المعتمدة..."
                      : items.length
                        ? "اختر المنتج"
                        : "لا توجد فيديوهات معتمدة"}
                  </option>
                  {items.map((entry: any) => (
                    <option key={entry.Code} value={entry.Code}>
                      {getSubmittedVideoLabel(entry)}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            <FormGroup label="تغطية المنتج" required>
              <SelectWrapper isAdmin={true} icon={<Layers size={16} />}>
                <select
                  value={itemCoverageCode}
                  onChange={(event) => setItemCoverageCode(event.target.value)}
                  className={selectClass}
                  disabled={itemCoveragesLoading || isSaving}
                >
                  <option value="">
                    {itemCoveragesLoading
                      ? "جاري تحميل أنواع التغطية..."
                      : "اختر تغطية المنتج"}
                  </option>
                  {itemCoverages.map((coverage: any) => (
                    <option key={coverage.Code} value={String(coverage.Code)}>
                      {coverage.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            <div className="col-span-full">
              <FormGroup label="ملاحظات">
                <textarea
                  value={remarks}
                  onChange={(event) => setRemarks(event.target.value)}
                  maxLength={1000}
                  rows={4}
                  placeholder="اكتب أي ملاحظات إضافية..."
                  className={`w-full resize-y rounded-[9px] border px-3 py-2.5 text-sm outline-none transition-colors ${
                    darkMode
                      ? "border-[#4A443B] bg-[#26231F] text-[#FAF6EC] placeholder:text-[#8F887A] focus:border-[#F7B83E]"
                      : "border-[#E6DCC6] bg-white text-[#363636] placeholder:text-[#A39A8B] focus:border-[#F7B83E]"
                  } disabled:cursor-not-allowed disabled:opacity-60`}
                />
              </FormGroup>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-6 overflow-hidden rounded-[14px] border border-[#E6DCC6] bg-white shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25]">
        <div className="flex items-center justify-between gap-3 border-b border-[#E6DCC6] px-6 py-5 dark:border-[#4A443B] max-[600px]:px-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F]">
              <Camera size={20} />
            </span>
            <div>
              <h2 className="text-[15px] font-bold">الكاميرات والفيديوهات</h2>
              <p className="mt-1 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
                أضف الكاميرات وارفع فيديو أو أكثر لكل كاميرا
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={addCameraSlot}
            disabled={isSaving}
            className="inline-flex h-9 shrink-0 items-center gap-2 rounded-[9px] border border-[#F7B83E]/50 bg-[#FFF6E0] px-3 text-xs font-bold text-[#9A5B00] disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#F7B83E]"
          >
            <Plus size={15} />
            إضافة كاميرا
          </button>
        </div>

        <div className="space-y-4 p-6 max-[600px]:p-4">
          {cameraSlots.map((slot) => (
            <article
              key={slot.localId}
              className="overflow-hidden rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] dark:border-[#4A443B] dark:bg-[#26231F]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#E6DCC6] px-4 py-3 dark:border-[#4A443B]">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0CC] text-[#A66B00] dark:bg-[#38332D] dark:text-[#F7B83E]">
                    <Camera size={16} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold">
                      كاميرا {slot.slotNumber}
                    </h3>
                    <p className="text-[10px] text-[#766F63] dark:text-[#B8B0A0]">
                      {slot.files.length} ملف فيديو
                    </p>
                  </div>
                </div>
                {cameraSlots.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeCameraSlot(slot.localId)}
                    disabled={isSaving}
                    title="حذف الكاميرا"
                    className="rounded-lg p-2 text-[#A66B00] hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>

              <div className="space-y-4 p-4">
                <FormGroup label="اختيار الكاميرا" required>
                  <InputWrapper icon={<Camera size={16} />}>
                    <select
                      value={slot.cameraId}
                      onChange={(event) =>
                        updateCameraSlot(slot.localId, event.target.value)
                      }
                      disabled={camerasLoading || isSaving}
                      className={inputClass}
                    >
                      <option value="">
                        {camerasLoading
                          ? "جاري تحميل الكاميرات..."
                          : "اختر الكاميرا"}
                      </option>
                      {cameras.map((camera: any) => (
                        <option key={camera.Code} value={camera.Code}>
                          {camera.DescA}
                        </option>
                      ))}
                    </select>
                  </InputWrapper>
                </FormGroup>

                <input
                  ref={(element) => {
                    fileInputRefs.current[slot.localId] = element;
                  }}
                  type="file"
                  accept="video/mp4,video/quicktime,video/x-msvideo,video/x-matroska,video/webm,.m4v,.mpeg,.mpg"
                  multiple
                  className="hidden"
                  disabled={isSaving}
                  onChange={(event) => {
                    if (event.target.files) {
                      addFilesToSlot(slot.localId, event.target.files);
                    }
                    event.target.value = "";
                  }}
                />

                <button
                  type="button"
                  onClick={() => fileInputRefs.current[slot.localId]?.click()}
                  disabled={isSaving}
                  className="flex min-h-32 w-full flex-col items-center justify-center rounded-[10px] border-2 border-dashed border-[#E6DCC6] bg-white px-4 py-5 text-center hover:border-[#F7B83E] hover:bg-[#FFF9EB] disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#2E2A25]"
                >
                  <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#38332D]">
                    <UploadCloud size={20} />
                  </span>
                  <span className="text-sm font-bold">
                    اختر فيديوهات من جهازك
                  </span>
                  <span className="mt-1 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
                    يمكنك تحديد عدة ملفات في نفس الوقت
                  </span>
                </button>

                {slot.files.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold">الملفات المحددة</h4>
                      <span className="text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
                        {slot.files.length} فيديو
                      </span>
                    </div>
                    {slot.files.map((file, index) => (
                      <div
                        key={`${file.name}-${file.size}-${file.lastModified}`}
                        className="flex min-w-0 items-center gap-3 rounded-[9px] border border-[#E6DCC6] bg-white p-3 dark:border-[#4A443B] dark:bg-[#2E2A25]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF6E0] text-[#F7B83E]">
                          <FileVideo size={18} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p
                            className="truncate text-xs font-semibold"
                            title={file.name}
                          >
                            {file.name}
                          </p>
                          <p className="mt-1 text-[10px] text-[#766F63] dark:text-[#B8B0A0]">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            removeFileFromSlot(slot.localId, index)
                          }
                          disabled={isSaving}
                          title="إزالة الملف"
                          className="shrink-0 rounded-lg p-2 text-[#A69D8E] hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeAddModal();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-lookup-title"
            className="w-full max-w-md rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-2xl dark:border-[#4A443B] dark:bg-[#2E2A25]"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 id="add-lookup-title" className="text-base font-bold">
                {getAddModalTitle()}
              </h2>
              <button
                type="button"
                onClick={closeAddModal}
                disabled={isAddingLookup}
                aria-label="إغلاق"
                className="rounded-lg p-2 text-[#766F63] hover:bg-[#FFF6E0] disabled:opacity-50 dark:text-[#B8B0A0]"
              >
                <X size={18} />
              </button>
            </div>

            <FormGroup label="الاسم" required>
              <input
                autoFocus
                value={newValue}
                onChange={(event) => setNewValue(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    void handleAddItem();
                  }
                }}
                placeholder="اكتب اسم نوع المنتج"
                className="h-11 w-full rounded-lg border border-[#E6DCC6] bg-white px-3 text-sm outline-none focus:border-[#B86E00] dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC]"
              />
            </FormGroup>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={closeAddModal}
                disabled={isAddingLookup}
                className="h-10 rounded-lg border border-[#E6DCC6] px-4 text-xs font-semibold dark:border-[#4A443B]"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={() => void handleAddItem()}
                disabled={isAddingLookup || !newValue.trim()}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#F7B83E] px-5 text-xs font-bold text-[#2B2B2B] disabled:opacity-50"
              >
                {isAddingLookup && (
                  <RefreshCw size={14} className="animate-spin" />
                )}
                إضافة
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
