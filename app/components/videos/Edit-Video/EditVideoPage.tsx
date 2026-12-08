/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import type { ChangeEvent } from "react";

import Link from "next/link";

import {
  Building2,
  Calendar,
  CalendarDays,
  FileVideo,
  Folder,
  Globe2,
  ImagePlus,
  Layers,
  ListOrdered,
  Languages,
  Music2,
  Package,
  Plus,
  Save,
  Share2,
  Trash2,
  UploadCloud,
  Video,
  Workflow,
  Grid3X3,
  Grid2X2,
  Rows3,
  Pencil,
  AlertTriangle,
  X,
  ChevronLeft,
  RefreshCw,
  Home,
  User2Icon,
  ExternalLink,
} from "lucide-react";

import { countWords, formatFileSize } from "@/app/helpers/videoHelper";
import { getArabicDayName } from "@/app/helpers/getArabicDayName";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/app/helpers/edit-video/editVideo.helpers";
import { useEditVideo } from "@/app/hooks/useEditVideo";
import {
  FormGroup,
  InputWrapper,
  inputClass,
  SelectWrapper,
  selectClass,
  SectionHeader,
} from "./EditVideoFormControls";
import { useAuth } from "@/app/context/AuthContext";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import SpeakersSelector from "../../ui/SpeakersSelector";
import AddItemModal from "@/app/(archive)/videos/add/AddItemModal";

type VideoSource = "device" | "server";

type SkeletonProps = { className?: string; darkMode: boolean };
type SkeletonFieldProps = { darkMode: boolean; wide?: boolean };
type SkeletonSectionHeaderProps = { darkMode: boolean; wide?: boolean };

// Keep skeleton components at module scope so React preserves component identity.
function Skeleton({ className = "", darkMode }: SkeletonProps) {
  const skeletonLine = darkMode ? "bg-[#4A443B]" : "bg-[#EEE7D8]";
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md ${skeletonLine} ${className}`}
    />
  );
}

function SkeletonField({ darkMode, wide = false }: SkeletonFieldProps) {
  const skeletonInput = darkMode
    ? "border-[#4A443B] bg-[#26231F]"
    : "border-[#E6DCC6] bg-[#FFFDF8]";
  return (
    <div className="min-w-0 space-y-2">
      <Skeleton darkMode={darkMode} className="h-3 w-20" />
      <div className={`flex h-11 items-center rounded-[9px] border px-3 ${skeletonInput}`}>
        <Skeleton darkMode={darkMode} className={`h-3 ${wide ? "w-3/4" : "w-1/2"}`} />
      </div>
    </div>
  );
}

function SkeletonSectionHeader({ darkMode, wide = false }: SkeletonSectionHeaderProps) {
  return (
    <div className={`flex items-center gap-3 border-b px-6 py-5 max-[600px]:px-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
      <Skeleton darkMode={darkMode} className="h-9.5 w-9.5 shrink-0 rounded-[10px]" />
      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton darkMode={darkMode} className="h-4 w-36 max-w-[55%]" />
        <Skeleton darkMode={darkMode} className={`h-3 ${wide ? "w-64" : "w-48"} max-w-[75%]`} />
      </div>
    </div>
  );
}

