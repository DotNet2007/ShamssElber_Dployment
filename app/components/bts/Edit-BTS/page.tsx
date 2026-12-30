/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Home, ChevronLeft, Video, Calendar, Folder, Layers, Camera, Plus, Trash2, UploadCloud, FileVideo, RefreshCw, Save, X, Clapperboard, Grid2X2, Rows3, Grid3X3, Archive, } from "lucide-react";

import { useSavedTheme } from "@/app/components/Layout/navbar";
import { useEditBts } from "@/app/hooks/useEditBTS";
import { getArabicDayName } from "@/app/helpers/getArabicDayName";
import EditBtsSkeleton from "@/app/components/bts/EditBTS_Skeleton";
import { notFound } from "next/navigation";
import { formatFileSize, getExistingVideoLabel, getSubmittedVideoLabel } from "@/app/helpers/BTS";
import { FormGroup, inputClass, InputWrapper, selectClass, SelectWrapper } from "@/app/components/common/Forms";


export default function EditBtsPage() {
  const darkMode = useSavedTheme();

  const {
    authLoading,
    isAuthenticated,
    isAdmin,
    motivationalPhrase,
    isPhraseLoading,
    code,
    bts,
    isBtsLoading,
    isBtsError,
    isSubmitted,
    canEdit,
    isLocked,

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
    removeExistingVideo,
    isVideoMarkedForDeletion,
    totalExistingVideos,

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

    hasUnsavedChanges,
    showUnsavedModal,
    confirmNavigation,
    cancelNavigation,

    totalFiles,
    uploadProgress,
    uploadPhase,
    isSaving,
    isArchiving,
    isDeletingBts,
    error,

    requestNavigation,
    handleSave,
    handleArchive,
    handleDelete,
  } = useEditBts();

  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [draggingSlotId, setDraggingSlotId] = useState<string | null>(null);

  if (authLoading || isBtsLoading) {
    return <EditBtsSkeleton darkMode={darkMode} />;
  }

  if (!isAuthenticated) return null;

  if (!Number.isSafeInteger(code) || code <= 0 || isBtsError || !bts) {
    notFound();
  }

  const gridClass =
    formLayout === "grid3"
      ? "grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1"
      : formLayout === "grid2"
        ? "grid-cols-2 max-[600px]:grid-cols-1"
        : "grid-cols-1";

  const recordNumber = bts.Code ?? code;

  return (
    <main dir="rtl" className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`} >
      
      {/* ===== PAGE HEADING ===== */}
      <div className="mb-6.25 flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
        
        {/* ==== BREADCRUMB ==== */}
        <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-sm">
          <Link href="/" className={`flex items-center gap-1.5 transition-colors ${darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-[#5E5A52] hover:text-[#9A5B00]"}`}>
            <Home size={15} /> الرئيسية
          </Link>

          <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />
          
          <Link href="/bts" className={`flex items-center gap-1.5 font-semibold ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
            <Clapperboard size={15} /> كواليس التصوير
          </Link>

          <ChevronLeft size={15} />
          <span className={`flex items-center gap-1.5 font-semibold ${darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]"}`}>
            <Video size={15} /> تعديل BTS 
          </span>
        </nav>

        {/* ==== ACTION BUTTONS ==== */}
        <div className="flex items-center gap-2.5 max-[600px]:w-full">
          
          {/* Add New */}
          <button type="button" onClick={() => requestNavigation("/bts/add")} disabled={isSaving || isArchiving || isDeletingBts} className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E] disabled:cursor-not-allowed disabled:opacity-50" >
            <Plus size={16} /> جديد
          </button>

          {/* Delete Record */}
          {canEdit && (
            <button type="button" onClick={() => setShowDeleteConfirm(true)} disabled={isSaving || isArchiving || isDeletingBts} title="حذف سجل BTS بالكامل" className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#C62F2F]/30 bg-white px-4 text-xs font-semibold text-[#C62F2F] transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#FF7A7A]/30 dark:bg-[#2E2A25] dark:text-[#FF7A7A] dark:hover:bg-red-500/10" >
              {isDeletingBts ? <RefreshCw size={16} className="animate-spin" /> : <Trash2 size={16} />}
              {isDeletingBts ? "جاري الحذف..." : "حذف"}
            </button>
          )}

          {/* Save Changes: always visible, permission-aware */}
          <button type="button" onClick={() => void handleSave()} disabled={!canEdit || isSaving || isArchiving || isDeletingBts || !hasUnsavedChanges} title={!canEdit ? "لا تملك صلاحية تعديل هذا السجل" : undefined} className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] disabled:cursor-not-allowed disabled:opacity-50" >
            {isSaving ? <RefreshCw size={16} className="animate-spin" /> : <Save size={16} />}
            {isSaving ? "جاري الحفظ..." : "حفظ التعديلات"}
          </button>

          {/* Archive Record */}
          {canEdit && !isSubmitted && (
            <button type="button" onClick={() => void handleArchive()} disabled={isSaving || isArchiving || isDeletingBts || hasUnsavedChanges} title={hasUnsavedChanges ? "احفظ التعديلات أولاً قبل الأرشفة" : "أرشفة سجل BTS"} className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-emerald-600 px-4 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60" >
              {isArchiving ? <RefreshCw size={16} className="animate-spin" /> : <Archive size={16} />}
              {isArchiving ? "جاري الأرشفة..." : "أرشفة"}
            </button>
          )}

        </div>

      </div>

      {/* ==== ERROR ==== */}
      {error && (
        <div role="alert" className="mb-5 flex items-start gap-2 rounded-[9px] border border-red-200 bg-red-50 px-4 py-3 text-xs leading-7 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
           {error}
        </div>
      )}

      {/* ==== DEVICE VIDEOS UPLOADING PROGRESS ==== */}
      {isSaving && (
        <section className="mb-5 rounded-[14px] border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25]">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold">
              {uploadPhase === "uploading" ? <UploadCloud size={19} className="text-[#F7B83E]" /> : <RefreshCw size={19} className="animate-spin text-[#F7B83E]" />}
              {uploadPhase === "deleting" ? "جاري حذف الفيديوهات المحددة..." : uploadPhase === "updating" ? "جاري تحديث بيانات BTS..." : "جاري رفع فيديوهات الكاميرات..."}
            </div>
            <span className="text-sm font-bold text-[#F7B83E]">{uploadProgress}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[#F0E8D6] dark:bg-[#38332D]">
            <div className="h-full rounded-full bg-[#F7B83E] transition-[width]" style={{ width: `${uploadProgress}%` }} />
          </div>
          <p className="mt-3 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">{totalFiles} ملف جديد · {totalExistingVideos} فيديو موجود</p>
        </section>
      )}

      <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] bg-white shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25]">
        <div className="flex items-center justify-between border-b border-[#E6DCC6] px-6 py-5 dark:border-[#4A443B]">
          <div className="flex items-center gap-3">
            <span className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F]"><Video size={20} /></span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[15px] font-bold">بيانات المنتج</h2>
                {/* {String(bts.RecordStatus ?? "").toUpperCase() === "DRAFT" && (
                  <span className={` inline-flex items-center rounded-full border border-amber-200 mx-5 px-3 py-1 text-[11px] font-semibold text-amber-700 ${darkMode ? "bg-[#26231F]" : "bg-amber-50"}`} >
                    غير مؤرشفة
                  </span>
                )} */}
              </div>
              <p className="mt-0.5 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">تعديل المعلومات الأساسية لسجل كواليس التصوير</p>
            </div>
          </div>
          <div className="hidden shrink-0 items-center gap-1 md:flex">
            <button type="button" onClick={() => changeFormLayout("grid3")} title="ثلاثة أعمدة" disabled={isLocked} className={`rounded-md p-1.5 transition ${formLayout === "grid3" ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F]" : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"}`}><Grid3X3 size={17} /></button>
            <button type="button" onClick={() => changeFormLayout("grid2")} title="عمودين" disabled={isLocked} className={`rounded-md p-1.5 transition ${formLayout === "grid2" ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F]" : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"}`}><Grid2X2 size={17} /></button>
            <button type="button" onClick={() => changeFormLayout("full")} title="عرض كامل" disabled={isLocked} className={`rounded-md p-1.5 transition ${formLayout === "full" ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F]" : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"}`}><Rows3 size={17} /></button>
          </div>
        </div>


        {/* ==== INFORMATION BODY ==== */}
        <div className="p-6.25 max-[600px]:p-4">
          <div className={`grid gap-5 ${gridClass}`}>
            
            {/* DATE */}
            <FormGroup label="التاريخ" required>
              <InputWrapper icon={<Calendar size={16} />}>
                <div className={`${inputClass} relative w-full cursor-pointer`} onClick={() => !isLocked && openDatePicker()}>
                  <div className="pointer-events-none flex h-full w-full items-center overflow-hidden whitespace-nowrap text-[13px] text-[#363636] dark:text-[#FAF6EC]">{getArabicDayName(date)}</div>
                  <input ref={dateInputRef} type="date" value={date} onChange={(event) => { setDate(event.target.value); focusNextInput(); }} disabled={isLocked || isSaving} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" tabIndex={-1} aria-label="تاريخ التصوير" />
                </div>
              </InputWrapper>
            </FormGroup>

            {/* ITEM TYPE */}
            <FormGroup label="نوع المنتج" required>
              <SelectWrapper isAdmin={isAdmin && !isLocked} icon={<Layers size={16} />} onAdd={() => openAddModal("productType")} disabled={isSaving || isLocked}>
                <select ref={nextInputRef} value={itemTypeCode} onChange={(event) => setItemTypeCode(event.target.value)} className={selectClass} disabled={itemTypesLoading || isSaving || isLocked}>
                  <option value="">{itemTypesLoading ? "جاري تحميل أنواع المنتجات..." : "اختر نوع المنتج"}</option>
                  {itemTypes.map((entry: any) => <option key={entry.Code} value={entry.Code}>{entry.DescA}</option>)}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* ITEM NAME */}
            <FormGroup label="اسم المنتج" required>
              <SelectWrapper isAdmin={false} icon={<Folder size={16} />}>
                <select value={itemNameCode} onChange={(event) => setItemNameCode(event.target.value)} className={selectClass} disabled={itemsLoading || isSaving || isLocked}>
                  <option value="">{itemsLoading ? "جاري تحميل الفيديوهات المعتمدة..." : items.length ? "اختر المنتج" : "لا توجد فيديوهات معتمدة"}</option>
                  {items.map((entry: any) => <option key={entry.Code} value={entry.Code}>{getSubmittedVideoLabel(entry)}</option>)}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* ITEM COVERAGE */}
            <FormGroup label="تغطية المنتج" required>
              <SelectWrapper isAdmin={false} icon={<Layers size={16} />}>
                <select value={itemCoverageCode} onChange={(event) => setItemCoverageCode(event.target.value)} className={selectClass} disabled={itemCoveragesLoading || isSaving || isLocked}>
                  <option value="">{itemCoveragesLoading ? "جاري تحميل أنواع التغطية..." : "اختر تغطية المنتج"}</option>
                  {itemCoverages.map((coverage: any) => <option key={coverage.Code} value={String(coverage.Code)}>{coverage.DescA}</option>)}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* REMARKS */}
            <div className="col-span-full">
              <FormGroup label="ملاحظات">
                <textarea value={remarks} onChange={(event) => setRemarks(event.target.value)} maxLength={1000} rows={4} disabled={isLocked || isSaving} placeholder="اكتب أي ملاحظات إضافية..." className={`w-full resize-y rounded-[9px] border px-3 py-2.5 text-sm outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#FAF6EC] placeholder:text-[#8F887A] focus:border-[#F7B83E]" : "border-[#E6DCC6] bg-white text-[#363636] placeholder:text-[#A39A8B] focus:border-[#F7B83E]"}`} />
              </FormGroup>
            </div>

          </div>
        </div>
      </section>

      <section className="mb-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] bg-white shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25]">
        <div className="flex items-center justify-between gap-3 border-b border-[#E6DCC6] px-6 py-5 dark:border-[#4A443B] max-[600px]:px-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F]"><Camera size={20} /></span>
            <div><h2 className="text-[15px] font-bold">الكاميرات والفيديوهات</h2><p className="mt-1 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">إدارة الكاميرات والفيديوهات الحالية وإضافة ملفات جديدة</p></div>
          </div>
          {!isLocked && (
            <button
              type="button"
              onClick={addCameraSlot}
              disabled={isSaving || cameraSlots.length >= 6}
              title={cameraSlots.length >= 6 ? "وصلت إلى الحد الأقصى: 6 كاميرات" : "إضافة كاميرا"}
              className="inline-flex h-9 shrink-0 items-center gap-2 rounded-[9px] border border-[#F7B83E]/50 bg-[#FFF6E0] px-3 text-xs font-bold text-[#9A5B00] transition hover:bg-[#FFF0CC] disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#F7B83E] dark:hover:bg-[#38332D]"
            >
              <Plus size={15} /> إضافة كاميرا
              <span className="text-[10px] opacity-70">{cameraSlots.length}/6</span>
            </button>
          )}
        </div>

        <div className="space-y-4 p-6 max-[600px]:p-4">
          {cameraSlots.map((slot) => {
            const activeExistingVideos = slot.existingVideos.filter((video: any) => !isVideoMarkedForDeletion(video.Code));
            const markedVideos = slot.existingVideos.filter((video: any) => isVideoMarkedForDeletion(video.Code));

            return (
              <article key={slot.localId} className="overflow-hidden rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] dark:border-[#4A443B] dark:bg-[#26231F]">
                <div className="flex items-center justify-between gap-3 border-b border-[#E6DCC6] px-4 py-3 dark:border-[#4A443B]">
                  <div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0CC] text-[#A66B00] dark:bg-[#38332D] dark:text-[#F7B83E]"><Camera size={16} /></span><div><h3 className="text-sm font-bold">كاميرا {slot.slotNumber}</h3><p className="text-[10px] text-[#766F63] dark:text-[#B8B0A0]">{activeExistingVideos.length + slot.files.length} فيديو</p></div></div>
                  {!isLocked && cameraSlots.length > 1 && <button type="button" onClick={() => removeCameraSlot(slot.localId)} disabled={isSaving} title="حذف الكاميرا" className={`rounded-lg p-2 transition-colors disabled:opacity-50 ${ darkMode ? "text-[#F7B83E] hover:bg-red-500/10 hover:text-[#FF7A7A]" : "text-[#A66B00] hover:bg-red-50 hover:text-red-600" }`}><Trash2 size={16} /></button>}
                </div>

                <div className="space-y-4 p-4">
                  <FormGroup label="اختيار الكاميرا" required>
                    <SelectWrapper isAdmin={false} icon={<Camera size={16} />}>
                        <select value={slot.cameraId} onChange={(event) => updateCameraSlot(slot.localId, event.target.value)} disabled={camerasLoading || isSaving || isLocked} className={selectClass}>
                            <option value="">{camerasLoading ? "جاري تحميل الكاميرات..." : "اختر الكاميرا"}</option>
                            {cameras.map((camera: any) => <option key={camera.Code} value={camera.Code}>{camera.DescA}</option>)}
                        </select>
                    </SelectWrapper>
                  </FormGroup>

                  {(activeExistingVideos.length > 0 || markedVideos.length > 0) && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold">الفيديوهات الموجودة</h4>
                      {[...activeExistingVideos, ...markedVideos].map((video: any) => {
                        const marked = isVideoMarkedForDeletion(video.Code);
                        return (
                          <div key={video.Code} className={`flex min-w-0 items-center gap-3 rounded-[9px] border p-3 ${marked ? ` opacity-70 ${darkMode ? `border-red-500/30 bg-red-500/5` : `border-red-200 bg-red-50/70`}` : ` ${darkMode ? `border-[#4A443B] bg-[#2E2A25]` : `border-[#E6DCC6] bg-white`} `}`}>
                            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${ darkMode ? "bg-[#38332D] text-[#F7B83E]" : "bg-[#FFF6E0] text-[#F7B83E]" }`}><FileVideo size={18} /></span>
                            <div className="min-w-0 flex-1"><p className={`truncate text-xs font-semibold ${marked ? "line-through" : ""}`} title={getExistingVideoLabel(video)}>{getExistingVideoLabel(video)}</p><p className="mt-1 text-[10px] text-[#766F63] dark:text-[#B8B0A0]">#{video.Code}{marked ? " · سيتم حذفه عند الحفظ" : " · محفوظ"}</p></div>
                            {!isLocked && !marked && <button type="button" onClick={() => removeExistingVideo(slot.localId, video.Code)} disabled={isSaving} title="تحديد الفيديو للحذف" className={`shrink-0 rounded-lg p-2 transition-colors disabled:opacity-50 ${ darkMode ? "text-[#8F887A] hover:bg-red-500/10 hover:text-[#FF7A7A]" : "text-[#A69D8E] hover:bg-red-50 hover:text-red-600" }`}><Trash2 size={16} /></button>}
                            {marked && <span className="shrink-0 text-[10px] font-semibold text-red-600 dark:text-red-300">محدد للحذف</span>}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {!isLocked && <>
                    <div
              onDragEnter={(event) => {
                event.preventDefault();
                if (!isSaving && event.dataTransfer.types.includes("Files")) {
                  setDraggingSlotId(slot.localId);
                }
              }}
              onDragOver={(event) => {
                event.preventDefault();
                event.dataTransfer.dropEffect = isSaving ? "none" : "copy";
                if (!isSaving && event.dataTransfer.types.includes("Files")) {
                  setDraggingSlotId(slot.localId);
                }
              }}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  setDraggingSlotId((current) => current === slot.localId ? null : current);
                }
              }}
              onDrop={(event) => {
                event.preventDefault();
                setDraggingSlotId(null);
                if (isSaving) return;
                const droppedFiles = event.dataTransfer.files;
                if (droppedFiles.length) addFilesToSlot(slot.localId, droppedFiles);
              }}
              className={`rounded-[10px] transition-all ${draggingSlotId === slot.localId ? "ring-2 ring-[#F7B83E] ring-offset-2 dark:ring-offset-[#26231F]" : ""}`}
            >
              <input ref={(element) => { fileInputRefs.current[slot.localId] = element; }} type="file" accept="video/mp4,video/quicktime,video/x-msvideo,video/x-matroska,video/webm,.m4v,.mpeg,.mpg" multiple className="hidden" disabled={isSaving} onChange={(event) => { if (event.target.files) addFilesToSlot(slot.localId, event.target.files); event.target.value = ""; }} />
              <button type="button" onClick={() => fileInputRefs.current[slot.localId]?.click()} disabled={isSaving} className={`flex min-h-28 w-full flex-col items-center justify-center rounded-[10px] border-2 border-dashed px-4 py-5 text-center transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${draggingSlotId === slot.localId ? "border-[#F7B83E] bg-[#FFF0CC] dark:bg-[#38332D]" : darkMode ? "border-[#4A443B] bg-[#26231F] hover:border-[#F7B83E]/70 hover:bg-[#38332D]" : "border-[#E6DCC6] bg-white hover:border-[#F7B83E] hover:bg-[#FFF9EB]"}`} >
                <span className={`mb-2 flex h-10 w-10 items-center justify-center rounded-full ${ darkMode ? "bg-[#38332D] text-[#F7B83E]" : "bg-[#FFF6E0] text-[#F7B83E]" }`} >
                  <UploadCloud size={20} />
                </span>
                <span className="text-sm font-bold">{draggingSlotId === slot.localId ? "أفلت الفيديوهات هنا" : "إضافة فيديوهات جديدة"}</span>
                <span className={`mt-1 text-[11px] ${ darkMode ? "text-[#B8B0A0]" : "text-[#766F63]" }`} >
                  اسحب الفيديوهات وأفلتها هنا أو اضغط لاختيار الملفات
                </span>
              </button>
            </div> </>} {slot.files.length > 0 && <div className="space-y-2"><div className="flex items-center justify-between"><h4 className="text-xs font-bold">الملفات الجديدة المحددة</h4><span className="text-[11px] text-[#766F63] dark:text-[#B8B0A0]">{slot.files.length} فيديو</span></div>{slot.files.map((file, index) => <div key={`${file.name}-${file.size}-${file.lastModified}`} className="flex min-w-0 items-center gap-3 rounded-[9px] border border-[#E6DCC6] bg-white p-3 dark:border-[#4A443B] dark:bg-[#2E2A25]"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF6E0] text-[#F7B83E]"><FileVideo size={18} /></span><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold" title={file.name}>{file.name}</p><p className="mt-1 text-[10px] text-[#766F63] dark:text-[#B8B0A0]">{formatFileSize(file.size)}</p></div><button type="button" onClick={() => removeFileFromSlot(slot.localId, index)} disabled={isSaving} title="إزالة الملف" className="shrink-0 rounded-lg p-2 text-[#A69D8E] hover:bg-red-50 hover:text-red-600 disabled:opacity-50"><X size={16} /></button></div>)}</div>}</div></article>);})}
        </div>
      </section>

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
          {/* <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > “ </span> */}

          {/* Phrase */}
          <blockquote className={` my-0 max-w-3xl text-center text-lg font-extrabold leading-loose sm:text-xl lg:text-2xl ${ darkMode ? "text-[#FAF6EC]" : "text-[#403526]" } `} aria-live="polite" >
            {isPhraseLoading ? "جاري تحميل رسالتك التحفيزية..." : motivationalPhrase || "ما نحفظه اليوم، يصبح نورًا يهتدي به الغد"}
          </blockquote>

          {/* Closing quotation mark */}
          {/* <span className={`select-none text-6xl font-serif font-black leading-[0.65] ${ darkMode ? "text-[#F7B83E]/50" : "text-[#C77A00]/35" }`} aria-hidden="true" > ” </span> */}

          {/* Bottom decorative line */}
          <div className="mt-5 flex items-center gap-3">
            <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
            <span className={`h-2 w-2 rotate-45 ${ darkMode ? "bg-[#F7B83E]" : "bg-[#C77A00]" }`} />
            <span className={`h-px w-12 ${ darkMode ? "bg-[#F7B83E]/40" : "bg-[#C77A00]/30" }`} />
          </div>
          
        </div>
      </section>

      {isAddModalOpen && canEdit && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeAddModal(); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="add-lookup-title" className="w-full max-w-md rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-2xl dark:border-[#4A443B] dark:bg-[#2E2A25]">
            <div className="mb-4 flex items-center justify-between"><h2 id="add-lookup-title" className="text-base font-bold">{getAddModalTitle()}</h2><button type="button" onClick={closeAddModal} disabled={isAddingLookup} aria-label="إغلاق" className="rounded-lg p-2 text-[#766F63] hover:bg-[#FFF6E0] disabled:opacity-50 dark:text-[#B8B0A0]"><X size={18} /></button></div>
            <FormGroup label="الاسم" required><input autoFocus value={newValue} onChange={(event) => setNewValue(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); void handleAddItem(); } }} placeholder="اكتب اسم نوع المنتج" className="h-11 w-full rounded-lg border border-[#E6DCC6] bg-white px-3 text-sm outline-none focus:border-[#B86E00] dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC]" /></FormGroup>
            <div className="mt-5 flex justify-end gap-2"><button type="button" onClick={closeAddModal} disabled={isAddingLookup} className="h-10 rounded-lg border border-[#E6DCC6] px-4 text-xs font-semibold dark:border-[#4A443B]">إلغاء</button><button type="button" onClick={() => void handleAddItem()} disabled={isAddingLookup || !newValue.trim()} className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#F7B83E] px-5 text-xs font-bold text-[#2B2B2B] disabled:opacity-50">{isAddingLookup && <RefreshCw size={14} className="animate-spin" />} إضافة</button></div>
          </section>
        </div>
      )}

      {showDeleteConfirm && canEdit && (
        <div
          className="fixed inset-0 z-120 flex items-center justify-center bg-black/55 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !isDeletingBts) {
              setShowDeleteConfirm(false);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-bts-title"
            className="w-full max-w-md rounded-2xl border border-red-200 bg-white p-6 shadow-2xl dark:border-red-500/30 dark:bg-[#2E2A25]"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-300">
                <Trash2 size={19} />
              </span>
              <h2 id="delete-bts-title" className="text-base font-bold">
                تأكيد حذف سجل BTS
              </h2>
            </div>
            <p className="text-sm leading-7 text-[#766F63] dark:text-[#B8B0A0]">
              هل أنت متأكد من حذف سجل BTS رقم #{recordNumber}؟
              سيتم حذف جميع فتحات الكاميرات والفيديوهات المرتبطة به من قاعدة البيانات والتخزين. لا يمكن التراجع عن هذا الإجراء.
            </p>
            {hasUnsavedChanges && (
              <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs leading-6 text-amber-800 dark:bg-amber-500/10 dark:text-amber-200">
                توجد تعديلات غير محفوظة، وسيتم تجاهلها عند حذف السجل.
              </p>
            )}
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                disabled={isDeletingBts}
                className="h-10 rounded-lg border border-[#E6DCC6] px-4 text-xs font-semibold disabled:opacity-50 dark:border-[#4A443B]"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={() => void handleDelete()}
                disabled={isDeletingBts || isSaving || isArchiving}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-red-600 px-4 text-xs font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeletingBts && <RefreshCw size={14} className="animate-spin" />}
                {isDeletingBts ? "جاري الحذف..." : "تأكيد الحذف"}
              </button>
            </div>
          </section>
        </div>
      )}

      {showUnsavedModal && (
        <div className="fixed inset-0 z-110 flex items-center justify-center bg-black/50 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) cancelNavigation(); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="unsaved-title" className="w-full max-w-md rounded-2xl border border-[#E6DCC6] bg-white p-6 shadow-2xl dark:border-[#4A443B] dark:bg-[#2E2A25]">
            <div className="mb-3 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300"><X size={19} /></span><h2 id="unsaved-title" className="text-base font-bold">توجد تغييرات غير محفوظة</h2></div>
            <p className="text-sm leading-7 text-[#766F63] dark:text-[#B8B0A0]">هل تريد مغادرة الصفحة دون حفظ التعديلات التي أجريتها؟</p>
            <div className="mt-6 flex justify-end gap-2"><button type="button" onClick={cancelNavigation} className="h-10 rounded-lg border border-[#E6DCC6] px-4 text-xs font-semibold dark:border-[#4A443B]">البقاء في الصفحة</button><button type="button" onClick={confirmNavigation} className="h-10 rounded-lg bg-red-600 px-4 text-xs font-bold text-white hover:bg-red-700">مغادرة دون حفظ</button></div>
          </section>
        </div>
      )}
    </main>
  );
}