export default function EditVideoPage() {
  const darkMode = useSavedTheme();
  const nextInputRef = useRef<HTMLSelectElement>(null);
  const { user, isLoading: isAuthLoading } = useAuth();

  const isViewer = user?.isViewer === true;

  // UI state فقط لتحديد التبويب المفتوح.
  // إدارة اختيار الفيديو نفسها تتم من خلال useEditVideo.
  const [videoSource, setVideoSource] = useState<VideoSource>("device");
  const [isThumbnailDragging, setIsThumbnailDragging] = useState(false);

  const {

    // isFormInitialized,

    videoInputRef,
    thumbnailInputRef,
    translationInputRef,
    dateInputRef,
    router,

    videoFile,
    videoUrl,
    videoDuration,

    thumbnailFile,
    thumbnailUrl,
    existingThumbnailFileName,
    existingThumbnailDisplayedName,
    existingVideoDisplayedName,
    existingTranslationFileName,
    existingTranslationDisplayedName,
    thumbnailEnabled,
    toggleThumbnails,

    youtubeLink,
    setYoutubeLink,
    facebookLink,
    setFacebookLink,
    instagramLink,
    setInstagramLink,

    content1,
    setContent1,
    content2,
    setContent2,
    content3,
    setContent3,
    content4,
    setContent4,
    content5,
    setContent5,
    remarks,
    setRemarks,

    date,
    setDate,

    production1,
    setProduction1,
    production2,
    setProduction2,

    sector,
    setSector,

    translation,
    setTranslation,
    translationFile,
    isTranslationDragging,
    handleTranslationSelect,
    handleTranslationDragOver,
    handleTranslationDragLeave,
    handleTranslationDrop,
    handleRemoveTranslationFile,

    authLoading,
    isAuthenticated,
    isAdmin,

    itemsType,
    itemsTypeIsLoading,

    eventTypes,
    eventTypesIsLoading,

    productionLines,
    productionLinesIsLoading,

    sectors,
    sectorsIsLoading,

    productEntitiesOne,
    productEntitiesOneIsLoading,

    productEntitiesTwo,
    productEntitiesTwoIsLoading,

    songs,
    songsIsLoading,

    speakers,
    speakersIsLoading,

    events,
    eventsIsLoading,
    refetchEvents,

    items,
    itemsIsLoading,

    itemsSer,
    itemsSerIsLoading,

    channels,
    channelsIsLoading,

    translations,
    translationsIsLoading,

    contentTypes,
    contentTypesIsLoading,

    video,
    isVideoLoading,
    isVideoError,
    videoError,

    isSaving,
    isSubmitting,
    isDeleting,

    addEvent,
    isAddingEvent,

    updateEvent,
    isUpdatingEvent,

    contentType,
    setContentType,

    canEdit,
    canDelete,
    isLocked,

    isVideoDragging,
    setIsVideoDragging,

    existingVideoFileName,

    // Product
    productType,
    setProductType,

    item,
    setItem,

    productName,
    setProductName,

    productSerial,
    setProductSerial,

    // Event
    eventType,
    setEventType,

    eventName,
    setEventName,

    eventNameText,
    setEventNameText,

    setOriginalEventNameText,

    showEventSuggestions,
    setShowEventSuggestions,

    filteredEvents,

    productionLine,
    setProductionLine,
    isLiturgiesServices,

    hymnName,
    setHymnName,

    // speakerName,
    // setSpeakerName,

    selectedSpeakerCode,
    setSelectedSpeakerCode,


    channelName,
    setChannelName,

    isRepeated,
    setIsRepeated,

    error,

    formLayout,
    changeFormLayout,

    hasUnsavedChanges,

    showUnsavedModal,
    setShowUnsavedModal,

    setPendingNavigation,
    confirmNavigation,
    cancelNavigation,

    openDatePicker,

    // Device video
    handleVideoSelect,
    handleVideoDrop,
    handleRemoveVideo,

    // Thumbnail
    handleThumbnailSelect,
    handleRemoveThumbnail,

    // Save / submit / delete
    handleSave,
    handleSaveAnyway,
    handleSubmit,

    showDuplicateModal,
    duplicateMatches,
    isCheckingDuplicates,
    closeDuplicateModal,

    showDeleteModal,
    setShowDeleteModal,
    handleDelete,

    // Server video browser
    serverFileName,
    showServerBrowser,
    serverVideos,
    serverSearch,
    serverPage,
    serverTotalPages,
    serverTotal,
    serverVideosError,
    isLoadingServerVideos,

    openServerBrowser,
    closeServerBrowser,
    handleServerSearch,
    handleServerPageChange,
    handleServerVideoSelect,

    uploadProgress,
    uploadPhase,
    isSavingUpdate,

    openAddModal,
    isAddModalOpen,
    getAddModalTitle,
    newValue,
    setNewValue,
    closeAddModal,
    handleAddItem,

    motivationalPhrase,
    isPhraseLoading,
    // phraseError,

  } = useEditVideo();




  const isSeparateTranslation =
    translations.find(
      (entry) => String(entry.Code) === String(translation)
    )?.DescA?.trim().toLowerCase() === "separate";

  // ==================================================
  // LOADING SKELETON
  // ==================================================

  if (
    authLoading ||
    !isAuthenticated ||
    isVideoLoading ||
    isAuthLoading
  ) {
    const skeletonPanel = darkMode
      ? "border-[#4A443B] bg-[#2E2A25]"
      : "border-[#E6DCC6] bg-white";

    return (
      <main
        dir="rtl"
        aria-label="جاري تحميل بيانات الفيديو"
        aria-busy="true"
        className={`w-auto max-w-none px-4 py-7 transition-colors duration-200 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 ${
          darkMode
            ? "bg-[#1F1D1A] text-[#FAF6EC]"
            : "bg-[#FFFDF8] text-[#4A4A4A]"
        }`}
      >
        {/* PAGE HEADING — mirrors the real breadcrumb and action bar */}
        <div className="mb-6.25 flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
          <div className="flex items-center gap-2">
            <Skeleton darkMode={darkMode} className="h-3.5 w-16" />
            <Skeleton darkMode={darkMode} className="h-3 w-3 rounded-full" />
            <Skeleton darkMode={darkMode} className="h-3.5 w-24" />
            <Skeleton darkMode={darkMode} className="h-3 w-3 rounded-full" />
            <Skeleton darkMode={darkMode} className="h-3.5 w-20" />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 max-[600px]:w-full">
            <Skeleton darkMode={darkMode} className="h-10 w-20 rounded-[9px]" />
            <Skeleton darkMode={darkMode} className="h-10 w-20 rounded-[9px]" />
            <Skeleton darkMode={darkMode} className="h-10 w-32 rounded-[9px]" />
            <Skeleton darkMode={darkMode} className="h-10 w-24 rounded-[9px]" />
          </div>
        </div>

        {/* VIDEO INFORMATION */}
        <section className={`mb-5.5 overflow-hidden rounded-[14px] border shadow-[0_5px_20px_rgba(15,23,42,0.035)] ${skeletonPanel}`}>
          <SkeletonSectionHeader darkMode={darkMode} wide />
          <div className="p-6.25 max-[600px]:p-4">
            <div className="mb-5 grid grid-cols-3 gap-5 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
              {Array.from({ length: 12 }).map((_, index) => (
                <SkeletonField darkMode={darkMode} key={`info-${index}`} wide={index % 3 === 0} />
              ))}
            </div>

            <div className="mt-5 grid grid-cols-4 gap-5 max-[1100px]:grid-cols-2 max-[600px]:grid-cols-1">
              {Array.from({ length: 4 }).map((_, index) => (
                <SkeletonField darkMode={darkMode} key={`social-${index}`} />
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT CONTENT */}
        <section className={`mt-5 overflow-hidden rounded-[14px] border shadow-[0_5px_20px_rgba(15,23,42,0.035)] ${skeletonPanel}`}>
          <SkeletonSectionHeader darkMode={darkMode} />
          <div className="grid grid-cols-5 gap-5 p-6 max-[1100px]:grid-cols-3 max-[700px]:grid-cols-2 max-[500px]:grid-cols-1 max-[600px]:p-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <SkeletonField darkMode={darkMode} key={`content-${index}`} />
            ))}
          </div>
          <div className="px-6 pb-6 max-[600px]:px-4">
            <Skeleton darkMode={darkMode} className="mb-2 h-3 w-16" />
            <Skeleton darkMode={darkMode} className="h-24 w-full rounded-[9px]" />
          </div>
        </section>

        {/* VIDEO / TRANSLATION / THUMBNAIL FILES */}
        <section className={`mb-5.5 mt-5 overflow-hidden rounded-[14px] border shadow-[0_5px_20px_rgba(15,23,42,0.035)] ${skeletonPanel}`}>
          <SkeletonSectionHeader darkMode={darkMode} wide />
          <div className="grid grid-cols-1 items-stretch gap-5 p-6 md:grid-cols-2 xl:grid-cols-3 max-[600px]:p-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={`file-${index}`}
                className={`flex h-105 min-w-0 flex-col overflow-hidden rounded-xl border ${skeletonPanel}`}
              >
                <div className={`flex h-11 shrink-0 items-center justify-between border-b px-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
                  <Skeleton darkMode={darkMode} className="h-3.5 w-24" />
                  <Skeleton darkMode={darkMode} className="h-3 w-3 rounded-full" />
                </div>
                <div className={`flex min-h-0 flex-1 flex-col gap-3 p-3 ${darkMode ? "bg-[#171614]" : "bg-[#F8F7F3]"}`}>
                  <div className="grid grid-cols-2 gap-2">
                    <Skeleton darkMode={darkMode} className="h-9 rounded-lg" />
                    <Skeleton darkMode={darkMode} className="h-9 rounded-lg" />
                  </div>
                  <div className={`flex min-h-0 flex-1 flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed p-5 ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
                    <Skeleton darkMode={darkMode} className="h-14 w-14 rounded-2xl" />
                    <Skeleton darkMode={darkMode} className="h-3.5 w-36 max-w-full" />
                    <Skeleton darkMode={darkMode} className="h-3 w-24 max-w-full" />
                    <Skeleton darkMode={darkMode} className="h-9 w-28 rounded-lg" />
                  </div>
                  <Skeleton darkMode={darkMode} className="h-3 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Keep the loading surface calm and consistent with the form palette. */}
        <div className="flex items-center justify-center gap-3 py-2">
          <span className={`h-4 w-4 animate-spin rounded-full border-2 border-t-transparent ${darkMode ? "border-[#F7B83E]" : "border-[#C77A00]"}`} />
          <span className={`text-xs font-medium ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
            جاري تحميل بيانات الفيديو...
          </span>
        </div>
      </main>
    );
  }

  // ==================================================
  // ERROR
  // ==================================================

  if (isVideoError || !video) {
    return (
      <main dir="rtl" className={`mx-auto w-auto px-5 py-7 ${ darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]" }`} >
        <div className={`rounded-[14px] border border-red-100  p-8 text-center text-sm text-red-700 ${darkMode ? "bg-[#241010]" : "bg-red-50"}`}>
          {getApiErrorMessage( videoError, "تعذر تحميل بيانات الفيديو." )}
        </div>
      </main>
    );
  }

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <main dir="rtl" className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${ darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#4A4A4A]" }`} >

      {/* ===== PAGE HEADING ===== */}
      <div className="mb-6.25 flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
        
        {/* ==== BREADCRUMB ==== */}
        <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-sm" >
          <Link href="/" className={`flex items-center gap-1.5 transition-colors ${ darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]" }`} >
            <Home size={15} strokeWidth={1.8} />
            <span>الرئيسية</span>
          </Link>

          <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />

          <span aria-current="page" className={`flex items-center gap-1.5 font-semibold ${ darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]" }`} >
            <Video size={15} strokeWidth={1.8} />
            أرشيف الفيديو
          </span>

          <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />

          <span aria-current="page" className={`flex items-center gap-1.5 font-semibold ${ darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]" }`} >
            <Video size={15} strokeWidth={1.8} />
            تعديل المنتج
          </span>
        </nav>

        <div className="flex items-center gap-2.5">
          
            
              <button
                type="button"
                onClick={() => {
                  if (hasUnsavedChanges) {
                    setPendingNavigation("/videos/add");
                    setShowUnsavedModal(true);
                    return;
                  }

                  router.push("/videos/add");
                }}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E] disabled:opacity-50">
                <Plus size={16} />
                جديد
              </button>

              {canDelete && (
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(true)}
                  disabled={isSaving || isSubmitting || isDeleting}
                  className="
                    inline-flex h-10 items-center justify-center gap-2
                    rounded-[9px]
                    border border-[#C62F2F]/30 dark:border-[#FF7A7A]/30
                    bg-white dark:bg-[#2E2A25]
                    px-4
                    text-xs font-semibold
                    text-[#C62F2F] dark:text-[#FF7A7A]
                    transition
                    hover:border-[#C62F2F] dark:hover:border-[#FF7A7A]
                    hover:bg-[#C62F2F]/5 dark:hover:bg-[#FF7A7A]/10
                    hover:text-[#C62F2F] dark:hover:text-[#FF7A7A]
                    disabled:cursor-not-allowed disabled:opacity-50
                  "
                >
                  <Trash2 size={16} />
                  {isDeleting ? "جاري الحذف..." : "حذف"}
                </button>
              )}

              <button
                type="button"
                onClick={() => handleSave()}
                disabled={
                  // !isFormInitialized ||
                  isSaving ||
                  isSubmitting ||
                  isDeleting ||
                  !canEdit ||
                  !hasUnsavedChanges ||
                  isSavingUpdate ||
                  isCheckingDuplicates
                }
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={16} />
                {isCheckingDuplicates
                  ? "جاري فحص التكرار..."
                  : isSaving
                    ? "جاري الحفظ..."
                    : "حفظ التعديلات"}
              </button>

              {video.RecordStatus === "DRAFT" && canEdit && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={
                    isSaving ||
                    isSubmitting ||
                    isDeleting ||
                    !canEdit
                  }
                  className="
                    inline-flex h-10 items-center justify-center gap-2
                    rounded-[9px] bg-emerald-600 px-4 text-xs
                    font-semibold text-white transition
                    hover:bg-emerald-700 disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  <Share2 size={16} />
                  {isSubmitting ? "جاري الأرشفة..." : "أرشفة"}
                </button>
              )}
            
          
        </div>
      </div>
      

      {/* ==== ERROR ==== */}

      {error && (
        <div className={`mb-5 rounded-[9px] border px-4 py-3 text-xs leading-7 ${darkMode ? "border-red-500/30 bg-red-500/10 text-red-300" : "text-red-700 border-red-200 bg-red-50"}`}>
          {error}
        </div>
      )}


      {/* ==================================================
          DEVICE VIDEO UPLOAD PROGRESS
          ================================================== */}

      {isSavingUpdate && videoFile && (
        <section className={`mb-5 overflow-hidden rounded-[14px] border p-5 ${darkMode ? "bg-[#2E2A25] border-[#4A443B] shadow-none" : "bg-white border-[#E6DCC6] shadow-sm "}`}>
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {uploadPhase === "processing" ? (
                <RefreshCw
                  size={18}
                  className="animate-spin text-[#9A5B00]"
                />
              ) : (
                <UploadCloud size={18} className="text-[#9A5B00]" />
              )}

              <span className={`text-sm font-semibold text-[#363636] ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
                {uploadPhase === "processing"
                  ? "اكتمل الرفع، جاري معالجة الفيديو..."
                  : "جاري رفع الفيديو من الجهاز"}
              </span>
            </div>

            <span className="text-sm font-bold tabular-nums text-[#9A5B00]">
              {uploadProgress}%
            </span>
          </div>

          <div className={`h-2.5 overflow-hidden rounded-full bg-[#F0E8D6] ${darkMode ? "bg-[#38332D]" : "bg-[#FFF0C7]"}`}>
            <div
              className="h-full rounded-full bg-[#F7B83E] transition-all duration-200"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>

          <div className={`mt-3 flex items-center justify-between gap-3 text-xs text-[#766F63] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
            <span className="max-w-[75%] truncate">
              {videoFile.name}
            </span>

            <span className="shrink-0">
              {uploadPhase === "processing"
                ? "جاري انتظار استجابة السيرفر"
                : "رفع البيانات"}
            </span>
          </div>
        </section>
      )}

      {/* ==================================================
          VIDEO INFORMATION
          ================================================== */}

      <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
        <div className="flex items-center justify-between border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:px-4">
          <div className="flex flex-1 items-center gap-3">
            <div className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7D75A]">
              <Video size={20} />
            </div>

            <div>
              <h3 className={`text-[15px] font-bold text-[#363636] ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
                بيانات المنتج
              </h3>

              <span className={`mt-0.5 block text-[11px] text-[#766F63] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
                المعلومات الأساسية للمنتج
              </span>
            </div>

            {!isViewer && video.RecordStatus === "DRAFT" && (
              <span
                className={` inline-flex items-center rounded-full border border-amber-200 px-3 py-1 text-[11px] font-semibold text-amber-700 ${darkMode ? "bg-[#26231F]" : "bg-amber-50"}`} >
                غير مؤرشفة
              </span>
            )}
          </div>

          <div className="hidden shrink-0 items-center gap-1 md:flex">
            <button
              type="button"
              onClick={() => changeFormLayout("grid3")}
              title="ثلاثة أعمدة"
              className={`rounded-md p-1.5 transition ${
                formLayout === "grid3"
                  ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7D75A]"
                  : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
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
                  ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7D75A]"
                  : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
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
                  ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7D75A]"
                  : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
              }`}
            >
              <Rows3 size={17} />
            </button>
          </div>
        </div>

        {/* BODY */}

        <div className="p-6.25 max-[600px]:p-4">
          <div
            className={`grid gap-5 ${
              formLayout === "grid3"
                ? "grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1"
                : formLayout === "grid2"
                  ? "grid-cols-2 max-[600px]:grid-cols-1"
                  : "grid-cols-1"
            }`}
          >
            {/* DATE */}

            <FormGroup label="التاريخ" required>
              <InputWrapper icon={<Calendar size={16} />}>
                <div
                  className={`${inputClass} relative w-full cursor-pointer `}
                  onClick={openDatePicker}
                >
                  <div className="pointer-events-none flex h-full w-full items-center overflow-hidden whitespace-nowrap text-[13px] text-[#363636] dark:text-[#FAF6EC]" >
                    {date ? getArabicDayName(date) : "اختر التاريخ"}
                  </div>

                  <input
                    ref={dateInputRef}
                    type="date"
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      requestAnimationFrame(() => {
                        nextInputRef.current?.focus();
                      });
                    }}                    disabled={isLocked}
                    className=" absolute inset-0 h-full w-full cursor-pointer opacity-0 "
                    tabIndex={-1}
                  />
                </div>
              </InputWrapper>
            </FormGroup>

            {/* ITEM */}

            <FormGroup label="الصنف" required>
              <SelectWrapper
                isAdmin={isAdmin}
                icon={<Folder size={16} />}
                onAdd={() => openAddModal("item")}
                disabled={isLocked || itemsIsLoading}
              >
                <select
                  ref={nextInputRef}
                  value={item}
                  onChange={(e) => setItem(e.target.value)}
                  className={`${selectClass}`}
                  disabled={isLocked || itemsIsLoading}
                >
                  <option value="">
                    {itemsIsLoading ? "جاري تحميل الاصناف ..." : "اختر الصنف"}
                  </option>

                  {items.map((item) => (
                    <option key={item.Code} value={item.Code}>
                      {item.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* PRODUCTION 1 */}

            <FormGroup label="حركة الانتاج" required>
              <SelectWrapper
                isAdmin={isAdmin}
                icon={<Building2 size={16} />}
                onAdd={() => openAddModal("production1")}
                disabled={isLocked || productEntitiesOneIsLoading}
              >
                <select
                  value={production1}
                  onChange={(e) => setProduction1(e.target.value)}
                  className={selectClass}
                  disabled={isLocked || productEntitiesOneIsLoading}
                >
                  <option value="">
                    {productEntitiesOneIsLoading
                      ? "جاري تحميل حركة الانتاج..."
                      : "اختر حركة الانتاج"}
                  </option>

                  {productEntitiesOne.map((entity) => (
                    <option key={entity.Code} value={entity.Code}>
                      {entity.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* PRODUCTION 2 */}

            {isLiturgiesServices && (
              <FormGroup label="جهة الانتاج" required>
                <SelectWrapper
                  isAdmin={isAdmin}
                  icon={<Building2 size={16} />}
                  onAdd={() => openAddModal("production2")}
                  disabled={isLocked || productEntitiesTwoIsLoading}
                >
                  <select
                    value={production2}
                    onChange={(e) => setProduction2(e.target.value)}
                    className={selectClass}
                    disabled={isLocked || productEntitiesTwoIsLoading}
                    required
                  >
                    <option value="">
                      {productEntitiesTwoIsLoading ? "جاري تحميل جهة الانتاج..." : "اختر جهة الانتاج"}
                    </option>

                    {productEntitiesTwo.map((entity) => (
                      <option key={entity.Code} value={entity.Code}>
                        {entity.DescA}
                      </option>
                    ))}
                  </select>
                </SelectWrapper>
              </FormGroup>
            )}


            {/* SECTOR */}

            <FormGroup label="القطاع" required>
              <SelectWrapper
                isAdmin={isAdmin}
                icon={<Layers size={16} />}
                onAdd={() => openAddModal("sector")}
                disabled={isLocked || sectorsIsLoading}
              >
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className={selectClass}
                  disabled={isLocked || sectorsIsLoading}
                >
                  <option value="">
                    {sectorsIsLoading ? "جاري تحميل القطاعات..." : "اختر القطاعات"}
                  </option>

                  {sectors.map((sectorItem) => (
                    <option key={sectorItem.Code} value={sectorItem.Code}>
                      {sectorItem.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* TRANSLATION */}

            <FormGroup label="الترجمة">
              <SelectWrapper
                isAdmin={isAdmin}
                icon={<Languages size={16} />}
                onAdd={() => openAddModal("translation")}
                disabled={isLocked || translationsIsLoading}
              >
                <select
                  value={translation}
                  onChange={(e) => {
                    const value = e.target.value;
                    setTranslation(value);

                    const selected = translations.find(
                      (entry) => String(entry.Code) === String(value)
                    );

                    if (
                      selected?.DescA?.trim().toLowerCase() !== "separate"
                    ) {
                      handleRemoveTranslationFile();
                    }
                  }}
                  className={selectClass}
                  disabled={isLocked || translationsIsLoading}
                >
                  <option value="">
                    {translationsIsLoading
                      ? "جاري تحميل الترجمات ..."
                      : "اختر ترجمة للمنتج"}
                  </option>

                  {translations.map((translationItem) => (
                    <option
                      key={translationItem.Code}
                      value={translationItem.Code}
                    >
                      {translationItem.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* PRODUCT TYPE */}

            <FormGroup label="نوع المنتج">
              <SelectWrapper
                isAdmin={isAdmin}
                icon={<Package size={16} />}
                onAdd={() => openAddModal("productType")}
                disabled={isLocked || itemsTypeIsLoading}
              >
                <select
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  className={selectClass}
                  disabled={isLocked || itemsTypeIsLoading}
                >
                  <option value="">
                    {itemsTypeIsLoading ? "جاري تحميل أنواع المنتجات..." : "اختر نوع المنتج"}
                  </option>

                  {itemsType.map((itemType) => (
                    <option key={itemType.Code} value={itemType.Code}>
                      {itemType.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* EVENT TYPE */}

            <FormGroup label="نوع ال Event">
              <SelectWrapper
                isAdmin={isAdmin}
                icon={<CalendarDays size={16} />}
                onAdd={() => openAddModal("eventType")}
                disabled={isLocked || eventTypesIsLoading}
              >
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className={selectClass}
                  disabled={isLocked || eventTypesIsLoading}
                >
                  <option value="">
                    {eventTypesIsLoading ? "جاري تحميل أنواع ال Events ..." : "اختر نوع ال Event"}
                  </option>

                  {eventTypes.map((eventTypeItem) => (
                    <option
                      key={eventTypeItem.Code}
                      value={eventTypeItem.Code}
                    >
                      {eventTypeItem.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* PRODUCTION LINE */}

            <FormGroup label="خط الانتاج">
              <SelectWrapper
                isAdmin={isAdmin}
                icon={<Workflow size={16} />}
                onAdd={() => openAddModal("productionLine")}
                disabled={isLocked || productionLinesIsLoading}
              >
                <select
                  value={productionLine}
                  onChange={(e) => setProductionLine(e.target.value)}
                  className={selectClass}
                  disabled={isLocked || productionLinesIsLoading}
                >
                  <option value="">
                    {productionLinesIsLoading ? "جاري تحميل خطوط الانتاج..." : "اختر خط إنتاج"}
                  </option>

                  {productionLines.map((line) => (
                    <option key={line.Code} value={line.Code}>
                      {line.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* PRODUCT NAME */}

            <FormGroup label="اسم المنتج" required>
              <InputWrapper icon={<Package size={16} />}>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="اسم المنتج"
                  className={inputClass}
                  disabled={isLocked}
                />
              </InputWrapper>
            </FormGroup>

            {/* PRODUCT SERIAL */}

            <FormGroup label="تسلسل المنتج">
              <SelectWrapper
                isAdmin={isAdmin}
                icon={<ListOrdered size={16} />}
                onAdd={() => openAddModal("productSerial")}
                disabled={isLocked || itemsSerIsLoading}
              >
                <select
                  value={productSerial}
                  onChange={(e) => setProductSerial(e.target.value)}
                  className={selectClass}
                  disabled={isLocked || itemsSerIsLoading}
                >
                  <option value="">
                    {itemsSerIsLoading ? "جاري تحميل التسلسل ..." : "اختر تسلسل للمنتج"}
                  </option>

                  {itemsSer.map((itemSer) => (
                    <option key={itemSer.Code} value={itemSer.Code}>
                      {itemSer.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* REPEATED + EVENT NAME */}

            <div className=" col-span-1 grid grid-cols-[0.65fr_1.35fr] items-end gap-5 max-[600px]:grid-cols-1 " >
              <FormGroup label="حالة ال Event">
                <div className="flex h-11 w-full items-center justify-between rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFFFF] dark:bg-[#26231F] px-3">
                  <span
                    className={`text-xs font-medium transition-colors ${
                      isRepeated ? "text-[#F7B83E] dark:text-[#F7D75A]" : "text-[#766F63] dark:text-[#B8B0A0]"
                    }`}
                  >
                    {isRepeated ? "مكرر" : "غير مكرر"}
                  </span>

                  <label className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center " >
                    <input
                      type="checkbox"
                      checked={isRepeated}
                      disabled={isLocked || eventsIsLoading}
                      onChange={(e) => {
                        setIsRepeated(e.target.checked);
                        setEventName("");
                        setEventNameText("");
                        // setShowEventSuggestions(false);
                      }}
                      className="peer sr-only"
                    />

                    <span className="absolute inset-0 rounded-full bg-[#E6DCC6] transition-all duration-200 peer-checked:bg-[#F7B83E] dark:bg-[#F7D75A] peer-focus:ring-2 peer-focus:ring-[#B86E00]/20" />

                    <span className="absolute right-4.5 top-0.5 h-4 w-4 rounded-full bg-white dark:bg-[#2E2A25] shadow-sm transition-all duration-200 peer-checked:right-0.5" />
                  </label>
                </div>
              </FormGroup>

              <FormGroup label="اسم ال Event">
                {isRepeated ? (
                  <SelectWrapper icon={<CalendarDays size={16} />}>
                    <select
                      value={String(eventName ?? "")}
                      onChange={(e) => {
                        const selectedCode = e.target.value;
                        const selectedEvent = events.find(
                          (event) => String(event.Code) === selectedCode
                        );

                        setEventName(selectedCode);
                        if (selectedEvent) {
                          setEventNameText(String(selectedEvent.DescA ?? ""));
                          setOriginalEventNameText(String(selectedEvent.DescA ?? ""));
                        }
                      }}
                      className={selectClass}
                      disabled={isLocked || eventsIsLoading}
                    >
                      <option value="">
                        {eventsIsLoading ? "جاري تحميل الأحداث..." : "اختر الحدث المكرر"}
                      </option>

                      {/* Keep the currently saved event visible even if the lookup
                          response does not include it in the current event list. */}
                      {eventName &&
                        !events.some((event) => String(event.Code) === String(eventName)) && (
                          <option value={String(eventName)}>
                            {eventNameText || "الحدث المحدد"}
                          </option>
                        )}

                      {events
                      .filter((entry) => entry.IsRepeated === true)
                      .map((entry) => (
                        <option key={entry.Code} value={entry.Code}>
                          {entry.DescA}
                        </option>
                      ))}
                    </select>
                  </SelectWrapper>
                ) : (
                  <div className="relative w-full">
                    <InputWrapper icon={<CalendarDays size={16} />}>
                      <input
                        type="text"
                        value={eventNameText}
                        onChange={(e) => {
                          const value = e.target.value;
                          setEventNameText(value);
                          setEventName("");
                          setShowEventSuggestions(value.trim().length > 0);
                        }}
                        onFocus={() => {
                          if (eventNameText.trim()) {
                            setShowEventSuggestions(true);
                          }
                        }}
                        onBlur={() => {
                          setTimeout(() => {
                            setShowEventSuggestions(false);
                          }, 150);
                        }}
                        placeholder="اكتب اسم ال Event"
                        className={inputClass} 
                        disabled={isLocked}
                      />
                    </InputWrapper>

                    {showEventSuggestions && eventNameText.trim() && (
                      <div className="absolute right-0 left-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_10px_30px_rgba(15,23,42,0.10)]">
                        {filteredEvents.length > 0 ? (
                          <div className="max-h-55 overflow-y-auto py-1">
                            {filteredEvents.map((event) => (
                              <button
                                key={event.Code}
                                type="button"
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  setEventNameText(event.DescA);
                                  setEventName(String(event.Code));
                                  setOriginalEventNameText(event.DescA);
                                  setShowEventSuggestions(false);
                                }}
                                className="flex w-full items-center gap-2 px-3 py-2.5 text-right text-xs text-[#4A4A4A] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
                              >
                                <CalendarDays size={14} className="shrink-0 text-[#8F887A] dark:text-[#8F887A]" />
                                <span className="truncate">{event.DescA}</span>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="p-3">
                            <div className={`mb-2 text-[11px]  ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
                              {eventName ? "تم تعديل اسم ال Event" : "لا يوجد Event مطابق"}
                            </div>

                            <button
                              type="button"
                              disabled={isAddingEvent || isUpdatingEvent}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={async () => {
                                const value = eventNameText.trim();

                                if (!value) return;

                                try {
                                  if (eventName) {
                                    await updateEvent({
                                      code: Number(eventName),
                                      DescA: value,
                                    }).unwrap();

                                    setOriginalEventNameText(value);
                                    setEventNameText(value);
                                    setShowEventSuggestions(false);

                                    await refetchEvents();

                                    toast.success("تم تعديل ال Event بنجاح");
                                    return;
                                  }

                                  const result = await addEvent({
                                    DescA: value,
                                    isRepeated: false
                                  }).unwrap();

                                  const newCode =
                                    result?.Code ?? result?.data?.Code;

                                  if (!newCode) {
                                    toast.error(
                                      "تمت إضافة ال Event ولكن لم يتم إرجاع الكود"
                                    );
                                    return;
                                  }

                                  setEventName(String(newCode));
                                  setEventNameText(value);
                                  setOriginalEventNameText(value);
                                  setShowEventSuggestions(false);

                                  await refetchEvents();

                                  toast.success("تمت إضافة ال Event بنجاح");
                                } catch (error: unknown) {
                                  console.error("Event Error:", error);

                                  toast.error(
                                    getApiErrorMessage(
                                      error,
                                      "حدث خطأ أثناء حفظ ال Event"
                                    )
                                  );
                                }
                              }}
                              className="flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-[#F7B83E] px-3 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {eventName ? (
                                <>
                                  <Pencil size={15} />
                                  {isUpdatingEvent ? "جاري التعديل..." : `تعديل "${eventNameText.trim()}"`}
                                </>
                              ) : (
                                <>
                                  <Plus size={15} />
                                  {isAddingEvent ? "جاري الإضافة..." : `إضافة "${eventNameText.trim()}"`}
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </FormGroup>
            </div>

            {/* HYMN */}

            <FormGroup label="اسم الترنيمه">
              <SelectWrapper
                isAdmin={isAdmin}
                icon={<Music2 size={16} />}
                onAdd={() => openAddModal("song")}
                disabled={isLocked || songsIsLoading}
              >
                <select
                  value={hymnName}
                  onChange={(e) => setHymnName(e.target.value)}
                  className={selectClass}
                  disabled={isLocked || songsIsLoading}
                >
                  <option value="">
                    {songsIsLoading ? "جاري تحميل الترانيم..." : "اختر ترنيمه"}
                  </option>

                  {songs.map((song) => (
                    <option key={song.Code} value={song.Code}>
                      {song.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* SPEAKER */}

            <FormGroup label="اسم المتكلم">
              <SpeakersSelector
                onAdd={() => openAddModal("speaker")}
                isAdmin={isAdmin}
                speakers={speakers}
                selectedCodes={selectedSpeakerCode}
                disabled={speakersIsLoading || isLocked }
                loading={speakersIsLoading}
                onSelectedChange={setSelectedSpeakerCode}
              />
            </FormGroup>

            {/* THUMBNAILS TOGGLE - same control as AddVideoPage */}
            {!isViewer && (
              <FormGroup label="Thumbnails">
                <div className={`flex h-11 items-center gap-2 rounded-lg border p-1 ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
                  <button
                    type="button"
                    aria-pressed={thumbnailEnabled}
                    disabled={isLocked}
                    onClick={() => toggleThumbnails(true)}
                    className={`flex h-full flex-1 items-center justify-center rounded-md text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${thumbnailEnabled ? "bg-[#F7B83E] text-[#2B2B2B]" : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#766F63] hover:bg-[#FFF6E0]"}`}
                  >
                    نعم
                  </button>
                  <button
                    type="button"
                    aria-pressed={!thumbnailEnabled}
                    disabled={isLocked}
                    onClick={() => toggleThumbnails(false)}
                    className={`flex h-full flex-1 items-center justify-center rounded-md text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${!thumbnailEnabled ? "bg-[#F7B83E] text-[#2B2B2B]" : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#766F63] hover:bg-[#FFF6E0]"}`}
                  >
                    لا
                  </button>
                </div>
              </FormGroup>
            )}

            {/* CONTENT TYPE */}

            {isAdmin && (
              <FormGroup label="نوع المحتوى">
                <SelectWrapper icon={<Layers size={16} />}>
                  <select
                    value={contentType}
                    onChange={(e) => setContentType(e.target.value)}
                    className={selectClass}
                    disabled={isLocked || contentTypesIsLoading}
                  >
                    <option value="">
                      {contentTypesIsLoading ? "جاري تحميل أنواع المحتوى..." : "اختر نوع المحتوى"}
                    </option>

                    {contentTypes.map((type) => (
                      <option key={type.Code} value={type.Code}>
                        {type.DescA}
                      </option>
                    ))}
                  </select>
                </SelectWrapper>
              </FormGroup>
            )}
          </div>

        
          {/* SOCIAL LINKS */}

          <div className="mt-5">
            <div className="grid grid-cols-4 gap-5 max-[1100px]:grid-cols-2 max-[600px]:grid-cols-1">
              <FormGroup label="قناة / صفحة الرفع الرئيسية">
                <SelectWrapper
                  isAdmin={isAdmin}
                  icon={<Video size={16} />}
                  onAdd={() => openAddModal("channel")}
                >
                  <select
                    value={channelName}
                    onChange={(e) => setChannelName(e.target.value)}
                    className={selectClass}
                    disabled={isLocked || channelsIsLoading}
                  >
                    <option value="">
                      {channelsIsLoading ? "جاري تحميل القنوات..." : "اختر قناة"}
                    </option>

                    {channels.map((channel) => (
                      <option key={channel.Code} value={channel.Code}>
                        {channel.DescA}
                      </option>
                    ))}
                  </select>
                </SelectWrapper>
              </FormGroup>

              <FormGroup label="رابط YouTube">
                <InputWrapper icon={<Video size={16} />}>
                  <input
                    type="url"
                    value={youtubeLink}
                    onChange={(e) => setYoutubeLink(e.target.value)}
                    placeholder="رابط YouTube"
                    className={inputClass}
                    disabled={isLocked}
                  />
                </InputWrapper>
              </FormGroup>

              <FormGroup label="رابط Facebook">
                <InputWrapper icon={<Share2 size={16} />}>
                  <input
                    type="url"
                    value={facebookLink}
                    onChange={(e) => setFacebookLink(e.target.value)}
                    placeholder="رابط Facebook"
                    className={inputClass}
                    disabled={isLocked}
                  />
                </InputWrapper>
              </FormGroup>

              <FormGroup label="رابط Instagram">
                <InputWrapper icon={<Globe2 size={16} />}>
                  <input
                    type="url"
                    value={instagramLink}
                    onChange={(e) => setInstagramLink(e.target.value)}
                    placeholder="رابط Instagram"
                    className={inputClass}
                    disabled={isLocked}
                  />
                </InputWrapper>
              </FormGroup>
            </div>

            {youtubeLink.trim() &&
              facebookLink.trim() &&
              instagramLink.trim() && (
                <div className="mt-4">
                  <div className="mb-2 text-[11px] font-semibold text-[#766F63] dark:text-[#B8B0A0]">
                    روابط النشر
                  </div>

                  <div className="grid grid-cols-3 gap-3 max-[600px]:grid-cols-1">
                    <a
                      href={youtubeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-600 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                      <Video size={15} />
                      فتح YouTube
                    </a>

                    <a
                      href={facebookLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#F7B83E]/20 dark:border-[#F7D75A]/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-[#F7B83E] dark:text-[#F7D75A] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
                    >
                      <Share2 size={15} />
                      فتح Facebook
                    </a>

                    <a
                      href={instagramLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-pink-200 dark:border-pink-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-pink-600 dark:text-pink-400 transition hover:bg-pink-50 dark:hover:bg-pink-500/10"
                    >
                      <Globe2 size={15} />
                      فتح Instagram
                    </a>
                  </div>
                </div>
              )}
          </div>
        </div>
      </section>
      

      {/* ==================================================
          PRODUCT CONTENT
          ================================================== */}

      <section className="mt-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
        <SectionHeader
          icon={<Package size={19} />}
          title="محتوى المنتج"
          description="البيانات الأساسية لمحتوى المنتج"
        />

        <div className="p-6 max-[600px]:p-4">
          <div className="grid grid-cols-5 gap-5 max-[1100px]:grid-cols-3 max-[700px]:grid-cols-2 max-[500px]:grid-cols-1">

            <FormGroup label="المحتوى 1">
              <InputWrapper icon={<Package size={16} />}>
                <input
                  type="text"
                  value={content1}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (countWords(value) <= 2) setContent1(value);
                  }}
                  placeholder="المحتوى 1"
                  className={inputClass}
                  disabled={isLocked}
                />
              </InputWrapper>
            </FormGroup>

            <FormGroup label="المحتوى 2">
              <InputWrapper icon={<Package size={16} />}>
                <input
                  type="text"
                  value={content2}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (countWords(value) <= 2) setContent2(value);
                  }}
                  placeholder="المحتوى 2"
                  className={inputClass}
                  disabled={isLocked}
                />
              </InputWrapper>
            </FormGroup>

            <FormGroup label="المحتوى 3">
              <InputWrapper icon={<Package size={16} />}>
                <input
                  type="text"
                  value={content3}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (countWords(value) <= 2) setContent3(value);
                  }}
                  placeholder="المحتوى 3"
                  className={inputClass}
                  disabled={isLocked}
                />
              </InputWrapper>
            </FormGroup>

            <FormGroup label="المحتوى 4">
              <InputWrapper icon={<Package size={16} />}>
                <input
                  type="text"
                  value={content4}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (countWords(value) <= 2) setContent4(value);
                  }}
                  placeholder="المحتوى 4"
                  className={inputClass}
                  disabled={isLocked}
                />
              </InputWrapper>
            </FormGroup>

            <FormGroup label="شخصية محورية">
              <InputWrapper icon={<User2Icon size={16} />}>
                <input
                  type="text"
                  value={content5}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (countWords(value) <= 2) setContent5(value);
                  }}
                  placeholder="شخصية محورية"
                  className={inputClass}
                  disabled={isLocked}
                />
              </InputWrapper>
            </FormGroup>

          </div>
        </div>

        {/* REMARKS */}
        <div className="p-6 max-[600px]:p-4">
          <FormGroup label="ملاحظات">
            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              disabled={isLocked}
              maxLength={1000}
              rows={4}
              placeholder="اكتب أي ملاحظات إضافية..."
              className={`w-full resize-y rounded-[9px] border px-3 py-2.5 text-sm outline-none transition-colors ${
                darkMode
                  ? "border-[#4A443B] bg-[#26231F] text-[#FAF6EC] placeholder:text-[#8F887A] focus:border-[#F7B83E]"
                  : "border-[#E6DCC6] bg-white text-[#363636] placeholder:text-[#A39A8B] focus:border-[#F7B83E]"
              } disabled:cursor-not-allowed disabled:opacity-60`}
            />
            <div
              className={`mt-1 text-left text-[11px] ${
                darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"
              }`}
            >
              {remarks.length}/1000
            </div>
          </FormGroup>
        </div>
      </section>
      

      {/* ==================================================
          VIDEO / TRANSLATION / THUMBNAIL FILES
          ================================================== */}

      <section className={`mb-5.5 mt-5 overflow-hidden rounded-[14px] border shadow-[0_5px_20px_rgba(15,23,42,0.035)] ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
        <div className={`flex min-h-19.5 items-center gap-3 border-b px-6 py-5 max-[600px]:px-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
          <div className={`flex h-9.5 w-9.5 items-center justify-center rounded-[10px] ${darkMode ? "bg-red-500/10 text-[#FF7A7A]" : "bg-red-50 text-[#C62F2F]"}`}><FileVideo size={20} /></div>
          <div>
            <h3 className={`text-[15px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>ملفات الفيديو والترجمة والصورة</h3>
            <span className={`mt-0.5 block text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>إدارة الفيديو وملف الترجمة والصورة التعريفية بنفس تصميم صفحة الإضافة</span>
          </div>
        </div>

<div className="p-6 max-[600px]:p-4">
          {!isViewer ? (
            <>
              <input ref={videoInputRef} type="file" accept="video/mp4,video/webm,video/ogg,.mkv,.avi,.mov" onChange={handleVideoSelect} disabled={isLocked} hidden />

              <div className={`grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 ${isSeparateTranslation ? "xl:grid-cols-3" : "xl:grid-cols-2"}`}>
                {/* VIDEO CARD */}
                <div className={`flex h-105 min-w-0 flex-col overflow-hidden rounded-xl border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
                  <div className={`flex h-11 shrink-0 items-center justify-between border-b px-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
                    <span className={`text-xs font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>ملف الفيديو</span><span className="text-[10px] text-red-500">*</span>
                  </div>
                  <div className={`flex min-h-0 flex-1 flex-col items-stretch justify-center overflow-hidden p-3 ${darkMode ? "bg-[#171614]" : "bg-[#F8F7F3]"}`}>
                    <div className="mb-3 grid shrink-0 grid-cols-2 gap-2">
                      <button type="button" disabled={isLocked} onClick={() => { setVideoSource("device"); closeServerBrowser(); }} className={`flex h-9 items-center justify-center gap-2 rounded-lg border text-[11px] font-semibold disabled:opacity-50 ${videoSource === "device" ? "border-[#F7B83E] bg-[#FFF6E0] text-[#9A5B00] dark:bg-[#3D3320] dark:text-[#F7D75A]" : darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#B8B0A0]" : "border-[#E6DCC6] bg-white text-[#766F63]"}`}><UploadCloud size={14} /> من الجهاز</button>
                      <button type="button" disabled={isLocked} onClick={() => { setVideoSource("server"); openServerBrowser(); }} className={`flex h-9 items-center justify-center gap-2 rounded-lg border text-[11px] font-semibold disabled:opacity-50 ${videoSource === "server" ? "border-[#F7B83E] bg-[#FFF6E0] text-[#9A5B00] dark:bg-[#3D3320] dark:text-[#F7D75A]" : darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#B8B0A0]" : "border-[#E6DCC6] bg-white text-[#766F63]"}`}><Folder size={14} /> من السيرفر</button>
                    </div>

                    {videoSource === "device" ? (
                      <div onDragOver={(event) => { event.preventDefault(); if (!isLocked) setIsVideoDragging(true); }} onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setIsVideoDragging(false); }} onDrop={handleVideoDrop} className={`flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border-2 border-dashed ${isVideoDragging ? "border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#3D3320]" : darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
                        {videoUrl ? (
                          <>
                            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black">
                              <video src={videoUrl} controls playsInline preload="metadata" className="h-full max-h-full w-full object-contain">متصفحك لا يدعم تشغيل الفيديو.</video>
                            </div>
                            <div className={`flex h-19 shrink-0 items-center justify-between gap-2 border-t px-3 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
                              <div className="flex min-w-0 items-center gap-2"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 dark:bg-red-500/10"><FileVideo size={19} /></div><div className="min-w-0"><p className={`truncate text-xs font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>{videoFile?.name ?? existingVideoDisplayedName ?? existingVideoFileName}</p><p className={`mt-1 text-[10px] ${darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"}`}>{videoFile ? `${formatFileSize(videoFile.size)}${videoDuration ? ` · ${videoDuration}` : ""}` : "الفيديو الحالي"}</p></div></div>
                              <button type="button" disabled={isLocked} onClick={() => videoInputRef.current?.click()} className="shrink-0 rounded-lg bg-[#FFF6E0] px-2.5 py-2 text-[10px] font-semibold text-[#9A5B00] disabled:opacity-50 dark:bg-[#38332D] dark:text-[#F7B83E]">تغيير</button>
                              {videoFile && <button type="button" disabled={isLocked} onClick={handleRemoveVideo} className="shrink-0 rounded-lg border border-red-200 p-2 text-red-500 dark:border-red-500/30"><Trash2 size={14} /></button>}
                            </div>
                          </>
                        ) : (
                          <button type="button" disabled={isLocked} onClick={() => videoInputRef.current?.click()} className={`flex h-full w-full flex-col items-center justify-center gap-3 text-center text-xs disabled:opacity-50 ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}><UploadCloud size={36} className="text-[#F7B83E]" /><span>اسحب ملف الفيديو هنا أو اختره من جهازك</span><span className="rounded-lg bg-[#FFF6E0] px-4 py-2 font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">Browse</span><span className="text-[10px]">MP4 · WebM · MOV · AVI · MKV</span></button>
                        )}
                      </div>
                    ) : (
                      <div className={`flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
                        {showServerBrowser ? (
                          <>
                            <input type="search" value={serverSearch} onChange={(event) => handleServerSearch(event.target.value)} placeholder="ابحث باسم الفيديو..." className={`h-9 shrink-0 border-b px-3 text-xs outline-none ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#FAF6EC]" : "border-[#E6DCC6] bg-white text-[#363636]"}`} />
                            <div className="min-h-0 flex-1 overflow-y-auto">
                              {isLoadingServerVideos ? <p className={`p-5 text-center text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>جاري تحميل الملفات...</p> : serverVideosError ? <p className="p-4 text-center text-xs text-red-500">{getApiErrorMessage(serverVideosError, "تعذر تحميل فيديوهات السيرفر.")}</p> : serverVideos.length === 0 ? <p className={`p-5 text-center text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>لا توجد فيديوهات مطابقة</p> : serverVideos.map((serverVideo) => <button key={serverVideo.relativePath} type="button" disabled={isLocked} onClick={() => { handleServerVideoSelect(serverVideo.name); closeServerBrowser(); }} className={`flex w-full items-center gap-2 border-b p-2.5 text-right text-xs disabled:opacity-50 ${darkMode ? "border-[#4A443B] text-[#FAF6EC] hover:bg-[#38332D]" : "border-[#E6DCC6] text-[#363636] hover:bg-[#FFF6E0]"}`}><FileVideo size={17} className="shrink-0 text-red-500" /><span className="min-w-0 flex-1 truncate">{serverVideo.name}</span><span className="shrink-0 text-[10px] text-[#8F887A]">{formatFileSize(serverVideo.size)}</span></button>)}
                            </div>
                            <div className={`flex h-10 shrink-0 items-center justify-between px-3 text-[10px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}><span>{serverTotal} ملف</span><div className="flex items-center gap-2"><button type="button" disabled={serverPage <= 1 || isLoadingServerVideos} onClick={() => handleServerPageChange(serverPage - 1)} className="disabled:opacity-40">السابق</button><span>{serverPage}/{serverTotalPages}</span><button type="button" disabled={serverPage >= serverTotalPages || isLoadingServerVideos} onClick={() => handleServerPageChange(serverPage + 1)} className="disabled:opacity-40">التالي</button></div></div>
                          </>
                        ) : videoUrl ? (
                          <>
                            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black"><video src={videoUrl} controls playsInline preload="metadata" className="h-full max-h-full w-full object-contain" /></div>
                            <div className={`flex h-19 shrink-0 items-center justify-between gap-2 border-t px-3 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}><div className="flex min-w-0 items-center gap-2"><FileVideo size={19} className="shrink-0 text-red-500" /><span className={`truncate text-xs font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>{serverFileName || existingVideoDisplayedName || existingVideoFileName}</span></div><button type="button" disabled={isLocked} onClick={openServerBrowser} className="shrink-0 rounded-lg bg-[#FFF6E0] px-2.5 py-2 text-[10px] font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">تغيير</button></div>
                          </>
                        ) : <button type="button" disabled={isLocked} onClick={openServerBrowser} className={`flex h-full flex-col items-center justify-center gap-3 text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}><Folder size={34} className="text-[#F7B83E]" /><span>اختر فيديو من ملفات السيرفر</span><span className="rounded-lg bg-[#FFF6E0] px-4 py-2 font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">اختيار فيديو</span></button>}
                      </div>
                    )}
                  </div>
                </div>

                {/* TRANSLATION CARD */}
                {isSeparateTranslation && (
                  <div className={`flex h-105 min-w-0 flex-col overflow-hidden rounded-xl border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
                    <div className={`flex h-11 shrink-0 items-center justify-between border-b px-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}><span className={`text-xs font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>ملف الترجمة</span><span className="text-[10px] text-red-500">*</span></div>
                    <input ref={translationInputRef} type="file" accept=".srt,.vtt,.txt,.ass,.ssa" hidden onChange={handleTranslationSelect} disabled={isLocked} />
                    <div onDragOver={handleTranslationDragOver} onDragLeave={handleTranslationDragLeave} onDrop={handleTranslationDrop} className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 ${darkMode ? "bg-[#171614]" : "bg-[#F8F7F3]"} ${isTranslationDragging ? "ring-2 ring-inset ring-[#F7B83E]" : ""}`}>
                      {translationFile || existingTranslationFileName ? <div className={`flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg border border-dashed ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFFDF8]"}`}><div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#38332D]"><Languages size={42} /></div><span className={`max-w-[90%] truncate text-sm font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`} title={translationFile?.name ?? existingTranslationDisplayedName ?? existingTranslationFileName}>{translationFile?.name ?? existingTranslationDisplayedName ?? existingTranslationFileName}</span><span className={`text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"}`}>{translationFile ? formatFileSize(translationFile.size) : "ملف الترجمة الحالي"}</span></div> : <button type="button" disabled={isLocked} onClick={() => translationInputRef.current?.click()} className={`flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed text-center text-xs disabled:opacity-50 ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#B8B0A0]" : "border-[#E6DCC6] bg-[#FFFDF8] text-[#8F887A]"}`}><UploadCloud size={34} className="text-[#F7B83E]" /><span>اسحب ملف الترجمة هنا أو اختره من جهازك</span><span className="rounded-lg bg-[#FFF6E0] px-4 py-2 font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">Browse</span></button>}
                    </div>
                    <div className={`flex h-19 shrink-0 items-center justify-between gap-3 border-t px-4 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}><div className="flex min-w-0 items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#38332D]"><Languages size={20} /></div><div className="min-w-0"><p className={`truncate text-xs font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>{translationFile?.name ?? existingTranslationDisplayedName ?? existingTranslationFileName ?? "لم يتم اختيار ملف ترجمة"}</p><p className={`mt-1 text-[10px] ${darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"}`}>{translationFile ? formatFileSize(translationFile.size) : existingTranslationFileName ? "ملف الترجمة الحالي" : "SRT · VTT · TXT · ASS"}</p></div></div>{translationFile || existingTranslationFileName ? <div className="flex shrink-0 items-center gap-2"><button type="button" disabled={isLocked} onClick={() => translationInputRef.current?.click()} className="rounded-lg bg-[#FFF6E0] px-3 py-2 text-[11px] font-semibold text-[#9A5B00] disabled:opacity-50 dark:bg-[#38332D] dark:text-[#F7B83E]">تغيير</button>{translationFile && <button type="button" disabled={isLocked} onClick={handleRemoveTranslationFile} className="rounded-lg border border-red-200 p-2 text-red-500 disabled:opacity-50 dark:border-red-500/30" aria-label="حذف ملف الترجمة"><Trash2 size={15} /></button>}</div> : <button type="button" disabled={isLocked} onClick={() => translationInputRef.current?.click()} className="shrink-0 rounded-lg bg-[#FFF6E0] px-3 py-2 text-[11px] font-semibold text-[#9A5B00] disabled:opacity-50 dark:bg-[#38332D] dark:text-[#F7B83E]">اختيار</button>}</div>
                  </div>
                )}

                {/* THUMBNAIL CARD */}
                {thumbnailEnabled && (
  <div
    className={`flex h-105 min-w-0 flex-col overflow-hidden rounded-xl border ${
      darkMode
        ? "border-[#4A443B] bg-[#26231F]"
        : "border-[#E6DCC6] bg-white"
    }`}
  >
    {/* HEADER */}
    <div
      className={`flex h-11 shrink-0 items-center justify-between border-b px-4 ${
        darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
      }`}
    >
      <span
        className={`text-xs font-semibold ${
          darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
        }`}
      >
        Thumbnails
      </span>
      <span className="text-[10px] text-red-500">*</span>
    </div>

    <input
      ref={thumbnailInputRef}
      type="file"
      accept="image/png,image/jpeg,image/webp"
      onChange={handleThumbnailSelect}
      disabled={isLocked}
      hidden
    />

    {/* PREVIEW */}
    <div
      onDragOver={(event) => {
        event.preventDefault();
        if (!isLocked) setIsThumbnailDragging(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setIsThumbnailDragging(false);
        }
      }}
      onDrop={(event) => {
        event.preventDefault();
        setIsThumbnailDragging(false);

        if (!isLocked && event.dataTransfer.files[0]) {
          const transfer = new DataTransfer();
          transfer.items.add(event.dataTransfer.files[0]);

          if (thumbnailInputRef.current) {
            thumbnailInputRef.current.files = transfer.files;

            handleThumbnailSelect({
              target: thumbnailInputRef.current,
            } as ChangeEvent<HTMLInputElement>);
          }
        }
      }}
      className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 ${
        darkMode ? "bg-[#171614]" : "bg-[#F8F7F3]"
      } ${isThumbnailDragging ? "ring-2 ring-inset ring-[#F7B83E]" : ""}`}
    >
      {thumbnailUrl ? (
        <div
          className={`flex h-full w-full items-center justify-center rounded-lg border border-dashed p-2 ${
            darkMode
              ? "border-[#4A443B] bg-[#26231F]"
              : "border-[#E6DCC6] bg-[#FFFDF8]"
          }`}
        >
          <img
            src={thumbnailUrl}
            alt="Thumbnails preview"
            className="h-full w-full rounded-md object-contain"
          />
        </div>
      ) : (
        <button
          type="button"
          disabled={isLocked}
          onClick={() => thumbnailInputRef.current?.click()}
          className={`flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed text-center text-xs disabled:opacity-50 ${
            darkMode
              ? "border-[#4A443B] bg-[#26231F] text-[#B8B0A0]"
              : "border-[#E6DCC6] bg-[#FFFDF8] text-[#8F887A]"
          }`}
        >
          <ImagePlus size={36} className="text-[#F7B83E]" />
          <span>اسحب صورة Thumbnails هنا أو اخترها من جهازك</span>
          <span className="rounded-lg bg-[#FFF6E0] px-4 py-2 font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">
            Browse
          </span>
        </button>
      )}
    </div>

    {/* FOOTER */}
    <div
      className={`flex h-19 shrink-0 items-center justify-between gap-3 border-t px-4 ${
        darkMode
          ? "border-[#4A443B] bg-[#2E2A25]"
          : "border-[#E6DCC6] bg-white"
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#38332D]">
          <ImagePlus size={20} />
        </div>

        <div className="min-w-0">
          <p
            className={`truncate text-xs font-semibold ${
              darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
            }`}
          >
            {thumbnailFile?.name ??
              existingThumbnailDisplayedName ??
              existingThumbnailFileName ??
              "لم يتم اختيار صورة"}
          </p>

          <p
            className={`mt-1 text-[10px] ${
              darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"
            }`}
          >
            {thumbnailFile
              ? formatFileSize(thumbnailFile.size)
              : "PNG · JPG · WEBP"}
          </p>
        </div>
      </div>

      {thumbnailFile || existingThumbnailFileName ? (
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            disabled={isLocked}
            onClick={() => thumbnailInputRef.current?.click()}
            className="rounded-lg bg-[#FFF6E0] px-3 py-2 text-[11px] font-semibold text-[#9A5B00] disabled:opacity-50 dark:bg-[#38332D] dark:text-[#F7B83E]"
          >
            تغيير
          </button>

          {thumbnailFile && (
            <button
              type="button"
              disabled={isLocked}
              onClick={handleRemoveThumbnail}
              className="rounded-lg border border-red-200 p-2 text-red-500 disabled:opacity-50 dark:border-red-500/30"
              aria-label="حذف Thumbnails"
            >
              <Trash2 size={15} />
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          disabled={isLocked}
          onClick={() => thumbnailInputRef.current?.click()}
          className="shrink-0 rounded-lg bg-[#FFF6E0] px-3 py-2 text-[11px] font-semibold text-[#9A5B00] disabled:opacity-50 dark:bg-[#38332D] dark:text-[#F7B83E]"
        >
          اختيار
        </button>
      )}
    </div>
  </div>
 )}
                </div>
                </>

          ) : (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              <div className={`overflow-hidden rounded-xl border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
                <div className={`flex h-11 items-center border-b px-4 text-xs font-semibold ${darkMode ? "border-[#4A443B] text-[#FAF6EC]" : "border-[#E6DCC6] text-[#363636]"}`}>
                  ملف الفيديو
                </div>
                <div className="flex h-80 items-center justify-center overflow-hidden bg-black">
                  {videoUrl ? (
                    <video src={videoUrl} controls playsInline preload="metadata" className="h-full w-full object-contain" />
                  ) : (
                    <FileVideo size={42} className="text-[#8F887A]" />
                  )}
                </div>
                <div className={`p-3 text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
                  {existingVideoDisplayedName || existingVideoFileName || "لا يوجد فيديو"}
                </div>
              </div>

              {thumbnailUrl && (
                <div className={`overflow-hidden rounded-xl border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
                  <div className={`flex h-11 items-center border-b px-4 text-xs font-semibold ${darkMode ? "border-[#4A443B] text-[#FAF6EC]" : "border-[#E6DCC6] text-[#363636]"}`}>
                    Thumbnails
                  </div>
                  <div className="flex h-80 items-center justify-center bg-black p-3">
                    <img src={thumbnailUrl} alt="Thumbnails" className="h-full w-full object-contain" />
                  </div>
                </div>
              )}
            </div>
          )}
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

      {/* ==================================================
          DUPLICATE CHECK MODAL
      ================================================== */}

      {showDuplicateModal && (
        <div
          className="fixed inset-0 z-120 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDuplicateModal();
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="duplicate-modal-title"
            dir="rtl"
            className={`max-h-[88vh] w-full max-w-2xl overflow-hidden rounded-2xl border shadow-2xl ${
              darkMode
                ? "border-[#4A443B] bg-[#2E2A25] text-[#FAF6EC]"
                : "border-[#E6DCC6] bg-white text-[#363636]"
            }`}
          >
            {/* HEADER */}
            <header
              className={`flex items-center justify-between gap-3 border-b px-5 py-4 ${
                darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                  <AlertTriangle size={21} />
                </span>

                <div>
                  <h2
                    id="duplicate-modal-title"
                    className="text-sm font-bold"
                  >
                    تم العثور على بيانات مكررة
                  </h2>

                  <p
                    className={`mt-1 text-[11px] ${
                      darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"
                    }`}
                  >
                    راجع الفيديوهات السابقة قبل حفظ التعديلات.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDuplicateModal}
                aria-label="إغلاق"
                className={`rounded-lg p-2 transition ${
                  darkMode
                    ? "text-[#B8B0A0] hover:bg-[#38332D] hover:text-white"
                    : "text-[#766F63] hover:bg-[#FFF6E0]"
                }`}
              >
                <X size={18} />
              </button>
            </header>

            {/* CONTENT */}
            <div className="max-h-[calc(88vh-150px)] space-y-5 overflow-y-auto p-5">

              {/* PRODUCT DUPLICATES */}
              {duplicateMatches.productMatches.length > 0 && (
                <section>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h3 className="text-xs font-bold">
                      اسم المنتج مكرر
                    </h3>

                    <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                      {duplicateMatches.productMatches.length} فيديو
                    </span>
                  </div>

                  <div className="space-y-2">
                    {duplicateMatches.productMatches.map((match) => (
                      <div
                        key={`product-${match.videoCode}`}
                        className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 ${
                          darkMode
                            ? "border-[#4A443B] bg-[#26231F]"
                            : "border-[#E6DCC6] bg-[#FFFDF8]"
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold">
                            {match.productName || "بدون اسم"}
                          </p>

                          <p
                            className={`mt-1 text-[11px] ${
                              darkMode
                                ? "text-[#B8B0A0]"
                                : "text-[#766F63]"
                            }`}
                          >
                            اسم ال Event : {match.eventName || "—"}
                          </p>

                          <p
                            className={`mt-1 text-[10px] ${
                              darkMode
                                ? "text-[#8F887A]"
                                : "text-[#8F887A]"
                            }`}
                          >
                            {match.date
                              ? new Date(match.date).toLocaleDateString("ar-EG")
                              : "—"}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            window.open(
                              `/videos/edit/${match.videoCode}`,
                              "_blank",
                              "noopener,noreferrer"
                            );
                          }}
                          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#F7B83E]/50 px-3 py-2 text-[11px] font-semibold text-[#A96800] transition hover:bg-[#FFF6E0] dark:text-[#F7B83E] dark:hover:bg-[#38332D]"
                        >
                          <ExternalLink size={14} />
                          مشاهدة في تبويب جديد
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* EVENT DUPLICATES */}
              {duplicateMatches.eventMatches.length > 0 && (
                <section>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h3 className="text-xs font-bold">
                      ال Event الغير متكرر مستخدم سابقًا
                    </h3>

                    <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                      {duplicateMatches.eventMatches.length} فيديو
                    </span>
                  </div>

                  <div className="space-y-2">
                    {duplicateMatches.eventMatches.map((match) => (
                      <div
                        key={`event-${match.videoCode}`}
                        className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 ${
                          darkMode
                            ? "border-[#4A443B] bg-[#26231F]"
                            : "border-[#E6DCC6] bg-[#FFFDF8]"
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold">
                            {match.productName || "بدون اسم"}
                          </p>

                          <p
                            className={`mt-1 text-[11px] ${
                              darkMode
                                ? "text-[#B8B0A0]"
                                : "text-[#766F63]"
                            }`}
                          >
                            اسم ال Event : {match.eventName || "—"}
                          </p>

                          <p className="mt-1 text-[10px] text-[#8F887A]">
                            {match.date
                              ? new Date(match.date).toLocaleDateString("ar-EG")
                              : "—"}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            window.open(
                              `/videos/edit/${match.videoCode}`,
                              "_blank",
                              "noopener,noreferrer"
                            );
                          }}
                          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#F7B83E]/50 px-3 py-2 text-[11px] font-semibold text-[#A96800] transition hover:bg-[#FFF6E0] dark:text-[#F7B83E] dark:hover:bg-[#38332D]"
                        >
                          <ExternalLink size={14} />
                          مشاهدة في تبويب جديد
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* FOOTER */}
            <footer
              className={`flex flex-wrap items-center justify-end gap-2 border-t px-5 py-4 ${
                darkMode
                  ? "border-[#4A443B] bg-[#26231F]"
                  : "border-[#E6DCC6] bg-[#FFFDF8]"
              }`}
            >
              <button
                type="button"
                onClick={closeDuplicateModal}
                className={`rounded-lg border px-4 py-2.5 text-xs font-semibold transition ${
                  darkMode
                    ? "border-[#5A5348] text-[#E6E0D3] hover:bg-[#38332D]"
                    : "border-[#D8CEBA] text-[#5E5A52] hover:bg-white"
                }`}
              >
                إلغاء
              </button>

              <button
                type="button"
                onClick={handleSaveAnyway}
                disabled={isSaving || isSubmitting || isDeleting}
                className="rounded-lg bg-[#F7B83E] px-4 py-2.5 text-xs font-bold text-[#2B2B2B] transition hover:bg-[#F0A81F] disabled:cursor-not-allowed disabled:opacity-60"
              >
                حفظ على أي حال
              </button>
            </footer>
          </section>
        </div>
      )}

      {/* ==================================================
          UNSAVED CHANGES MODAL
          ================================================== */}

      {showUnsavedModal && (
        <div
          dir="rtl"
          className="
            fixed inset-0 z-9999 flex items-center justify-center
            bg-slate-950/50 p-4 backdrop-blur-sm
          "
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              cancelNavigation();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="unsaved-title"
            className={`
              w-full max-w-md overflow-hidden rounded-2xl
              border   
             ${darkMode ? "bg-[#2E2A25] border-[#4A443B] shadow-none" : "bg-white border-[#E6DCC6] shadow-2xl"}`}
          >
            <div className="flex items-start gap-4 p-6">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl  text-amber-600 ${darkMode ? "bg-[#26231F]" : "bg-amber-50"}`}>
                <AlertTriangle size={25} />
              </div>

              <div className="flex-1">
                <h3
                  id="unsaved-title"
                  className={`text-lg font-bold text-slate-900 ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}
                >
                  تعديلات غير محفوظة
                </h3>

                <p className={`mt-2 text-sm leading-7 ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
                  أنت أجريت تعديلات على بيانات الفيديو ولم تحفظها بعد.
                  هل تريد الخروج بدون حفظ التغييرات؟
                </p>
              </div>

              <button
                type="button"
                onClick={cancelNavigation}
                aria-label="إغلاق النافذة"
                className={`
                  rounded-lg p-1.5  transition
                  hover:bg-[#F0E8D6] hover:text-[#4A4A4A]
                 ${darkMode ? "text-[#FAF6EC]" : "text-[#8F887A]"}`}
              >
                <X size={19} />
              </button>
            </div>

            <div
              className={`
                flex flex-col-reverse gap-3 border-t border-slate-100
                 p-4 sm:flex-row sm:justify-start
               ${darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}`}
            >
              <button
                type="button"
                onClick={cancelNavigation}
                className={`
                  rounded-lg border  
                  px-5 py-2.5 text-sm font-semibold 
                  transition hover:bg-[#F0E8D6]
                 ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#FAF6EC]" : "bg-white border-[#E6DCC6] text-[#4A4A4A]"}`}
              >
                العودة للتعديل
              </button>

              <button
                type="button"
                onClick={confirmNavigation}
                className="
                  rounded-lg bg-red-600 px-5 py-2.5 text-sm
                  font-semibold text-white transition hover:bg-red-700
                "
              >
                الخروج بدون حفظ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================
          DELETE MODAL
          ================================================== */}

      {showDeleteModal && (
        <div
          dir="rtl"
          className="
            fixed inset-0 z-9999 flex items-center justify-center
            bg-slate-950/50 p-4 backdrop-blur-sm
          "
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isDeleting) {
              setShowDeleteModal(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            className={`
              w-full max-w-md overflow-hidden rounded-2xl
              border 
             ${darkMode ? "bg-[#2E2A25] border-[#4A443B] shadow-none" : "border-[#E6DCC6] bg-white shadow-2xl"}`}
          >
            <div className="flex items-start gap-4 p-6">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl  text-red-600 ${darkMode ? "bg-[#241010]" : "bg-red-50"}`}>
                <Trash2 size={25} />
              </div>

              <div className="flex-1">
                <h3
                  id="delete-modal-title"
                  className={`text-lg font-bold text-slate-900 ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}
                >
                  تأكيد حذف الفيديو
                </h3>

                <p className={`mt-2 text-sm leading-7  ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
                  هل أنت متأكد أنك تريد حذف هذا الفيديو؟

                  <span className="mt-1 block font-semibold text-red-600">
                    لا يمكن التراجع عن هذه العملية.
                  </span>
                </p>
              </div>
            </div>

            <div
              className={`
                flex flex-col-reverse gap-3 border-t border-slate-100
                 p-4 sm:flex-row sm:justify-start
               ${darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}`}
            >
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setShowDeleteModal(false)}
                className={`
                  rounded-lg border  bg-white
                  px-5 py-2.5 text-sm font-semibold 
                  transition hover:bg-[#F0E8D6]
                  disabled:cursor-not-allowed disabled:opacity-50
                 ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#FAF6EC]" : "bg-white border-[#E6DCC6] text-[#4A4A4A]"}`}
              >
                إلغاء
              </button>

              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDelete}
                className="
                  inline-flex items-center justify-center gap-2
                  rounded-lg bg-red-600 px-5 py-2.5 text-sm
                  font-semibold text-white transition hover:bg-red-700
                  disabled:cursor-not-allowed disabled:opacity-60
                "
              >
                <Trash2 size={17} />
                {isDeleting ? "جاري الحذف..." : "تأكيد الحذف"}
              </button>
            </div>
          </div>
        </div>
      )}

      <AddItemModal
        isOpen={isAddModalOpen}
        title={getAddModalTitle()}
        value={newValue}
        onChange={setNewValue}
        onClose={closeAddModal}
        onSave={handleAddItem}
      />


    </main>
  );
}















// /* eslint-disable @next/next/no-img-element */
// "use client";

// import { useRef, useState } from "react";
// import type { ChangeEvent } from "react";

// import Link from "next/link";

// import {
//   Building2,
//   Calendar,
//   CalendarDays,
//   FileVideo,
//   Folder,
//   Globe2,
//   ImagePlus,
//   Layers,
//   ListOrdered,
//   Languages,
//   Music2,
//   Package,
//   Plus,
//   Save,
//   Share2,
//   Trash2,
//   UploadCloud,
//   Video,
//   Workflow,
//   Grid3X3,
//   Grid2X2,
//   Rows3,
//   Pencil,
//   AlertTriangle,
//   X,
//   ChevronLeft,
//   RefreshCw,
//   Home,
//   Quote,
//   User2Icon,
// } from "lucide-react";

// import { formatFileSize } from "@/app/helpers/videoHelper";
// import { getArabicDayName } from "@/app/helpers/getArabicDayName";
// import { toast } from "sonner";
// import { getApiErrorMessage } from "@/app/helpers/edit-video/editVideo.helpers";
// import { useEditVideo } from "@/app/hooks/useEditVideo";
// import {
//   FormGroup,
//   InputWrapper,
//   inputClass,
//   SelectWrapper,
//   selectClass,
//   SectionHeader,
// } from "./EditVideoFormControls";
// import { useAuth } from "@/app/context/AuthContext";
// import { useSavedTheme } from "@/app/components/Layout/navbar";
// import SpeakersSelector from "../../ui/SpeakersSelector";
// import AddItemModal from "@/app/(archive)/videos/add/AddItemModal";

// type VideoSource = "device" | "server";

// export default function EditVideoPage() {
//   const darkMode = useSavedTheme();
//   const nextInputRef = useRef<HTMLSelectElement>(null);
//   const { user, isLoading: isAuthLoading } = useAuth();

//   const isViewer = user?.isViewer === true;

//   // UI state فقط لتحديد التبويب المفتوح.
//   // إدارة اختيار الفيديو نفسها تتم من خلال useEditVideo.
//   const [videoSource, setVideoSource] = useState<VideoSource>("device");
//   const [isThumbnailDragging, setIsThumbnailDragging] = useState(false);

//   const {

//     // isFormInitialized,

//     videoInputRef,
//     thumbnailInputRef,
//     translationInputRef,
//     dateInputRef,
//     router,

//     videoFile,
//     videoUrl,
//     videoDuration,

//     thumbnailFile,
//     thumbnailUrl,
//     existingThumbnailFileName,
//     thumbnailEnabled,
//     toggleThumbnails,

//     youtubeLink,
//     setYoutubeLink,
//     facebookLink,
//     setFacebookLink,
//     instagramLink,
//     setInstagramLink,

//     content1,
//     setContent1,
//     content2,
//     setContent2,
//     content3,
//     setContent3,
//     content4,
//     setContent4,
//     content5,
//     setContent5,
//     remarks,
//     setRemarks,

//     date,
//     setDate,

//     production1,
//     setProduction1,
//     production2,
//     setProduction2,

//     sector,
//     setSector,

//     translation,
//     setTranslation,
//     translationFile,
//     isTranslationDragging,
//     handleTranslationSelect,
//     handleTranslationDragOver,
//     handleTranslationDragLeave,
//     handleTranslationDrop,
//     handleRemoveTranslationFile,

//     authLoading,
//     isAuthenticated,
//     isAdmin,

//     itemsType,
//     itemsTypeIsLoading,

//     eventTypes,
//     eventTypesIsLoading,

//     productionLines,
//     productionLinesIsLoading,

//     sectors,
//     sectorsIsLoading,

//     productEntitiesOne,
//     productEntitiesOneIsLoading,

//     productEntitiesTwo,
//     productEntitiesTwoIsLoading,

//     songs,
//     songsIsLoading,

//     speakers,
//     speakersIsLoading,

//     events,
//     eventsIsLoading,
//     refetchEvents,

//     items,
//     itemsIsLoading,

//     itemsSer,
//     itemsSerIsLoading,

//     channels,
//     channelsIsLoading,

//     translations,
//     translationsIsLoading,

//     contentTypes,
//     contentTypesIsLoading,

//     video,
//     isVideoLoading,
//     isVideoError,
//     videoError,

//     isSaving,
//     isSubmitting,
//     isDeleting,

//     addEvent,
//     isAddingEvent,

//     updateEvent,
//     isUpdatingEvent,

//     contentType,
//     setContentType,

//     canEdit,
//     canDelete,
//     isLocked,

//     isVideoDragging,
//     setIsVideoDragging,

//     existingVideoFileName,

//     // Product
//     productType,
//     setProductType,

//     item,
//     setItem,

//     productName,
//     setProductName,

//     productSerial,
//     setProductSerial,

//     // Event
//     eventType,
//     setEventType,

//     eventName,
//     setEventName,

//     eventNameText,
//     setEventNameText,

//     setOriginalEventNameText,

//     showEventSuggestions,
//     setShowEventSuggestions,

//     filteredEvents,

//     productionLine,
//     setProductionLine,
//     isLiturgiesServices,

//     hymnName,
//     setHymnName,

//     // speakerName,
//     // setSpeakerName,

//     selectedSpeakerCode,
//     setSelectedSpeakerCode,


//     channelName,
//     setChannelName,

//     isRepeated,
//     setIsRepeated,

//     error,

//     formLayout,
//     changeFormLayout,

//     hasUnsavedChanges,

//     showUnsavedModal,
//     setShowUnsavedModal,

//     setPendingNavigation,
//     confirmNavigation,
//     cancelNavigation,

//     openDatePicker,

//     // Device video
//     handleVideoSelect,
//     handleVideoDrop,
//     handleRemoveVideo,

//     // Thumbnail
//     handleThumbnailSelect,
//     handleRemoveThumbnail,

//     // Save / submit / delete
//     handleSave,
//     handleSubmit,

//     showDeleteModal,
//     setShowDeleteModal,
//     handleDelete,

//     // Server video browser
//     serverFileName,
//     showServerBrowser,
//     serverVideos,
//     serverSearch,
//     serverPage,
//     serverTotalPages,
//     serverTotal,
//     serverVideosError,
//     isLoadingServerVideos,

//     openServerBrowser,
//     closeServerBrowser,
//     handleServerSearch,
//     handleServerPageChange,
//     handleServerVideoSelect,

//     uploadProgress,
//     uploadPhase,
//     isSavingUpdate,

//     openAddModal,
//     isAddModalOpen,
//     getAddModalTitle,
//     newValue,
//     setNewValue,
//     closeAddModal,
//     handleAddItem,

//     motivationalPhrase,
//     isPhraseLoading,
//     // phraseError,

//   } = useEditVideo();



//   const textHeading = darkMode ? "text-[#FAF6EC]" : "text-[#363636]";

//   const isSeparateTranslation =
//     translations.find(
//       (entry) => String(entry.Code) === String(translation)
//     )?.DescA?.trim().toLowerCase() === "separate";

//   // ==================================================
//   // LOADING
//   // ==================================================

//   if (
//     authLoading ||
//     !isAuthenticated ||
//     isVideoLoading ||
//     isAuthLoading
//   ) {
//     return (
//       <main dir="rtl" className={`${` mx-auto w-auto px-5 py-7 ${ darkMode ? "bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]" }`}`} >
//         <div className={`rounded-[14px] border  p-8 text-center text-sm  ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#B8B0A0]" : "bg-white border-[#E6DCC6] text-[#766F63]"}`}>
//           جاري تحميل بيانات الفيديو...
//         </div>
//       </main>
//     );
//   }

//   // ==================================================
//   // ERROR
//   // ==================================================

//   if (isVideoError || !video) {
//     return (
//       <main dir="rtl" className={`mx-auto w-auto px-5 py-7 ${ darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]" }`} >
//         <div className={`rounded-[14px] border border-red-100  p-8 text-center text-sm text-red-700 ${darkMode ? "bg-[#241010]" : "bg-red-50"}`}>
//           {getApiErrorMessage( videoError, "تعذر تحميل بيانات الفيديو." )}
//         </div>
//       </main>
//     );
//   }

//   // ==================================================
//   // RENDER
//   // ==================================================

//   return (
//     <main dir="rtl" className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${ darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#4A4A4A]" }`} >

//       {/* ===== PAGE HEADING ===== */}
//       <div className="mb-6.25 flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
        
//         {/* ==== BREADCRUMB ==== */}
//         <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-sm" >
//           <Link href="/" className={`flex items-center gap-1.5 transition-colors ${ darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]" }`} >
//             <Home size={15} strokeWidth={1.8} />
//             <span>الرئيسية</span>
//           </Link>

//           <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />

//           <span aria-current="page" className={`flex items-center gap-1.5 font-semibold ${ darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]" }`} >
//             <Video size={15} strokeWidth={1.8} />
//             أرشيف الفيديو
//           </span>

//           <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />

//           <span aria-current="page" className={`flex items-center gap-1.5 font-semibold ${ darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]" }`} >
//             <Video size={15} strokeWidth={1.8} />
//             تعديل المنتج
//           </span>
//         </nav>

//         <div className="flex items-center gap-2.5">
          
            
//               <button
//                 type="button"
//                 onClick={() => {
//                   if (hasUnsavedChanges) {
//                     setPendingNavigation("/videos/add");
//                     setShowUnsavedModal(true);
//                     return;
//                   }

//                   router.push("/videos/add");
//                 }}
//                 className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E] disabled:opacity-50">
//                 <Plus size={16} />
//                 جديد
//               </button>

//               {canDelete && (
//                 <button
//                   type="button"
//                   onClick={() => setShowDeleteModal(true)}
//                   disabled={isSaving || isSubmitting || isDeleting}
//                   className="
//                     inline-flex h-10 items-center justify-center gap-2
//                     rounded-[9px]
//                     border border-[#C62F2F]/30 dark:border-[#FF7A7A]/30
//                     bg-white dark:bg-[#2E2A25]
//                     px-4
//                     text-xs font-semibold
//                     text-[#C62F2F] dark:text-[#FF7A7A]
//                     transition
//                     hover:border-[#C62F2F] dark:hover:border-[#FF7A7A]
//                     hover:bg-[#C62F2F]/5 dark:hover:bg-[#FF7A7A]/10
//                     hover:text-[#C62F2F] dark:hover:text-[#FF7A7A]
//                     disabled:cursor-not-allowed disabled:opacity-50
//                   "
//                 >
//                   <Trash2 size={16} />
//                   {isDeleting ? "جاري الحذف..." : "حذف"}
//                 </button>
//               )}

//               <button
//                 type="button"
//                 onClick={handleSave}
//                 disabled={
//                   // !isFormInitialized ||
//                   isSaving ||
//                   isSubmitting ||
//                   isDeleting ||
//                   !canEdit ||
//                   !hasUnsavedChanges ||
//                   isSavingUpdate
//                 }
//                 className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 <Save size={16} />
//                 {isSaving ? "جاري الحفظ..." : "حفظ التعديلات"}
//               </button>

//               {video.RecordStatus === "DRAFT" && canEdit && (
//                 <button
//                   type="button"
//                   onClick={handleSubmit}
//                   disabled={
//                     isSaving ||
//                     isSubmitting ||
//                     isDeleting ||
//                     !canEdit
//                   }
//                   className="
//                     inline-flex h-10 items-center justify-center gap-2
//                     rounded-[9px] bg-emerald-600 px-4 text-xs
//                     font-semibold text-white transition
//                     hover:bg-emerald-700 disabled:cursor-not-allowed
//                     disabled:opacity-60
//                   "
//                 >
//                   <Share2 size={16} />
//                   {isSubmitting ? "جاري الأرشفه..." : "أرشفه"}
//                 </button>
//               )}
            
          
//         </div>
//       </div>
      

//       {/* ==== ERROR ==== */}

//       {error && (
//         <div className={`mb-5 rounded-[9px] border px-4 py-3 text-xs leading-7 ${darkMode ? "border-red-500/30 bg-red-500/10 text-red-300" : "text-red-700 border-red-200 bg-red-50"}`}>
//           {error}
//         </div>
//       )}


//       {/* ==================================================
//           DEVICE VIDEO UPLOAD PROGRESS
//           ================================================== */}

//       {isSavingUpdate && videoFile && (
//         <section className={`mb-5 overflow-hidden rounded-[14px] border p-5 ${darkMode ? "bg-[#2E2A25] border-[#4A443B] shadow-none" : "bg-white border-[#E6DCC6] shadow-sm "}`}>
//           <div className="mb-3 flex items-center justify-between gap-3">
//             <div className="flex items-center gap-2">
//               {uploadPhase === "processing" ? (
//                 <RefreshCw
//                   size={18}
//                   className="animate-spin text-[#9A5B00]"
//                 />
//               ) : (
//                 <UploadCloud size={18} className="text-[#9A5B00]" />
//               )}

//               <span className={`text-sm font-semibold text-[#363636] ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                 {uploadPhase === "processing"
//                   ? "اكتمل الرفع، جاري معالجة الفيديو..."
//                   : "جاري رفع الفيديو من الجهاز"}
//               </span>
//             </div>

//             <span className="text-sm font-bold tabular-nums text-[#9A5B00]">
//               {uploadProgress}%
//             </span>
//           </div>

//           <div className={`h-2.5 overflow-hidden rounded-full bg-[#F0E8D6] ${darkMode ? "bg-[#38332D]" : "bg-[#FFF0C7]"}`}>
//             <div
//               className="h-full rounded-full bg-[#F7B83E] transition-all duration-200"
//               style={{ width: `${uploadProgress}%` }}
//             />
//           </div>

//           <div className={`mt-3 flex items-center justify-between gap-3 text-xs text-[#766F63] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//             <span className="max-w-[75%] truncate">
//               {videoFile.name}
//             </span>

//             <span className="shrink-0">
//               {uploadPhase === "processing"
//                 ? "جاري انتظار استجابة السيرفر"
//                 : "رفع البيانات"}
//             </span>
//           </div>
//         </section>
//       )}

//       {/* ==================================================
//           VIDEO INFORMATION
//           ================================================== */}

//       <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <div className="flex items-center justify-between border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:px-4">
//           <div className="flex flex-1 items-center gap-3">
//             <div className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7D75A]">
//               <Video size={20} />
//             </div>

//             <div>
//               <h3 className={`text-[15px] font-bold text-[#363636] ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                 بيانات المنتج
//               </h3>

//               <span className={`mt-0.5 block text-[11px] text-[#766F63] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                 المعلومات الأساسية للمنتج
//               </span>
//             </div>

//             {!isViewer && video.RecordStatus === "DRAFT" && (
//               <span
//                 className={` inline-flex items-center rounded-full border border-amber-200 px-3 py-1 text-[11px] font-semibold text-amber-700 ${darkMode ? "bg-[#26231F]" : "bg-amber-50"}`} >
//                 غير مؤرشفه
//               </span>
//             )}
//           </div>

//           <div className="hidden shrink-0 items-center gap-1 md:flex">
//             <button
//               type="button"
//               onClick={() => changeFormLayout("grid3")}
//               title="ثلاثة أعمدة"
//               className={`rounded-md p-1.5 transition ${
//                 formLayout === "grid3"
//                   ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7D75A]"
//                   : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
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
//                   ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7D75A]"
//                   : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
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
//                   ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7D75A]"
//                   : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
//               }`}
//             >
//               <Rows3 size={17} />
//             </button>
//           </div>
//         </div>

//         {/* BODY */}

//         <div className="p-6.25 max-[600px]:p-4">
//           <div
//             className={`grid gap-5 ${
//               formLayout === "grid3"
//                 ? "grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1"
//                 : formLayout === "grid2"
//                   ? "grid-cols-2 max-[600px]:grid-cols-1"
//                   : "grid-cols-1"
//             }`}
//           >
//             {/* DATE */}

//             <FormGroup label="التاريخ" required>
//               <InputWrapper icon={<Calendar size={16} />}>
//                 <div
//                   className={`${inputClass} relative w-full cursor-pointer `}
//                   onClick={openDatePicker}
//                 >
//                   <div className="pointer-events-none flex h-full w-full items-center overflow-hidden whitespace-nowrap text-[13px] text-[#363636] dark:text-[#FAF6EC]" >
//                     {date ? getArabicDayName(date) : "اختر التاريخ"}
//                   </div>

//                   <input
//                     ref={dateInputRef}
//                     type="date"
//                     value={date}
//                     onChange={(e) => {
//                       setDate(e.target.value);
//                       requestAnimationFrame(() => {
//                         nextInputRef.current?.focus();
//                       });
//                     }}                    disabled={isLocked}
//                     className=" absolute inset-0 h-full w-full cursor-pointer opacity-0 "
//                     tabIndex={-1}
//                   />
//                 </div>
//               </InputWrapper>
//             </FormGroup>

//             {/* ITEM */}

//             <FormGroup label="الصنف" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Folder size={16} />}
//                 onAdd={() => openAddModal("item")}
//                 disabled={isLocked || itemsIsLoading}
//               >
//                 <select
//                   ref={nextInputRef}
//                   value={item}
//                   onChange={(e) => setItem(e.target.value)}
//                   className={`${selectClass}`}
//                   disabled={isLocked || itemsIsLoading}
//                 >
//                   <option value="">
//                     {itemsIsLoading ? "جاري تحميل الاصناف ..." : "اختر الصنف"}
//                   </option>

//                   {items.map((item) => (
//                     <option key={item.Code} value={item.Code}>
//                       {item.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCTION 1 */}

//             <FormGroup label="حركة الانتاج" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Building2 size={16} />}
//                 onAdd={() => openAddModal("production1")}
//                 disabled={isLocked || productEntitiesOneIsLoading}
//               >
//                 <select
//                   value={production1}
//                   onChange={(e) => setProduction1(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || productEntitiesOneIsLoading}
//                 >
//                   <option value="">
//                     {productEntitiesOneIsLoading
//                       ? "جاري تحميل حركة الانتاج..."
//                       : "اختر حركة الانتاج"}
//                   </option>

//                   {productEntitiesOne.map((entity) => (
//                     <option key={entity.Code} value={entity.Code}>
//                       {entity.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCTION 2 */}

//             {isLiturgiesServices && (
//               <FormGroup label="جهة الانتاج" required>
//                 <SelectWrapper
//                   isAdmin={isAdmin}
//                   icon={<Building2 size={16} />}
//                   onAdd={() => openAddModal("production2")}
//                   disabled={isLocked || productEntitiesTwoIsLoading}
//                 >
//                   <select
//                     value={production2}
//                     onChange={(e) => setProduction2(e.target.value)}
//                     className={selectClass}
//                     disabled={isLocked || productEntitiesTwoIsLoading}
//                     required
//                   >
//                     <option value="">
//                       {productEntitiesTwoIsLoading ? "جاري تحميل جهة الانتاج..." : "اختر جهة الانتاج"}
//                     </option>

//                     {productEntitiesTwo.map((entity) => (
//                       <option key={entity.Code} value={entity.Code}>
//                         {entity.DescA}
//                       </option>
//                     ))}
//                   </select>
//                 </SelectWrapper>
//               </FormGroup>
//             )}


//             {/* SECTOR */}

//             <FormGroup label="القطاع" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Layers size={16} />}
//                 onAdd={() => openAddModal("sector")}
//                 disabled={isLocked || sectorsIsLoading}
//               >
//                 <select
//                   value={sector}
//                   onChange={(e) => setSector(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || sectorsIsLoading}
//                 >
//                   <option value="">
//                     {sectorsIsLoading ? "جاري تحميل القطاعات..." : "اختر القطاعات"}
//                   </option>

//                   {sectors.map((sectorItem) => (
//                     <option key={sectorItem.Code} value={sectorItem.Code}>
//                       {sectorItem.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* TRANSLATION */}

//             <FormGroup label="الترجمة">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Languages size={16} />}
//                 onAdd={() => openAddModal("translation")}
//                 disabled={isLocked || translationsIsLoading}
//               >
//                 <select
//                   value={translation}
//                   onChange={(e) => {
//                     const value = e.target.value;
//                     setTranslation(value);

//                     const selected = translations.find(
//                       (entry) => String(entry.Code) === String(value)
//                     );

//                     if (
//                       selected?.DescA?.trim().toLowerCase() !== "separate"
//                     ) {
//                       handleRemoveTranslationFile();
//                     }
//                   }}
//                   className={selectClass}
//                   disabled={isLocked || translationsIsLoading}
//                 >
//                   <option value="">
//                     {translationsIsLoading
//                       ? "جاري تحميل الترجمات ..."
//                       : "اختر ترجمة للمنتج"}
//                   </option>

//                   {translations.map((translationItem) => (
//                     <option
//                       key={translationItem.Code}
//                       value={translationItem.Code}
//                     >
//                       {translationItem.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCT TYPE */}

//             <FormGroup label="نوع المنتج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Package size={16} />}
//                 onAdd={() => openAddModal("productType")}
//                 disabled={isLocked || itemsTypeIsLoading}
//               >
//                 <select
//                   value={productType}
//                   onChange={(e) => setProductType(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || itemsTypeIsLoading}
//                 >
//                   <option value="">
//                     {itemsTypeIsLoading ? "جاري تحميل أنواع المنتجات..." : "اختر نوع المنتج"}
//                   </option>

//                   {itemsType.map((itemType) => (
//                     <option key={itemType.Code} value={itemType.Code}>
//                       {itemType.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* EVENT TYPE */}

//             <FormGroup label="نوع ال Event">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<CalendarDays size={16} />}
//                 onAdd={() => openAddModal("eventType")}
//                 disabled={isLocked || eventTypesIsLoading}
//               >
//                 <select
//                   value={eventType}
//                   onChange={(e) => setEventType(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || eventTypesIsLoading}
//                 >
//                   <option value="">
//                     {eventTypesIsLoading ? "جاري تحميل أنواع ال Events ..." : "اختر نوع ال Event"}
//                   </option>

//                   {eventTypes.map((eventTypeItem) => (
//                     <option
//                       key={eventTypeItem.Code}
//                       value={eventTypeItem.Code}
//                     >
//                       {eventTypeItem.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCTION LINE */}

//             <FormGroup label="خط الانتاج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Workflow size={16} />}
//                 onAdd={() => openAddModal("productionLine")}
//                 disabled={isLocked || productionLinesIsLoading}
//               >
//                 <select
//                   value={productionLine}
//                   onChange={(e) => setProductionLine(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || productionLinesIsLoading}
//                 >
//                   <option value="">
//                     {productionLinesIsLoading ? "جاري تحميل خطوط الانتاج..." : "اختر خط إنتاج"}
//                   </option>

//                   {productionLines.map((line) => (
//                     <option key={line.Code} value={line.Code}>
//                       {line.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCT NAME */}

//             <FormGroup label="اسم المنتج" required>
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={productName}
//                   onChange={(e) => setProductName(e.target.value)}
//                   placeholder="اسم المنتج"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             {/* PRODUCT SERIAL */}

//             <FormGroup label="تسلسل المنتج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<ListOrdered size={16} />}
//                 onAdd={() => openAddModal("productSerial")}
//                 disabled={isLocked || itemsSerIsLoading}
//               >
//                 <select
//                   value={productSerial}
//                   onChange={(e) => setProductSerial(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || itemsSerIsLoading}
//                 >
//                   <option value="">
//                     {itemsSerIsLoading ? "جاري تحميل التسلسل ..." : "اختر تسلسل للمنتج"}
//                   </option>

//                   {itemsSer.map((itemSer) => (
//                     <option key={itemSer.Code} value={itemSer.Code}>
//                       {itemSer.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* REPEATED + EVENT NAME */}

//             <div className=" col-span-1 grid grid-cols-[0.65fr_1.35fr] items-end gap-5 max-[600px]:grid-cols-1 " >
//               <FormGroup label="حالة ال Event">
//                 <div className="flex h-11 w-full items-center justify-between rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFFFF] dark:bg-[#26231F] px-3">
//                   <span
//                     className={`text-xs font-medium transition-colors ${
//                       isRepeated ? "text-[#F7B83E] dark:text-[#F7D75A]" : "text-[#766F63] dark:text-[#B8B0A0]"
//                     }`}
//                   >
//                     {isRepeated ? "مكرر" : "غير مكرر"}
//                   </span>

//                   <label className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center " >
//                     <input
//                       type="checkbox"
//                       checked={isRepeated}
//                       disabled={isLocked || eventsIsLoading}
//                       onChange={(e) => {
//                         setIsRepeated(e.target.checked);
//                         setEventName("");
//                         setEventNameText("");
//                         // setShowEventSuggestions(false);
//                       }}
//                       className="peer sr-only"
//                     />

//                     <span className="absolute inset-0 rounded-full bg-[#E6DCC6] transition-all duration-200 peer-checked:bg-[#F7B83E] dark:bg-[#F7D75A] peer-focus:ring-2 peer-focus:ring-[#B86E00]/20" />

//                     <span className="absolute right-4.5 top-0.5 h-4 w-4 rounded-full bg-white dark:bg-[#2E2A25] shadow-sm transition-all duration-200 peer-checked:right-0.5" />
//                   </label>
//                 </div>
//               </FormGroup>

//               <FormGroup label="اسم ال Event">
//                 {isRepeated ? (
//                   <SelectWrapper icon={<CalendarDays size={16} />}>
//                     <select
//                       value={eventName}
//                       onChange={(e) => setEventName(e.target.value)}
//                       className={selectClass}
//                       disabled={isLocked || eventsIsLoading}
//                     >
//                       <option value="">
//                         {eventsIsLoading ? "جاري تحميل الأحداث..." : "اختر الحدث المكرر"}
//                       </option>

//                       {events.map((event) => (
//                         <option key={event.Code} value={event.Code}>
//                           {event.DescA}
//                         </option>
//                       ))}
//                     </select>
//                   </SelectWrapper>
//                 ) : (
//                   <div className="relative w-full">
//                     <InputWrapper icon={<CalendarDays size={16} />}>
//                       <input
//                         type="text"
//                         value={eventNameText}
//                         onChange={(e) => {
//                           const value = e.target.value;
//                           setEventNameText(value);
//                           setEventName("");
//                           setShowEventSuggestions(value.trim().length > 0);
//                         }}
//                         onFocus={() => {
//                           if (eventNameText.trim()) {
//                             setShowEventSuggestions(true);
//                           }
//                         }}
//                         onBlur={() => {
//                           setTimeout(() => {
//                             setShowEventSuggestions(false);
//                           }, 150);
//                         }}
//                         placeholder="اكتب اسم ال Event"
//                         className={inputClass} 
//                         disabled={isLocked}
//                       />
//                     </InputWrapper>

//                     {showEventSuggestions && eventNameText.trim() && (
//                       <div className="absolute right-0 left-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_10px_30px_rgba(15,23,42,0.10)]">
//                         {filteredEvents.length > 0 ? (
//                           <div className="max-h-55 overflow-y-auto py-1">
//                             {filteredEvents.map((event) => (
//                               <button
//                                 key={event.Code}
//                                 type="button"
//                                 onMouseDown={(e) => {
//                                   e.preventDefault();
//                                   setEventNameText(event.DescA);
//                                   setEventName(String(event.Code));
//                                   setOriginalEventNameText(event.DescA);
//                                   setShowEventSuggestions(false);
//                                 }}
//                                 className="flex w-full items-center gap-2 px-3 py-2.5 text-right text-xs text-[#4A4A4A] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
//                               >
//                                 <CalendarDays size={14} className="shrink-0 text-[#8F887A] dark:text-[#8F887A]" />
//                                 <span className="truncate">{event.DescA}</span>
//                               </button>
//                             ))}
//                           </div>
//                         ) : (
//                           <div className="p-3">
//                             <div className={`mb-2 text-[11px]  ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                               {eventName ? "تم تعديل اسم ال Event" : "لا يوجد Event مطابق"}
//                             </div>

//                             <button
//                               type="button"
//                               disabled={isAddingEvent || isUpdatingEvent}
//                               onMouseDown={(e) => e.preventDefault()}
//                               onClick={async () => {
//                                 const value = eventNameText.trim();

//                                 if (!value) return;

//                                 try {
//                                   if (eventName) {
//                                     await updateEvent({
//                                       code: Number(eventName),
//                                       DescA: value,
//                                     }).unwrap();

//                                     setOriginalEventNameText(value);
//                                     setEventNameText(value);
//                                     setShowEventSuggestions(false);

//                                     await refetchEvents();

//                                     toast.success("تم تعديل ال Event بنجاح");
//                                     return;
//                                   }

//                                   const result = await addEvent({
//                                     DescA: value,
//                                   }).unwrap();

//                                   const newCode =
//                                     result?.Code ?? result?.data?.Code;

//                                   if (!newCode) {
//                                     toast.error(
//                                       "تمت إضافة ال Event ولكن لم يتم إرجاع الكود"
//                                     );
//                                     return;
//                                   }

//                                   setEventName(String(newCode));
//                                   setEventNameText(value);
//                                   setOriginalEventNameText(value);
//                                   setShowEventSuggestions(false);

//                                   await refetchEvents();

//                                   toast.success("تمت إضافة ال Event بنجاح");
//                                 } catch (error: unknown) {
//                                   console.error("Event Error:", error);

//                                   toast.error(
//                                     getApiErrorMessage(
//                                       error,
//                                       "حدث خطأ أثناء حفظ ال Event"
//                                     )
//                                   );
//                                 }
//                               }}
//                               className="flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-[#F7B83E] px-3 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-50"
//                             >
//                               {eventName ? (
//                                 <>
//                                   <Pencil size={15} />
//                                   {isUpdatingEvent ? "جاري التعديل..." : `تعديل "${eventNameText.trim()}"`}
//                                 </>
//                               ) : (
//                                 <>
//                                   <Plus size={15} />
//                                   {isAddingEvent ? "جاري الإضافة..." : `إضافة "${eventNameText.trim()}"`}
//                                 </>
//                               )}
//                             </button>
//                           </div>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </FormGroup>
//             </div>

//             {/* HYMN */}

//             <FormGroup label="اسم الترنيمه">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Music2 size={16} />}
//                 onAdd={() => openAddModal("song")}
//                 disabled={isLocked || songsIsLoading}
//               >
//                 <select
//                   value={hymnName}
//                   onChange={(e) => setHymnName(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || songsIsLoading}
//                 >
//                   <option value="">
//                     {songsIsLoading ? "جاري تحميل الترانيم..." : "اختر ترنيمه"}
//                   </option>

//                   {songs.map((song) => (
//                     <option key={song.Code} value={song.Code}>
//                       {song.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* SPEAKER */}

//             <FormGroup label="اسم المتكلم">
//               <SpeakersSelector
//                 onAdd={() => openAddModal("speaker")}
//                 isAdmin={isAdmin}
//                 speakers={speakers}
//                 selectedCodes={selectedSpeakerCode}
//                 disabled={speakersIsLoading}
//                 loading={speakersIsLoading}
//                 onSelectedChange={setSelectedSpeakerCode}
//               />
//             </FormGroup>

//             {/* THUMBNAILS TOGGLE - same control as AddVideoPage */}
//             {!isViewer && (
//               <FormGroup label="Thumbnails">
//                 <div className={`flex h-11 items-center gap-2 rounded-lg border p-1 ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
//                   <button
//                     type="button"
//                     aria-pressed={thumbnailEnabled}
//                     disabled={isLocked}
//                     onClick={() => toggleThumbnails(true)}
//                     className={`flex h-full flex-1 items-center justify-center rounded-md text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${thumbnailEnabled ? "bg-[#F7B83E] text-[#2B2B2B]" : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#766F63] hover:bg-[#FFF6E0]"}`}
//                   >
//                     نعم
//                   </button>
//                   <button
//                     type="button"
//                     aria-pressed={!thumbnailEnabled}
//                     disabled={isLocked}
//                     onClick={() => toggleThumbnails(false)}
//                     className={`flex h-full flex-1 items-center justify-center rounded-md text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${!thumbnailEnabled ? "bg-[#F7B83E] text-[#2B2B2B]" : darkMode ? "text-[#B8B0A0] hover:bg-[#38332D]" : "text-[#766F63] hover:bg-[#FFF6E0]"}`}
//                   >
//                     لا
//                   </button>
//                 </div>
//               </FormGroup>
//             )}

//             {/* CONTENT TYPE */}

//             {isAdmin && (
//               <FormGroup label="نوع المحتوى">
//                 <SelectWrapper icon={<Layers size={16} />}>
//                   <select
//                     value={contentType}
//                     onChange={(e) => setContentType(e.target.value)}
//                     className={selectClass}
//                     disabled={isLocked || contentTypesIsLoading}
//                   >
//                     <option value="">
//                       {contentTypesIsLoading ? "جاري تحميل أنواع المحتوى..." : "اختر نوع المحتوى"}
//                     </option>

//                     {contentTypes.map((type) => (
//                       <option key={type.Code} value={type.Code}>
//                         {type.DescA}
//                       </option>
//                     ))}
//                   </select>
//                 </SelectWrapper>
//               </FormGroup>
//             )}
//           </div>

        
//           {/* SOCIAL LINKS */}

//           <div className="mt-5">
//             <div className="grid grid-cols-4 gap-5 max-[1100px]:grid-cols-2 max-[600px]:grid-cols-1">
//               <FormGroup label="قناة / صفحة الرفع الرئيسية">
//                 <SelectWrapper
//                   isAdmin={isAdmin}
//                   icon={<Video size={16} />}
//                   onAdd={() => openAddModal("channel")}
//                 >
//                   <select
//                     value={channelName}
//                     onChange={(e) => setChannelName(e.target.value)}
//                     className={selectClass}
//                     disabled={isLocked || channelsIsLoading}
//                   >
//                     <option value="">
//                       {channelsIsLoading ? "جاري تحميل القنوات..." : "اختر قناة"}
//                     </option>

//                     {channels.map((channel) => (
//                       <option key={channel.Code} value={channel.Code}>
//                         {channel.DescA}
//                       </option>
//                     ))}
//                   </select>
//                 </SelectWrapper>
//               </FormGroup>

//               <FormGroup label="رابط YouTube">
//                 <InputWrapper icon={<Video size={16} />}>
//                   <input
//                     type="url"
//                     value={youtubeLink}
//                     onChange={(e) => setYoutubeLink(e.target.value)}
//                     placeholder="رابط YouTube"
//                     className={inputClass}
//                     disabled={isLocked}
//                   />
//                 </InputWrapper>
//               </FormGroup>

//               <FormGroup label="رابط Facebook">
//                 <InputWrapper icon={<Share2 size={16} />}>
//                   <input
//                     type="url"
//                     value={facebookLink}
//                     onChange={(e) => setFacebookLink(e.target.value)}
//                     placeholder="رابط Facebook"
//                     className={inputClass}
//                     disabled={isLocked}
//                   />
//                 </InputWrapper>
//               </FormGroup>

//               <FormGroup label="رابط Instagram">
//                 <InputWrapper icon={<Globe2 size={16} />}>
//                   <input
//                     type="url"
//                     value={instagramLink}
//                     onChange={(e) => setInstagramLink(e.target.value)}
//                     placeholder="رابط Instagram"
//                     className={inputClass}
//                     disabled={isLocked}
//                   />
//                 </InputWrapper>
//               </FormGroup>
//             </div>

//             {youtubeLink.trim() &&
//               facebookLink.trim() &&
//               instagramLink.trim() && (
//                 <div className="mt-4">
//                   <div className="mb-2 text-[11px] font-semibold text-[#766F63] dark:text-[#B8B0A0]">
//                     روابط النشر
//                   </div>

//                   <div className="grid grid-cols-3 gap-3 max-[600px]:grid-cols-1">
//                     <a
//                       href={youtubeLink}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-600 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10"
//                     >
//                       <Video size={15} />
//                       فتح YouTube
//                     </a>

//                     <a
//                       href={facebookLink}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#F7B83E]/20 dark:border-[#F7D75A]/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-[#F7B83E] dark:text-[#F7D75A] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
//                     >
//                       <Share2 size={15} />
//                       فتح Facebook
//                     </a>

//                     <a
//                       href={instagramLink}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-pink-200 dark:border-pink-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-pink-600 dark:text-pink-400 transition hover:bg-pink-50 dark:hover:bg-pink-500/10"
//                     >
//                       <Globe2 size={15} />
//                       فتح Instagram
//                     </a>
//                   </div>
//                 </div>
//               )}
//           </div>
//         </div>
//       </section>
      

//       {/* ==================================================
//           PRODUCT CONTENT
//           ================================================== */}

//       <section className="mt-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <SectionHeader
//           icon={<Package size={19} />}
//           title="محتوى المنتج"
//           description="البيانات الأساسية لمحتوى المنتج"
//         />

//         <div className="p-6 max-[600px]:p-4">
//           <div className="grid grid-cols-5 gap-5 max-[1100px]:grid-cols-3 max-[700px]:grid-cols-2 max-[500px]:grid-cols-1">
            
//             <FormGroup label="المحتوى 1">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content1}
//                   onChange={(e) => setContent1(e.target.value)}
//                   placeholder="المحتوى 1"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="المحتوى 2">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content2}
//                   onChange={(e) => setContent2(e.target.value)}
//                   placeholder="المحتوى 2"
//                   className={inputClass} 
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="المحتوى 3">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content3}
//                   onChange={(e) => setContent3(e.target.value)}
//                   placeholder="المحتوى 3"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="المحتوى 4">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content4}
//                   onChange={(e) => setContent4(e.target.value)}
//                   placeholder="المحتوى 4"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="شخصية محورية">
//               <InputWrapper icon={<User2Icon size={16} />}>
//                 <input
//                   type="text"
//                   value={content5}
//                   onChange={(e) => setContent5(e.target.value)}
//                   placeholder="شخصية محورية"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>
          
//           </div>
//         </div>

//         {/* REMARKS */}
//         <div className="p-6 max-[600px]:p-4">
//           <FormGroup label="ملاحظات">
//             <textarea
//               value={remarks}
//               onChange={(e) => setRemarks(e.target.value)}
//               disabled={isLocked}
//               maxLength={1000}
//               rows={4}
//               placeholder="اكتب أي ملاحظات إضافية..."
//               className={`w-full resize-y rounded-[9px] border px-3 py-2.5 text-sm outline-none transition-colors ${
//                 darkMode
//                   ? "border-[#4A443B] bg-[#26231F] text-[#FAF6EC] placeholder:text-[#8F887A] focus:border-[#F7B83E]"
//                   : "border-[#E6DCC6] bg-white text-[#363636] placeholder:text-[#A39A8B] focus:border-[#F7B83E]"
//               } disabled:cursor-not-allowed disabled:opacity-60`}
//             />
//             <div className={`mt-1 text-left text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"}`}>
//               {remarks.length}/1000
//             </div>
//           </FormGroup>
//         </div>
//       </section>
      

//       {/* ==================================================
//           VIDEO / TRANSLATION / THUMBNAIL FILES
//           ================================================== */}

//       <section className={`mb-5.5 mt-5 overflow-hidden rounded-[14px] border shadow-[0_5px_20px_rgba(15,23,42,0.035)] ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
//         <div className={`flex min-h-19.5 items-center gap-3 border-b px-6 py-5 max-[600px]:px-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//           <div className={`flex h-9.5 w-9.5 items-center justify-center rounded-[10px] ${darkMode ? "bg-red-500/10 text-[#FF7A7A]" : "bg-red-50 text-[#C62F2F]"}`}><FileVideo size={20} /></div>
//           <div>
//             <h3 className={`text-[15px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>ملفات الفيديو والترجمة والصورة</h3>
//             <span className={`mt-0.5 block text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>إدارة الفيديو وملف الترجمة والصورة التعريفية بنفس تصميم صفحة الإضافة</span>
//           </div>
//         </div>

// <div className="p-6 max-[600px]:p-4">
//           {!isViewer ? (
//             <>
//               <input ref={videoInputRef} type="file" accept="video/mp4,video/webm,video/ogg,.mkv,.avi,.mov" onChange={handleVideoSelect} disabled={isLocked} hidden />

//               <div className={`grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 ${isSeparateTranslation ? "xl:grid-cols-3" : "xl:grid-cols-2"}`}>
//                 {/* VIDEO CARD */}
//                 <div className={`flex h-105 min-w-0 flex-col overflow-hidden rounded-xl border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
//                   <div className={`flex h-11 shrink-0 items-center justify-between border-b px-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//                     <span className={`text-xs font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>ملف الفيديو</span><span className="text-[10px] text-red-500">*</span>
//                   </div>
//                   <div className={`flex min-h-0 flex-1 flex-col items-stretch justify-center overflow-hidden p-3 ${darkMode ? "bg-[#171614]" : "bg-[#F8F7F3]"}`}>
//                     <div className="mb-3 grid shrink-0 grid-cols-2 gap-2">
//                       <button type="button" disabled={isLocked} onClick={() => { setVideoSource("device"); closeServerBrowser(); }} className={`flex h-9 items-center justify-center gap-2 rounded-lg border text-[11px] font-semibold disabled:opacity-50 ${videoSource === "device" ? "border-[#F7B83E] bg-[#FFF6E0] text-[#9A5B00] dark:bg-[#3D3320] dark:text-[#F7D75A]" : darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#B8B0A0]" : "border-[#E6DCC6] bg-white text-[#766F63]"}`}><UploadCloud size={14} /> من الجهاز</button>
//                       <button type="button" disabled={isLocked} onClick={() => { setVideoSource("server"); openServerBrowser(); }} className={`flex h-9 items-center justify-center gap-2 rounded-lg border text-[11px] font-semibold disabled:opacity-50 ${videoSource === "server" ? "border-[#F7B83E] bg-[#FFF6E0] text-[#9A5B00] dark:bg-[#3D3320] dark:text-[#F7D75A]" : darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#B8B0A0]" : "border-[#E6DCC6] bg-white text-[#766F63]"}`}><Folder size={14} /> من السيرفر</button>
//                     </div>

//                     {videoSource === "device" ? (
//                       <div onDragOver={(event) => { event.preventDefault(); if (!isLocked) setIsVideoDragging(true); }} onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setIsVideoDragging(false); }} onDrop={handleVideoDrop} className={`flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border-2 border-dashed ${isVideoDragging ? "border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#3D3320]" : darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
//                         {videoUrl ? (
//                           <>
//                             <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black">
//                               <video src={videoUrl} controls playsInline preload="metadata" className="h-full max-h-full w-full object-contain">متصفحك لا يدعم تشغيل الفيديو.</video>
//                             </div>
//                             <div className={`flex h-19 shrink-0 items-center justify-between gap-2 border-t px-3 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
//                               <div className="flex min-w-0 items-center gap-2"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 dark:bg-red-500/10"><FileVideo size={19} /></div><div className="min-w-0"><p className={`truncate text-xs font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>{videoFile?.name ?? existingVideoFileName}</p><p className={`mt-1 text-[10px] ${darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"}`}>{videoFile ? `${formatFileSize(videoFile.size)}${videoDuration ? ` · ${videoDuration}` : ""}` : "الفيديو الحالي"}</p></div></div>
//                               <button type="button" disabled={isLocked} onClick={() => videoInputRef.current?.click()} className="shrink-0 rounded-lg bg-[#FFF6E0] px-2.5 py-2 text-[10px] font-semibold text-[#9A5B00] disabled:opacity-50 dark:bg-[#38332D] dark:text-[#F7B83E]">تغيير</button>
//                               {videoFile && <button type="button" disabled={isLocked} onClick={handleRemoveVideo} className="shrink-0 rounded-lg border border-red-200 p-2 text-red-500 dark:border-red-500/30"><Trash2 size={14} /></button>}
//                             </div>
//                           </>
//                         ) : (
//                           <button type="button" disabled={isLocked} onClick={() => videoInputRef.current?.click()} className={`flex h-full w-full flex-col items-center justify-center gap-3 text-center text-xs disabled:opacity-50 ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}><UploadCloud size={36} className="text-[#F7B83E]" /><span>اسحب ملف الفيديو هنا أو اختره من جهازك</span><span className="rounded-lg bg-[#FFF6E0] px-4 py-2 font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">Browse</span><span className="text-[10px]">MP4 · WebM · MOV · AVI · MKV</span></button>
//                         )}
//                       </div>
//                     ) : (
//                       <div className={`flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
//                         {showServerBrowser ? (
//                           <>
//                             <input type="search" value={serverSearch} onChange={(event) => handleServerSearch(event.target.value)} placeholder="ابحث باسم الفيديو..." className={`h-9 shrink-0 border-b px-3 text-xs outline-none ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#FAF6EC]" : "border-[#E6DCC6] bg-white text-[#363636]"}`} />
//                             <div className="min-h-0 flex-1 overflow-y-auto">
//                               {isLoadingServerVideos ? <p className={`p-5 text-center text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>جاري تحميل الملفات...</p> : serverVideosError ? <p className="p-4 text-center text-xs text-red-500">{getApiErrorMessage(serverVideosError, "تعذر تحميل فيديوهات السيرفر.")}</p> : serverVideos.length === 0 ? <p className={`p-5 text-center text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>لا توجد فيديوهات مطابقة</p> : serverVideos.map((serverVideo) => <button key={serverVideo.relativePath} type="button" disabled={isLocked} onClick={() => { handleServerVideoSelect(serverVideo.name); closeServerBrowser(); }} className={`flex w-full items-center gap-2 border-b p-2.5 text-right text-xs disabled:opacity-50 ${darkMode ? "border-[#4A443B] text-[#FAF6EC] hover:bg-[#38332D]" : "border-[#E6DCC6] text-[#363636] hover:bg-[#FFF6E0]"}`}><FileVideo size={17} className="shrink-0 text-red-500" /><span className="min-w-0 flex-1 truncate">{serverVideo.name}</span><span className="shrink-0 text-[10px] text-[#8F887A]">{formatFileSize(serverVideo.size)}</span></button>)}
//                             </div>
//                             <div className={`flex h-10 shrink-0 items-center justify-between px-3 text-[10px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}><span>{serverTotal} ملف</span><div className="flex items-center gap-2"><button type="button" disabled={serverPage <= 1 || isLoadingServerVideos} onClick={() => handleServerPageChange(serverPage - 1)} className="disabled:opacity-40">السابق</button><span>{serverPage}/{serverTotalPages}</span><button type="button" disabled={serverPage >= serverTotalPages || isLoadingServerVideos} onClick={() => handleServerPageChange(serverPage + 1)} className="disabled:opacity-40">التالي</button></div></div>
//                           </>
//                         ) : videoUrl ? (
//                           <>
//                             <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black"><video src={videoUrl} controls playsInline preload="metadata" className="h-full max-h-full w-full object-contain" /></div>
//                             <div className={`flex h-19 shrink-0 items-center justify-between gap-2 border-t px-3 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}><div className="flex min-w-0 items-center gap-2"><FileVideo size={19} className="shrink-0 text-red-500" /><span className={`truncate text-xs font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>{serverFileName || existingVideoFileName}</span></div><button type="button" disabled={isLocked} onClick={openServerBrowser} className="shrink-0 rounded-lg bg-[#FFF6E0] px-2.5 py-2 text-[10px] font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">تغيير</button></div>
//                           </>
//                         ) : <button type="button" disabled={isLocked} onClick={openServerBrowser} className={`flex h-full flex-col items-center justify-center gap-3 text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}><Folder size={34} className="text-[#F7B83E]" /><span>اختر فيديو من ملفات السيرفر</span><span className="rounded-lg bg-[#FFF6E0] px-4 py-2 font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">اختيار فيديو</span></button>}
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 {/* TRANSLATION CARD */}
//                 {isSeparateTranslation && (
//                   <div className={`flex h-105 min-w-0 flex-col overflow-hidden rounded-xl border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
//                     <div className={`flex h-11 shrink-0 items-center justify-between border-b px-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}><span className={`text-xs font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>ملف الترجمة</span><span className="text-[10px] text-red-500">*</span></div>
//                     <input ref={translationInputRef} type="file" accept=".srt,.vtt,.txt,.ass,.ssa" hidden onChange={handleTranslationSelect} disabled={isLocked} />
//                     <div onDragOver={handleTranslationDragOver} onDragLeave={handleTranslationDragLeave} onDrop={handleTranslationDrop} className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 ${darkMode ? "bg-[#171614]" : "bg-[#F8F7F3]"} ${isTranslationDragging ? "ring-2 ring-inset ring-[#F7B83E]" : ""}`}>
//                       {translationFile ? <div className={`flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg border border-dashed ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFFDF8]"}`}><div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#38332D]"><Languages size={42} /></div><span className={`max-w-[90%] truncate text-sm font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`} title={translationFile.name}>{translationFile.name}</span><span className={`text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"}`}>{formatFileSize(translationFile.size)}</span></div> : <button type="button" disabled={isLocked} onClick={() => translationInputRef.current?.click()} className={`flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed text-center text-xs disabled:opacity-50 ${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#B8B0A0]" : "border-[#E6DCC6] bg-[#FFFDF8] text-[#8F887A]"}`}><UploadCloud size={34} className="text-[#F7B83E]" /><span>اسحب ملف الترجمة هنا أو اختره من جهازك</span><span className="rounded-lg bg-[#FFF6E0] px-4 py-2 font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">Browse</span></button>}
//                     </div>
//                     <div className={`flex h-19 shrink-0 items-center justify-between gap-3 border-t px-4 ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}><div className="flex min-w-0 items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#38332D]"><Languages size={20} /></div><div className="min-w-0"><p className={`truncate text-xs font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>{translationFile?.name ?? "لم يتم اختيار ملف ترجمة"}</p><p className={`mt-1 text-[10px] ${darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"}`}>{translationFile ? formatFileSize(translationFile.size) : "SRT · VTT · TXT · ASS"}</p></div></div>{translationFile ? <div className="flex shrink-0 items-center gap-2"><button type="button" disabled={isLocked} onClick={() => translationInputRef.current?.click()} className="rounded-lg bg-[#FFF6E0] px-3 py-2 text-[11px] font-semibold text-[#9A5B00] disabled:opacity-50 dark:bg-[#38332D] dark:text-[#F7B83E]">تغيير</button><button type="button" disabled={isLocked} onClick={handleRemoveTranslationFile} className="rounded-lg border border-red-200 p-2 text-red-500 disabled:opacity-50 dark:border-red-500/30" aria-label="حذف ملف الترجمة"><Trash2 size={15} /></button></div> : <button type="button" disabled={isLocked} onClick={() => translationInputRef.current?.click()} className="shrink-0 rounded-lg bg-[#FFF6E0] px-3 py-2 text-[11px] font-semibold text-[#9A5B00] disabled:opacity-50 dark:bg-[#38332D] dark:text-[#F7B83E]">اختيار</button>}</div>
//                   </div>
//                 )}

//                 {/* THUMBNAIL CARD */}
//                 {thumbnailEnabled && (
//   <div
//     className={`flex h-105 min-w-0 flex-col overflow-hidden rounded-xl border ${
//       darkMode
//         ? "border-[#4A443B] bg-[#26231F]"
//         : "border-[#E6DCC6] bg-white"
//     }`}
//   >
//     {/* HEADER */}
//     <div
//       className={`flex h-11 shrink-0 items-center justify-between border-b px-4 ${
//         darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
//       }`}
//     >
//       <span
//         className={`text-xs font-semibold ${
//           darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
//         }`}
//       >
//         Thumbnails
//       </span>
//       <span className="text-[10px] text-red-500">*</span>
//     </div>

//     <input
//       ref={thumbnailInputRef}
//       type="file"
//       accept="image/png,image/jpeg,image/webp"
//       onChange={handleThumbnailSelect}
//       disabled={isLocked}
//       hidden
//     />

//     {/* PREVIEW */}
//     <div
//       onDragOver={(event) => {
//         event.preventDefault();
//         if (!isLocked) setIsThumbnailDragging(true);
//       }}
//       onDragLeave={(event) => {
//         if (!event.currentTarget.contains(event.relatedTarget as Node)) {
//           setIsThumbnailDragging(false);
//         }
//       }}
//       onDrop={(event) => {
//         event.preventDefault();
//         setIsThumbnailDragging(false);

//         if (!isLocked && event.dataTransfer.files[0]) {
//           const transfer = new DataTransfer();
//           transfer.items.add(event.dataTransfer.files[0]);

//           if (thumbnailInputRef.current) {
//             thumbnailInputRef.current.files = transfer.files;

//             handleThumbnailSelect({
//               target: thumbnailInputRef.current,
//             } as ChangeEvent<HTMLInputElement>);
//           }
//         }
//       }}
//       className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-3 ${
//         darkMode ? "bg-[#171614]" : "bg-[#F8F7F3]"
//       } ${isThumbnailDragging ? "ring-2 ring-inset ring-[#F7B83E]" : ""}`}
//     >
//       {thumbnailUrl ? (
//         <div
//           className={`flex h-full w-full items-center justify-center rounded-lg border border-dashed p-2 ${
//             darkMode
//               ? "border-[#4A443B] bg-[#26231F]"
//               : "border-[#E6DCC6] bg-[#FFFDF8]"
//           }`}
//         >
//           <img
//             src={thumbnailUrl}
//             alt="Thumbnails preview"
//             className="h-full w-full rounded-md object-contain"
//           />
//         </div>
//       ) : (
//         <button
//           type="button"
//           disabled={isLocked}
//           onClick={() => thumbnailInputRef.current?.click()}
//           className={`flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed text-center text-xs disabled:opacity-50 ${
//             darkMode
//               ? "border-[#4A443B] bg-[#26231F] text-[#B8B0A0]"
//               : "border-[#E6DCC6] bg-[#FFFDF8] text-[#8F887A]"
//           }`}
//         >
//           <ImagePlus size={36} className="text-[#F7B83E]" />
//           <span>اسحب صورة Thumbnails هنا أو اخترها من جهازك</span>
//           <span className="rounded-lg bg-[#FFF6E0] px-4 py-2 font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">
//             Browse
//           </span>
//         </button>
//       )}
//     </div>

//     {/* FOOTER */}
//     <div
//       className={`flex h-19 shrink-0 items-center justify-between gap-3 border-t px-4 ${
//         darkMode
//           ? "border-[#4A443B] bg-[#2E2A25]"
//           : "border-[#E6DCC6] bg-white"
//       }`}
//     >
//       <div className="flex min-w-0 items-center gap-3">
//         <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#38332D]">
//           <ImagePlus size={20} />
//         </div>

//         <div className="min-w-0">
//           <p
//             className={`truncate text-xs font-semibold ${
//               darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
//             }`}
//           >
//             {thumbnailFile?.name ??
//               existingThumbnailFileName ??
//               "لم يتم اختيار صورة"}
//           </p>

//           <p
//             className={`mt-1 text-[10px] ${
//               darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"
//             }`}
//           >
//             {thumbnailFile
//               ? formatFileSize(thumbnailFile.size)
//               : "PNG · JPG · WEBP"}
//           </p>
//         </div>
//       </div>

//       {thumbnailFile || existingThumbnailFileName ? (
//         <div className="flex shrink-0 items-center gap-2">
//           <button
//             type="button"
//             disabled={isLocked}
//             onClick={() => thumbnailInputRef.current?.click()}
//             className="rounded-lg bg-[#FFF6E0] px-3 py-2 text-[11px] font-semibold text-[#9A5B00] disabled:opacity-50 dark:bg-[#38332D] dark:text-[#F7B83E]"
//           >
//             تغيير
//           </button>

//           {thumbnailFile && (
//             <button
//               type="button"
//               disabled={isLocked}
//               onClick={handleRemoveThumbnail}
//               className="rounded-lg border border-red-200 p-2 text-red-500 disabled:opacity-50 dark:border-red-500/30"
//               aria-label="حذف Thumbnails"
//             >
//               <Trash2 size={15} />
//             </button>
//           )}
//         </div>
//       ) : (
//         <button
//           type="button"
//           disabled={isLocked}
//           onClick={() => thumbnailInputRef.current?.click()}
//           className="shrink-0 rounded-lg bg-[#FFF6E0] px-3 py-2 text-[11px] font-semibold text-[#9A5B00] disabled:opacity-50 dark:bg-[#38332D] dark:text-[#F7B83E]"
//         >
//           اختيار
//         </button>
//       )}
//     </div>
//   </div>
//  )}
//                 </div>
//                 </>

//           ) : (
//             <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
//               <div className={`overflow-hidden rounded-xl border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
//                 <div className={`flex h-11 items-center border-b px-4 text-xs font-semibold ${darkMode ? "border-[#4A443B] text-[#FAF6EC]" : "border-[#E6DCC6] text-[#363636]"}`}>
//                   ملف الفيديو
//                 </div>
//                 <div className="flex h-80 items-center justify-center overflow-hidden bg-black">
//                   {videoUrl ? (
//                     <video src={videoUrl} controls playsInline preload="metadata" className="h-full w-full object-contain" />
//                   ) : (
//                     <FileVideo size={42} className="text-[#8F887A]" />
//                   )}
//                 </div>
//                 <div className={`p-3 text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                   {existingVideoFileName || "لا يوجد فيديو"}
//                 </div>
//               </div>

//               {thumbnailUrl && (
//                 <div className={`overflow-hidden rounded-xl border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
//                   <div className={`flex h-11 items-center border-b px-4 text-xs font-semibold ${darkMode ? "border-[#4A443B] text-[#FAF6EC]" : "border-[#E6DCC6] text-[#363636]"}`}>
//                     Thumbnails
//                   </div>
//                   <div className="flex h-80 items-center justify-center bg-black p-3">
//                     <img src={thumbnailUrl} alt="Thumbnails" className="h-full w-full object-contain" />
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       </section>

//       <section
//         className={`
//           relative mt-8 flex flex-col gap-4
//           overflow-hidden rounded-3xl border
//           p-5 shadow-sm transition duration-300
//           hover:-translate-y-1 hover:shadow-lg
//           sm:flex-row sm:items-center
//           sm:justify-between sm:p-6
//           ${
//             darkMode
//               ? "border-[#4A443B] bg-[#2E2A25] shadow-none hover:shadow-black/40"
//               : "border-[#E6DCC6] bg-[linear-gradient(135deg,#FFF6E0_0%,#FFFDF8_100%)] hover:shadow-[#B86E00]/5"
//           }
//         `}
//       >
//         {/* Decorative Background */}
//         <div
//           className={`
//             pointer-events-none absolute
//             -bottom-12 -left-10
//             h-40 w-40 rounded-full blur-2xl
//             ${
//               darkMode
//                 ? "bg-[#F7B83E]/6"
//                 : "bg-[#E8890C]/10"
//             }
//           `}
//         />

//         {/* Quote Content */}
//         <div className="relative z-10 flex items-center gap-3">
//           <div>
//             <span
//               className={`
//                 mb-5 grid h-10 w-10
//                 place-items-center rounded-xl shadow-sm
//                 ${
//                   darkMode
//                     ? "bg-[#E8890C]/15 text-[#F7B83E]"
//                     : "bg-white/80 text-[#E8890C]"
//                 }
//               `}
//             >
//               <Quote size={20} />
//             </span>

//             <blockquote
//               className={`
//                 mt-2 text-base font-extrabold
//                 leading-7 sm:text-lg
//                 ${textHeading}
//               `}
//               aria-live="polite"
//             >
//               {isPhraseLoading
//                 ? "جاري تحميل رسالتك التحفيزية..."
//                 : motivationalPhrase ||
//                   "«ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»"}
//             </blockquote>
//           </div>
//         </div>
//       </section>

//       {/* ==================================================
//           UNSAVED CHANGES MODAL
//           ================================================== */}

//       {showUnsavedModal && (
//         <div
//           dir="rtl"
//           className="
//             fixed inset-0 z-9999 flex items-center justify-center
//             bg-slate-950/50 p-4 backdrop-blur-sm
//           "
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) {
//               cancelNavigation();
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="unsaved-title"
//             className={`
//               w-full max-w-md overflow-hidden rounded-2xl
//               border   
//              ${darkMode ? "bg-[#2E2A25] border-[#4A443B] shadow-none" : "bg-white border-[#E6DCC6] shadow-2xl"}`}
//           >
//             <div className="flex items-start gap-4 p-6">
//               <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl  text-amber-600 ${darkMode ? "bg-[#26231F]" : "bg-amber-50"}`}>
//                 <AlertTriangle size={25} />
//               </div>

//               <div className="flex-1">
//                 <h3
//                   id="unsaved-title"
//                   className={`text-lg font-bold text-slate-900 ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}
//                 >
//                   تعديلات غير محفوظة
//                 </h3>

//                 <p className={`mt-2 text-sm leading-7 ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
//                   أنت أجريت تعديلات على بيانات الفيديو ولم تحفظها بعد.
//                   هل تريد الخروج بدون حفظ التغييرات؟
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={cancelNavigation}
//                 aria-label="إغلاق النافذة"
//                 className={`
//                   rounded-lg p-1.5  transition
//                   hover:bg-[#F0E8D6] hover:text-[#4A4A4A]
//                  ${darkMode ? "text-[#FAF6EC]" : "text-[#8F887A]"}`}
//               >
//                 <X size={19} />
//               </button>
//             </div>

//             <div
//               className={`
//                 flex flex-col-reverse gap-3 border-t border-slate-100
//                  p-4 sm:flex-row sm:justify-start
//                ${darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}`}
//             >
//               <button
//                 type="button"
//                 onClick={cancelNavigation}
//                 className={`
//                   rounded-lg border  
//                   px-5 py-2.5 text-sm font-semibold 
//                   transition hover:bg-[#F0E8D6]
//                  ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#FAF6EC]" : "bg-white border-[#E6DCC6] text-[#4A4A4A]"}`}
//               >
//                 العودة للتعديل
//               </button>

//               <button
//                 type="button"
//                 onClick={confirmNavigation}
//                 className="
//                   rounded-lg bg-red-600 px-5 py-2.5 text-sm
//                   font-semibold text-white transition hover:bg-red-700
//                 "
//               >
//                 الخروج بدون حفظ
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ==================================================
//           DELETE MODAL
//           ================================================== */}

//       {showDeleteModal && (
//         <div
//           dir="rtl"
//           className="
//             fixed inset-0 z-9999 flex items-center justify-center
//             bg-slate-950/50 p-4 backdrop-blur-sm
//           "
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget && !isDeleting) {
//               setShowDeleteModal(false);
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="delete-modal-title"
//             className={`
//               w-full max-w-md overflow-hidden rounded-2xl
//               border 
//              ${darkMode ? "bg-[#2E2A25] border-[#4A443B] shadow-none" : "border-[#E6DCC6] bg-white shadow-2xl"}`}
//           >
//             <div className="flex items-start gap-4 p-6">
//               <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl  text-red-600 ${darkMode ? "bg-[#241010]" : "bg-red-50"}`}>
//                 <Trash2 size={25} />
//               </div>

//               <div className="flex-1">
//                 <h3
//                   id="delete-modal-title"
//                   className={`text-lg font-bold text-slate-900 ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}
//                 >
//                   تأكيد حذف الفيديو
//                 </h3>

//                 <p className={`mt-2 text-sm leading-7  ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
//                   هل أنت متأكد أنك تريد حذف هذا الفيديو؟

//                   <span className="mt-1 block font-semibold text-red-600">
//                     لا يمكن التراجع عن هذه العملية.
//                   </span>
//                 </p>
//               </div>
//             </div>

//             <div
//               className={`
//                 flex flex-col-reverse gap-3 border-t border-slate-100
//                  p-4 sm:flex-row sm:justify-start
//                ${darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}`}
//             >
//               <button
//                 type="button"
//                 disabled={isDeleting}
//                 onClick={() => setShowDeleteModal(false)}
//                 className={`
//                   rounded-lg border  bg-white
//                   px-5 py-2.5 text-sm font-semibold 
//                   transition hover:bg-[#F0E8D6]
//                   disabled:cursor-not-allowed disabled:opacity-50
//                  ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#FAF6EC]" : "bg-white border-[#E6DCC6] text-[#4A4A4A]"}`}
//               >
//                 إلغاء
//               </button>

//               <button
//                 type="button"
//                 disabled={isDeleting}
//                 onClick={handleDelete}
//                 className="
//                   inline-flex items-center justify-center gap-2
//                   rounded-lg bg-red-600 px-5 py-2.5 text-sm
//                   font-semibold text-white transition hover:bg-red-700
//                   disabled:cursor-not-allowed disabled:opacity-60
//                 "
//               >
//                 <Trash2 size={17} />
//                 {isDeleting ? "جاري الحذف..." : "تأكيد الحذف"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <AddItemModal
//         isOpen={isAddModalOpen}
//         title={getAddModalTitle()}
//         value={newValue}
//         onChange={setNewValue}
//         onClose={closeAddModal}
//         onSave={handleAddItem}
//       />


//     </main>
//   );
// }


// "use client";

// import { useRef, useState } from "react";
// import Link from "next/link";

// import {
//   Building2,
//   Calendar,
//   CalendarDays,
//   FileVideo,
//   Folder,
//   Globe2,
//   Image as ImageIcon,
//   ImagePlus,
//   Layers,
//   ListOrdered,
//   Languages,
//   Music2,
//   Package,
//   Plus,
//   Save,
//   Share2,
//   Trash2,
//   UploadCloud,
//   Video,
//   Workflow,
//   Grid3X3,
//   Grid2X2,
//   Rows3,
//   Pencil,
//   AlertTriangle,
//   X,
//   ChevronRight,
//   ChevronLeft,
//   RefreshCw,
//   Home,
//   Quote,
//   User2Icon,
// } from "lucide-react";

// import { formatFileSize } from "@/app/helpers/videoHelper";
// import { getArabicDayName } from "@/app/helpers/getArabicDayName";
// import { toast } from "sonner";
// import { getApiErrorMessage } from "@/app/helpers/edit-video/editVideo.helpers";
// import { useEditVideo } from "@/app/hooks/useEditVideo";
// import {
//   FormGroup,
//   InputWrapper,
//   inputClass,
//   SelectWrapper,
//   selectClass,
//   SectionHeader,
// } from "./EditVideoFormControls";
// import { useAuth } from "@/app/context/AuthContext";
// import { useSavedTheme } from "@/app/components/Layout/navbar";
// import SpeakersSelector from "../../ui/SpeakersSelector";
// import AddItemModal from "@/app/(archive)/videos/add/AddItemModal";

// type VideoSource = "device" | "server";

// export default function EditVideoPage() {
//   const darkMode = useSavedTheme();
//   const nextInputRef = useRef<HTMLSelectElement>(null);
//   const { user, isLoading: isAuthLoading } = useAuth();

//   const isViewer = user?.isViewer === true;

//   // UI state فقط لتحديد التبويب المفتوح.
//   // إدارة اختيار الفيديو نفسها تتم من خلال useEditVideo.
//   const [videoSource, setVideoSource] = useState<VideoSource>("device");

//   const {

//     // isFormInitialized,

//     videoInputRef,
//     thumbnailInputRef,
//     translationInputRef,
//     dateInputRef,
//     router,

//     videoFile,
//     videoUrl,
//     videoDuration,

//     thumbnailFile,
//     thumbnailUrl,

//     youtubeLink,
//     setYoutubeLink,
//     facebookLink,
//     setFacebookLink,
//     instagramLink,
//     setInstagramLink,

//     content1,
//     setContent1,
//     content2,
//     setContent2,
//     content3,
//     setContent3,
//     content4,
//     setContent4,
//     content5,
//     setContent5,
//     remarks,
//     setRemarks,

//     date,
//     setDate,

//     production1,
//     setProduction1,
//     production2,
//     setProduction2,

//     sector,
//     setSector,

//     translation,
//     setTranslation,
//     translationFile,
//     isTranslationDragging,
//     handleTranslationSelect,
//     handleTranslationDragOver,
//     handleTranslationDragLeave,
//     handleTranslationDrop,
//     handleRemoveTranslationFile,

//     authLoading,
//     isAuthenticated,
//     isAdmin,

//     itemsType,
//     itemsTypeIsLoading,

//     eventTypes,
//     eventTypesIsLoading,

//     productionLines,
//     productionLinesIsLoading,

//     sectors,
//     sectorsIsLoading,

//     productEntitiesOne,
//     productEntitiesOneIsLoading,

//     productEntitiesTwo,
//     productEntitiesTwoIsLoading,

//     songs,
//     songsIsLoading,

//     speakers,
//     speakersIsLoading,

//     events,
//     eventsIsLoading,
//     refetchEvents,

//     items,
//     itemsIsLoading,

//     itemsSer,
//     itemsSerIsLoading,

//     channels,
//     channelsIsLoading,

//     translations,
//     translationsIsLoading,

//     contentTypes,
//     contentTypesIsLoading,

//     video,
//     isVideoLoading,
//     isVideoError,
//     videoError,

//     isSaving,
//     isSubmitting,
//     isDeleting,

//     addEvent,
//     isAddingEvent,

//     updateEvent,
//     isUpdatingEvent,

//     contentType,
//     setContentType,

//     canEdit,
//     canDelete,
//     isLocked,

//     isVideoDragging,
//     setIsVideoDragging,

//     existingVideoFileName,

//     // Product
//     productType,
//     setProductType,

//     item,
//     setItem,

//     productName,
//     setProductName,

//     productSerial,
//     setProductSerial,

//     // Event
//     eventType,
//     setEventType,

//     eventName,
//     setEventName,

//     eventNameText,
//     setEventNameText,

//     setOriginalEventNameText,

//     showEventSuggestions,
//     setShowEventSuggestions,

//     filteredEvents,

//     productionLine,
//     setProductionLine,
//     isLiturgiesServices,

//     hymnName,
//     setHymnName,

//     // speakerName,
//     // setSpeakerName,

//     selectedSpeakerCode,
//     setSelectedSpeakerCode,


//     channelName,
//     setChannelName,

//     isRepeated,
//     setIsRepeated,

//     error,

//     formLayout,
//     changeFormLayout,

//     hasUnsavedChanges,

//     showUnsavedModal,
//     setShowUnsavedModal,

//     setPendingNavigation,
//     confirmNavigation,
//     cancelNavigation,

//     openDatePicker,

//     // Device video
//     handleVideoSelect,
//     handleVideoDrop,
//     handleRemoveVideo,

//     // Thumbnail
//     handleThumbnailSelect,
//     handleRemoveThumbnail,

//     // Save / submit / delete
//     handleSave,
//     handleSubmit,

//     showDeleteModal,
//     setShowDeleteModal,
//     handleDelete,

//     // Server video browser
//     serverFileName,
//     serverVideos,
//     serverSearch,
//     serverPage,
//     serverTotalPages,
//     serverTotal,
//     serverVideosError,
//     isLoadingServerVideos,

//     openServerBrowser,
//     closeServerBrowser,
//     handleServerSearch,
//     handleServerPageChange,
//     handleServerVideoSelect,

//     uploadProgress,
//     uploadPhase,
//     isSavingUpdate,

//     openAddModal,
//     isAddModalOpen,
//     getAddModalTitle,
//     newValue,
//     setNewValue,
//     closeAddModal,
//     handleAddItem,

//     motivationalPhrase,
//     isPhraseLoading,
//     // phraseError,

//   } = useEditVideo();



//   const textHeading = darkMode ? "text-[#FAF6EC]" : "text-[#363636]";

//   const isSeparateTranslation =
//     translations.find(
//       (entry) => String(entry.Code) === String(translation)
//     )?.DescA?.trim().toLowerCase() === "separate";

//   // ==================================================
//   // LOADING
//   // ==================================================

//   if (
//     authLoading ||
//     !isAuthenticated ||
//     isVideoLoading ||
//     isAuthLoading
//   ) {
//     return (
//       <main dir="rtl" className={`${` mx-auto w-auto px-5 py-7 ${ darkMode ? "bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]" }`}`} >
//         <div className={`rounded-[14px] border  p-8 text-center text-sm  ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#B8B0A0]" : "bg-white border-[#E6DCC6] text-[#766F63]"}`}>
//           جاري تحميل بيانات الفيديو...
//         </div>
//       </main>
//     );
//   }

//   // ==================================================
//   // ERROR
//   // ==================================================

//   if (isVideoError || !video) {
//     return (
//       <main dir="rtl" className={`mx-auto w-auto px-5 py-7 ${ darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]" }`} >
//         <div className={`rounded-[14px] border border-red-100  p-8 text-center text-sm text-red-700 ${darkMode ? "bg-[#241010]" : "bg-red-50"}`}>
//           {getApiErrorMessage( videoError, "تعذر تحميل بيانات الفيديو." )}
//         </div>
//       </main>
//     );
//   }

//   // ==================================================
//   // RENDER
//   // ==================================================

//   return (
//     <main dir="rtl" className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${ darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#4A4A4A]" }`} >

//       {/* ===== PAGE HEADING ===== */}
//       <div className="mb-6.25 flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
        
//         {/* ==== BREADCRUMB ==== */}
//         <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-sm" >
//           <Link href="/" className={`flex items-center gap-1.5 transition-colors ${ darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]" }`} >
//             <Home size={15} strokeWidth={1.8} />
//             <span>الرئيسية</span>
//           </Link>

//           <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />

//           <span aria-current="page" className={`flex items-center gap-1.5 font-semibold ${ darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]" }`} >
//             <Video size={15} strokeWidth={1.8} />
//             أرشيف الفيديو
//           </span>

//           <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />

//           <span aria-current="page" className={`flex items-center gap-1.5 font-semibold ${ darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]" }`} >
//             <Video size={15} strokeWidth={1.8} />
//             تعديل المنتج
//           </span>
//         </nav>

//         <div className="flex items-center gap-2.5">
          
            
//               <button
//                 type="button"
//                 onClick={() => {
//                   if (hasUnsavedChanges) {
//                     setPendingNavigation("/videos/add");
//                     setShowUnsavedModal(true);
//                     return;
//                   }

//                   router.push("/videos/add");
//                 }}
//                 className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E] disabled:opacity-50">
//                 <Plus size={16} />
//                 جديد
//               </button>

//               {canDelete && (
//                 <button
//                   type="button"
//                   onClick={() => setShowDeleteModal(true)}
//                   disabled={isSaving || isSubmitting || isDeleting}
//                   className="
//                     inline-flex h-10 items-center justify-center gap-2
//                     rounded-[9px]
//                     border border-[#C62F2F]/30 dark:border-[#FF7A7A]/30
//                     bg-white dark:bg-[#2E2A25]
//                     px-4
//                     text-xs font-semibold
//                     text-[#C62F2F] dark:text-[#FF7A7A]
//                     transition
//                     hover:border-[#C62F2F] dark:hover:border-[#FF7A7A]
//                     hover:bg-[#C62F2F]/5 dark:hover:bg-[#FF7A7A]/10
//                     hover:text-[#C62F2F] dark:hover:text-[#FF7A7A]
//                     disabled:cursor-not-allowed disabled:opacity-50
//                   "
//                 >
//                   <Trash2 size={16} />
//                   {isDeleting ? "جاري الحذف..." : "حذف"}
//                 </button>
//               )}

//               <button
//                 type="button"
//                 onClick={handleSave}
//                 disabled={
//                   // !isFormInitialized ||
//                   isSaving ||
//                   isSubmitting ||
//                   isDeleting ||
//                   !canEdit ||
//                   !hasUnsavedChanges ||
//                   isSavingUpdate
//                 }
//                 className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 <Save size={16} />
//                 {isSaving ? "جاري الحفظ..." : "حفظ التعديلات"}
//               </button>

//               {video.RecordStatus === "DRAFT" && canEdit && (
//                 <button
//                   type="button"
//                   onClick={handleSubmit}
//                   disabled={
//                     isSaving ||
//                     isSubmitting ||
//                     isDeleting ||
//                     !canEdit
//                   }
//                   className="
//                     inline-flex h-10 items-center justify-center gap-2
//                     rounded-[9px] bg-emerald-600 px-4 text-xs
//                     font-semibold text-white transition
//                     hover:bg-emerald-700 disabled:cursor-not-allowed
//                     disabled:opacity-60
//                   "
//                 >
//                   <Share2 size={16} />
//                   {isSubmitting ? "جاري الأرشفه..." : "أرشفه"}
//                 </button>
//               )}
            
          
//         </div>
//       </div>
      

//       {/* ==== ERROR ==== */}

//       {error && (
//         <div className={`mb-5 rounded-[9px] border px-4 py-3 text-xs leading-7 ${darkMode ? "border-red-500/30 bg-red-500/10 text-red-300" : "text-red-700 border-red-200 bg-red-50"}`}>
//           {error}
//         </div>
//       )}


//       {/* ==================================================
//           DEVICE VIDEO UPLOAD PROGRESS
//           ================================================== */}

//       {isSavingUpdate && videoFile && (
//         <section className={`mb-5 overflow-hidden rounded-[14px] border p-5 ${darkMode ? "bg-[#2E2A25] border-[#4A443B] shadow-none" : "bg-white border-[#E6DCC6] shadow-sm "}`}>
//           <div className="mb-3 flex items-center justify-between gap-3">
//             <div className="flex items-center gap-2">
//               {uploadPhase === "processing" ? (
//                 <RefreshCw
//                   size={18}
//                   className="animate-spin text-[#9A5B00]"
//                 />
//               ) : (
//                 <UploadCloud size={18} className="text-[#9A5B00]" />
//               )}

//               <span className={`text-sm font-semibold text-[#363636] ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                 {uploadPhase === "processing"
//                   ? "اكتمل الرفع، جاري معالجة الفيديو..."
//                   : "جاري رفع الفيديو من الجهاز"}
//               </span>
//             </div>

//             <span className="text-sm font-bold tabular-nums text-[#9A5B00]">
//               {uploadProgress}%
//             </span>
//           </div>

//           <div className={`h-2.5 overflow-hidden rounded-full bg-[#F0E8D6] ${darkMode ? "bg-[#38332D]" : "bg-[#FFF0C7]"}`}>
//             <div
//               className="h-full rounded-full bg-[#F7B83E] transition-all duration-200"
//               style={{ width: `${uploadProgress}%` }}
//             />
//           </div>

//           <div className={`mt-3 flex items-center justify-between gap-3 text-xs text-[#766F63] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//             <span className="max-w-[75%] truncate">
//               {videoFile.name}
//             </span>

//             <span className="shrink-0">
//               {uploadPhase === "processing"
//                 ? "جاري انتظار استجابة السيرفر"
//                 : "رفع البيانات"}
//             </span>
//           </div>
//         </section>
//       )}

//       {/* ==================================================
//           VIDEO INFORMATION
//           ================================================== */}

//       <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <div className="flex items-center justify-between border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:px-4">
//           <div className="flex flex-1 items-center gap-3">
//             <div className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7D75A]">
//               <Video size={20} />
//             </div>

//             <div>
//               <h3 className={`text-[15px] font-bold text-[#363636] ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                 بيانات المنتج
//               </h3>

//               <span className={`mt-0.5 block text-[11px] text-[#766F63] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                 المعلومات الأساسية للمنتج
//               </span>
//             </div>

//             {!isViewer && video.RecordStatus === "DRAFT" && (
//               <span
//                 className={` inline-flex items-center rounded-full border border-amber-200 px-3 py-1 text-[11px] font-semibold text-amber-700 ${darkMode ? "bg-[#26231F]" : "bg-amber-50"}`} >
//                 غير مؤرشفه
//               </span>
//             )}
//           </div>

//           <div className="hidden shrink-0 items-center gap-1 md:flex">
//             <button
//               type="button"
//               onClick={() => changeFormLayout("grid3")}
//               title="ثلاثة أعمدة"
//               className={`rounded-md p-1.5 transition ${
//                 formLayout === "grid3"
//                   ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7D75A]"
//                   : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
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
//                   ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7D75A]"
//                   : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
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
//                   ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7D75A]"
//                   : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
//               }`}
//             >
//               <Rows3 size={17} />
//             </button>
//           </div>
//         </div>

//         {/* BODY */}

//         <div className="p-6.25 max-[600px]:p-4">
//           <div
//             className={`grid gap-5 ${
//               formLayout === "grid3"
//                 ? "grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1"
//                 : formLayout === "grid2"
//                   ? "grid-cols-2 max-[600px]:grid-cols-1"
//                   : "grid-cols-1"
//             }`}
//           >
//             {/* DATE */}

//             <FormGroup label="التاريخ" required>
//               <InputWrapper icon={<Calendar size={16} />}>
//                 <div
//                   className={`${inputClass} relative w-full cursor-pointer `}
//                   onClick={openDatePicker}
//                 >
//                   <div className="pointer-events-none flex h-full w-full items-center overflow-hidden whitespace-nowrap text-[13px] text-[#363636] dark:text-[#FAF6EC]" >
//                     {date ? getArabicDayName(date) : "اختر التاريخ"}
//                   </div>

//                   <input
//                     ref={dateInputRef}
//                     type="date"
//                     value={date}
//                     onChange={(e) => {
//                       setDate(e.target.value);
//                       requestAnimationFrame(() => {
//                         nextInputRef.current?.focus();
//                       });
//                     }}                    disabled={isLocked}
//                     className=" absolute inset-0 h-full w-full cursor-pointer opacity-0 "
//                     tabIndex={-1}
//                   />
//                 </div>
//               </InputWrapper>
//             </FormGroup>

//             {/* ITEM */}

//             <FormGroup label="الصنف" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Folder size={16} />}
//                 onAdd={() => openAddModal("item")}
//                 disabled={isLocked || itemsIsLoading}
//               >
//                 <select
//                   ref={nextInputRef}
//                   value={item}
//                   onChange={(e) => setItem(e.target.value)}
//                   className={`${selectClass}`}
//                   disabled={isLocked || itemsIsLoading}
//                 >
//                   <option value="">
//                     {itemsIsLoading ? "جاري تحميل الاصناف ..." : "اختر الصنف"}
//                   </option>

//                   {items.map((item) => (
//                     <option key={item.Code} value={item.Code}>
//                       {item.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCTION 1 */}

//             <FormGroup label="حركة الانتاج" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Building2 size={16} />}
//                 onAdd={() => openAddModal("production1")}
//                 disabled={isLocked || productEntitiesOneIsLoading}
//               >
//                 <select
//                   value={production1}
//                   onChange={(e) => setProduction1(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || productEntitiesOneIsLoading}
//                 >
//                   <option value="">
//                     {productEntitiesOneIsLoading
//                       ? "جاري تحميل حركة الانتاج..."
//                       : "اختر حركة الانتاج"}
//                   </option>

//                   {productEntitiesOne.map((entity) => (
//                     <option key={entity.Code} value={entity.Code}>
//                       {entity.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCTION 2 */}

//             {isLiturgiesServices && (
//               <FormGroup label="جهة الانتاج" required>
//                 <SelectWrapper
//                   isAdmin={isAdmin}
//                   icon={<Building2 size={16} />}
//                   onAdd={() => openAddModal("production2")}
//                   disabled={isLocked || productEntitiesTwoIsLoading}
//                 >
//                   <select
//                     value={production2}
//                     onChange={(e) => setProduction2(e.target.value)}
//                     className={selectClass}
//                     disabled={isLocked || productEntitiesTwoIsLoading}
//                     required
//                   >
//                     <option value="">
//                       {productEntitiesTwoIsLoading ? "جاري تحميل جهة الانتاج..." : "اختر جهة الانتاج"}
//                     </option>

//                     {productEntitiesTwo.map((entity) => (
//                       <option key={entity.Code} value={entity.Code}>
//                         {entity.DescA}
//                       </option>
//                     ))}
//                   </select>
//                 </SelectWrapper>
//               </FormGroup>
//             )}


//             {/* SECTOR */}

//             <FormGroup label="القطاع" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Layers size={16} />}
//                 onAdd={() => openAddModal("sector")}
//                 disabled={isLocked || sectorsIsLoading}
//               >
//                 <select
//                   value={sector}
//                   onChange={(e) => setSector(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || sectorsIsLoading}
//                 >
//                   <option value="">
//                     {sectorsIsLoading ? "جاري تحميل القطاعات..." : "اختر القطاعات"}
//                   </option>

//                   {sectors.map((sectorItem) => (
//                     <option key={sectorItem.Code} value={sectorItem.Code}>
//                       {sectorItem.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* TRANSLATION */}

//             <FormGroup label="الترجمة">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Languages size={16} />}
//                 onAdd={() => openAddModal("translation")}
//                 disabled={isLocked || translationsIsLoading}
//               >
//                 <select
//                   value={translation}
//                   onChange={(e) => {
//                     const value = e.target.value;
//                     setTranslation(value);

//                     const selected = translations.find(
//                       (entry) => String(entry.Code) === String(value)
//                     );

//                     if (
//                       selected?.DescA?.trim().toLowerCase() !== "separate"
//                     ) {
//                       handleRemoveTranslationFile();
//                     }
//                   }}
//                   className={selectClass}
//                   disabled={isLocked || translationsIsLoading}
//                 >
//                   <option value="">
//                     {translationsIsLoading
//                       ? "جاري تحميل الترجمات ..."
//                       : "اختر ترجمة للمنتج"}
//                   </option>

//                   {translations.map((translationItem) => (
//                     <option
//                       key={translationItem.Code}
//                       value={translationItem.Code}
//                     >
//                       {translationItem.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* SEPARATE TRANSLATION FILE */}

//             {isSeparateTranslation && (
//               <FormGroup label="ملف الترجمة" required>
//                 <input
//                   ref={translationInputRef}
//                   type="file"
//                   accept=".srt,.vtt,.txt,.ass,.ssa"
//                   hidden
//                   onChange={handleTranslationSelect}
//                   disabled={isLocked}
//                 />

//                 <div
//                   onDragOver={handleTranslationDragOver}
//                   onDragLeave={handleTranslationDragLeave}
//                   onDrop={handleTranslationDrop}
//                   className={`group relative flex h-11 w-full min-w-0 items-center rounded-lg border bg-white transition-colors dark:bg-[#26231F] ${
//                     isTranslationDragging
//                       ? "border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]"
//                       : "border-[#E6DCC6] dark:border-[#4A443B]"
//                   } ${isLocked ? "cursor-not-allowed opacity-60" : ""}`}
//                 >
//                   <UploadCloud
//                     size={16}
//                     className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8F887A] transition-colors group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0]"
//                   />

//                   {!translationFile ? (
//                     <button
//                       type="button"
//                       onClick={() => translationInputRef.current?.click()}
//                       disabled={isLocked}
//                       className="flex h-full min-w-0 w-full items-center justify-between gap-2 rounded-lg py-0 pr-10.5 pl-3 text-right text-xs font-medium text-[#8F887A] transition hover:text-[#F7B83E] disabled:cursor-not-allowed dark:text-[#B8B0A0] dark:hover:text-[#F7B83E]"
//                     >
//                       <span className="truncate">
//                         اسحب ملف الترجمة هنا أو اختره من جهازك
//                       </span>

//                       <span className="shrink-0 text-[11px] font-semibold text-[#9A5B00] dark:text-[#F7B83E]">
//                         Browse
//                       </span>
//                     </button>
//                   ) : (
//                     <div className="flex h-full min-w-0 w-full items-center justify-between gap-2 pr-10.5 pl-2">
//                       <span
//                         className="min-w-0 truncate text-xs font-medium text-[#363636] dark:text-[#FAF6EC]"
//                         title={translationFile.name}
//                       >
//                         {translationFile.name}
//                       </span>

//                       <span className="shrink-0 text-[10px] text-[#8F887A] dark:text-[#B8B0A0]">
//                         {formatFileSize(translationFile.size)}
//                       </span>

//                       <button
//                         type="button"
//                         onClick={() => translationInputRef.current?.click()}
//                         disabled={isLocked}
//                         className="shrink-0 rounded-md px-2 py-1.5 text-[11px] font-semibold text-[#9A5B00] transition hover:bg-[#FFF6E0] disabled:cursor-not-allowed dark:text-[#F7B83E] dark:hover:bg-[#38332D]"
//                       >
//                         تغيير
//                       </button>

//                       <button
//                         type="button"
//                         onClick={handleRemoveTranslationFile}
//                         disabled={isLocked}
//                         className="shrink-0 rounded-md p-1.5 text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed dark:hover:bg-red-500/10"
//                         aria-label="حذف ملف الترجمة"
//                         title="حذف ملف الترجمة"
//                       >
//                         <Trash2 size={15} />
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </FormGroup>
//             )}

//             {/* PRODUCT TYPE */}

//             <FormGroup label="نوع المنتج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Package size={16} />}
//                 onAdd={() => openAddModal("productType")}
//                 disabled={isLocked || itemsTypeIsLoading}
//               >
//                 <select
//                   value={productType}
//                   onChange={(e) => setProductType(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || itemsTypeIsLoading}
//                 >
//                   <option value="">
//                     {itemsTypeIsLoading ? "جاري تحميل أنواع المنتجات..." : "اختر نوع المنتج"}
//                   </option>

//                   {itemsType.map((itemType) => (
//                     <option key={itemType.Code} value={itemType.Code}>
//                       {itemType.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* EVENT TYPE */}

//             <FormGroup label="نوع ال Event">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<CalendarDays size={16} />}
//                 onAdd={() => openAddModal("eventType")}
//                 disabled={isLocked || eventTypesIsLoading}
//               >
//                 <select
//                   value={eventType}
//                   onChange={(e) => setEventType(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || eventTypesIsLoading}
//                 >
//                   <option value="">
//                     {eventTypesIsLoading ? "جاري تحميل أنواع ال Events ..." : "اختر نوع ال Event"}
//                   </option>

//                   {eventTypes.map((eventTypeItem) => (
//                     <option
//                       key={eventTypeItem.Code}
//                       value={eventTypeItem.Code}
//                     >
//                       {eventTypeItem.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCTION LINE */}

//             <FormGroup label="خط الانتاج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Workflow size={16} />}
//                 onAdd={() => openAddModal("productionLine")}
//                 disabled={isLocked || productionLinesIsLoading}
//               >
//                 <select
//                   value={productionLine}
//                   onChange={(e) => setProductionLine(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || productionLinesIsLoading}
//                 >
//                   <option value="">
//                     {productionLinesIsLoading ? "جاري تحميل خطوط الانتاج..." : "اختر خط إنتاج"}
//                   </option>

//                   {productionLines.map((line) => (
//                     <option key={line.Code} value={line.Code}>
//                       {line.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCT NAME */}

//             <FormGroup label="اسم المنتج" required>
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={productName}
//                   onChange={(e) => setProductName(e.target.value)}
//                   placeholder="اسم المنتج"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             {/* PRODUCT SERIAL */}

//             <FormGroup label="تسلسل المنتج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<ListOrdered size={16} />}
//                 onAdd={() => openAddModal("productSerial")}
//                 disabled={isLocked || itemsSerIsLoading}
//               >
//                 <select
//                   value={productSerial}
//                   onChange={(e) => setProductSerial(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || itemsSerIsLoading}
//                 >
//                   <option value="">
//                     {itemsSerIsLoading ? "جاري تحميل التسلسل ..." : "اختر تسلسل للمنتج"}
//                   </option>

//                   {itemsSer.map((itemSer) => (
//                     <option key={itemSer.Code} value={itemSer.Code}>
//                       {itemSer.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* REPEATED + EVENT NAME */}

//             <div className=" col-span-1 grid grid-cols-[0.65fr_1.35fr] items-end gap-5 max-[600px]:grid-cols-1 " >
//               <FormGroup label="حالة ال Event">
//                 <div className="flex h-11 w-full items-center justify-between rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFFFF] dark:bg-[#26231F] px-3">
//                   <span
//                     className={`text-xs font-medium transition-colors ${
//                       isRepeated ? "text-[#F7B83E] dark:text-[#F7D75A]" : "text-[#766F63] dark:text-[#B8B0A0]"
//                     }`}
//                   >
//                     {isRepeated ? "مكرر" : "غير مكرر"}
//                   </span>

//                   <label className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center " >
//                     <input
//                       type="checkbox"
//                       checked={isRepeated}
//                       disabled={isLocked || eventsIsLoading}
//                       onChange={(e) => {
//                         setIsRepeated(e.target.checked);
//                         setEventName("");
//                         setEventNameText("");
//                         // setShowEventSuggestions(false);
//                       }}
//                       className="peer sr-only"
//                     />

//                     <span className="absolute inset-0 rounded-full bg-[#E6DCC6] transition-all duration-200 peer-checked:bg-[#F7B83E] dark:bg-[#F7D75A] peer-focus:ring-2 peer-focus:ring-[#B86E00]/20" />

//                     <span className="absolute right-4.5 top-0.5 h-4 w-4 rounded-full bg-white dark:bg-[#2E2A25] shadow-sm transition-all duration-200 peer-checked:right-0.5" />
//                   </label>
//                 </div>
//               </FormGroup>

//               <FormGroup label="اسم ال Event">
//                 {isRepeated ? (
//                   <SelectWrapper icon={<CalendarDays size={16} />}>
//                     <select
//                       value={eventName}
//                       onChange={(e) => setEventName(e.target.value)}
//                       className={selectClass}
//                       disabled={isLocked || eventsIsLoading}
//                     >
//                       <option value="">
//                         {eventsIsLoading ? "جاري تحميل الأحداث..." : "اختر الحدث المكرر"}
//                       </option>

//                       {events.map((event) => (
//                         <option key={event.Code} value={event.Code}>
//                           {event.DescA}
//                         </option>
//                       ))}
//                     </select>
//                   </SelectWrapper>
//                 ) : (
//                   <div className="relative w-full">
//                     <InputWrapper icon={<CalendarDays size={16} />}>
//                       <input
//                         type="text"
//                         value={eventNameText}
//                         onChange={(e) => {
//                           const value = e.target.value;
//                           setEventNameText(value);
//                           setEventName("");
//                           setShowEventSuggestions(value.trim().length > 0);
//                         }}
//                         onFocus={() => {
//                           if (eventNameText.trim()) {
//                             setShowEventSuggestions(true);
//                           }
//                         }}
//                         onBlur={() => {
//                           setTimeout(() => {
//                             setShowEventSuggestions(false);
//                           }, 150);
//                         }}
//                         placeholder="اكتب اسم ال Event"
//                         className={inputClass} 
//                         disabled={isLocked}
//                       />
//                     </InputWrapper>

//                     {showEventSuggestions && eventNameText.trim() && (
//                       <div className="absolute right-0 left-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_10px_30px_rgba(15,23,42,0.10)]">
//                         {filteredEvents.length > 0 ? (
//                           <div className="max-h-55 overflow-y-auto py-1">
//                             {filteredEvents.map((event) => (
//                               <button
//                                 key={event.Code}
//                                 type="button"
//                                 onMouseDown={(e) => {
//                                   e.preventDefault();
//                                   setEventNameText(event.DescA);
//                                   setEventName(String(event.Code));
//                                   setOriginalEventNameText(event.DescA);
//                                   setShowEventSuggestions(false);
//                                 }}
//                                 className="flex w-full items-center gap-2 px-3 py-2.5 text-right text-xs text-[#4A4A4A] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
//                               >
//                                 <CalendarDays size={14} className="shrink-0 text-[#8F887A] dark:text-[#8F887A]" />
//                                 <span className="truncate">{event.DescA}</span>
//                               </button>
//                             ))}
//                           </div>
//                         ) : (
//                           <div className="p-3">
//                             <div className={`mb-2 text-[11px]  ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                               {eventName ? "تم تعديل اسم ال Event" : "لا يوجد Event مطابق"}
//                             </div>

//                             <button
//                               type="button"
//                               disabled={isAddingEvent || isUpdatingEvent}
//                               onMouseDown={(e) => e.preventDefault()}
//                               onClick={async () => {
//                                 const value = eventNameText.trim();

//                                 if (!value) return;

//                                 try {
//                                   if (eventName) {
//                                     await updateEvent({
//                                       code: Number(eventName),
//                                       DescA: value,
//                                     }).unwrap();

//                                     setOriginalEventNameText(value);
//                                     setEventNameText(value);
//                                     setShowEventSuggestions(false);

//                                     await refetchEvents();

//                                     toast.success("تم تعديل ال Event بنجاح");
//                                     return;
//                                   }

//                                   const result = await addEvent({
//                                     DescA: value,
//                                   }).unwrap();

//                                   const newCode =
//                                     result?.Code ?? result?.data?.Code;

//                                   if (!newCode) {
//                                     toast.error(
//                                       "تمت إضافة ال Event ولكن لم يتم إرجاع الكود"
//                                     );
//                                     return;
//                                   }

//                                   setEventName(String(newCode));
//                                   setEventNameText(value);
//                                   setOriginalEventNameText(value);
//                                   setShowEventSuggestions(false);

//                                   await refetchEvents();

//                                   toast.success("تمت إضافة ال Event بنجاح");
//                                 } catch (error: unknown) {
//                                   console.error("Event Error:", error);

//                                   toast.error(
//                                     getApiErrorMessage(
//                                       error,
//                                       "حدث خطأ أثناء حفظ ال Event"
//                                     )
//                                   );
//                                 }
//                               }}
//                               className="flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-[#F7B83E] px-3 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-50"
//                             >
//                               {eventName ? (
//                                 <>
//                                   <Pencil size={15} />
//                                   {isUpdatingEvent ? "جاري التعديل..." : `تعديل "${eventNameText.trim()}"`}
//                                 </>
//                               ) : (
//                                 <>
//                                   <Plus size={15} />
//                                   {isAddingEvent ? "جاري الإضافة..." : `إضافة "${eventNameText.trim()}"`}
//                                 </>
//                               )}
//                             </button>
//                           </div>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </FormGroup>
//             </div>

//             {/* HYMN */}

//             <FormGroup label="اسم الترنيمه">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Music2 size={16} />}
//                 onAdd={() => openAddModal("song")}
//                 disabled={isLocked || songsIsLoading}
//               >
//                 <select
//                   value={hymnName}
//                   onChange={(e) => setHymnName(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || songsIsLoading}
//                 >
//                   <option value="">
//                     {songsIsLoading ? "جاري تحميل الترانيم..." : "اختر ترنيمه"}
//                   </option>

//                   {songs.map((song) => (
//                     <option key={song.Code} value={song.Code}>
//                       {song.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* SPEAKER */}

//             <FormGroup label="اسم المتكلم">
//               <SpeakersSelector
//                 onAdd={() => openAddModal("speaker")}
//                 isAdmin={isAdmin}
//                 speakers={speakers}
//                 selectedCodes={selectedSpeakerCode}
//                 disabled={speakersIsLoading}
//                 loading={speakersIsLoading}
//                 onSelectedChange={setSelectedSpeakerCode}
//               />
//             </FormGroup>

//             {/* CONTENT TYPE */}

//             {isAdmin && (
//               <FormGroup label="نوع المحتوى">
//                 <SelectWrapper icon={<Layers size={16} />}>
//                   <select
//                     value={contentType}
//                     onChange={(e) => setContentType(e.target.value)}
//                     className={selectClass}
//                     disabled={isLocked || contentTypesIsLoading}
//                   >
//                     <option value="">
//                       {contentTypesIsLoading ? "جاري تحميل أنواع المحتوى..." : "اختر نوع المحتوى"}
//                     </option>

//                     {contentTypes.map((type) => (
//                       <option key={type.Code} value={type.Code}>
//                         {type.DescA}
//                       </option>
//                     ))}
//                   </select>
//                 </SelectWrapper>
//               </FormGroup>
//             )}
//           </div>

        
//           {/* SOCIAL LINKS */}

//           <div className="mt-5">
//             <div className="grid grid-cols-4 gap-5 max-[1100px]:grid-cols-2 max-[600px]:grid-cols-1">
//               <FormGroup label="قناة / صفحة الرفع الرئيسية">
//                 <SelectWrapper
//                   isAdmin={isAdmin}
//                   icon={<Video size={16} />}
//                   onAdd={() => openAddModal("channel")}
//                 >
//                   <select
//                     value={channelName}
//                     onChange={(e) => setChannelName(e.target.value)}
//                     className={selectClass}
//                     disabled={isLocked || channelsIsLoading}
//                   >
//                     <option value="">
//                       {channelsIsLoading ? "جاري تحميل القنوات..." : "اختر قناة"}
//                     </option>

//                     {channels.map((channel) => (
//                       <option key={channel.Code} value={channel.Code}>
//                         {channel.DescA}
//                       </option>
//                     ))}
//                   </select>
//                 </SelectWrapper>
//               </FormGroup>

//               <FormGroup label="رابط YouTube">
//                 <InputWrapper icon={<Video size={16} />}>
//                   <input
//                     type="url"
//                     value={youtubeLink}
//                     onChange={(e) => setYoutubeLink(e.target.value)}
//                     placeholder="رابط YouTube"
//                     className={inputClass}
//                     disabled={isLocked}
//                   />
//                 </InputWrapper>
//               </FormGroup>

//               <FormGroup label="رابط Facebook">
//                 <InputWrapper icon={<Share2 size={16} />}>
//                   <input
//                     type="url"
//                     value={facebookLink}
//                     onChange={(e) => setFacebookLink(e.target.value)}
//                     placeholder="رابط Facebook"
//                     className={inputClass}
//                     disabled={isLocked}
//                   />
//                 </InputWrapper>
//               </FormGroup>

//               <FormGroup label="رابط Instagram">
//                 <InputWrapper icon={<Globe2 size={16} />}>
//                   <input
//                     type="url"
//                     value={instagramLink}
//                     onChange={(e) => setInstagramLink(e.target.value)}
//                     placeholder="رابط Instagram"
//                     className={inputClass}
//                     disabled={isLocked}
//                   />
//                 </InputWrapper>
//               </FormGroup>
//             </div>

//             {youtubeLink.trim() &&
//               facebookLink.trim() &&
//               instagramLink.trim() && (
//                 <div className="mt-4">
//                   <div className="mb-2 text-[11px] font-semibold text-[#766F63] dark:text-[#B8B0A0]">
//                     روابط النشر
//                   </div>

//                   <div className="grid grid-cols-3 gap-3 max-[600px]:grid-cols-1">
//                     <a
//                       href={youtubeLink}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-600 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10"
//                     >
//                       <Video size={15} />
//                       فتح YouTube
//                     </a>

//                     <a
//                       href={facebookLink}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#F7B83E]/20 dark:border-[#F7D75A]/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-[#F7B83E] dark:text-[#F7D75A] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
//                     >
//                       <Share2 size={15} />
//                       فتح Facebook
//                     </a>

//                     <a
//                       href={instagramLink}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-pink-200 dark:border-pink-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-pink-600 dark:text-pink-400 transition hover:bg-pink-50 dark:hover:bg-pink-500/10"
//                     >
//                       <Globe2 size={15} />
//                       فتح Instagram
//                     </a>
//                   </div>
//                 </div>
//               )}
//           </div>
//         </div>
//       </section>
      

//       {/* ==================================================
//           PRODUCT CONTENT
//           ================================================== */}

//       <section className="mt-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <SectionHeader
//           icon={<Package size={19} />}
//           title="محتوى المنتج"
//           description="البيانات الأساسية لمحتوى المنتج"
//         />

//         <div className="p-6 max-[600px]:p-4">
//           <div className="grid grid-cols-5 gap-5 max-[1100px]:grid-cols-3 max-[700px]:grid-cols-2 max-[500px]:grid-cols-1">
            
//             <FormGroup label="المحتوى 1">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content1}
//                   onChange={(e) => setContent1(e.target.value)}
//                   placeholder="المحتوى 1"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="المحتوى 2">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content2}
//                   onChange={(e) => setContent2(e.target.value)}
//                   placeholder="المحتوى 2"
//                   className={inputClass} 
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="المحتوى 3">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content3}
//                   onChange={(e) => setContent3(e.target.value)}
//                   placeholder="المحتوى 3"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="المحتوى 4">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content4}
//                   onChange={(e) => setContent4(e.target.value)}
//                   placeholder="المحتوى 4"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="شخصية محورية">
//               <InputWrapper icon={<User2Icon size={16} />}>
//                 <input
//                   type="text"
//                   value={content5}
//                   onChange={(e) => setContent5(e.target.value)}
//                   placeholder="شخصية محورية"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>
          
//           </div>
//         </div>

//         {/* REMARKS */}
//         <div className="p-6 max-[600px]:p-4">
//           <FormGroup label="ملاحظات">
//             <textarea
//               value={remarks}
//               onChange={(e) => setRemarks(e.target.value)}
//               disabled={isLocked}
//               maxLength={1000}
//               rows={4}
//               placeholder="اكتب أي ملاحظات إضافية..."
//               className={`w-full resize-y rounded-[9px] border px-3 py-2.5 text-sm outline-none transition-colors ${
//                 darkMode
//                   ? "border-[#4A443B] bg-[#26231F] text-[#FAF6EC] placeholder:text-[#8F887A] focus:border-[#F7B83E]"
//                   : "border-[#E6DCC6] bg-white text-[#363636] placeholder:text-[#A39A8B] focus:border-[#F7B83E]"
//               } disabled:cursor-not-allowed disabled:opacity-60`}
//             />
//             <div className={`mt-1 text-left text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"}`}>
//               {remarks.length}/1000
//             </div>
//           </FormGroup>
//         </div>
//       </section>
      

//       {/* ==================================================
//           VIDEO FILE
//           ================================================== */}

//       <section className={`mb-5.5 mt-5 overflow-hidden rounded-[14px] border shadow-[0_5px_20px_rgba(15,23,42,0.035)] ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
//         <div className={`flex min-h-19.5 items-center justify-between gap-3 border-b px-6 py-5 max-[600px]:flex-col max-[600px]:items-start max-[600px]:px-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//           <div className="flex items-center gap-3">
//             <div className={`flex h-9.5 w-9.5 items-center justify-center rounded-[10px] ${darkMode ? "bg-red-500/10 text-[#FF7A7A]" : "bg-red-50 text-[#C62F2F]"}`}>
//               <FileVideo size={20} />
//             </div>

//             <div>
//               <h3 className={`text-[15px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                 ملف الفيديو
//               </h3>

//               <span className={`mt-0.5 block text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                 اختر ملف الفيديو المراد إضافته للأرشيف
//               </span>
//             </div>

//           </div>

//           <span className={`text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//             {videoFile?.name || serverFileName || existingVideoFileName || "لم يتم اختيار فيديو"}
//           </span>
//         </div>


//         {/* BODY */}

//         <div className="p-6 max-[600px]:p-4">
//           {isViewer ? (
//             videoUrl ? (
//               <div className={`overflow-hidden rounded-xl border bg-black ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//                 <video
//                   src={videoUrl}
//                   controls
//                   playsInline
//                   preload="metadata"
//                   className="max-h-162.5 w-full object-contain"
//                 >
//                   متصفحك لا يدعم تشغيل الفيديو.
//                 </video>
//               </div>
//             ) : (
//               <div className={`flex min-h-64 items-center justify-center rounded-xl text-sm ${darkMode ? "bg-[#26231F] text-[#B8B0A0]" : "bg-[#FFF6E0] text-[#766F63]"}`}>
//                 <div className="text-center">
//                   <FileVideo
//                     size={42}
//                     className="mx-auto mb-3 text-[#B8B0A0]"
//                   />
//                   لا يوجد فيديو متاح للمشاهدة
//                 </div>
//               </div>
//             )
//           ) : (
//             <>
//               {/* Hidden device input */}

//               <input
//                 ref={videoInputRef}
//                 type="file"
//                 accept="video/mp4,video/webm,video/ogg,.mkv,.avi,.mov"
//                 onChange={handleVideoSelect}
//                 disabled={isLocked}
//                 hidden
//               />

//               {/* SOURCE SELECTOR */}

//               <div className="mb-5 grid grid-cols-2 gap-3">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setVideoSource("device");
//                     closeServerBrowser();

//                     videoInputRef.current?.click();
//                   }}
//                   disabled={isLocked}
//                   className={`flex h-12 items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${darkMode
//                     ? videoSource === "device"
//                       ? "border-[#F7D75A] bg-[#3D3320] text-[#F7D75A]"
//                       : "border-[#4A443B] bg-[#2E2A25] text-[#B8B0A0] hover:bg-[#38332D]"
//                     : videoSource === "device"
//                       ? "border-[#B86E00] bg-[#FFF0C7] text-[#9A5B00]"
//                       : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0]"
//                   }`}
//                 >
//                   <UploadCloud size={18} />
//                   رفع من الجهاز
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => {
//                     setVideoSource("server");
//                     openServerBrowser();
//                   }}
//                   disabled={isLocked}
//                   className={`flex h-12 items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${darkMode
//                     ? videoSource === "server"
//                       ? "border-[#F7D75A] bg-[#3D3320] text-[#F7D75A]"
//                       : "border-[#4A443B] bg-[#2E2A25] text-[#B8B0A0] hover:bg-[#38332D]"
//                     : videoSource === "server"
//                       ? "border-[#B86E00] bg-[#FFF0C7] text-[#9A5B00]"
//                       : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0]"
//                   }`}
//                 >
//                   <Folder size={18} />
//                   اختيار من السيرفر
//                 </button>
//               </div>

//               {/* DEVICE UPLOAD */}

//               {videoSource === "device" && (
//                 <div
//                   onDragOver={(event) => {
//                     event.preventDefault();

//                     if (!isLocked) {
//                       setIsVideoDragging(true);
//                     }
//                   }}
//                   onDragLeave={(event) => {
//                     if (
//                       !event.currentTarget.contains(
//                         event.relatedTarget as Node
//                       )
//                     ) {
//                       setIsVideoDragging(false);
//                     }
//                   }}
//                   onDrop={handleVideoDrop}
//                   className={`rounded-xl border-2 border-dashed p-3 transition-colors ${darkMode
//                     ? isVideoDragging
//                       ? "border-[#F7D75A] bg-[#3D3320]"
//                       : "border-[#4A443B] bg-[#26231F]"
//                     : isVideoDragging
//                       ? "border-[#B86E00] bg-[#FFF0C7]"
//                       : "border-[#E6DCC6] bg-white"
//                   }`}
//                 >
//                   <div className={`mb-3 text-center text-xs text-[#766F63] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                     اسحب الفيديو من جهازك وأفلته هنا، أو اضغط لاختياره
//                   </div>

//                   {!videoFile ? (
//                     <button
//                       type="button"
//                       onClick={() => videoInputRef.current?.click()}
//                       disabled={isLocked}
//                       className={`
//                         flex min-h-48 w-full flex-col items-center
//                         justify-center rounded-xl border border-dashed
//                         border-[#E6DCC6] bg-[#FFF6E0] px-5 text-center
//                         transition hover:border-[#B86E00] hover:bg-[#FFF0C7]
//                         disabled:cursor-not-allowed disabled:opacity-50
//                        ${darkMode ? "bg-[#26231F] border-[#4A443B]" : "bg-[#FFF6E0] border-[#E6DCC6]"}`}
//                     >
//                       <UploadCloud
//                         size={32}
//                         className="mb-3 text-[#9A5B00]"
//                       />

//                       <span className={`text-sm font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                         اختر فيديو من جهازك
//                       </span>

//                       <span className={`mt-2 text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                         MP4 · WebM · MOV · AVI · MKV
//                       </span>
//                     </button>
//                   ) : (
//                     <div className={`rounded-xl border p-4 ${darkMode ? "bg-[#2E2A25] border-[#4A443B]" : "bg-white border-[#E6DCC6]"}`}>
//                       {videoUrl && (
//                         <div className="mb-4 overflow-hidden rounded-lg bg-black">
//                           <video
//                             src={videoUrl}
//                             controls
//                             playsInline
//                             preload="metadata"
//                             className="max-h-100 w-full object-contain"
//                           />
//                         </div>
//                       )}

//                       <div className="flex items-center justify-between gap-3">
//                         <div className="flex min-w-0 items-center gap-3">
//                           <FileVideo
//                             className="shrink-0 text-red-500"
//                             size={25}
//                           />

//                           <div className="min-w-0">
//                             <p className={`truncate text-sm font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                               {videoFile.name}
//                             </p>

//                             <p className={`text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                               {formatFileSize(videoFile.size)}
//                               {videoDuration ? ` · ${videoDuration}` : ""}
//                             </p>
//                           </div>
//                         </div>

//                         <button
//                           type="button"
//                           onClick={handleRemoveVideo}
//                           disabled={isLocked}
//                           className={`
//                             rounded-lg border border-red-200 p-2
//                             text-red-500 transition hover:bg-red-50
//                             disabled:cursor-not-allowed disabled:opacity-50
//                            ${darkMode ? "bg-[#241010]" : "bg-red-50"}`}
//                         >
//                           <Trash2 size={16} />
//                         </button>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* SERVER VIDEO BROWSER */}

//               {videoSource === "server" && (
//                 <div className={`overflow-hidden rounded-xl border ${darkMode ? "bg-[#2E2A25] border-[#4A443B]" : "bg-white border-[#E6DCC6]"}`}>
//                   {/* Browser header */}

//                   <div className={`border-b p-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//                     <div className="mb-3 flex items-center justify-between gap-3">
//                       <div>
//                         <h4 className={`text-sm font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                           الفيديوهات الموجودة على السيرفر
//                         </h4>

//                         <p className={`mt-1 text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                           اختر فيديو موجودًا بالفعل دون إعادة رفعه
//                         </p>
//                       </div>

//                       <button
//                         type="button"
//                         onClick={() => {
//                           closeServerBrowser();
//                           setVideoSource("device");
//                         }}
//                         className={`rounded-lg p-1.5 text-[#8F887A] transition hover:bg-[#F0E8D6] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}
//                         aria-label="إغلاق متصفح السيرفر"
//                       >
//                         <X size={18} />
//                       </button>
//                     </div>

//                     {/* Search */}

//                     <input
//                       type="search"
//                       value={serverSearch}
//                       onChange={(e) => handleServerSearch(e.target.value)}
//                       placeholder="ابحث باسم الفيديو..."
//                       className={`
//                         h-10 w-full rounded-lg border border-[#E6DCC6]
//                         px-3 text-sm outline-none transition
//                         focus:border-blue-400 focus:ring-2
//                         focus:ring-blue-100
//                        ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}
//                     />
//                   </div>

//                   {/* Browser content */}

//                   <div className="max-h-80 overflow-y-auto">
//                     {isLoadingServerVideos ? (
//                       <div className={`p-8 text-center text-sm ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                         <div className={`mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`} />
//                         جاري تحميل فيديوهات السيرفر...
//                       </div>
//                     ) : serverVideosError ? (
//                       <div className="p-6 text-center">
//                         <AlertTriangle
//                           size={28}
//                           className="mx-auto mb-2 text-red-400"
//                         />

//                         <p className="text-sm text-red-600">
//                           {getApiErrorMessage(
//                             serverVideosError,
//                             "تعذر تحميل فيديوهات السيرفر."
//                           )}
//                         </p>

//                         <button
//                           type="button"
//                           onClick={openServerBrowser}
//                           className="
//                             mt-3 rounded-lg bg-[#F7B83E] px-4 py-2
//                             text-xs font-semibold text-white
//                             hover:bg-[#F0A81F]
//                           "
//                         >
//                           إعادة المحاولة
//                         </button>
//                       </div>
//                     ) : serverVideos.length === 0 ? (
//                       <div className={`p-8 text-center text-sm ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                         <Folder
//                           size={30}
//                           className="mx-auto mb-3 text-[#B8B0A0]"
//                         />

//                         لا توجد فيديوهات مطابقة للبحث
//                       </div>
//                     ) : (
//                       serverVideos.map((serverVideo) => {
//                         const isSelected =
//                           serverFileName === serverVideo.name;

//                         return (
//                           <button
//                             key={serverVideo.relativePath}
//                             type="button"
//                             onClick={() => {
//                               handleServerVideoSelect(serverVideo.name);
//                               closeServerBrowser();
//                             }}
//                             className={`${`
//                               flex w-full items-center gap-3
//                               border-b border-slate-100 p-3
//                               text-right transition hover:bg-[#FFF0C7]
//                               ${
//                                 isSelected
//                                   ? "bg-[#FFF0C7]"
//                                   : "bg-white"
//                               }
//                             `} ${darkMode ? "bg-[#2E2A25]" : "bg-white"}`}
//                           >
//                             <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 ${darkMode ? "bg-[#241010]" : "bg-red-50"}`}>
//                               <FileVideo size={21} />
//                             </div>

//                             <div className="min-w-0 flex-1">
//                               <p className={`truncate text-sm font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                                 {serverVideo.name}
//                               </p>

//                               <div className={`mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[10px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                                 <span>
//                                   {formatFileSize(serverVideo.size)}
//                                 </span>

//                                 {serverVideo.modifiedAt && (
//                                   <span>
//                                     {new Date(
//                                       serverVideo.modifiedAt
//                                     ).toLocaleDateString("ar-EG")}
//                                   </span>
//                                 )}
//                               </div>
//                             </div>

//                             {isSelected && (
//                               <span className="shrink-0 text-xs font-semibold text-[#9A5B00]">
//                                 تم الاختيار
//                               </span>
//                             )}
//                           </button>
//                         );
//                       })
//                     )}
//                   </div>

//                   {/* Pagination */}

//                   {!isLoadingServerVideos &&
//                     !serverVideosError &&
//                     serverTotalPages > 1 && (
//                       <div
//                         className={`
//                           flex items-center justify-between gap-3
//                           border-t border-[#E6DCC6] bg-[#FFF6E0]
//                           px-4 py-3
//                          ${darkMode ? "bg-[#26231F] border-[#4A443B]" : "bg-[#FFF6E0] border-[#E6DCC6]"}`}
//                       >
//                         <span className={`text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                           {serverTotal} فيديو
//                           <span className="mx-1">·</span>
//                           صفحة {serverPage} من {serverTotalPages}
//                         </span>

//                         <div className="flex items-center gap-2">
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleServerPageChange(serverPage - 1)
//                             }
//                             disabled={serverPage <= 1}
//                             className={`
//                               inline-flex h-8 items-center gap-1
//                               rounded-lg border border-[#E6DCC6]
//                               bg-white px-3 text-xs font-medium
//                               text-[#5E5A52] transition hover:bg-[#F0E8D6]
//                               disabled:cursor-not-allowed disabled:opacity-40
//                              ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#B8B0A0]" : "bg-white border-[#E6DCC6] text-[#766F63]"}`}
//                           >
//                             <ChevronRight size={14} />
//                             السابق
//                           </button>

//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleServerPageChange(serverPage + 1)
//                             }
//                             disabled={serverPage >= serverTotalPages}
//                             className={`
//                               inline-flex h-8 items-center gap-1
//                               rounded-lg border border-[#E6DCC6]
//                               bg-white px-3 text-xs font-medium
//                               text-[#5E5A52] transition hover:bg-[#F0E8D6]
//                               disabled:cursor-not-allowed disabled:opacity-40
//                              ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#B8B0A0]" : "bg-white border-[#E6DCC6] text-[#766F63]"}`}
//                           >
//                             التالي
//                             <ChevronLeft size={14} />
//                           </button>
//                         </div>
//                       </div>
//                     )}
//                 </div>
//               )}

//               {/* CURRENT SERVER VIDEO */}

//               {videoSource === "server" &&
//                 !openServerBrowser &&
//                 serverFileName && (
//                   <div className={`mt-4 overflow-hidden rounded-xl border ${darkMode ? "bg-[#2E2A25] border-[#4A443B]" : "bg-white border-[#E6DCC6]"}`}>
//                     {videoUrl && (
//                       <div className="overflow-hidden bg-black">
//                         <video
//                           src={videoUrl}
//                           controls
//                           playsInline
//                           preload="metadata"
//                           className="max-h-100 w-full object-contain"
//                         >
//                           متصفحك لا يدعم تشغيل الفيديو.
//                         </video>
//                       </div>
//                     )}

//                     <div className="flex items-center justify-between gap-3 p-4">
//                       <div className="flex min-w-0 items-center gap-3">
//                         <FileVideo
//                           size={24}
//                           className="shrink-0 text-[#9A5B00]"
//                         />

//                         <div className="min-w-0">
//                           <p className={`truncate text-sm font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                             {serverFileName}
//                           </p>

//                           <p className="mt-1 text-[11px] text-[#9A5B00]">
//                             فيديو مختار من السيرفر
//                           </p>
//                         </div>
//                       </div>

//                       <button
//                         type="button"
//                         onClick={openServerBrowser}
//                         disabled={isLocked}
//                         className={`
//                           inline-flex shrink-0 items-center gap-2
//                           rounded-lg border border-blue-200 bg-white
//                           px-3 py-2 text-xs font-semibold text-[#9A5B00]
//                           transition hover:bg-[#FFF0C7]
//                           disabled:cursor-not-allowed disabled:opacity-50
//                          ${darkMode ? "bg-[#2E2A25]" : "bg-white"}`}
//                       >
//                         <Folder size={14} />
//                         تغيير الفيديو
//                       </button>
//                     </div>
//                   </div>
//                 )}

//               {/* CURRENT VIDEO - no replacement selected */}

//               {videoSource === "device" &&
//                 !videoFile &&
//                 existingVideoFileName && (
//                   <div className={`mt-4 overflow-hidden rounded-xl border ${darkMode ? "bg-[#2E2A25] border-[#4A443B]" : "bg-white border-[#E6DCC6]"}`}>
//                     {videoUrl && (
//                       <div className="overflow-hidden bg-black">
//                         <video
//                           src={videoUrl}
//                           controls
//                           playsInline
//                           preload="metadata"
//                           className="max-h-100 w-full object-contain"
//                         >
//                           متصفحك لا يدعم تشغيل الفيديو.
//                         </video>
//                       </div>
//                     )}

//                     <div className="flex items-center justify-between gap-3 p-4">
//                       <div className="flex min-w-0 items-center gap-3">
//                         <FileVideo
//                           size={24}
//                           className={`shrink-0 ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}
//                         />

//                         <div className="min-w-0">
//                           <p className={`truncate text-sm font-semibold  ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                             {existingVideoFileName}
//                           </p>

//                           <p className={`mt-1 text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                             الفيديو الحالي
//                           </p>
//                         </div>
//                       </div>

//                       <button
//                         type="button"
//                         onClick={() => videoInputRef.current?.click()}
//                         disabled={isLocked}
//                         className={`
//                           inline-flex shrink-0 items-center gap-2
//                           rounded-lg border border-[#E6DCC6] bg-white
//                           px-3 py-2 text-xs font-semibold text-[#5E5A52]
//                           transition hover:bg-[#FFF6E0]
//                           disabled:cursor-not-allowed disabled:opacity-50
//                          ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#B8B0A0] hover:bg-[#38332D]" : "bg-white border-[#E6DCC6] text-[#766F63] hover:bg-[#FFF0C7]"}`}
//                       >
//                         <UploadCloud size={14} />
//                         استبدال الفيديو
//                       </button>
//                     </div>
//                   </div>
//                 )}
//             </>
//           )}
//         </div>
//       </section>

//       {/* ==================================================
//           THUMBNAIL
//           ================================================== */}

//       {!isViewer && (
//         <section
//           className={`
//             mb-5.5 overflow-hidden rounded-[14px]
            
//             shadow-[0_5px_20px_rgba(15,23,42,0.035)]
//            ${darkMode ? "bg-[#2E2A25] border border-[#4A443B] " : "bg-white border border-[#E6DCC6] "}`}
//         >
//           <div
//             className={`
//               flex items-center gap-3 border-b
//                px-6 py-5 max-[600px]:px-4
//              ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}
//           >
//             <div className={`flex h-9.5 w-9.5 items-center justify-center rounded-[10px] ${darkMode ? "bg-[#3D3320] text-[#F7B83E]" : "bg-[#FFF6E0] text-[#C77A00]"}`}>
//               <ImageIcon size={20} />
//             </div>

//             <div>
//               <h3 className={`text-[15px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                 صور تعريفية
//               </h3>

//               <span className={`mt-0.5 block text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                 صورة تعريفية تظهر أثناء تصفح أرشيف الفيديوهات
//               </span>
//             </div>
//           </div>

//           <div className="p-6 max-[600px]:p-4">
//             <input
//               ref={thumbnailInputRef}
//               type="file"
//               accept="image/png,image/jpeg,image/webp"
//               onChange={handleThumbnailSelect}
//               disabled={isLocked}
//               hidden
//             />

//             <div className="flex items-center gap-6 max-[600px]:flex-col max-[600px]:items-stretch">
//               <div
//                 className={`flex h-45 w-70 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed max-[600px]:w-full ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFFDF8]"}`}
//               >
//                 {thumbnailUrl ? (
//                   // eslint-disable-next-line @next/next/no-img-element
//                   <img
//                     src={thumbnailUrl}
//                     alt="Video thumbnail"
//                     className="h-full w-full object-cover"
//                   />
//                 ) : (
//                   <div className={`flex flex-col items-center gap-2 ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                     <ImagePlus size={30} />

//                     <span className="text-xs">
//                       لا توجد صورة تعريفية
//                     </span>
//                   </div>
//                 )}
//               </div>

//               <div className="flex flex-wrap gap-2">
//                 <button
//                   type="button"
//                   onClick={() => thumbnailInputRef.current?.click()}
//                   disabled={isLocked}
//                   className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#E6E0D3] hover:bg-[#38332D] hover:text-[#F7D75A]" : "bg-white border-[#E6DCC6] text-[#5E5A52] hover:bg-[#FFF6E0] hover:text-[#9A5B00]"}`}
//                 >
//                   <ImagePlus size={16} />
//                   اختيار صورة
//                 </button>

//                 {thumbnailFile && (
//                   <button
//                     type="button"
//                     onClick={handleRemoveThumbnail}
//                     disabled={isLocked}
//                     className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${darkMode ? "bg-[#2E2A25] border-[#FF7A7A]/30 text-[#FF7A7A] hover:bg-[#FF7A7A]/10" : "bg-white border-[#C62F2F]/30 text-[#C62F2F] hover:bg-[#C62F2F]/5"}`}
//                   >
//                     <Trash2 size={16} />
//                     حذف الصورة
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </section>
//       )}

//       <section
//         className={`
//           relative mt-8 flex flex-col gap-4
//           overflow-hidden rounded-3xl border
//           p-5 shadow-sm transition duration-300
//           hover:-translate-y-1 hover:shadow-lg
//           sm:flex-row sm:items-center
//           sm:justify-between sm:p-6
//           ${
//             darkMode
//               ? "border-[#4A443B] bg-[#2E2A25] shadow-none hover:shadow-black/40"
//               : "border-[#E6DCC6] bg-[linear-gradient(135deg,#FFF6E0_0%,#FFFDF8_100%)] hover:shadow-[#B86E00]/5"
//           }
//         `}
//       >
//         {/* Decorative Background */}
//         <div
//           className={`
//             pointer-events-none absolute
//             -bottom-12 -left-10
//             h-40 w-40 rounded-full blur-2xl
//             ${
//               darkMode
//                 ? "bg-[#F7B83E]/6"
//                 : "bg-[#E8890C]/10"
//             }
//           `}
//         />

//         {/* Quote Content */}
//         <div className="relative z-10 flex items-center gap-3">
//           <div>
//             <span
//               className={`
//                 mb-5 grid h-10 w-10
//                 place-items-center rounded-xl shadow-sm
//                 ${
//                   darkMode
//                     ? "bg-[#E8890C]/15 text-[#F7B83E]"
//                     : "bg-white/80 text-[#E8890C]"
//                 }
//               `}
//             >
//               <Quote size={20} />
//             </span>

//             <blockquote
//               className={`
//                 mt-2 text-base font-extrabold
//                 leading-7 sm:text-lg
//                 ${textHeading}
//               `}
//               aria-live="polite"
//             >
//               {isPhraseLoading
//                 ? "جاري تحميل رسالتك التحفيزية..."
//                 : motivationalPhrase ||
//                   "«ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»"}
//             </blockquote>
//           </div>
//         </div>
//       </section>

//       {/* ==================================================
//           UNSAVED CHANGES MODAL
//           ================================================== */}

//       {showUnsavedModal && (
//         <div
//           dir="rtl"
//           className="
//             fixed inset-0 z-9999 flex items-center justify-center
//             bg-slate-950/50 p-4 backdrop-blur-sm
//           "
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) {
//               cancelNavigation();
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="unsaved-title"
//             className={`
//               w-full max-w-md overflow-hidden rounded-2xl
//               border   
//              ${darkMode ? "bg-[#2E2A25] border-[#4A443B] shadow-none" : "bg-white border-[#E6DCC6] shadow-2xl"}`}
//           >
//             <div className="flex items-start gap-4 p-6">
//               <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl  text-amber-600 ${darkMode ? "bg-[#26231F]" : "bg-amber-50"}`}>
//                 <AlertTriangle size={25} />
//               </div>

//               <div className="flex-1">
//                 <h3
//                   id="unsaved-title"
//                   className={`text-lg font-bold text-slate-900 ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}
//                 >
//                   تعديلات غير محفوظة
//                 </h3>

//                 <p className={`mt-2 text-sm leading-7 ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
//                   أنت أجريت تعديلات على بيانات الفيديو ولم تحفظها بعد.
//                   هل تريد الخروج بدون حفظ التغييرات؟
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={cancelNavigation}
//                 aria-label="إغلاق النافذة"
//                 className={`
//                   rounded-lg p-1.5  transition
//                   hover:bg-[#F0E8D6] hover:text-[#4A4A4A]
//                  ${darkMode ? "text-[#FAF6EC]" : "text-[#8F887A]"}`}
//               >
//                 <X size={19} />
//               </button>
//             </div>

//             <div
//               className={`
//                 flex flex-col-reverse gap-3 border-t border-slate-100
//                  p-4 sm:flex-row sm:justify-start
//                ${darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}`}
//             >
//               <button
//                 type="button"
//                 onClick={cancelNavigation}
//                 className={`
//                   rounded-lg border  
//                   px-5 py-2.5 text-sm font-semibold 
//                   transition hover:bg-[#F0E8D6]
//                  ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#FAF6EC]" : "bg-white border-[#E6DCC6] text-[#4A4A4A]"}`}
//               >
//                 العودة للتعديل
//               </button>

//               <button
//                 type="button"
//                 onClick={confirmNavigation}
//                 className="
//                   rounded-lg bg-red-600 px-5 py-2.5 text-sm
//                   font-semibold text-white transition hover:bg-red-700
//                 "
//               >
//                 الخروج بدون حفظ
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ==================================================
//           DELETE MODAL
//           ================================================== */}

//       {showDeleteModal && (
//         <div
//           dir="rtl"
//           className="
//             fixed inset-0 z-9999 flex items-center justify-center
//             bg-slate-950/50 p-4 backdrop-blur-sm
//           "
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget && !isDeleting) {
//               setShowDeleteModal(false);
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="delete-modal-title"
//             className={`
//               w-full max-w-md overflow-hidden rounded-2xl
//               border 
//              ${darkMode ? "bg-[#2E2A25] border-[#4A443B] shadow-none" : "border-[#E6DCC6] bg-white shadow-2xl"}`}
//           >
//             <div className="flex items-start gap-4 p-6">
//               <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl  text-red-600 ${darkMode ? "bg-[#241010]" : "bg-red-50"}`}>
//                 <Trash2 size={25} />
//               </div>

//               <div className="flex-1">
//                 <h3
//                   id="delete-modal-title"
//                   className={`text-lg font-bold text-slate-900 ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}
//                 >
//                   تأكيد حذف الفيديو
//                 </h3>

//                 <p className={`mt-2 text-sm leading-7  ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
//                   هل أنت متأكد أنك تريد حذف هذا الفيديو؟

//                   <span className="mt-1 block font-semibold text-red-600">
//                     لا يمكن التراجع عن هذه العملية.
//                   </span>
//                 </p>
//               </div>
//             </div>

//             <div
//               className={`
//                 flex flex-col-reverse gap-3 border-t border-slate-100
//                  p-4 sm:flex-row sm:justify-start
//                ${darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}`}
//             >
//               <button
//                 type="button"
//                 disabled={isDeleting}
//                 onClick={() => setShowDeleteModal(false)}
//                 className={`
//                   rounded-lg border  bg-white
//                   px-5 py-2.5 text-sm font-semibold 
//                   transition hover:bg-[#F0E8D6]
//                   disabled:cursor-not-allowed disabled:opacity-50
//                  ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#FAF6EC]" : "bg-white border-[#E6DCC6] text-[#4A4A4A]"}`}
//               >
//                 إلغاء
//               </button>

//               <button
//                 type="button"
//                 disabled={isDeleting}
//                 onClick={handleDelete}
//                 className="
//                   inline-flex items-center justify-center gap-2
//                   rounded-lg bg-red-600 px-5 py-2.5 text-sm
//                   font-semibold text-white transition hover:bg-red-700
//                   disabled:cursor-not-allowed disabled:opacity-60
//                 "
//               >
//                 <Trash2 size={17} />
//                 {isDeleting ? "جاري الحذف..." : "تأكيد الحذف"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <AddItemModal
//         isOpen={isAddModalOpen}
//         title={getAddModalTitle()}
//         value={newValue}
//         onChange={setNewValue}
//         onClose={closeAddModal}
//         onSave={handleAddItem}
//       />


//     </main>
//   );
// }



// "use client";

// import { useRef, useState } from "react";
// import Link from "next/link";

// import {
//   Building2,
//   Calendar,
//   CalendarDays,
//   FileVideo,
//   Folder,
//   Globe2,
//   Image as ImageIcon,
//   ImagePlus,
//   Layers,
//   ListOrdered,
//   Languages,
//   Music2,
//   Package,
//   Plus,
//   Save,
//   Share2,
//   Trash2,
//   UploadCloud,
//   Video,
//   Workflow,
//   Grid3X3,
//   Grid2X2,
//   Rows3,
//   Pencil,
//   AlertTriangle,
//   X,
//   ChevronRight,
//   ChevronLeft,
//   RefreshCw,
//   Home,
//   Quote,
// } from "lucide-react";

// import { formatFileSize } from "@/app/helpers/videoHelper";
// import { getArabicDayName } from "@/app/helpers/getArabicDayName";
// import { toast } from "sonner";
// import { getApiErrorMessage } from "@/app/helpers/edit-video/editVideo.helpers";
// import { useEditVideo } from "@/app/hooks/useEditVideo";
// import {
//   FormGroup,
//   InputWrapper,
//   inputClass,
//   SelectWrapper,
//   selectClass,
//   SectionHeader,
// } from "./EditVideoFormControls";
// import { useAuth } from "@/app/context/AuthContext";
// import { useSavedTheme } from "@/app/components/Layout/navbar";
// import SpeakersSelector from "../../ui/SpeakersSelector";
// import AddItemModal from "@/app/(archive)/videos/add/AddItemModal";

// type VideoSource = "device" | "server";

// export default function EditVideoPage() {
//   const darkMode = useSavedTheme();
//   const nextInputRef = useRef<HTMLSelectElement>(null);
//   const { user, isLoading: isAuthLoading } = useAuth();

//   const isViewer = user?.isViewer === true;

//   // UI state فقط لتحديد التبويب المفتوح.
//   // إدارة اختيار الفيديو نفسها تتم من خلال useEditVideo.
//   const [videoSource, setVideoSource] = useState<VideoSource>("device");

//   const {

//     // isFormInitialized,

//     videoInputRef,
//     thumbnailInputRef,
//     dateInputRef,
//     router,

//     videoFile,
//     videoUrl,
//     videoDuration,

//     thumbnailFile,
//     thumbnailUrl,

//     youtubeLink,
//     setYoutubeLink,
//     facebookLink,
//     setFacebookLink,
//     instagramLink,
//     setInstagramLink,

//     content1,
//     setContent1,
//     content2,
//     setContent2,
//     content3,
//     setContent3,
//     content4,
//     setContent4,
//     content5,
//     setContent5,

//     date,
//     setDate,

//     production1,
//     setProduction1,
//     production2,
//     setProduction2,

//     sector,
//     setSector,

//     translation,
//     setTranslation,

//     authLoading,
//     isAuthenticated,
//     isAdmin,

//     itemsType,
//     itemsTypeIsLoading,

//     eventTypes,
//     eventTypesIsLoading,

//     productionLines,
//     productionLinesIsLoading,

//     sectors,
//     sectorsIsLoading,

//     productEntitiesOne,
//     productEntitiesOneIsLoading,

//     productEntitiesTwo,
//     productEntitiesTwoIsLoading,

//     songs,
//     songsIsLoading,

//     speakers,
//     speakersIsLoading,

//     events,
//     eventsIsLoading,
//     refetchEvents,

//     items,
//     itemsIsLoading,

//     itemsSer,
//     itemsSerIsLoading,

//     channels,
//     channelsIsLoading,

//     translations,
//     translationsIsLoading,

//     contentTypes,
//     contentTypesIsLoading,

//     video,
//     isVideoLoading,
//     isVideoError,
//     videoError,

//     isSaving,
//     isSubmitting,
//     isDeleting,

//     addEvent,
//     isAddingEvent,

//     updateEvent,
//     isUpdatingEvent,

//     contentType,
//     setContentType,

//     canEdit,
//     canDelete,
//     isLocked,

//     isVideoDragging,
//     setIsVideoDragging,

//     existingVideoFileName,

//     // Product
//     productType,
//     setProductType,

//     item,
//     setItem,

//     productName,
//     setProductName,

//     productSerial,
//     setProductSerial,

//     // Event
//     eventType,
//     setEventType,

//     eventName,
//     setEventName,

//     eventNameText,
//     setEventNameText,

//     setOriginalEventNameText,

//     showEventSuggestions,
//     setShowEventSuggestions,

//     filteredEvents,

//     productionLine,
//     setProductionLine,
//     isLiturgiesServices,

//     hymnName,
//     setHymnName,

//     // speakerName,
//     // setSpeakerName,

//     selectedSpeakerCode,
//     setSelectedSpeakerCode,

//     manualSpeakers,
//     setManualSpeakers,

//     channelName,
//     setChannelName,

//     isRepeated,
//     setIsRepeated,

//     error,

//     formLayout,
//     changeFormLayout,

//     hasUnsavedChanges,

//     showUnsavedModal,
//     setShowUnsavedModal,

//     setPendingNavigation,
//     confirmNavigation,
//     cancelNavigation,

//     openDatePicker,

//     // Device video
//     handleVideoSelect,
//     handleVideoDrop,
//     handleRemoveVideo,

//     // Thumbnail
//     handleThumbnailSelect,
//     handleRemoveThumbnail,

//     // Save / submit / delete
//     handleSave,
//     handleSubmit,

//     showDeleteModal,
//     setShowDeleteModal,
//     handleDelete,

//     // Server video browser
//     serverFileName,
//     serverVideos,
//     serverSearch,
//     serverPage,
//     serverTotalPages,
//     serverTotal,
//     serverVideosError,
//     isLoadingServerVideos,

//     openServerBrowser,
//     closeServerBrowser,
//     handleServerSearch,
//     handleServerPageChange,
//     handleServerVideoSelect,

//     uploadProgress,
//     uploadPhase,
//     isSavingUpdate,

//     openAddModal,
//     isAddModalOpen,
//     getAddModalTitle,
//     newValue,
//     setNewValue,
//     closeAddModal,
//     handleAddItem,



//   } = useEditVideo();

//   // ==================================================
//   // LOADING
//   // ==================================================

//   if (
//     authLoading ||
//     !isAuthenticated ||
//     isVideoLoading ||
//     isAuthLoading
//   ) {
//     return (
//       <main dir="rtl" className={`${` mx-auto w-auto px-5 py-7 ${ darkMode ? "bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]" }`}`} >
//         <div className={`rounded-[14px] border  p-8 text-center text-sm  ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#B8B0A0]" : "bg-white border-[#E6DCC6] text-[#766F63]"}`}>
//           جاري تحميل بيانات الفيديو...
//         </div>
//       </main>
//     );
//   }

//   // ==================================================
//   // ERROR
//   // ==================================================

//   if (isVideoError || !video) {
//     return (
//       <main dir="rtl" className={`mx-auto w-auto px-5 py-7 ${ darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]" }`} >
//         <div className={`rounded-[14px] border border-red-100  p-8 text-center text-sm text-red-700 ${darkMode ? "bg-[#241010]" : "bg-red-50"}`}>
//           {getApiErrorMessage( videoError, "تعذر تحميل بيانات الفيديو." )}
//         </div>
//       </main>
//     );
//   }

//   // ==================================================
//   // RENDER
//   // ==================================================

//   return (
//     <main dir="rtl" className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${ darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#4A4A4A]" }`} >

//       {/* ===== PAGE HEADING ===== */}
//       <div className="mb-6.25 flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
        
//         {/* ==== BREADCRUMB ==== */}
//         <nav aria-label="مسار التنقل" className="flex items-center gap-2 text-sm" >
//           <Link href="/" className={`flex items-center gap-1.5 transition-colors ${ darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]" }`} >
//             <Home size={15} strokeWidth={1.8} />
//             <span>الرئيسية</span>
//           </Link>

//           <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />

//           <span aria-current="page" className={`flex items-center gap-1.5 font-semibold ${ darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]" }`} >
//             <Video size={15} strokeWidth={1.8} />
//             أرشيف الفيديو
//           </span>

//           <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />

//           <span aria-current="page" className={`flex items-center gap-1.5 font-semibold ${ darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]" }`} >
//             <Video size={15} strokeWidth={1.8} />
//             تعديل المنتج
//           </span>
//         </nav>

//         <div className="flex items-center gap-2.5">
          
            
//               <button
//                 type="button"
//                 onClick={() => {
//                   if (hasUnsavedChanges) {
//                     setPendingNavigation("/videos/add");
//                     setShowUnsavedModal(true);
//                     return;
//                   }

//                   router.push("/videos/add");
//                 }}
//                 className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E] disabled:opacity-50">
//                 <Plus size={16} />
//                 جديد
//               </button>

//               {canDelete && (
//                 <button
//                   type="button"
//                   onClick={() => setShowDeleteModal(true)}
//                   disabled={isSaving || isSubmitting || isDeleting}
//                   className="
//                     inline-flex h-10 items-center justify-center gap-2
//                     rounded-[9px]
//                     border border-[#C62F2F]/30 dark:border-[#FF7A7A]/30
//                     bg-white dark:bg-[#2E2A25]
//                     px-4
//                     text-xs font-semibold
//                     text-[#C62F2F] dark:text-[#FF7A7A]
//                     transition
//                     hover:border-[#C62F2F] dark:hover:border-[#FF7A7A]
//                     hover:bg-[#C62F2F]/5 dark:hover:bg-[#FF7A7A]/10
//                     hover:text-[#C62F2F] dark:hover:text-[#FF7A7A]
//                     disabled:cursor-not-allowed disabled:opacity-50
//                   "
//                 >
//                   <Trash2 size={16} />
//                   {isDeleting ? "جاري الحذف..." : "حذف"}
//                 </button>
//               )}

//               <button
//                 type="button"
//                 onClick={handleSave}
//                 disabled={
//                   // !isFormInitialized ||
//                   isSaving ||
//                   isSubmitting ||
//                   isDeleting ||
//                   !canEdit ||
//                   !hasUnsavedChanges ||
//                   isSavingUpdate
//                 }
//                 className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 <Save size={16} />
//                 {isSaving ? "جاري الحفظ..." : "حفظ التعديلات"}
//               </button>

//               {video.RecordStatus === "DRAFT" && canEdit && (
//                 <button
//                   type="button"
//                   onClick={handleSubmit}
//                   disabled={
//                     isSaving ||
//                     isSubmitting ||
//                     isDeleting ||
//                     !canEdit
//                   }
//                   className="
//                     inline-flex h-10 items-center justify-center gap-2
//                     rounded-[9px] bg-emerald-600 px-4 text-xs
//                     font-semibold text-white transition
//                     hover:bg-emerald-700 disabled:cursor-not-allowed
//                     disabled:opacity-60
//                   "
//                 >
//                   <Share2 size={16} />
//                   {isSubmitting ? "جاري الأرشفه..." : "أرشفه"}
//                 </button>
//               )}
            
          
//         </div>
//       </div>
      

//       {/* ==== ERROR ==== */}

//       {error && (
//         <div className={`mb-5 rounded-[9px] border px-4 py-3 text-xs leading-7 ${darkMode ? "border-red-500/30 bg-red-500/10 text-red-300" : "text-red-700 border-red-200 bg-red-50"}`}>
//           {error}
//         </div>
//       )}


//       {/* ==================================================
//           DEVICE VIDEO UPLOAD PROGRESS
//           ================================================== */}

//       {isSavingUpdate && videoFile && (
//         <section className={`mb-5 overflow-hidden rounded-[14px] border p-5 ${darkMode ? "bg-[#2E2A25] border-[#4A443B] shadow-none" : "bg-white border-[#E6DCC6] shadow-sm "}`}>
//           <div className="mb-3 flex items-center justify-between gap-3">
//             <div className="flex items-center gap-2">
//               {uploadPhase === "processing" ? (
//                 <RefreshCw
//                   size={18}
//                   className="animate-spin text-[#9A5B00]"
//                 />
//               ) : (
//                 <UploadCloud size={18} className="text-[#9A5B00]" />
//               )}

//               <span className={`text-sm font-semibold text-[#363636] ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                 {uploadPhase === "processing"
//                   ? "اكتمل الرفع، جاري معالجة الفيديو..."
//                   : "جاري رفع الفيديو من الجهاز"}
//               </span>
//             </div>

//             <span className="text-sm font-bold tabular-nums text-[#9A5B00]">
//               {uploadProgress}%
//             </span>
//           </div>

//           <div className={`h-2.5 overflow-hidden rounded-full bg-[#F0E8D6] ${darkMode ? "bg-[#38332D]" : "bg-[#FFF0C7]"}`}>
//             <div
//               className="h-full rounded-full bg-[#F7B83E] transition-all duration-200"
//               style={{ width: `${uploadProgress}%` }}
//             />
//           </div>

//           <div className={`mt-3 flex items-center justify-between gap-3 text-xs text-[#766F63] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//             <span className="max-w-[75%] truncate">
//               {videoFile.name}
//             </span>

//             <span className="shrink-0">
//               {uploadPhase === "processing"
//                 ? "جاري انتظار استجابة السيرفر"
//                 : "رفع البيانات"}
//             </span>
//           </div>
//         </section>
//       )}

//       {/* ==================================================
//           VIDEO INFORMATION
//           ================================================== */}

//       <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <div className="flex items-center justify-between border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:px-4">
//           <div className="flex flex-1 items-center gap-3">
//             <div className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7D75A]">
//               <Video size={20} />
//             </div>

//             <div>
//               <h3 className={`text-[15px] font-bold text-[#363636] ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                 بيانات المنتج
//               </h3>

//               <span className={`mt-0.5 block text-[11px] text-[#766F63] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                 المعلومات الأساسية للمنتج
//               </span>
//             </div>

//             {!isViewer && video.RecordStatus === "DRAFT" && (
//               <span
//                 className={` inline-flex items-center rounded-full border border-amber-200 px-3 py-1 text-[11px] font-semibold text-amber-700 ${darkMode ? "bg-[#26231F]" : "bg-amber-50"}`} >
//                 غير مؤرشفه
//               </span>
//             )}
//           </div>

//           <div className="hidden shrink-0 items-center gap-1 md:flex">
//             <button
//               type="button"
//               onClick={() => changeFormLayout("grid3")}
//               title="ثلاثة أعمدة"
//               className={`rounded-md p-1.5 transition ${
//                 formLayout === "grid3"
//                   ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7D75A]"
//                   : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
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
//                   ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7D75A]"
//                   : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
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
//                   ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F] dark:text-[#F7D75A]"
//                   : "text-[#766F63] dark:text-[#B8B0A0] hover:bg-[#FFFDF8] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
//               }`}
//             >
//               <Rows3 size={17} />
//             </button>
//           </div>
//         </div>

//         {/* BODY */}

//         <div className="p-6.25 max-[600px]:p-4">
//           <div
//             className={`grid gap-5 ${
//               formLayout === "grid3"
//                 ? "grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1"
//                 : formLayout === "grid2"
//                   ? "grid-cols-2 max-[600px]:grid-cols-1"
//                   : "grid-cols-1"
//             }`}
//           >
//             {/* DATE */}

//             <FormGroup label="التاريخ" required>
//               <InputWrapper icon={<Calendar size={16} />}>
//                 <div
//                   className={`${inputClass} relative w-full cursor-pointer `}
//                   onClick={openDatePicker}
//                 >
//                   <div className="pointer-events-none flex h-full w-full items-center overflow-hidden whitespace-nowrap text-[13px] text-[#363636] dark:text-[#FAF6EC]" >
//                     {date ? getArabicDayName(date) : "اختر التاريخ"}
//                   </div>

//                   <input
//                     ref={dateInputRef}
//                     type="date"
//                     value={date}
//                     onChange={(e) => {
//                       setDate(e.target.value);
//                       requestAnimationFrame(() => {
//                         nextInputRef.current?.focus();
//                       });
//                     }}                    disabled={isLocked}
//                     className=" absolute inset-0 h-full w-full cursor-pointer opacity-0 "
//                     tabIndex={-1}
//                   />
//                 </div>
//               </InputWrapper>
//             </FormGroup>

//             {/* ITEM */}

//             <FormGroup label="الصنف" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Folder size={16} />}
//                 onAdd={() => openAddModal("item")}
//                 disabled={isLocked || itemsIsLoading}
//               >
//                 <select
//                   ref={nextInputRef}
//                   value={item}
//                   onChange={(e) => setItem(e.target.value)}
//                   className={`${selectClass}`}
//                   disabled={isLocked || itemsIsLoading}
//                 >
//                   <option value="">
//                     {itemsIsLoading ? "جاري تحميل الاصناف ..." : "اختر الصنف"}
//                   </option>

//                   {items.map((item) => (
//                     <option key={item.Code} value={item.Code}>
//                       {item.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCTION 1 */}

//             <FormGroup label="حركة الانتاج" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Building2 size={16} />}
//                 onAdd={() => openAddModal("production1")}
//                 disabled={isLocked || productEntitiesOneIsLoading}
//               >
//                 <select
//                   value={production1}
//                   onChange={(e) => setProduction1(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || productEntitiesOneIsLoading}
//                 >
//                   <option value="">
//                     {productEntitiesOneIsLoading
//                       ? "جاري تحميل حركة الانتاج..."
//                       : "اختر حركة الانتاج"}
//                   </option>

//                   {productEntitiesOne.map((entity) => (
//                     <option key={entity.Code} value={entity.Code}>
//                       {entity.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCTION 2 */}

//             {isLiturgiesServices && (
//               <FormGroup label="جهة الانتاج" required>
//                 <SelectWrapper
//                   isAdmin={isAdmin}
//                   icon={<Building2 size={16} />}
//                   onAdd={() => openAddModal("production2")}
//                   disabled={isLocked || productEntitiesTwoIsLoading}
//                 >
//                   <select
//                     value={production2}
//                     onChange={(e) => setProduction2(e.target.value)}
//                     className={selectClass}
//                     disabled={isLocked || productEntitiesTwoIsLoading}
//                     required
//                   >
//                     <option value="">
//                       {productEntitiesTwoIsLoading ? "جاري تحميل جهة الانتاج..." : "اختر جهة الانتاج"}
//                     </option>

//                     {productEntitiesTwo.map((entity) => (
//                       <option key={entity.Code} value={entity.Code}>
//                         {entity.DescA}
//                       </option>
//                     ))}
//                   </select>
//                 </SelectWrapper>
//               </FormGroup>
//             )}


//             {/* SECTOR */}

//             <FormGroup label="القطاع" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Layers size={16} />}
//                 onAdd={() => openAddModal("sector")}
//                 disabled={isLocked || sectorsIsLoading}
//               >
//                 <select
//                   value={sector}
//                   onChange={(e) => setSector(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || sectorsIsLoading}
//                 >
//                   <option value="">
//                     {sectorsIsLoading ? "جاري تحميل القطاعات..." : "اختر القطاعات"}
//                   </option>

//                   {sectors.map((sectorItem) => (
//                     <option key={sectorItem.Code} value={sectorItem.Code}>
//                       {sectorItem.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* TRANSLATION */}

//             <FormGroup label="الترجمه">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Languages size={16} />}
//                 onAdd={() => openAddModal("translation")}
//                 disabled={isLocked || translationsIsLoading}
//               >
//                 <select
//                   value={translation}
//                   onChange={(e) => setTranslation(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || translationsIsLoading}
//                 >
//                   <option value="">
//                     {translationsIsLoading ? "جاري تحميل الترجمات ..." : "اختر ترجمه للمنتج"}
//                   </option>

//                   {translations.map((translationItem) => (
//                     <option
//                       key={translationItem.Code}
//                       value={translationItem.Code}
//                     >
//                       {translationItem.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCT TYPE */}

//             <FormGroup label="نوع المنتج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Package size={16} />}
//                 onAdd={() => openAddModal("productType")}
//                 disabled={isLocked || itemsTypeIsLoading}
//               >
//                 <select
//                   value={productType}
//                   onChange={(e) => setProductType(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || itemsTypeIsLoading}
//                 >
//                   <option value="">
//                     {itemsTypeIsLoading ? "جاري تحميل أنواع المنتجات..." : "اختر نوع المنتج"}
//                   </option>

//                   {itemsType.map((itemType) => (
//                     <option key={itemType.Code} value={itemType.Code}>
//                       {itemType.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* EVENT TYPE */}

//             <FormGroup label="نوع ال Event">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<CalendarDays size={16} />}
//                 onAdd={() => openAddModal("eventType")}
//                 disabled={isLocked || eventTypesIsLoading}
//               >
//                 <select
//                   value={eventType}
//                   onChange={(e) => setEventType(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || eventTypesIsLoading}
//                 >
//                   <option value="">
//                     {eventTypesIsLoading ? "جاري تحميل أنواع ال Events ..." : "اختر نوع ال Event"}
//                   </option>

//                   {eventTypes.map((eventTypeItem) => (
//                     <option
//                       key={eventTypeItem.Code}
//                       value={eventTypeItem.Code}
//                     >
//                       {eventTypeItem.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCTION LINE */}

//             <FormGroup label="خط الانتاج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Workflow size={16} />}
//                 onAdd={() => openAddModal("productionLine")}
//                 disabled={isLocked || productionLinesIsLoading}
//               >
//                 <select
//                   value={productionLine}
//                   onChange={(e) => setProductionLine(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || productionLinesIsLoading}
//                 >
//                   <option value="">
//                     {productionLinesIsLoading ? "جاري تحميل خطوط الانتاج..." : "اختر خط إنتاج"}
//                   </option>

//                   {productionLines.map((line) => (
//                     <option key={line.Code} value={line.Code}>
//                       {line.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* PRODUCT NAME */}

//             <FormGroup label="اسم المنتج" required>
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={productName}
//                   onChange={(e) => setProductName(e.target.value)}
//                   placeholder="اسم المنتج"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             {/* PRODUCT SERIAL */}

//             <FormGroup label="تسلسل المنتج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<ListOrdered size={16} />}
//                 onAdd={() => openAddModal("productSerial")}
//                 disabled={isLocked || itemsSerIsLoading}
//               >
//                 <select
//                   value={productSerial}
//                   onChange={(e) => setProductSerial(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || itemsSerIsLoading}
//                 >
//                   <option value="">
//                     {itemsSerIsLoading ? "جاري تحميل التسلسل ..." : "اختر تسلسل للمنتج"}
//                   </option>

//                   {itemsSer.map((itemSer) => (
//                     <option key={itemSer.Code} value={itemSer.Code}>
//                       {itemSer.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* REPEATED + EVENT NAME */}

//             <div className=" col-span-1 grid grid-cols-[0.65fr_1.35fr] items-end gap-5 max-[600px]:grid-cols-1 " >
//               <FormGroup label="حالة ال Event">
//                 <div className="flex h-11 w-full items-center justify-between rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFFFF] dark:bg-[#26231F] px-3">
//                   <span
//                     className={`text-xs font-medium transition-colors ${
//                       isRepeated ? "text-[#F7B83E] dark:text-[#F7D75A]" : "text-[#766F63] dark:text-[#B8B0A0]"
//                     }`}
//                   >
//                     {isRepeated ? "مكرر" : "غير مكرر"}
//                   </span>

//                   <label className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center " >
//                     <input
//                       type="checkbox"
//                       checked={isRepeated}
//                       disabled={isLocked || eventsIsLoading}
//                       onChange={(e) => {
//                         setIsRepeated(e.target.checked);
//                         setEventName("");
//                         setEventNameText("");
//                         // setShowEventSuggestions(false);
//                       }}
//                       className="peer sr-only"
//                     />

//                     <span className="absolute inset-0 rounded-full bg-[#E6DCC6] transition-all duration-200 peer-checked:bg-[#F7B83E] dark:bg-[#F7D75A] peer-focus:ring-2 peer-focus:ring-[#B86E00]/20" />

//                     <span className="absolute right-4.5 top-0.5 h-4 w-4 rounded-full bg-white dark:bg-[#2E2A25] shadow-sm transition-all duration-200 peer-checked:right-0.5" />
//                   </label>
//                 </div>
//               </FormGroup>

//               <FormGroup label="اسم ال Event">
//                 {isRepeated ? (
//                   <SelectWrapper icon={<CalendarDays size={16} />}>
//                     <select
//                       value={eventName}
//                       onChange={(e) => setEventName(e.target.value)}
//                       className={selectClass}
//                       disabled={isLocked || eventsIsLoading}
//                     >
//                       <option value="">
//                         {eventsIsLoading ? "جاري تحميل الأحداث..." : "اختر الحدث المكرر"}
//                       </option>

//                       {events.map((event) => (
//                         <option key={event.Code} value={event.Code}>
//                           {event.DescA}
//                         </option>
//                       ))}
//                     </select>
//                   </SelectWrapper>
//                 ) : (
//                   <div className="relative w-full">
//                     <InputWrapper icon={<CalendarDays size={16} />}>
//                       <input
//                         type="text"
//                         value={eventNameText}
//                         onChange={(e) => {
//                           const value = e.target.value;
//                           setEventNameText(value);
//                           setEventName("");
//                           setShowEventSuggestions(value.trim().length > 0);
//                         }}
//                         onFocus={() => {
//                           if (eventNameText.trim()) {
//                             setShowEventSuggestions(true);
//                           }
//                         }}
//                         onBlur={() => {
//                           setTimeout(() => {
//                             setShowEventSuggestions(false);
//                           }, 150);
//                         }}
//                         placeholder="اكتب اسم ال Event"
//                         className={inputClass} 
//                         disabled={isLocked}
//                       />
//                     </InputWrapper>

//                     {showEventSuggestions && eventNameText.trim() && (
//                       <div className="absolute right-0 left-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_10px_30px_rgba(15,23,42,0.10)]">
//                         {filteredEvents.length > 0 ? (
//                           <div className="max-h-55 overflow-y-auto py-1">
//                             {filteredEvents.map((event) => (
//                               <button
//                                 key={event.Code}
//                                 type="button"
//                                 onMouseDown={(e) => {
//                                   e.preventDefault();
//                                   setEventNameText(event.DescA);
//                                   setEventName(String(event.Code));
//                                   setOriginalEventNameText(event.DescA);
//                                   setShowEventSuggestions(false);
//                                 }}
//                                 className="flex w-full items-center gap-2 px-3 py-2.5 text-right text-xs text-[#4A4A4A] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7D75A]"
//                               >
//                                 <CalendarDays size={14} className="shrink-0 text-[#8F887A] dark:text-[#8F887A]" />
//                                 <span className="truncate">{event.DescA}</span>
//                               </button>
//                             ))}
//                           </div>
//                         ) : (
//                           <div className="p-3">
//                             <div className={`mb-2 text-[11px]  ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                               {eventName ? "تم تعديل اسم ال Event" : "لا يوجد Event مطابق"}
//                             </div>

//                             <button
//                               type="button"
//                               disabled={isAddingEvent || isUpdatingEvent}
//                               onMouseDown={(e) => e.preventDefault()}
//                               onClick={async () => {
//                                 const value = eventNameText.trim();

//                                 if (!value) return;

//                                 try {
//                                   if (eventName) {
//                                     await updateEvent({
//                                       code: Number(eventName),
//                                       DescA: value,
//                                     }).unwrap();

//                                     setOriginalEventNameText(value);
//                                     setEventNameText(value);
//                                     setShowEventSuggestions(false);

//                                     await refetchEvents();

//                                     toast.success("تم تعديل ال Event بنجاح");
//                                     return;
//                                   }

//                                   const result = await addEvent({
//                                     DescA: value,
//                                   }).unwrap();

//                                   const newCode =
//                                     result?.Code ?? result?.data?.Code;

//                                   if (!newCode) {
//                                     toast.error(
//                                       "تمت إضافة ال Event ولكن لم يتم إرجاع الكود"
//                                     );
//                                     return;
//                                   }

//                                   setEventName(String(newCode));
//                                   setEventNameText(value);
//                                   setOriginalEventNameText(value);
//                                   setShowEventSuggestions(false);

//                                   await refetchEvents();

//                                   toast.success("تمت إضافة ال Event بنجاح");
//                                 } catch (error: unknown) {
//                                   console.error("Event Error:", error);

//                                   toast.error(
//                                     getApiErrorMessage(
//                                       error,
//                                       "حدث خطأ أثناء حفظ ال Event"
//                                     )
//                                   );
//                                 }
//                               }}
//                               className="flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-[#F7B83E] px-3 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-50"
//                             >
//                               {eventName ? (
//                                 <>
//                                   <Pencil size={15} />
//                                   {isUpdatingEvent ? "جاري التعديل..." : `تعديل "${eventNameText.trim()}"`}
//                                 </>
//                               ) : (
//                                 <>
//                                   <Plus size={15} />
//                                   {isAddingEvent ? "جاري الإضافة..." : `إضافة "${eventNameText.trim()}"`}
//                                 </>
//                               )}
//                             </button>
//                           </div>
//                         )}
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </FormGroup>
//             </div>

//             {/* HYMN */}

//             <FormGroup label="اسم الترنيمه">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Music2 size={16} />}
//                 onAdd={() => openAddModal("song")}
//                 disabled={isLocked || songsIsLoading}
//               >
//                 <select
//                   value={hymnName}
//                   onChange={(e) => setHymnName(e.target.value)}
//                   className={selectClass}
//                   disabled={isLocked || songsIsLoading}
//                 >
//                   <option value="">
//                     {songsIsLoading ? "جاري تحميل الترانيم..." : "اختر ترنيمه"}
//                   </option>

//                   {songs.map((song) => (
//                     <option key={song.Code} value={song.Code}>
//                       {song.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* SPEAKER */}

//             <FormGroup label="اسم المتكلم">
//               <SpeakersSelector
//                 onAdd={() => openAddModal("speaker")}
//                 isAdmin={isAdmin}
//                 speakers={speakers}
//                 selectedCodes={selectedSpeakerCode}
//                 manualSpeakers={manualSpeakers}
//                 disabled={speakersIsLoading}
//                 loading={speakersIsLoading}
//                 onSelectedChange={setSelectedSpeakerCode}
//                 onManualChange={setManualSpeakers}
//               />
//             </FormGroup>

//             {/* CONTENT TYPE */}

//             {isAdmin && (
//               <FormGroup label="نوع المحتوى">
//                 <SelectWrapper icon={<Layers size={16} />}>
//                   <select
//                     value={contentType}
//                     onChange={(e) => setContentType(e.target.value)}
//                     className={selectClass}
//                     disabled={isLocked || contentTypesIsLoading}
//                   >
//                     <option value="">
//                       {contentTypesIsLoading ? "جاري تحميل أنواع المحتوى..." : "اختر نوع المحتوى"}
//                     </option>

//                     {contentTypes.map((type) => (
//                       <option key={type.Code} value={type.Code}>
//                         {type.DescA}
//                       </option>
//                     ))}
//                   </select>
//                 </SelectWrapper>
//               </FormGroup>
//             )}
//           </div>

//           {/* SOCIAL LINKS */}

//           <div className="mt-5">
//             <div className="grid grid-cols-4 gap-5 max-[1100px]:grid-cols-2 max-[600px]:grid-cols-1">
//               <FormGroup label="قناة / صفحة الرفع الرئيسية">
//                 <SelectWrapper
//                   isAdmin={isAdmin}
//                   icon={<Video size={16} />}
//                   onAdd={() => openAddModal("channel")}
//                 >
//                   <select
//                     value={channelName}
//                     onChange={(e) => setChannelName(e.target.value)}
//                     className={selectClass}
//                     disabled={isLocked || channelsIsLoading}
//                   >
//                     <option value="">
//                       {channelsIsLoading ? "جاري تحميل القنوات..." : "اختر قناة"}
//                     </option>

//                     {channels.map((channel) => (
//                       <option key={channel.Code} value={channel.Code}>
//                         {channel.DescA}
//                       </option>
//                     ))}
//                   </select>
//                 </SelectWrapper>
//               </FormGroup>

//               <FormGroup label="رابط YouTube">
//                 <InputWrapper icon={<Video size={16} />}>
//                   <input
//                     type="url"
//                     value={youtubeLink}
//                     onChange={(e) => setYoutubeLink(e.target.value)}
//                     placeholder="رابط YouTube"
//                     className={inputClass}
//                     disabled={isLocked}
//                   />
//                 </InputWrapper>
//               </FormGroup>

//               <FormGroup label="رابط Facebook">
//                 <InputWrapper icon={<Share2 size={16} />}>
//                   <input
//                     type="url"
//                     value={facebookLink}
//                     onChange={(e) => setFacebookLink(e.target.value)}
//                     placeholder="رابط Facebook"
//                     className={inputClass}
//                     disabled={isLocked}
//                   />
//                 </InputWrapper>
//               </FormGroup>

//               <FormGroup label="رابط Instagram">
//                 <InputWrapper icon={<Globe2 size={16} />}>
//                   <input
//                     type="url"
//                     value={instagramLink}
//                     onChange={(e) => setInstagramLink(e.target.value)}
//                     placeholder="رابط Instagram"
//                     className={inputClass}
//                     disabled={isLocked}
//                   />
//                 </InputWrapper>
//               </FormGroup>
//             </div>

//             {youtubeLink.trim() &&
//               facebookLink.trim() &&
//               instagramLink.trim() && (
//                 <div className="mt-4">
//                   <div className="mb-2 text-[11px] font-semibold text-[#766F63] dark:text-[#B8B0A0]">
//                     روابط النشر
//                   </div>

//                   <div className="grid grid-cols-3 gap-3 max-[600px]:grid-cols-1">
//                     <a
//                       href={youtubeLink}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-600 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10"
//                     >
//                       <Video size={15} />
//                       فتح YouTube
//                     </a>

//                     <a
//                       href={facebookLink}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#F7B83E]/20 dark:border-[#F7D75A]/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-[#F7B83E] dark:text-[#F7D75A] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
//                     >
//                       <Share2 size={15} />
//                       فتح Facebook
//                     </a>

//                     <a
//                       href={instagramLink}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-pink-200 dark:border-pink-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-pink-600 dark:text-pink-400 transition hover:bg-pink-50 dark:hover:bg-pink-500/10"
//                     >
//                       <Globe2 size={15} />
//                       فتح Instagram
//                     </a>
//                   </div>
//                 </div>
//               )}
//           </div>
//         </div>
//       </section>
      

//       {/* ==================================================
//           PRODUCT CONTENT
//           ================================================== */}

//       <section className="mt-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <SectionHeader
//           icon={<Package size={19} />}
//           title="محتوى المنتج"
//           description="البيانات الأساسية لمحتوى المنتج"
//         />

//         <div className="p-6 max-[600px]:p-4">
//           <div className="grid grid-cols-5 gap-5 max-[1100px]:grid-cols-3 max-[700px]:grid-cols-2 max-[500px]:grid-cols-1">
            
//             <FormGroup label="المحتوى 1">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content1}
//                   onChange={(e) => setContent1(e.target.value)}
//                   placeholder="المحتوى 1"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="المحتوى 2">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content2}
//                   onChange={(e) => setContent2(e.target.value)}
//                   placeholder="المحتوى 2"
//                   className={inputClass} 
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="المحتوى 3">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content3}
//                   onChange={(e) => setContent3(e.target.value)}
//                   placeholder="المحتوى 3"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="المحتوى 4">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content4}
//                   onChange={(e) => setContent4(e.target.value)}
//                   placeholder="المحتوى 4"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>

//             <FormGroup label="المحتوى 5">
//               <InputWrapper icon={<Package size={16} />}>
//                 <input
//                   type="text"
//                   value={content5}
//                   onChange={(e) => setContent5(e.target.value)}
//                   placeholder="المحتوى 5"
//                   className={inputClass}
//                   disabled={isLocked}
//                 />
//               </InputWrapper>
//             </FormGroup>
          
//           </div>
//         </div>
//       </section>
      

//       {/* ==================================================
//           VIDEO FILE
//           ================================================== */}

//       <section className={`mb-5.5 mt-5 overflow-hidden rounded-[14px] border shadow-[0_5px_20px_rgba(15,23,42,0.035)] ${darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white"}`}>
//         <div className={`flex min-h-19.5 items-center justify-between gap-3 border-b px-6 py-5 max-[600px]:flex-col max-[600px]:items-start max-[600px]:px-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//           <div className="flex items-center gap-3">
//             <div className={`flex h-9.5 w-9.5 items-center justify-center rounded-[10px] ${darkMode ? "bg-red-500/10 text-[#FF7A7A]" : "bg-red-50 text-[#C62F2F]"}`}>
//               <FileVideo size={20} />
//             </div>

//             <div>
//               <h3 className={`text-[15px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                 ملف الفيديو
//               </h3>

//               <span className={`mt-0.5 block text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                 اختر ملف الفيديو المراد إضافته للأرشيف
//               </span>
//             </div>

//           </div>

//           <span className={`text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//             {videoFile?.name || serverFileName || existingVideoFileName || "لم يتم اختيار فيديو"}
//           </span>
//         </div>


//         {/* BODY */}

//         <div className="p-6 max-[600px]:p-4">
//           {isViewer ? (
//             videoUrl ? (
//               <div className={`overflow-hidden rounded-xl border bg-black ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//                 <video
//                   src={videoUrl}
//                   controls
//                   playsInline
//                   preload="metadata"
//                   className="max-h-162.5 w-full object-contain"
//                 >
//                   متصفحك لا يدعم تشغيل الفيديو.
//                 </video>
//               </div>
//             ) : (
//               <div className={`flex min-h-64 items-center justify-center rounded-xl text-sm ${darkMode ? "bg-[#26231F] text-[#B8B0A0]" : "bg-[#FFF6E0] text-[#766F63]"}`}>
//                 <div className="text-center">
//                   <FileVideo
//                     size={42}
//                     className="mx-auto mb-3 text-[#B8B0A0]"
//                   />
//                   لا يوجد فيديو متاح للمشاهدة
//                 </div>
//               </div>
//             )
//           ) : (
//             <>
//               {/* Hidden device input */}

//               <input
//                 ref={videoInputRef}
//                 type="file"
//                 accept="video/mp4,video/webm,video/ogg,.mkv,.avi,.mov"
//                 onChange={handleVideoSelect}
//                 disabled={isLocked}
//                 hidden
//               />

//               {/* SOURCE SELECTOR */}

//               <div className="mb-5 grid grid-cols-2 gap-3">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setVideoSource("device");
//                     closeServerBrowser();

//                     videoInputRef.current?.click();
//                   }}
//                   disabled={isLocked}
//                   className={`flex h-12 items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${darkMode
//                     ? videoSource === "device"
//                       ? "border-[#F7D75A] bg-[#3D3320] text-[#F7D75A]"
//                       : "border-[#4A443B] bg-[#2E2A25] text-[#B8B0A0] hover:bg-[#38332D]"
//                     : videoSource === "device"
//                       ? "border-[#B86E00] bg-[#FFF0C7] text-[#9A5B00]"
//                       : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0]"
//                   }`}
//                 >
//                   <UploadCloud size={18} />
//                   رفع من الجهاز
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => {
//                     setVideoSource("server");
//                     openServerBrowser();
//                   }}
//                   disabled={isLocked}
//                   className={`flex h-12 items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${darkMode
//                     ? videoSource === "server"
//                       ? "border-[#F7D75A] bg-[#3D3320] text-[#F7D75A]"
//                       : "border-[#4A443B] bg-[#2E2A25] text-[#B8B0A0] hover:bg-[#38332D]"
//                     : videoSource === "server"
//                       ? "border-[#B86E00] bg-[#FFF0C7] text-[#9A5B00]"
//                       : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0]"
//                   }`}
//                 >
//                   <Folder size={18} />
//                   اختيار من السيرفر
//                 </button>
//               </div>

//               {/* DEVICE UPLOAD */}

//               {videoSource === "device" && (
//                 <div
//                   onDragOver={(event) => {
//                     event.preventDefault();

//                     if (!isLocked) {
//                       setIsVideoDragging(true);
//                     }
//                   }}
//                   onDragLeave={(event) => {
//                     if (
//                       !event.currentTarget.contains(
//                         event.relatedTarget as Node
//                       )
//                     ) {
//                       setIsVideoDragging(false);
//                     }
//                   }}
//                   onDrop={handleVideoDrop}
//                   className={`rounded-xl border-2 border-dashed p-3 transition-colors ${darkMode
//                     ? isVideoDragging
//                       ? "border-[#F7D75A] bg-[#3D3320]"
//                       : "border-[#4A443B] bg-[#26231F]"
//                     : isVideoDragging
//                       ? "border-[#B86E00] bg-[#FFF0C7]"
//                       : "border-[#E6DCC6] bg-white"
//                   }`}
//                 >
//                   <div className={`mb-3 text-center text-xs text-[#766F63] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                     اسحب الفيديو من جهازك وأفلته هنا، أو اضغط لاختياره
//                   </div>

//                   {!videoFile ? (
//                     <button
//                       type="button"
//                       onClick={() => videoInputRef.current?.click()}
//                       disabled={isLocked}
//                       className={`
//                         flex min-h-48 w-full flex-col items-center
//                         justify-center rounded-xl border border-dashed
//                         border-[#E6DCC6] bg-[#FFF6E0] px-5 text-center
//                         transition hover:border-[#B86E00] hover:bg-[#FFF0C7]
//                         disabled:cursor-not-allowed disabled:opacity-50
//                        ${darkMode ? "bg-[#26231F] border-[#4A443B]" : "bg-[#FFF6E0] border-[#E6DCC6]"}`}
//                     >
//                       <UploadCloud
//                         size={32}
//                         className="mb-3 text-[#9A5B00]"
//                       />

//                       <span className={`text-sm font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                         اختر فيديو من جهازك
//                       </span>

//                       <span className={`mt-2 text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                         MP4 · WebM · MOV · AVI · MKV
//                       </span>
//                     </button>
//                   ) : (
//                     <div className={`rounded-xl border p-4 ${darkMode ? "bg-[#2E2A25] border-[#4A443B]" : "bg-white border-[#E6DCC6]"}`}>
//                       {videoUrl && (
//                         <div className="mb-4 overflow-hidden rounded-lg bg-black">
//                           <video
//                             src={videoUrl}
//                             controls
//                             playsInline
//                             preload="metadata"
//                             className="max-h-100 w-full object-contain"
//                           />
//                         </div>
//                       )}

//                       <div className="flex items-center justify-between gap-3">
//                         <div className="flex min-w-0 items-center gap-3">
//                           <FileVideo
//                             className="shrink-0 text-red-500"
//                             size={25}
//                           />

//                           <div className="min-w-0">
//                             <p className={`truncate text-sm font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                               {videoFile.name}
//                             </p>

//                             <p className={`text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                               {formatFileSize(videoFile.size)}
//                               {videoDuration ? ` · ${videoDuration}` : ""}
//                             </p>
//                           </div>
//                         </div>

//                         <button
//                           type="button"
//                           onClick={handleRemoveVideo}
//                           disabled={isLocked}
//                           className={`
//                             rounded-lg border border-red-200 p-2
//                             text-red-500 transition hover:bg-red-50
//                             disabled:cursor-not-allowed disabled:opacity-50
//                            ${darkMode ? "bg-[#241010]" : "bg-red-50"}`}
//                         >
//                           <Trash2 size={16} />
//                         </button>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* SERVER VIDEO BROWSER */}

//               {videoSource === "server" && (
//                 <div className={`overflow-hidden rounded-xl border ${darkMode ? "bg-[#2E2A25] border-[#4A443B]" : "bg-white border-[#E6DCC6]"}`}>
//                   {/* Browser header */}

//                   <div className={`border-b p-4 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
//                     <div className="mb-3 flex items-center justify-between gap-3">
//                       <div>
//                         <h4 className={`text-sm font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                           الفيديوهات الموجودة على السيرفر
//                         </h4>

//                         <p className={`mt-1 text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                           اختر فيديو موجودًا بالفعل دون إعادة رفعه
//                         </p>
//                       </div>

//                       <button
//                         type="button"
//                         onClick={() => {
//                           closeServerBrowser();
//                           setVideoSource("device");
//                         }}
//                         className={`rounded-lg p-1.5 text-[#8F887A] transition hover:bg-[#F0E8D6] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}
//                         aria-label="إغلاق متصفح السيرفر"
//                       >
//                         <X size={18} />
//                       </button>
//                     </div>

//                     {/* Search */}

//                     <input
//                       type="search"
//                       value={serverSearch}
//                       onChange={(e) => handleServerSearch(e.target.value)}
//                       placeholder="ابحث باسم الفيديو..."
//                       className={`
//                         h-10 w-full rounded-lg border border-[#E6DCC6]
//                         px-3 text-sm outline-none transition
//                         focus:border-blue-400 focus:ring-2
//                         focus:ring-blue-100
//                        ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}
//                     />
//                   </div>

//                   {/* Browser content */}

//                   <div className="max-h-80 overflow-y-auto">
//                     {isLoadingServerVideos ? (
//                       <div className={`p-8 text-center text-sm ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                         <div className={`mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`} />
//                         جاري تحميل فيديوهات السيرفر...
//                       </div>
//                     ) : serverVideosError ? (
//                       <div className="p-6 text-center">
//                         <AlertTriangle
//                           size={28}
//                           className="mx-auto mb-2 text-red-400"
//                         />

//                         <p className="text-sm text-red-600">
//                           {getApiErrorMessage(
//                             serverVideosError,
//                             "تعذر تحميل فيديوهات السيرفر."
//                           )}
//                         </p>

//                         <button
//                           type="button"
//                           onClick={openServerBrowser}
//                           className="
//                             mt-3 rounded-lg bg-[#F7B83E] px-4 py-2
//                             text-xs font-semibold text-white
//                             hover:bg-[#F0A81F]
//                           "
//                         >
//                           إعادة المحاولة
//                         </button>
//                       </div>
//                     ) : serverVideos.length === 0 ? (
//                       <div className={`p-8 text-center text-sm ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                         <Folder
//                           size={30}
//                           className="mx-auto mb-3 text-[#B8B0A0]"
//                         />

//                         لا توجد فيديوهات مطابقة للبحث
//                       </div>
//                     ) : (
//                       serverVideos.map((serverVideo) => {
//                         const isSelected =
//                           serverFileName === serverVideo.name;

//                         return (
//                           <button
//                             key={serverVideo.relativePath}
//                             type="button"
//                             onClick={() => {
//                               handleServerVideoSelect(serverVideo.name);
//                               closeServerBrowser();
//                             }}
//                             className={`${`
//                               flex w-full items-center gap-3
//                               border-b border-slate-100 p-3
//                               text-right transition hover:bg-[#FFF0C7]
//                               ${
//                                 isSelected
//                                   ? "bg-[#FFF0C7]"
//                                   : "bg-white"
//                               }
//                             `} ${darkMode ? "bg-[#2E2A25]" : "bg-white"}`}
//                           >
//                             <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 ${darkMode ? "bg-[#241010]" : "bg-red-50"}`}>
//                               <FileVideo size={21} />
//                             </div>

//                             <div className="min-w-0 flex-1">
//                               <p className={`truncate text-sm font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                                 {serverVideo.name}
//                               </p>

//                               <div className={`mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[10px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                                 <span>
//                                   {formatFileSize(serverVideo.size)}
//                                 </span>

//                                 {serverVideo.modifiedAt && (
//                                   <span>
//                                     {new Date(
//                                       serverVideo.modifiedAt
//                                     ).toLocaleDateString("ar-EG")}
//                                   </span>
//                                 )}
//                               </div>
//                             </div>

//                             {isSelected && (
//                               <span className="shrink-0 text-xs font-semibold text-[#9A5B00]">
//                                 تم الاختيار
//                               </span>
//                             )}
//                           </button>
//                         );
//                       })
//                     )}
//                   </div>

//                   {/* Pagination */}

//                   {!isLoadingServerVideos &&
//                     !serverVideosError &&
//                     serverTotalPages > 1 && (
//                       <div
//                         className={`
//                           flex items-center justify-between gap-3
//                           border-t border-[#E6DCC6] bg-[#FFF6E0]
//                           px-4 py-3
//                          ${darkMode ? "bg-[#26231F] border-[#4A443B]" : "bg-[#FFF6E0] border-[#E6DCC6]"}`}
//                       >
//                         <span className={`text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                           {serverTotal} فيديو
//                           <span className="mx-1">·</span>
//                           صفحة {serverPage} من {serverTotalPages}
//                         </span>

//                         <div className="flex items-center gap-2">
//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleServerPageChange(serverPage - 1)
//                             }
//                             disabled={serverPage <= 1}
//                             className={`
//                               inline-flex h-8 items-center gap-1
//                               rounded-lg border border-[#E6DCC6]
//                               bg-white px-3 text-xs font-medium
//                               text-[#5E5A52] transition hover:bg-[#F0E8D6]
//                               disabled:cursor-not-allowed disabled:opacity-40
//                              ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#B8B0A0]" : "bg-white border-[#E6DCC6] text-[#766F63]"}`}
//                           >
//                             <ChevronRight size={14} />
//                             السابق
//                           </button>

//                           <button
//                             type="button"
//                             onClick={() =>
//                               handleServerPageChange(serverPage + 1)
//                             }
//                             disabled={serverPage >= serverTotalPages}
//                             className={`
//                               inline-flex h-8 items-center gap-1
//                               rounded-lg border border-[#E6DCC6]
//                               bg-white px-3 text-xs font-medium
//                               text-[#5E5A52] transition hover:bg-[#F0E8D6]
//                               disabled:cursor-not-allowed disabled:opacity-40
//                              ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#B8B0A0]" : "bg-white border-[#E6DCC6] text-[#766F63]"}`}
//                           >
//                             التالي
//                             <ChevronLeft size={14} />
//                           </button>
//                         </div>
//                       </div>
//                     )}
//                 </div>
//               )}

//               {/* CURRENT SERVER VIDEO */}

//               {videoSource === "server" &&
//                 !openServerBrowser &&
//                 serverFileName && (
//                   <div className={`mt-4 overflow-hidden rounded-xl border ${darkMode ? "bg-[#2E2A25] border-[#4A443B]" : "bg-white border-[#E6DCC6]"}`}>
//                     {videoUrl && (
//                       <div className="overflow-hidden bg-black">
//                         <video
//                           src={videoUrl}
//                           controls
//                           playsInline
//                           preload="metadata"
//                           className="max-h-100 w-full object-contain"
//                         >
//                           متصفحك لا يدعم تشغيل الفيديو.
//                         </video>
//                       </div>
//                     )}

//                     <div className="flex items-center justify-between gap-3 p-4">
//                       <div className="flex min-w-0 items-center gap-3">
//                         <FileVideo
//                           size={24}
//                           className="shrink-0 text-[#9A5B00]"
//                         />

//                         <div className="min-w-0">
//                           <p className={`truncate text-sm font-semibold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                             {serverFileName}
//                           </p>

//                           <p className="mt-1 text-[11px] text-[#9A5B00]">
//                             فيديو مختار من السيرفر
//                           </p>
//                         </div>
//                       </div>

//                       <button
//                         type="button"
//                         onClick={openServerBrowser}
//                         disabled={isLocked}
//                         className={`
//                           inline-flex shrink-0 items-center gap-2
//                           rounded-lg border border-blue-200 bg-white
//                           px-3 py-2 text-xs font-semibold text-[#9A5B00]
//                           transition hover:bg-[#FFF0C7]
//                           disabled:cursor-not-allowed disabled:opacity-50
//                          ${darkMode ? "bg-[#2E2A25]" : "bg-white"}`}
//                       >
//                         <Folder size={14} />
//                         تغيير الفيديو
//                       </button>
//                     </div>
//                   </div>
//                 )}

//               {/* CURRENT VIDEO - no replacement selected */}

//               {videoSource === "device" &&
//                 !videoFile &&
//                 existingVideoFileName && (
//                   <div className={`mt-4 overflow-hidden rounded-xl border ${darkMode ? "bg-[#2E2A25] border-[#4A443B]" : "bg-white border-[#E6DCC6]"}`}>
//                     {videoUrl && (
//                       <div className="overflow-hidden bg-black">
//                         <video
//                           src={videoUrl}
//                           controls
//                           playsInline
//                           preload="metadata"
//                           className="max-h-100 w-full object-contain"
//                         >
//                           متصفحك لا يدعم تشغيل الفيديو.
//                         </video>
//                       </div>
//                     )}

//                     <div className="flex items-center justify-between gap-3 p-4">
//                       <div className="flex min-w-0 items-center gap-3">
//                         <FileVideo
//                           size={24}
//                           className={`shrink-0 ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}
//                         />

//                         <div className="min-w-0">
//                           <p className={`truncate text-sm font-semibold  ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                             {existingVideoFileName}
//                           </p>

//                           <p className={`mt-1 text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                             الفيديو الحالي
//                           </p>
//                         </div>
//                       </div>

//                       <button
//                         type="button"
//                         onClick={() => videoInputRef.current?.click()}
//                         disabled={isLocked}
//                         className={`
//                           inline-flex shrink-0 items-center gap-2
//                           rounded-lg border border-[#E6DCC6] bg-white
//                           px-3 py-2 text-xs font-semibold text-[#5E5A52]
//                           transition hover:bg-[#FFF6E0]
//                           disabled:cursor-not-allowed disabled:opacity-50
//                          ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#B8B0A0] hover:bg-[#38332D]" : "bg-white border-[#E6DCC6] text-[#766F63] hover:bg-[#FFF0C7]"}`}
//                       >
//                         <UploadCloud size={14} />
//                         استبدال الفيديو
//                       </button>
//                     </div>
//                   </div>
//                 )}
//             </>
//           )}
//         </div>
//       </section>

//       {/* ==================================================
//           THUMBNAIL
//           ================================================== */}

//       {!isViewer && (
//         <section
//           className={`
//             mb-5.5 overflow-hidden rounded-[14px]
            
//             shadow-[0_5px_20px_rgba(15,23,42,0.035)]
//            ${darkMode ? "bg-[#2E2A25] border border-[#4A443B] " : "bg-white border border-[#E6DCC6] "}`}
//         >
//           <div
//             className={`
//               flex items-center gap-3 border-b
//                px-6 py-5 max-[600px]:px-4
//              ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}
//           >
//             <div className={`flex h-9.5 w-9.5 items-center justify-center rounded-[10px] ${darkMode ? "bg-[#3D3320] text-[#F7B83E]" : "bg-[#FFF6E0] text-[#C77A00]"}`}>
//               <ImageIcon size={20} />
//             </div>

//             <div>
//               <h3 className={`text-[15px] font-bold ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}>
//                 صور تعريفية
//               </h3>

//               <span className={`mt-0.5 block text-[11px] ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                 صورة تعريفية تظهر أثناء تصفح أرشيف الفيديوهات
//               </span>
//             </div>
//           </div>

//           <div className="p-6 max-[600px]:p-4">
//             <input
//               ref={thumbnailInputRef}
//               type="file"
//               accept="image/png,image/jpeg,image/webp"
//               onChange={handleThumbnailSelect}
//               disabled={isLocked}
//               hidden
//             />

//             <div className="flex items-center gap-6 max-[600px]:flex-col max-[600px]:items-stretch">
//               <div
//                 className={`flex h-45 w-70 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed max-[600px]:w-full ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFFDF8]"}`}
//               >
//                 {thumbnailUrl ? (
//                   // eslint-disable-next-line @next/next/no-img-element
//                   <img
//                     src={thumbnailUrl}
//                     alt="Video thumbnail"
//                     className="h-full w-full object-cover"
//                   />
//                 ) : (
//                   <div className={`flex flex-col items-center gap-2 ${darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"}`}>
//                     <ImagePlus size={30} />

//                     <span className="text-xs">
//                       لا توجد صورة تعريفية
//                     </span>
//                   </div>
//                 )}
//               </div>

//               <div className="flex flex-wrap gap-2">
//                 <button
//                   type="button"
//                   onClick={() => thumbnailInputRef.current?.click()}
//                   disabled={isLocked}
//                   className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#E6E0D3] hover:bg-[#38332D] hover:text-[#F7D75A]" : "bg-white border-[#E6DCC6] text-[#5E5A52] hover:bg-[#FFF6E0] hover:text-[#9A5B00]"}`}
//                 >
//                   <ImagePlus size={16} />
//                   اختيار صورة
//                 </button>

//                 {thumbnailFile && (
//                   <button
//                     type="button"
//                     onClick={handleRemoveThumbnail}
//                     disabled={isLocked}
//                     className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${darkMode ? "bg-[#2E2A25] border-[#FF7A7A]/30 text-[#FF7A7A] hover:bg-[#FF7A7A]/10" : "bg-white border-[#C62F2F]/30 text-[#C62F2F] hover:bg-[#C62F2F]/5"}`}
//                   >
//                     <Trash2 size={16} />
//                     حذف الصورة
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </section>
//       )}

//       <section className={`relative mt-8 flex flex-col gap-4 overflow-hidden rounded-3xl border p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-6 ${ darkMode ? "border-[#4A443B] bg-[#2E2A25] shadow-none hover:shadow-black/40" : "border-[#E6DCC6] bg-[linear-gradient(135deg,#FFF6E0_0%,#FFFDF8_100%)] hover:shadow-[#B86E00]/5" }`} >
//         {/* Decorative background */}
//         <div className={`pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full blur-2xl ${ darkMode ? "bg-[#F7B83E]/6" : "bg-[#E8890C]/10" }`}/>

//         <div className="relative z-10 flex items-center gap-3">
//           <div>
//             <span
//               className={`mb-5 grid h-10 w-10 place-items-center rounded-xl shadow-sm ${
//                 darkMode
//                   ? "bg-[#E8890C]/15 text-[#F7B83E]"
//                   : "bg-white/80 text-[#E8890C]"
//               }`}
//             >
//               <Quote size={20} />
//             </span>

//             <blockquote
//               className={`mt-2 text-base font-extrabold leading-7 sm:text-lg ${
//                 darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
//               }`}
//             >
//               «ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»
//             </blockquote>
//           </div>
//         </div>
//       </section>     

//       {/* ==================================================
//           UNSAVED CHANGES MODAL
//           ================================================== */}

//       {showUnsavedModal && (
//         <div
//           dir="rtl"
//           className="
//             fixed inset-0 z-9999 flex items-center justify-center
//             bg-slate-950/50 p-4 backdrop-blur-sm
//           "
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) {
//               cancelNavigation();
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="unsaved-title"
//             className={`
//               w-full max-w-md overflow-hidden rounded-2xl
//               border   
//              ${darkMode ? "bg-[#2E2A25] border-[#4A443B] shadow-none" : "bg-white border-[#E6DCC6] shadow-2xl"}`}
//           >
//             <div className="flex items-start gap-4 p-6">
//               <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl  text-amber-600 ${darkMode ? "bg-[#26231F]" : "bg-amber-50"}`}>
//                 <AlertTriangle size={25} />
//               </div>

//               <div className="flex-1">
//                 <h3
//                   id="unsaved-title"
//                   className={`text-lg font-bold text-slate-900 ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}
//                 >
//                   تعديلات غير محفوظة
//                 </h3>

//                 <p className={`mt-2 text-sm leading-7 ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
//                   أنت أجريت تعديلات على بيانات الفيديو ولم تحفظها بعد.
//                   هل تريد الخروج بدون حفظ التغييرات؟
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={cancelNavigation}
//                 aria-label="إغلاق النافذة"
//                 className={`
//                   rounded-lg p-1.5  transition
//                   hover:bg-[#F0E8D6] hover:text-[#4A4A4A]
//                  ${darkMode ? "text-[#FAF6EC]" : "text-[#8F887A]"}`}
//               >
//                 <X size={19} />
//               </button>
//             </div>

//             <div
//               className={`
//                 flex flex-col-reverse gap-3 border-t border-slate-100
//                  p-4 sm:flex-row sm:justify-start
//                ${darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}`}
//             >
//               <button
//                 type="button"
//                 onClick={cancelNavigation}
//                 className={`
//                   rounded-lg border  
//                   px-5 py-2.5 text-sm font-semibold 
//                   transition hover:bg-[#F0E8D6]
//                  ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#FAF6EC]" : "bg-white border-[#E6DCC6] text-[#4A4A4A]"}`}
//               >
//                 العودة للتعديل
//               </button>

//               <button
//                 type="button"
//                 onClick={confirmNavigation}
//                 className="
//                   rounded-lg bg-red-600 px-5 py-2.5 text-sm
//                   font-semibold text-white transition hover:bg-red-700
//                 "
//               >
//                 الخروج بدون حفظ
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ==================================================
//           DELETE MODAL
//           ================================================== */}

//       {showDeleteModal && (
//         <div
//           dir="rtl"
//           className="
//             fixed inset-0 z-9999 flex items-center justify-center
//             bg-slate-950/50 p-4 backdrop-blur-sm
//           "
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget && !isDeleting) {
//               setShowDeleteModal(false);
//             }
//           }}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="delete-modal-title"
//             className={`
//               w-full max-w-md overflow-hidden rounded-2xl
//               border 
//              ${darkMode ? "bg-[#2E2A25] border-[#4A443B] shadow-none" : "border-[#E6DCC6] bg-white shadow-2xl"}`}
//           >
//             <div className="flex items-start gap-4 p-6">
//               <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl  text-red-600 ${darkMode ? "bg-[#241010]" : "bg-red-50"}`}>
//                 <Trash2 size={25} />
//               </div>

//               <div className="flex-1">
//                 <h3
//                   id="delete-modal-title"
//                   className={`text-lg font-bold text-slate-900 ${darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}`}
//                 >
//                   تأكيد حذف الفيديو
//                 </h3>

//                 <p className={`mt-2 text-sm leading-7  ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
//                   هل أنت متأكد أنك تريد حذف هذا الفيديو؟

//                   <span className="mt-1 block font-semibold text-red-600">
//                     لا يمكن التراجع عن هذه العملية.
//                   </span>
//                 </p>
//               </div>
//             </div>

//             <div
//               className={`
//                 flex flex-col-reverse gap-3 border-t border-slate-100
//                  p-4 sm:flex-row sm:justify-start
//                ${darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}`}
//             >
//               <button
//                 type="button"
//                 disabled={isDeleting}
//                 onClick={() => setShowDeleteModal(false)}
//                 className={`
//                   rounded-lg border  bg-white
//                   px-5 py-2.5 text-sm font-semibold 
//                   transition hover:bg-[#F0E8D6]
//                   disabled:cursor-not-allowed disabled:opacity-50
//                  ${darkMode ? "bg-[#2E2A25] border-[#4A443B] text-[#FAF6EC]" : "bg-white border-[#E6DCC6] text-[#4A4A4A]"}`}
//               >
//                 إلغاء
//               </button>

//               <button
//                 type="button"
//                 disabled={isDeleting}
//                 onClick={handleDelete}
//                 className="
//                   inline-flex items-center justify-center gap-2
//                   rounded-lg bg-red-600 px-5 py-2.5 text-sm
//                   font-semibold text-white transition hover:bg-red-700
//                   disabled:cursor-not-allowed disabled:opacity-60
//                 "
//               >
//                 <Trash2 size={17} />
//                 {isDeleting ? "جاري الحذف..." : "تأكيد الحذف"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <AddItemModal
//         isOpen={isAddModalOpen}
//         title={getAddModalTitle()}
//         value={newValue}
//         onChange={setNewValue}
//         onClose={closeAddModal}
//         onSave={handleAddItem}
//       />


//     </main>
//   );
// }








