/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { useAddVideo } from "@/app/hooks/useAddVideo";
import { useSavedTheme } from "@/app/components/Layout/navbar";

import {
  RefreshCw,
  Save,
  UploadCloud,
  Video,
  Grid3X3,
  Grid2X2,
  Rows3,
  Calendar,
  Folder,
  Building2,
  Layers,
  Languages,
  Package,
  CalendarDays,
  Workflow,
  ListOrdered,
  Music2,
  Share2,
  Globe2,
  Plus,
  FileVideo,
  HardDrive,
  Trash2,
  Search,
  ImagePlus,
  ChevronDown,
  Home,
  ChevronLeft,
  Quote,
  User2Icon,
  ExternalLink,
  X,
  AlertTriangle,
} from "lucide-react";


import SpeakersSelector from "../../ui/SpeakersSelector";
import AddItemModal from "@/app/(archive)/videos/add/AddItemModal";
import { countWords, formatFileSize, formatServerDate } from "@/app/helpers/videoHelper";
import { getArabicDayName } from "@/app/helpers/getArabicDayName";
import { useRef } from "react";


// ==================================================
// PAGE
// ==================================================

export default function AddVideoPage() {
  const darkMode = useSavedTheme();
  const nextInputRef = useRef<HTMLSelectElement>(null);

  const {
    // Authentication
    isAdmin,
    authLoading,
    isAuthenticated,

    // Refs
    videoInputRef,
    thumbnailInputRef,
    dateInputRef,
    translationInputRef,

    // Video
    videoSource,
    videoFile,
    videoUrl,
    videoDuration,
    isVideoDragging,
    handleVideoSelect,
    handleVideoDragOver,
    handleVideoDragLeave,
    handleVideoDrop,
    handleRemoveVideo,

    // Server videos
    showServerBrowser,
    serverVideos,
    serverSearch,
    setServerSearch,
    serverPage,
    setServerPage,
    serverTotalPages,
    serverTotal,
    serverVideosError,
    isLoadingServerVideos,
    loadServerVideos,
    openServerBrowser,
    chooseServerVideo,
    chooseDeviceSource,
    selectedServerVideo,

    // Thumbnail
    thumbnailEnabled,
    toggleThumbnails,
    thumbnailFile,
    thumbnailUrl,
    handleThumbnailSelect,
    handleThumbnailDragOver,
    handleThumbnailDragLeave,
    handleThumbnailDrop,
    isThumbnailDragging,
    handleRemoveThumbnail,

    // Basic information
    date,
    setDate,
    openDatePicker,

    // Social links
    youtubeLink,
    setYoutubeLink,
    facebookLink,
    setFacebookLink,
    instagramLink,
    setInstagramLink,

    // Content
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
    contentType,
    setContentType,

    // Lookup data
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

    // Add mutations
    addEvent,
    isAddingEvent,

    // Product
    productType,
    setProductType,
    item,
    setItem,
    productName,
    setProductName,
    productSerial,
    setProductSerial,

    // Production
    production1,
    setProduction1,
    production2,
    setProduction2,
    productionLine,
    setProductionLine,
    isLiturgiesServices,

    // Sector / translation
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

    // Event
    eventType,
    setEventType,
    eventName,
    setEventName,
    eventNameText,
    setEventNameText,
    showEventSuggestions,
    setShowEventSuggestions,
    filteredEvents,

    // Hymn / speakers / channel
    hymnName,
    setHymnName,
    selectedSpeakerCode,
    setSelectedSpeakerCode,
    channelName,
    setChannelName,

    // Repeated
    isRepeated,
    setIsRepeated,

    // Layout
    formLayout,
    changeFormLayout,

    // Upload
    uploadProgress,
    uploadPhase,
    isSaving,
    isCheckingDuplicates,

    // Duplicate check
    duplicateModalOpen,
    duplicateMatches,
    closeDuplicateModal,
    handleAddAnyway,

    // Error
    error,

    // Add Item Modal
    isAddModalOpen,
    newValue,
    setNewValue,
    openAddModal,
    closeAddModal,
    getAddModalTitle,
    handleAddItem,
    isAddingLookup,

    // Actions
    handleRefresh,
    handleSave,

    motivationalPhrase,
    isPhraseLoading,
    // phraseError,
  } = useAddVideo();


  const textHeading = darkMode ? "text-[#FAF6EC]" : "text-[#363636]";

  const isSeparateTranslation =
    translations.find(
      (entry: any) => String(entry.Code) === String(translation)
    )?.DescA?.trim().toLowerCase() === "separate";

  // ==================================================
  // AUTH
  // ==================================================

  if (authLoading) {
    return (
      <main
        dir="rtl"
        className={`flex min-h-[calc(100vh-74px)] items-center justify-center ${darkMode ? "bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 dark:border-[#4A443B] border-t-[#F7B83E] dark:border-t-[#F7B83E]" />
          <p className="text-sm text-slate-500 dark:text-[#B8B0A0]">
            جاري التحقق من الصلاحيات...
          </p>
        </div>
      </main>
    );
  }

  if (!isAuthenticated) return null;

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <main
      dir="rtl"
      className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`}>
      

      {/* ==================================================
          PAGE HEADING
          ================================================== */}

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
            إضافة منتج
          </span>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={isSaving || isCheckingDuplicates}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E] disabled:opacity-50"
          >
            <RefreshCw size={16} />
            تحديث
          </button>

          <button
            type="button"
            onClick={() => void handleSave()}
            disabled={isSaving || isCheckingDuplicates}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving || isCheckingDuplicates ? (
              <RefreshCw size={16} className="animate-spin" />
            ) : (
              <Save size={16} />
            )}
            {isCheckingDuplicates
              ? "جاري فحص التكرار..."
              : isSaving
                ? "جاري الحفظ..."
                : "حفظ المنتج"}
          </button>
        </div>
      </div>

      {/* ==================================================
          ERROR
          ================================================== */}

      {error && (
        <div className="mb-5 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 px-4 py-3 text-xs leading-7 text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {/* ==================================================
          UPLOAD PROGRESS
          ================================================== */}

      {isSaving && (
        <section className="mb-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {uploadPhase === "uploading" ? (
                <UploadCloud size={19} className="text-[#F7B83E] dark:text-[#F7B83E]" />
              ) : (
                <RefreshCw size={19} className="animate-spin text-[#F7B83E] dark:text-[#F7B83E]" />
              )}

              <span className="text-sm font-semibold text-[#363636] dark:text-[#FAF6EC]">
                {videoSource === "server"
                  ? "جاري إنشاء المسودة باستخدام ملف السيرفر..."
                  : uploadPhase === "uploading"
                    ? "جاري رفع الفيديو..."
                    : "تم رفع الملف، جاري حفظ البيانات على السيرفر..."}
              </span>
            </div>

            <span className="text-sm font-bold tabular-nums text-[#F7B83E] dark:text-[#F7B83E]">
              {uploadProgress}%
            </span>
          </div>

          <div
            className="h-2.5 w-full overflow-hidden rounded-full bg-[#F0E8D6] dark:bg-[#38332D]"
            role="progressbar"
            aria-valuenow={uploadProgress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-[#F7B83E] dark:bg-[#F7B83E] transition-[width] duration-200 ease-out"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>

          <div className="mt-3 flex justify-between text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
            <span>
              {videoSource === "server"
                ? "لا يتم نقل الملف؛ يتم ربط المسودة بالملف الموجود على السيرفر"
                : uploadPhase === "uploading"
                  ? "يتم نقل الملف إلى السيرفر"
                  : "في انتظار استجابة السيرفر"}
            </span>

            {videoSource === "device" && videoFile && (
              <span>{formatFileSize(videoFile.size)}</span>
            )}

            {videoSource === "server" && selectedServerVideo && (
              <span>{formatFileSize(selectedServerVideo.size)}</span>
            )}
          </div>
        </section>
      )}

      {/* ==================================================
          VIDEO INFORMATION
          ================================================== */}

      <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
        <div className="flex items-center justify-between border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:px-4">
          <div className="flex flex-1 items-center gap-3">
            <div className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7B83E]">
              <Video size={20} />
            </div>

            <div>
              <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
                بيانات المنتج
              </h3>

              <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
                المعلومات الأساسية للمنتج
              </span>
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
                    onChange={(e) => {
                      setDate(e.target.value);

                      // Focus the next input after selecting a date
                      requestAnimationFrame(() => {
                        nextInputRef.current?.focus();
                      });
                    }}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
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
              >
                <select
                  ref={nextInputRef}
                  value={item}
                  onChange={(e) => setItem(e.target.value)}
                  className={selectClass}
                  disabled={itemsIsLoading}
                >
                  <option value="">
                    {itemsIsLoading ? "جاري تحميل الأصناف..." : "اختر الصنف"}
                  </option>

                  {items.map((entry: any) => (
                    <option key={entry.Code} value={entry.Code}>
                      {entry.DescA}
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
              >
                <select
                  value={production1}
                  onChange={(e) => {
                    setProduction1(e.target.value);
                    setProduction2("");
                  }}
                  className={selectClass}
                  disabled={productEntitiesOneIsLoading}
                >
                  <option value="">
                    {productEntitiesOneIsLoading
                      ? "جاري تحميل حركة الانتاج..."
                      : "اختر حركة الانتاج"}
                  </option>

                  {productEntitiesOne.map((entry: any) => (
                    <option key={entry.Code} value={entry.Code}>
                      {entry.DescA}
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
                >
                  <select
                    value={production2}
                    onChange={(e) => setProduction2(e.target.value)}
                    className={selectClass}
                    disabled={productEntitiesTwoIsLoading}
                    required
                  >
                    <option value="">
                      {productEntitiesTwoIsLoading
                        ? "جاري تحميل جهة الانتاج..."
                        : "اختر جهة الانتاج"}
                    </option>

                    {productEntitiesTwo.map((entry: any) => (
                      <option key={entry.Code} value={entry.Code}>
                        {entry.DescA}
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
              >
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className={selectClass}
                  disabled={sectorsIsLoading}
                >
                  <option value="">
                    {sectorsIsLoading ? "جاري تحميل القطاعات..." : "اختر القطاع"}
                  </option>

                  {sectors.map((entry: any) => (
                    <option key={entry.Code} value={entry.Code}>
                      {entry.DescA}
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
              >
                <select
                  value={translation}
                  onChange={(e) => {
                    const value = e.target.value;
                    setTranslation(value);

                    const selected = translations.find(
                      (entry: any) => String(entry.Code) === String(value)
                    );

                    if (
                      selected?.DescA?.trim().toLowerCase() !== "separate"
                    ) {
                      handleRemoveTranslationFile();
                    }
                  }}
                  className={selectClass}
                  disabled={translationsIsLoading}
                >
                  <option value="">
                    {translationsIsLoading
                      ? "جاري تحميل الترجمات..."
                      : "اختر ترجمة للمنتج"}
                  </option>

                  {translations.map((entry: any) => (
                    <option key={entry.Code} value={entry.Code}>
                      {entry.DescA}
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
              >
                <select
                  value={productType}
                  onChange={(e) => setProductType(e.target.value)}
                  className={selectClass}
                  disabled={itemsTypeIsLoading}
                >
                  <option value="">
                    {itemsTypeIsLoading ? "جاري تحميل أنواع المنتجات..." : "اختر نوع المنتج"}
                  </option>

                  {itemsType.map((entry: any) => (
                    <option key={entry.Code} value={entry.Code}>
                      {entry.DescA}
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
              >
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className={selectClass}
                  disabled={eventTypesIsLoading}
                >
                  <option value="">
                    {eventTypesIsLoading ? "جاري تحميل أنواع ال Events ..." : "اختر نوع ال Event"}
                  </option>

                  {eventTypes.map((entry: any) => (
                    <option key={entry.Code} value={entry.Code}>
                      {entry.DescA}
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
              >
                <select
                  value={productionLine}
                  onChange={(e) => setProductionLine(e.target.value)}
                  className={selectClass}
                  disabled={productionLinesIsLoading}
                >
                  <option value="">
                    {productionLinesIsLoading ? "جاري تحميل خطوط الانتاج..." : "اختر خط انتاج"}
                  </option>

                  {productionLines.map((entry: any) => (
                    <option key={entry.Code} value={entry.Code}>
                      {entry.DescA}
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
                />
              </InputWrapper>
            </FormGroup>

            {/* PRODUCT SERIAL */}

            <FormGroup label="تسلسل المنتج">
              <SelectWrapper
                isAdmin={isAdmin}
                icon={<ListOrdered size={16} />}
                onAdd={() => openAddModal("productSerial")}
              >
                <select
                  value={productSerial}
                  onChange={(e) => setProductSerial(e.target.value)}
                  className={selectClass}
                  disabled={itemsSerIsLoading}
                >
                  <option value="">
                    {itemsSerIsLoading ? "جاري تحميل التسلسل..." : "اختر تسلسل المنتج"}
                  </option>

                  {itemsSer.map((entry: any) => (
                    <option key={entry.Code} value={entry.Code}>
                      {entry.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* REPEATED + EVENT NAME */}

            <div className="col-span-1 grid grid-cols-[0.65fr_1.35fr] items-end gap-5 max-[600px]:grid-cols-1">
              <FormGroup label="حالة ال Event">
                <div className="flex h-11 w-full items-center justify-between rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFFFF] dark:bg-[#26231F] px-3">
                  <span
                    className={`text-xs font-medium transition-colors ${
                      isRepeated ? "text-[#F7B83E] dark:text-[#F7B83E]" : "text-[#766F63] dark:text-[#B8B0A0]"
                    }`}
                  >
                    {isRepeated ? "مكرر" : "غير مكرر"}
                  </span>

                  <label className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center">
                    <input
                      type="checkbox"
                      checked={isRepeated}
                      onChange={(e) => {
                        setIsRepeated(e.target.checked);
                        setEventName("");
                        setEventNameText("");
                      }}
                      className="peer sr-only"
                    />

                    <span className="absolute inset-0 rounded-full bg-[#E6DCC6] transition-all duration-200 peer-checked:bg-[#F7B83E] dark:bg-[#F7B83E] peer-focus:ring-2 peer-focus:ring-[#B86E00]/20" />

                    <span className="absolute right-4.5 top-0.5 h-4 w-4 rounded-full bg-white dark:bg-[#2E2A25] shadow-sm transition-all duration-200 peer-checked:right-0.5" />
                  </label>
                </div>
              </FormGroup>

              <FormGroup label="اسم ال Event">
                {isRepeated ? (
                  <SelectWrapper icon={<CalendarDays size={16} />}>
                    <select
                      value={eventName}
                      onChange={(e) => setEventName(e.target.value)}
                      className={selectClass}
                      disabled={eventsIsLoading}
                    >
                      <option value="">
                        {eventsIsLoading ? "جاري تحميل الأحداث..." : "اختر الحدث المكرر"}
                      </option>

                      {events.map((entry: any) => (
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
                      />
                    </InputWrapper>

                    {showEventSuggestions && eventNameText.trim() && (
                      <div className="absolute right-0 left-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_10px_30px_rgba(15,23,42,0.10)]">
                        {filteredEvents.length > 0 ? (
                          <div className="max-h-55 overflow-y-auto py-1">
                            {filteredEvents.map((entry: any) => (
                              <button
                                key={entry.Code}
                                type="button"
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  setEventNameText(entry.DescA);
                                  setEventName(String(entry.Code));
                                  setShowEventSuggestions(false);
                                }}
                                className="flex w-full items-center gap-2 px-3 py-2.5 text-right text-xs text-[#4A4A4A] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
                              >
                                <CalendarDays size={14} className="shrink-0 text-[#8F887A] dark:text-[#B8B0A0]" />
                                <span className="truncate">{entry.DescA}</span>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="p-3">
                            <div className="mb-2 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
                              لا يوجد Event مطابق
                            </div>

                            <button
                              type="button"
                              disabled={isAddingEvent}
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={async () => {
                                const value = eventNameText.trim();

                                if (!value || isAddingEvent) return;

                                try {
                                  const result = await addEvent({
                                    DescA: value,
                                  }).unwrap();

                                  const newCode =
                                    result?.Code ?? result?.data?.Code;

                                  if (newCode == null) {
                                    return;
                                  }

                                  setEventNameText(value);
                                  setEventName(String(newCode));
                                  setShowEventSuggestions(false);

                                  await refetchEvents();
                                } catch {
                                  // RTK Query error can be handled with a toast if desired.
                                }
                              }}
                              className="flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-[#F7B83E] dark:bg-[#F7B83E] px-3 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <Plus size={15} />
                              {isAddingEvent ? "جاري الإضافة..." : `إضافة "${eventNameText.trim()}"`}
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

            <FormGroup label="اسم الترنيمة">
              <SelectWrapper
                isAdmin={isAdmin}
                icon={<Music2 size={16} />}
                onAdd={() => openAddModal("song")}
              >
                <select
                  value={hymnName}
                  onChange={(e) => setHymnName(e.target.value)}
                  className={selectClass}
                  disabled={songsIsLoading}
                >
                  <option value="">
                    {songsIsLoading ? "جاري تحميل الترانيم..." : "اختر ترنيمة"}
                  </option>

                  {songs.map((entry: any) => (
                    <option key={entry.Code} value={entry.Code}>
                      {entry.DescA}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
            </FormGroup>

            {/* SPEAKERS */}

            <FormGroup label="اسم المتكلم">
              <SpeakersSelector
                onAdd={() => openAddModal("speaker")}
                isAdmin={isAdmin}
                speakers={speakers}
                selectedCodes={selectedSpeakerCode}
                disabled={speakersIsLoading}
                loading={speakersIsLoading}
                onSelectedChange={setSelectedSpeakerCode}
              />
            </FormGroup>

            {/* THUMBNAILS TOGGLE - beside speaker */}
            <FormGroup label="Thumbnails">
              <div className="flex h-11 items-center gap-2 rounded-lg border border-[#E6DCC6] bg-white p-1 dark:border-[#4A443B] dark:bg-[#26231F]">
                <button
                  type="button"
                  aria-pressed={thumbnailEnabled}
                  onClick={() => toggleThumbnails(true)}
                  className={`flex h-full flex-1 items-center justify-center rounded-md text-xs font-semibold transition ${
                    thumbnailEnabled
                      ? "bg-[#F7B83E] text-[#2B2B2B]"
                      : "text-[#766F63] hover:bg-[#FFF6E0] dark:text-[#B8B0A0] dark:hover:bg-[#38332D]"
                  }`}
                >
                  نعم
                </button>
                <button
                  type="button"
                  aria-pressed={!thumbnailEnabled}
                  onClick={() => toggleThumbnails(false)}
                  className={`flex h-full flex-1 items-center justify-center rounded-md text-xs font-semibold transition ${
                    !thumbnailEnabled
                      ? "bg-[#F7B83E] text-[#2B2B2B]"
                      : "text-[#766F63] hover:bg-[#FFF6E0] dark:text-[#B8B0A0] dark:hover:bg-[#38332D]"
                  }`}
                >
                  لا
                </button>
              </div>
            </FormGroup>

            {/* <FormGroup label="اسم المتكلم">
              <SpeakersSelector
                onAdd={() => openAddModal("speaker")}
                isAdmin={isAdmin}
                speakers={speakers}
                selectedCodes={selectedSpeakerCode}
                disabled={speakersIsLoading}
                loading={speakersIsLoading}
                onSelectedChange={setSelectedSpeakerCode}
              />
            </FormGroup> */}

            {/* CONTENT TYPE */}

            {isAdmin && (
              <FormGroup label="نوع المحتوى">
                <SelectWrapper icon={<Layers size={16} />}>
                  <select
                    value={contentType}
                    onChange={(e) => setContentType(e.target.value)}
                    className={selectClass}
                    disabled={contentTypesIsLoading}
                  >
                    <option value="">
                      {contentTypesIsLoading ? "جاري تحميل أنواع المحتوى..." : "اختر نوع المحتوى"}
                    </option>

                    {contentTypes.map((entry: any) => (
                      <option key={entry.Code} value={entry.Code}>
                        {entry.DescA}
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
                    disabled={channelsIsLoading}
                  >
                    <option value="">
                      {channelsIsLoading ? "جاري تحميل القنوات..." : "اختر قناة"}
                    </option>

                    {channels.map((entry: any) => (
                      <option key={entry.Code} value={entry.Code}>
                        {entry.DescA}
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
                      className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#F7B83E]/20 dark:border-[#F7B83E]/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-[#F7B83E] dark:text-[#F7B83E] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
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
            {[
              { label: "المحتوى 1", value: content1, setter: setContent1, icon: <Package size={16} /> },
              { label: "المحتوى 2", value: content2, setter: setContent2, icon: <Package size={16} /> },
              { label: "المحتوى 3", value: content3, setter: setContent3, icon: <Package size={16} /> },
              { label: "المحتوى 4", value: content4, setter: setContent4, icon: <Package size={16} /> },
              { label: " شخصية محورية ", value: content5, setter: setContent5, icon: <User2Icon size={16} /> },
            ].map((field) => (
              <FormGroup key={field.label} label={field.label}>
                <InputWrapper icon={field.icon}>
                  <input
                    type="text"
                    value={field.value}
                    onChange={(e) => {
                      const value = e.target.value;

                      if (countWords(value) <= 2) {
                        field.setter(value);
                      }
                    }}
                    placeholder={field.label}
                    className={inputClass}
                  />
                </InputWrapper>
              </FormGroup>
            ))}
          </div>

        </div>

        <div className="p-6 max-[600px]:p-4">
          <FormGroup label="ملاحظات">
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                rows={4}
                maxLength={300}
                placeholder="أضف أي ملاحظات خاصة بالمنتج..."
                className="w-full resize-y rounded-lg border border-[#E6DCC6] bg-white px-3 py-3 text-xs font-medium text-[#363636] outline-none transition-colors placeholder:text-[#8F887A] focus:border-[#B86E00] dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC] dark:placeholder:text-[#B8B0A0]"
              />
              <span className="text-[10px] text-[#8F887A] dark:text-[#B8B0A0]">
                {remarks.length}/300
              </span>
            </FormGroup>
        </div>
      </section>

      {/* ==================================================
          VIDEO FILE
          ================================================== */}

      <section className="mb-5.5 mt-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
        <div className="flex min-h-19.5 items-center justify-between gap-3 border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:flex-col max-[600px]:items-start max-[600px]:px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
              <FileVideo size={20} />
            </div>

            <div>
              <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
                ملف الفيديو
              </h3>

              <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
                اختر ملف الفيديو المراد إضافته للأرشيف
              </span>
            </div>
          </div>

          <span className="text-xs text-[#766F63] dark:text-[#B8B0A0]">
            {videoSource === "server"
              ? selectedServerVideo?.name ?? "لم يتم اختيار فيديو من السيرفر"
              : videoFile?.name ?? "لم يتم اختيار فيديو"}
          </span>
        </div>

        <div className="p-6 max-[600px]:p-4">
          <input
            ref={videoInputRef}
            type="file"
            accept="video/mp4,video/webm,video/ogg,.mkv,.avi,.mov"
            onChange={handleVideoSelect}
            hidden
          />

          {/* SOURCE SELECTOR */}

          <div className="mb-5 grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
            <button
              type="button"
              onClick={chooseDeviceSource}
              className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                videoSource === "device"
                  ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F0A81F] dark:text-[#F7B83E]"
                  : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-50 dark:hover:bg-[#26231F]"
              }`}
            >
              <UploadCloud size={18} />
              اختيار من الجهاز
            </button>

            <button
              type="button"
              onClick={openServerBrowser}
              className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                videoSource === "server"
                  ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F0A81F] dark:text-[#F7B83E]"
                  : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-50 dark:hover:bg-[#26231F]"
              }`}
            >
              <HardDrive size={18} />
              اختيار من ملفات السيرفر
            </button>
          </div>

          <div className={`grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 ${
            isSeparateTranslation ? "xl:grid-cols-3" : "xl:grid-cols-2"
          }`}>
            <div className="flex h-105 min-w-0 flex-col rounded-xl border border-[#E6DCC6] bg-white p-4 dark:border-[#4A443B] dark:bg-[#26231F]">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#363636] dark:text-[#FAF6EC]">ملف الفيديو</span>
                <span className="text-[10px] text-red-500">*</span>
              </div>
              {/* DEVICE SOURCE */}

              {videoSource === "device" ? (
            <div
              onDragOver={handleVideoDragOver}
              onDragLeave={handleVideoDragLeave}
              onDrop={handleVideoDrop}
              className={`flex min-h-0 flex-1 flex-col rounded-xl border-2 border-dashed p-3 transition-colors ${
                isVideoDragging
                  ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]"
                  : "border-transparent"
              }`}
            >
              <p className="mb-3 text-center text-xs text-slate-500 dark:text-[#B8B0A0]">
                اسحب ملف الفيديو وأفلته هنا، أو اضغط لاختياره من جهازك
              </p>

              {!videoFile ? (
                <button
                  type="button"
                  onClick={() => videoInputRef.current?.click()}
                  className="flex min-h-0 flex-1 w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFDF8] dark:bg-[#26231F] px-5 text-center transition hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7B83E]">
                    <UploadCloud size={30} />
                  </div>

                  <h3 className="mb-1 text-sm font-bold text-[#4A4A4A] dark:text-[#E6E0D3]">
                    لم يتم اختيار ملف فيديو
                  </h3>

                  <p className="text-xs text-[#766F63] dark:text-[#B8B0A0]">
                    اضغط هنا لاختيار الفيديو من جهازك
                  </p>

                  <span className="mt-3 text-[11px] text-[#8F887A] dark:text-[#B8B0A0]">
                    MP4 · WebM · MOV · AVI · MKV
                  </span>
                </button>
              ) : (
                <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#E6DCC6] dark:border-[#4A443B] bg-[#0f172a]">
                  <div className="flex min-h-0 flex-1 items-center justify-center bg-black">
                    <video
                      src={videoUrl}
                      controls
                      className="max-h-52 w-full object-contain"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 bg-white dark:bg-[#2E2A25] p-4 max-[600px]:flex-col max-[600px]:items-stretch">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
                        <FileVideo size={21} />
                      </div>

                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[#363636] dark:text-[#FAF6EC]">
                          {videoFile.name}
                        </div>

                        <div className="mt-1 flex gap-4 text-[11px] text-[#8F887A] dark:text-[#B8B0A0]">
                          <span>{formatFileSize(videoFile.size)}</span>
                          {videoDuration && <span>{videoDuration}</span>}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleRemoveVideo}
                      className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-500 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                      <Trash2 size={15} />
                      حذف الفيديو
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* SERVER SOURCE */

            <div className="space-y-4">
              {selectedServerVideo && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 p-4 dark:bg-emerald-500/10 max-[600px]:flex-col max-[600px]:items-stretch">
                  <div className="flex min-w-0 items-center gap-3">
                    <HardDrive className="shrink-0 text-emerald-700 dark:text-emerald-300" size={22} />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-emerald-900 dark:text-emerald-300">
                        {selectedServerVideo.name}
                      </p>

                      <p className="mt-1 break-all text-[11px] text-emerald-700 dark:text-emerald-300">
                        {selectedServerVideo.relativePath}
                      </p>

                      <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-300">
                        {formatFileSize(selectedServerVideo.size)} · آخر تعديل:{" "}
                        {formatServerDate(selectedServerVideo.modifiedAt)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleRemoveVideo}
                    className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                  >
                    <Trash2 size={15} />
                    إلغاء الاختيار
                  </button>
                </div>
              )}

              {showServerBrowser && (
                <div className="rounded-xl border border-slate-200 dark:border-[#4A443B] bg-slate-50 dark:bg-[#26231F] p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-[#FAF6EC]">
                        ملفات الفيديو الموجودة على السيرفر
                      </h4>

                      <p className="mt-1 text-[11px] text-slate-500 dark:text-[#B8B0A0]">
                        اختر ملفًا موجودًا بالفعل؛ لن يتم رفعه أو نسخه مرة أخرى.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => void loadServerVideos(1, serverSearch)}
                      disabled={isLoadingServerVideos}
                      className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-100 dark:hover:bg-[#38332D] disabled:opacity-50"
                    >
                      <RefreshCw
                        size={14}
                        className={isLoadingServerVideos ? "animate-spin" : ""}
                      />
                      تحديث
                    </button>
                  </div>

                  {/* SEARCH */}

                  <div className="mb-3 flex gap-2">
                    <div className="relative min-w-0 flex-1">
                      <Search
                        size={16}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#B8B0A0]"
                      />

                      <input
                        value={serverSearch}
                        onChange={(e) => setServerSearch(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            setServerPage(1);
                            void loadServerVideos(1, serverSearch);
                          }
                        }}
                        placeholder="ابحث باسم الفيديو..."
                        className="h-10 w-full rounded-lg border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] pr-9 pl-3 text-xs outline-none focus:border-[#B86E00] dark:focus:border-[#B86E00]"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setServerPage(1);
                        void loadServerVideos(1, serverSearch);
                      }}
                      className="h-10 rounded-lg bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C]"
                    >
                      بحث
                    </button>
                  </div>

                  {serverVideosError && (
                    <div className="mb-3 rounded-lg border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-300">
                      {serverVideosError}
                    </div>
                  )}

                  {/* FILES */}

                  {isLoadingServerVideos ? (
                    <div className="flex min-h-32 items-center justify-center gap-2 text-xs text-slate-500 dark:text-[#B8B0A0]">
                      <RefreshCw size={16} className="animate-spin" />
                      جاري تحميل ملفات السيرفر...
                    </div>
                  ) : serverVideos.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-slate-300 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] py-10 text-center text-xs text-slate-500 dark:text-[#B8B0A0]">
                      لا توجد ملفات فيديو مطابقة.
                    </div>
                  ) : (
                    <div className="max-h-100 space-y-2 overflow-y-auto">
                      {serverVideos.map((file) => {
                        const isSelected =
                          selectedServerVideo?.relativePath === file.relativePath;

                        return (
                          <button
                            key={file.relativePath}
                            type="button"
                            onClick={() => chooseServerVideo(file)}
                            className={`flex w-full items-center justify-between gap-3 rounded-lg border p-3 text-right transition max-[600px]:items-start ${
                              isSelected
                                ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]"
                                : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]/50"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <FileVideo size={20} className="shrink-0 text-[#F7B83E] dark:text-[#F7B83E]" />

                              <span className="min-w-0">
                                <span className="block truncate text-xs font-semibold text-slate-800 dark:text-[#FAF6EC]">
                                  {file.name}
                                </span>

                                <span className="mt-1 block truncate text-[10px] text-slate-500 dark:text-[#B8B0A0]">
                                  {file.relativePath}
                                </span>

                                <span className="mt-1 block text-[10px] text-slate-400 dark:text-[#B8B0A0]">
                                  {formatFileSize(file.size)} ·{" "}
                                  {formatServerDate(file.modifiedAt)}
                                </span>
                              </span>
                            </span>

                            <span
                              className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-bold ${
                                isSelected
                                  ? "bg-[#F7B83E] text-[#2B2B2B]"
                                  : "bg-slate-100 dark:bg-[#38332D] text-slate-500 dark:text-[#B8B0A0]"
                              }`}
                            >
                              {isSelected ? "تم الاختيار" : "اختيار"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* PAGINATION */}

                  <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-[#B8B0A0]">
                    <span>إجمالي الملفات: {serverTotal}</span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={serverPage <= 1 || isLoadingServerVideos}
                        onClick={() =>
                          void loadServerVideos(serverPage - 1, serverSearch)
                        }
                        className="rounded-md border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 py-1.5 disabled:opacity-40"
                      >
                        السابق
                      </button>

                      <span>
                        {serverPage} / {serverTotalPages}
                      </span>

                      <button
                        type="button"
                        disabled={
                          serverPage >= serverTotalPages ||
                          isLoadingServerVideos
                        }
                        onClick={() =>
                          void loadServerVideos(serverPage + 1, serverSearch)
                        }
                        className="rounded-md border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 py-1.5 disabled:opacity-40"
                      >
                        التالي
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {!showServerBrowser && selectedServerVideo && (
                <button
                  type="button"
                  onClick={openServerBrowser}
                  className="w-full rounded-lg border border-dashed border-slate-300 dark:border-[#4A443B] bg-slate-50 dark:bg-[#26231F] py-3 text-xs font-semibold text-slate-600 dark:text-[#E6E0D3] hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
                >
                  تغيير ملف الفيديو من السيرفر
                </button>
              )}
            </div>
              )}
            </div>

            {isSeparateTranslation && (
              <div className="flex h-105 min-w-0 flex-col overflow-hidden rounded-xl border border-[#E6DCC6] bg-white dark:border-[#4A443B] dark:bg-[#26231F]">
                <div className="flex h-11 shrink-0 items-center justify-between border-b border-[#E6DCC6] px-4 dark:border-[#4A443B]">
                  <span className="text-xs font-semibold text-[#363636] dark:text-[#FAF6EC]">ملف الترجمة</span><span className="text-[10px] text-red-500">*</span>
                </div>
                <input ref={translationInputRef} type="file" accept=".srt,.vtt,.txt,.ass,.ssa" hidden onChange={handleTranslationSelect} />
                <div onDragOver={handleTranslationDragOver} onDragLeave={handleTranslationDragLeave} onDrop={handleTranslationDrop} className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#F8F7F3] p-3 dark:bg-[#171614] ${isTranslationDragging ? "ring-2 ring-inset ring-[#F7B83E]" : ""}`}>
                  {translationFile ? (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-[#E6DCC6] bg-[#FFFDF8] dark:border-[#4A443B] dark:bg-[#26231F]">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#38332D]"><Languages size={42} /></div>
                      <span className="max-w-[90%] truncate text-sm font-semibold text-[#363636] dark:text-[#FAF6EC]" title={translationFile.name}>{translationFile.name}</span>
                      <span className="text-xs text-[#8F887A] dark:text-[#B8B0A0]">{formatFileSize(translationFile.size)}</span>
                    </div>
                  ) : (
                    <button type="button" onClick={() => translationInputRef.current?.click()} className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-[#E6DCC6] bg-[#FFFDF8] text-center text-xs text-[#8F887A] transition hover:border-[#F7B83E] dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#B8B0A0]"><UploadCloud size={34} className="text-[#F7B83E]" /><span>اسحب ملف الترجمة هنا أو اختره من جهازك</span><span className="rounded-lg bg-[#FFF6E0] px-4 py-2 font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">Browse</span></button>
                  )}
                </div>
                <div className="flex h-19 shrink-0 items-center justify-between gap-3 border-t border-[#E6DCC6] bg-white px-4 dark:border-[#4A443B] dark:bg-[#2E2A25]">
                  <div className="flex min-w-0 items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#38332D]"><Languages size={20} /></div><div className="min-w-0"><p className="truncate text-xs font-semibold text-[#363636] dark:text-[#FAF6EC]">{translationFile?.name ?? "لم يتم اختيار ملف ترجمة"}</p><p className="mt-1 text-[10px] text-[#8F887A] dark:text-[#B8B0A0]">{translationFile ? formatFileSize(translationFile.size) : "SRT · VTT · TXT · ASS"}</p></div></div>
                  {translationFile ? <div className="flex shrink-0 items-center gap-2"><button type="button" onClick={() => translationInputRef.current?.click()} className="rounded-lg bg-[#FFF6E0] px-3 py-2 text-[11px] font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">تغيير</button><button type="button" onClick={handleRemoveTranslationFile} className="rounded-lg border border-red-200 p-2 text-red-500 dark:border-red-500/30" aria-label="حذف ملف الترجمة"><Trash2 size={15} /></button></div> : <button type="button" onClick={() => translationInputRef.current?.click()} className="shrink-0 rounded-lg bg-[#FFF6E0] px-3 py-2 text-[11px] font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">اختيار</button>}
                </div>
              </div>
            )}

            {thumbnailEnabled && (
              <div className="flex h-105 min-w-0 flex-col overflow-hidden rounded-xl border border-[#E6DCC6] bg-white dark:border-[#4A443B] dark:bg-[#26231F]">
                <div className="flex h-11 shrink-0 items-center justify-between border-b border-[#E6DCC6] px-4 dark:border-[#4A443B]"><span className="text-xs font-semibold text-[#363636] dark:text-[#FAF6EC]">Thumbnails</span><span className="text-[10px] text-red-500">*</span></div>
                <input ref={thumbnailInputRef} type="file" accept="image/png,image/jpeg,image/webp" onChange={handleThumbnailSelect} hidden />
                <div onDragOver={handleThumbnailDragOver} onDragLeave={handleThumbnailDragLeave} onDrop={handleThumbnailDrop} className={`relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#F8F7F3] p-3 dark:bg-[#171614] ${isThumbnailDragging ? "ring-2 ring-inset ring-[#F7B83E]" : ""}`}>
                  {thumbnailUrl ? <div className="flex h-full w-full items-center justify-center rounded-lg border border-dashed border-[#E6DCC6] bg-[#FFFDF8] p-2 dark:border-[#4A443B] dark:bg-[#26231F]"><img src={thumbnailUrl} alt="Thumbnails preview" className="h-full w-full rounded-md object-contain" /></div> : <button type="button" onClick={() => thumbnailInputRef.current?.click()} className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-[#E6DCC6] bg-[#FFFDF8] text-center text-xs text-[#8F887A] transition hover:border-[#F7B83E] dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#B8B0A0]"><ImagePlus size={36} className="text-[#F7B83E]" /><span>اسحب  Thumbnail هنا أو اخترها من جهازك</span><span className="rounded-lg bg-[#FFF6E0] px-4 py-2 font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">Browse</span></button>}
                </div>
                <div className="flex h-19 shrink-0 items-center justify-between gap-3 border-t border-[#E6DCC6] bg-white px-4 dark:border-[#4A443B] dark:bg-[#2E2A25]">
                  <div className="flex min-w-0 items-center gap-3"><div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#38332D]">
                    <ImagePlus size={20} /> </div><div className="min-w-0"><p className="truncate text-xs font-semibold text-[#363636] dark:text-[#FAF6EC]">{thumbnailFile?.name ?? "لم يتم اختيار صورة"}</p><p className="mt-1 text-[10px] text-[#8F887A] dark:text-[#B8B0A0]">{thumbnailFile ? formatFileSize(thumbnailFile.size) : "PNG · JPG · WEBP"}</p></div></div>
                  {thumbnailFile ? <div className="flex shrink-0 items-center gap-2"><button type="button" onClick={() => thumbnailInputRef.current?.click()} className="rounded-lg bg-[#FFF6E0] px-3 py-2 text-[11px] font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">تغيير</button><button type="button" onClick={handleRemoveThumbnail} className="rounded-lg border border-red-200 p-2 text-red-500 dark:border-red-500/30" aria-label="حذف Thumbnails"><Trash2 size={15} /></button></div> : <button type="button" onClick={() => thumbnailInputRef.current?.click()} className="shrink-0 rounded-lg bg-[#FFF6E0] px-3 py-2 text-[11px] font-semibold text-[#9A5B00] dark:bg-[#38332D] dark:text-[#F7B83E]">اختيار</button>}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        className={`
          relative mt-8 flex flex-col gap-4
          overflow-hidden rounded-3xl border
          p-5 shadow-sm transition duration-300
          hover:-translate-y-1 hover:shadow-lg
          sm:flex-row sm:items-center
          sm:justify-between sm:p-6
          ${
            darkMode
              ? "border-[#4A443B] bg-[#2E2A25] shadow-none hover:shadow-black/40"
              : "border-[#E6DCC6] bg-[linear-gradient(135deg,#FFF6E0_0%,#FFFDF8_100%)] hover:shadow-[#B86E00]/5"
          }
        `}
      >
        {/* Decorative Background */}
        <div
          className={`
            pointer-events-none absolute
            -bottom-12 -left-10
            h-40 w-40 rounded-full blur-2xl
            ${
              darkMode
                ? "bg-[#F7B83E]/6"
                : "bg-[#E8890C]/10"
            }
          `}
        />

        {/* Quote Content */}
        <div className="relative z-10 flex items-center gap-3">
          <div>
            <span
              className={`
                mb-5 grid h-10 w-10
                place-items-center rounded-xl shadow-sm
                ${
                  darkMode
                    ? "bg-[#E8890C]/15 text-[#F7B83E]"
                    : "bg-white/80 text-[#E8890C]"
                }
              `}
            >
              <Quote size={20} />
            </span>

            <blockquote
              className={`
                mt-2 text-base font-extrabold
                leading-7 sm:text-lg
                ${textHeading}
              `}
              aria-live="polite"
            >
              {isPhraseLoading
                ? "جاري تحميل رسالتك التحفيزية..."
                : motivationalPhrase ||
                  "«ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»"}
            </blockquote>
          </div>
        </div>
      </section>

      {/* ==================================================
          DUPLICATE VIDEOS MODAL
          ================================================== */}

      {duplicateModalOpen && (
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
            <header className={`flex items-center justify-between gap-3 border-b px-5 py-4 ${
              darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
            }`}>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                  <AlertTriangle size={21} />
                </span>
                <div>
                  <h2 id="duplicate-modal-title" className="text-sm font-bold">
                    تم العثور على بيانات مكررة
                  </h2>
                  <p className={`mt-1 text-[11px] ${
                    darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"
                  }`}>
                    راجع الفيديوهات السابقة قبل إكمال الإضافة.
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

            <div className="max-h-[calc(88vh-150px)] space-y-5 overflow-y-auto p-5">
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
                          <p className={`mt-1 text-[11px] ${
                            darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"
                          }`}>
                            اسم ال Event : {match.eventName || "—"}
                          </p>
                          <p className={`mt-1 text-[10px] ${darkMode ? "text-[#8F887A]" : "text-[#8F887A]"}`}>
                            {match.date
                              ? new Date(match.date).toLocaleDateString("ar-EG")
                              : "—"}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            window.open(
                              `/videos/edit/${match.videoCode}`,
                              "_blank",
                              "noopener,noreferrer"
                            )
                          }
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
                          <p className={`mt-1 text-[11px] ${
                            darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"
                          }`}>
                            اسم ال Event : {match.eventName || "—"}
                          </p>
                          <p className={`mt-1 text-[10px] text-[#8F887A]`}>
                            {match.date
                              ? new Date(match.date).toLocaleDateString("ar-EG")
                              : "—"}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            window.open(
                              `/videos/edit/${match.videoCode}`,
                              "_blank",
                              "noopener,noreferrer"
                            )
                          }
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

            <footer className={`flex flex-wrap items-center justify-end gap-2 border-t px-5 py-4 ${
              darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFFDF8]"
            }`}>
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
                onClick={() => void handleAddAnyway()}
                disabled={isSaving || isCheckingDuplicates}
                className="rounded-lg bg-[#F7B83E] px-4 py-2.5 text-xs font-bold text-[#2B2B2B] transition hover:bg-[#F0A81F] disabled:cursor-not-allowed disabled:opacity-60"
              >
                إضافة على أي حال
              </button>
            </footer>
          </section>
        </div>
      )}

      {/* ==================================================
          ADD ITEM MODAL
          ================================================== */}

      <AddItemModal
        isOpen={isAddModalOpen}
        title={getAddModalTitle()}
        value={newValue}
        onChange={setNewValue}
        onClose={closeAddModal}
        onSave={handleAddItem}
        loading={isAddingLookup}
      />
    </main>
  );
}

// ==================================================
// SECTION HEADER
// ==================================================

function SectionHeader({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-4 max-[600px]:px-4">
      <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7B83E]">
        {icon}
      </div>

      <div>
        <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
          {title}
        </h3>

        <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
          {description}
        </span>
      </div>
    </div>
  );
}




// ==================================================
// FORM GROUP
// ==================================================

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
            title="هذا الحقل مطلوب"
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

// ==================================================
// INPUT WRAPPER
// ==================================================

function InputWrapper({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="group relative w-full">
      <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#8F887A] transition-colors group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0] dark:group-focus-within:text-[#F7B83E]">
        {icon}
      </span>

      {children}
    </div>
  );
}

// ==================================================
// SELECT WRAPPER
// ==================================================

function SelectWrapper({
  icon,
  children,
  onAdd,
  disabled = false,
  isAdmin = false,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
  onAdd?: () => void;
  disabled?: boolean;
  isAdmin?: boolean;
}) {
  return (
    <div className="flex w-full items-center gap-2">
      <div className="group relative min-w-0 flex-1">
        <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#8F887A] transition-colors group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0] dark:group-focus-within:text-[#F7B83E]">
          {icon}
        </span>

        <span className="pointer-events-none absolute left-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#766F63] dark:text-[#B8B0A0]">
          <ChevronDown size={16} strokeWidth={2} />
        </span>

        {children}
      </div>

      {isAdmin && (
        <button
          type="button"
          title="إضافة"
          aria-label="إضافة"
          onClick={onAdd}
          disabled={disabled}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E6DCC6] bg-white text-[#766F63] transition-all duration-200 hover:border-[#F7B83E] hover:bg-[#FFF6E0] hover:text-[#F7B83E] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#B8B0A0] dark:hover:border-[#F7B83E] dark:hover:bg-[#26231F] dark:hover:text-[#F7B83E]"
        >
          <Plus size={18} strokeWidth={2} />
        </button>
      )}
    </div>
  );
}

// ==================================================
// SHARED FIELD STYLE
// ==================================================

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

// ==================================================
// SELECT STYLE
// ==================================================

const selectClass = `
  h-11
  w-full
  appearance-none
  rounded-lg
  border
  border-[#E6DCC6] dark:border-[#4A443B]
  bg-[#FFFFFF] dark:bg-[#26231F]
  pr-[42px]
  pl-[38px]
  text-xs
  font-medium
  text-[#363636] dark:text-[#FAF6EC]
  outline-none
  transition-colors duration-200
  cursor-pointer
  focus:border-[#B86E00] dark:focus:border-[#B86E00]
  focus:bg-white dark:focus:bg-[#26231F]
`;










// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import Link from "next/link";
// import { useAddVideo } from "@/app/hooks/useAddVideo";
// import { useSavedTheme } from "@/app/components/Layout/navbar";

// import {
//   RefreshCw,
//   Save,
//   UploadCloud,
//   Video,
//   Grid3X3,
//   Grid2X2,
//   Rows3,
//   Calendar,
//   Folder,
//   Building2,
//   Layers,
//   Languages,
//   Package,
//   CalendarDays,
//   Workflow,
//   ListOrdered,
//   Music2,
//   Share2,
//   Globe2,
//   Plus,
//   FileVideo,
//   HardDrive,
//   Trash2,
//   Search,
//   Image as ImageIcon,
//   ImagePlus,
//   ChevronDown,
//   Home,
//   ChevronLeft,
//   Quote,
//   User2Icon,
// } from "lucide-react";


// import SpeakersSelector from "../../ui/SpeakersSelector";
// import AddItemModal from "@/app/(archive)/videos/add/AddItemModal";
// import { countWords, formatFileSize, formatServerDate } from "@/app/helpers/videoHelper";
// import { getArabicDayName } from "@/app/helpers/getArabicDayName";
// import { useRef } from "react";


// // ==================================================
// // PAGE
// // ==================================================

// export default function AddVideoPage() {
//   const darkMode = useSavedTheme();
//   const nextInputRef = useRef<HTMLSelectElement>(null);

//   const {
//     // Authentication
//     isAdmin,
//     authLoading,
//     isAuthenticated,

//     // Refs
//     videoInputRef,
//     thumbnailInputRef,
//     dateInputRef,
//     translationInputRef,

//     // Video
//     videoSource,
//     videoFile,
//     videoUrl,
//     videoDuration,
//     isVideoDragging,
//     handleVideoSelect,
//     handleVideoDragOver,
//     handleVideoDragLeave,
//     handleVideoDrop,
//     handleRemoveVideo,

//     // Server videos
//     showServerBrowser,
//     serverVideos,
//     serverSearch,
//     setServerSearch,
//     serverPage,
//     setServerPage,
//     serverTotalPages,
//     serverTotal,
//     serverVideosError,
//     isLoadingServerVideos,
//     loadServerVideos,
//     openServerBrowser,
//     chooseServerVideo,
//     chooseDeviceSource,
//     selectedServerVideo,

//     // Thumbnail
//     thumbnailFile,
//     thumbnailUrl,
//     handleThumbnailSelect,
//     handleRemoveThumbnail,

//     // Basic information
//     date,
//     setDate,
//     openDatePicker,

//     // Social links
//     youtubeLink,
//     setYoutubeLink,
//     facebookLink,
//     setFacebookLink,
//     instagramLink,
//     setInstagramLink,

//     // Content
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
//     contentType,
//     setContentType,

//     // Lookup data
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

//     // Add mutations
//     addEvent,
//     isAddingEvent,

//     // Product
//     productType,
//     setProductType,
//     item,
//     setItem,
//     productName,
//     setProductName,
//     productSerial,
//     setProductSerial,

//     // Production
//     production1,
//     setProduction1,
//     production2,
//     setProduction2,
//     productionLine,
//     setProductionLine,
//     isLiturgiesServices,

//     // Sector / translation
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

//     // Event
//     eventType,
//     setEventType,
//     eventName,
//     setEventName,
//     eventNameText,
//     setEventNameText,
//     showEventSuggestions,
//     setShowEventSuggestions,
//     filteredEvents,

//     // Hymn / speakers / channel
//     hymnName,
//     setHymnName,
//     selectedSpeakerCode,
//     setSelectedSpeakerCode,
//     channelName,
//     setChannelName,

//     // Repeated
//     isRepeated,
//     setIsRepeated,

//     // Layout
//     formLayout,
//     changeFormLayout,

//     // Upload
//     uploadProgress,
//     uploadPhase,
//     isSaving,

//     // Error
//     error,

//     // Add Item Modal
//     isAddModalOpen,
//     newValue,
//     setNewValue,
//     openAddModal,
//     closeAddModal,
//     getAddModalTitle,
//     handleAddItem,
//     isAddingLookup,

//     // Actions
//     handleRefresh,
//     handleSave,

//     motivationalPhrase,
//     isPhraseLoading,
//     // phraseError,
//   } = useAddVideo();


//   const textHeading = darkMode ? "text-[#FAF6EC]" : "text-[#363636]";

//   const isSeparateTranslation =
//     translations.find(
//       (entry: any) => String(entry.Code) === String(translation)
//     )?.DescA?.trim().toLowerCase() === "separate";

//   // ==================================================
//   // AUTH
//   // ==================================================

//   if (authLoading) {
//     return (
//       <main
//         dir="rtl"
//         className={`flex min-h-[calc(100vh-74px)] items-center justify-center ${darkMode ? "bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`}
//       >
//         <div className="flex flex-col items-center gap-4">
//           <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 dark:border-[#4A443B] border-t-[#F7B83E] dark:border-t-[#F7B83E]" />
//           <p className="text-sm text-slate-500 dark:text-[#B8B0A0]">
//             جاري التحقق من الصلاحيات...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   if (!isAuthenticated) return null;

//   // ==================================================
//   // RENDER
//   // ==================================================

//   return (
//     <main
//       dir="rtl"
//       className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`}>
      

//       {/* ==================================================
//           PAGE HEADING
//           ================================================== */}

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
//             إضافة منتج
//           </span>
//         </nav>

//         <div className="flex items-center gap-2.5">
//           <button
//             type="button"
//             onClick={handleRefresh}
//             disabled={isSaving}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E] disabled:opacity-50"
//           >
//             <RefreshCw size={16} />
//             تحديث
//           </button>

//           <button
//             type="button"
//             onClick={handleSave}
//             disabled={isSaving}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {isSaving ? (
//               <RefreshCw size={16} className="animate-spin" />
//             ) : (
//               <Save size={16} />
//             )}
//             حفظ المنتج
//           </button>
//         </div>
//       </div>

//       {/* ==================================================
//           ERROR
//           ================================================== */}

//       {error && (
//         <div className="mb-5 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 px-4 py-3 text-xs leading-7 text-red-700 dark:text-red-300">
//           {error}
//         </div>
//       )}

//       {/* ==================================================
//           UPLOAD PROGRESS
//           ================================================== */}

//       {isSaving && (
//         <section className="mb-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] p-5 shadow-sm">
//           <div className="mb-3 flex items-center justify-between gap-3">
//             <div className="flex items-center gap-2">
//               {uploadPhase === "uploading" ? (
//                 <UploadCloud size={19} className="text-[#F7B83E] dark:text-[#F7B83E]" />
//               ) : (
//                 <RefreshCw size={19} className="animate-spin text-[#F7B83E] dark:text-[#F7B83E]" />
//               )}

//               <span className="text-sm font-semibold text-[#363636] dark:text-[#FAF6EC]">
//                 {videoSource === "server"
//                   ? "جاري إنشاء المسودة باستخدام ملف السيرفر..."
//                   : uploadPhase === "uploading"
//                     ? "جاري رفع الفيديو..."
//                     : "تم رفع الملف، جاري حفظ البيانات على السيرفر..."}
//               </span>
//             </div>

//             <span className="text-sm font-bold tabular-nums text-[#F7B83E] dark:text-[#F7B83E]">
//               {uploadProgress}%
//             </span>
//           </div>

//           <div
//             className="h-2.5 w-full overflow-hidden rounded-full bg-[#F0E8D6] dark:bg-[#38332D]"
//             role="progressbar"
//             aria-valuenow={uploadProgress}
//             aria-valuemin={0}
//             aria-valuemax={100}
//           >
//             <div
//               className="h-full rounded-full bg-[#F7B83E] dark:bg-[#F7B83E] transition-[width] duration-200 ease-out"
//               style={{ width: `${uploadProgress}%` }}
//             />
//           </div>

//           <div className="mt-3 flex justify-between text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//             <span>
//               {videoSource === "server"
//                 ? "لا يتم نقل الملف؛ يتم ربط المسودة بالملف الموجود على السيرفر"
//                 : uploadPhase === "uploading"
//                   ? "يتم نقل الملف إلى السيرفر"
//                   : "في انتظار استجابة السيرفر"}
//             </span>

//             {videoSource === "device" && videoFile && (
//               <span>{formatFileSize(videoFile.size)}</span>
//             )}

//             {videoSource === "server" && selectedServerVideo && (
//               <span>{formatFileSize(selectedServerVideo.size)}</span>
//             )}
//           </div>
//         </section>
//       )}

//       {/* ==================================================
//           VIDEO INFORMATION
//           ================================================== */}

//       <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <div className="flex items-center justify-between border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:px-4">
//           <div className="flex flex-1 items-center gap-3">
//             <div className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7B83E]">
//               <Video size={20} />
//             </div>

//             <div>
//               <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
//                 بيانات المنتج
//               </h3>

//               <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                 المعلومات الأساسية للمنتج
//               </span>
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
//                     onChange={(e) => {
//                       setDate(e.target.value);

//                       // Focus the next input after selecting a date
//                       requestAnimationFrame(() => {
//                         nextInputRef.current?.focus();
//                       });
//                     }}
//                     className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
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
//               >
//                 <select
//                   ref={nextInputRef}
//                   value={item}
//                   onChange={(e) => setItem(e.target.value)}
//                   className={selectClass}
//                   disabled={itemsIsLoading}
//                 >
//                   <option value="">
//                     {itemsIsLoading ? "جاري تحميل الأصناف..." : "اختر الصنف"}
//                   </option>

//                   {items.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={production1}
//                   onChange={(e) => {
//                     setProduction1(e.target.value);
//                     setProduction2("");
//                   }}
//                   className={selectClass}
//                   disabled={productEntitiesOneIsLoading}
//                 >
//                   <option value="">
//                     {productEntitiesOneIsLoading
//                       ? "جاري تحميل حركة الانتاج..."
//                       : "اختر حركة الانتاج"}
//                   </option>

//                   {productEntitiesOne.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//                 >
//                   <select
//                     value={production2}
//                     onChange={(e) => setProduction2(e.target.value)}
//                     className={selectClass}
//                     disabled={productEntitiesTwoIsLoading}
//                     required
//                   >
//                     <option value="">
//                       {productEntitiesTwoIsLoading
//                         ? "جاري تحميل جهة الانتاج..."
//                         : "اختر جهة الانتاج"}
//                     </option>

//                     {productEntitiesTwo.map((entry: any) => (
//                       <option key={entry.Code} value={entry.Code}>
//                         {entry.DescA}
//                       </option>
//                     ))}
//                   </select>
//                 </SelectWrapper>
//               </FormGroup>
//             )}

//             {/* <FormGroup label="جهة الانتاج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Building2 size={16} />}
//                 onAdd={() => openAddModal("production2")}
//               >
//                 <select
//                   value={production2}
//                   onChange={(e) => setProduction2(e.target.value)}
//                   className={selectClass}
//                   disabled={productEntitiesTwoIsLoading}
//                 >
//                   <option value="">
//                     {productEntitiesTwoIsLoading ? "جاري تحميل جهة الانتاج..." : "اختر جهة الانتاج"}
//                   </option>

//                   {productEntitiesTwo.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup> */}

//             {/* SECTOR */}

//             <FormGroup label="القطاع" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Layers size={16} />}
//                 onAdd={() => openAddModal("sector")}
//               >
//                 <select
//                   value={sector}
//                   onChange={(e) => setSector(e.target.value)}
//                   className={selectClass}
//                   disabled={sectorsIsLoading}
//                 >
//                   <option value="">
//                     {sectorsIsLoading ? "جاري تحميل القطاعات..." : "اختر القطاع"}
//                   </option>

//                   {sectors.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={translation}
//                   onChange={(e) => {
//                     const value = e.target.value;
//                     setTranslation(value);

//                     const selected = translations.find(
//                       (entry: any) => String(entry.Code) === String(value)
//                     );

//                     if (
//                       selected?.DescA?.trim().toLowerCase() !== "separate"
//                     ) {
//                       handleRemoveTranslationFile();
//                     }
//                   }}
//                   className={selectClass}
//                   disabled={translationsIsLoading}
//                 >
//                   <option value="">
//                     {translationsIsLoading
//                       ? "جاري تحميل الترجمات..."
//                       : "اختر ترجمة للمنتج"}
//                   </option>

//                   {translations.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* SEPARATE TRANSLATION FILE - A REGULAR GRID ITEM */}

//             {isSeparateTranslation && (
//               <FormGroup label="ملف الترجمة" required>
//                 <input
//                   ref={translationInputRef}
//                   type="file"
//                   accept=".srt,.vtt,.txt,.ass,.ssa"
//                   hidden
//                   onChange={handleTranslationSelect}
//                 />

//                 <div
//                   onDragOver={handleTranslationDragOver}
//                   onDragLeave={handleTranslationDragLeave}
//                   onDrop={handleTranslationDrop}
//                   className={`group relative flex h-11 w-full min-w-0 items-center rounded-lg border bg-white transition-colors dark:bg-[#26231F] ${
//                     isTranslationDragging
//                       ? "border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]"
//                       : "border-[#E6DCC6] dark:border-[#4A443B]"
//                   }`}
//                 >
//                   <UploadCloud
//                     size={16}
//                     className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8F887A] transition-colors group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0]"
//                   />

//                   {!translationFile ? (
//                     <button
//                       type="button"
//                       onClick={() => translationInputRef.current?.click()}
//                       className="flex h-full min-w-0 w-full items-center justify-between gap-2 rounded-lg py-0 pr-10.5 pl-3 text-right text-xs font-medium text-[#8F887A] transition hover:text-[#F7B83E] dark:text-[#B8B0A0] dark:hover:text-[#F7B83E]"
//                     >
//                       <span className="truncate">
//                         اسحب ملف الترجمة هنا أو اختره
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
//                         className="shrink-0 rounded-md px-2 py-1.5 text-[11px] font-semibold text-[#9A5B00] transition hover:bg-[#FFF6E0] dark:text-[#F7B83E] dark:hover:bg-[#38332D]"
//                       >
//                         تغيير
//                       </button>

//                       <button
//                         type="button"
//                         onClick={handleRemoveTranslationFile}
//                         className="shrink-0 rounded-md p-1.5 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-500/10"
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
//               >
//                 <select
//                   value={productType}
//                   onChange={(e) => setProductType(e.target.value)}
//                   className={selectClass}
//                   disabled={itemsTypeIsLoading}
//                 >
//                   <option value="">
//                     {itemsTypeIsLoading ? "جاري تحميل أنواع المنتجات..." : "اختر نوع المنتج"}
//                   </option>

//                   {itemsType.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={eventType}
//                   onChange={(e) => setEventType(e.target.value)}
//                   className={selectClass}
//                   disabled={eventTypesIsLoading}
//                 >
//                   <option value="">
//                     {eventTypesIsLoading ? "جاري تحميل أنواع ال Events ..." : "اختر نوع ال Event"}
//                   </option>

//                   {eventTypes.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={productionLine}
//                   onChange={(e) => setProductionLine(e.target.value)}
//                   className={selectClass}
//                   disabled={productionLinesIsLoading}
//                 >
//                   <option value="">
//                     {productionLinesIsLoading ? "جاري تحميل خطوط الانتاج..." : "اختر خط انتاج"}
//                   </option>

//                   {productionLines.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//                 />
//               </InputWrapper>
//             </FormGroup>

//             {/* PRODUCT SERIAL */}

//             <FormGroup label="تسلسل المنتج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<ListOrdered size={16} />}
//                 onAdd={() => openAddModal("productSerial")}
//               >
//                 <select
//                   value={productSerial}
//                   onChange={(e) => setProductSerial(e.target.value)}
//                   className={selectClass}
//                   disabled={itemsSerIsLoading}
//                 >
//                   <option value="">
//                     {itemsSerIsLoading ? "جاري تحميل التسلسل..." : "اختر تسلسل المنتج"}
//                   </option>

//                   {itemsSer.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* REPEATED + EVENT NAME */}

//             <div className="col-span-1 grid grid-cols-[0.65fr_1.35fr] items-end gap-5 max-[600px]:grid-cols-1">
//               <FormGroup label="حالة ال Event">
//                 <div className="flex h-11 w-full items-center justify-between rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFFFF] dark:bg-[#26231F] px-3">
//                   <span
//                     className={`text-xs font-medium transition-colors ${
//                       isRepeated ? "text-[#F7B83E] dark:text-[#F7B83E]" : "text-[#766F63] dark:text-[#B8B0A0]"
//                     }`}
//                   >
//                     {isRepeated ? "مكرر" : "غير مكرر"}
//                   </span>

//                   <label className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center">
//                     <input
//                       type="checkbox"
//                       checked={isRepeated}
//                       onChange={(e) => {
//                         setIsRepeated(e.target.checked);
//                         setEventName("");
//                         setEventNameText("");
//                       }}
//                       className="peer sr-only"
//                     />

//                     <span className="absolute inset-0 rounded-full bg-[#E6DCC6] transition-all duration-200 peer-checked:bg-[#F7B83E] dark:bg-[#F7B83E] peer-focus:ring-2 peer-focus:ring-[#B86E00]/20" />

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
//                       disabled={eventsIsLoading}
//                     >
//                       <option value="">
//                         {eventsIsLoading ? "جاري تحميل الأحداث..." : "اختر الحدث المكرر"}
//                       </option>

//                       {events.map((entry: any) => (
//                         <option key={entry.Code} value={entry.Code}>
//                           {entry.DescA}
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
//                       />
//                     </InputWrapper>

//                     {showEventSuggestions && eventNameText.trim() && (
//                       <div className="absolute right-0 left-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_10px_30px_rgba(15,23,42,0.10)]">
//                         {filteredEvents.length > 0 ? (
//                           <div className="max-h-55 overflow-y-auto py-1">
//                             {filteredEvents.map((entry: any) => (
//                               <button
//                                 key={entry.Code}
//                                 type="button"
//                                 onMouseDown={(e) => {
//                                   e.preventDefault();
//                                   setEventNameText(entry.DescA);
//                                   setEventName(String(entry.Code));
//                                   setShowEventSuggestions(false);
//                                 }}
//                                 className="flex w-full items-center gap-2 px-3 py-2.5 text-right text-xs text-[#4A4A4A] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
//                               >
//                                 <CalendarDays size={14} className="shrink-0 text-[#8F887A] dark:text-[#B8B0A0]" />
//                                 <span className="truncate">{entry.DescA}</span>
//                               </button>
//                             ))}
//                           </div>
//                         ) : (
//                           <div className="p-3">
//                             <div className="mb-2 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                               لا يوجد Event مطابق
//                             </div>

//                             <button
//                               type="button"
//                               disabled={isAddingEvent}
//                               onMouseDown={(e) => e.preventDefault()}
//                               onClick={async () => {
//                                 const value = eventNameText.trim();

//                                 if (!value || isAddingEvent) return;

//                                 try {
//                                   const result = await addEvent({
//                                     DescA: value,
//                                   }).unwrap();

//                                   const newCode =
//                                     result?.Code ?? result?.data?.Code;

//                                   if (newCode == null) {
//                                     return;
//                                   }

//                                   setEventNameText(value);
//                                   setEventName(String(newCode));
//                                   setShowEventSuggestions(false);

//                                   await refetchEvents();
//                                 } catch {
//                                   // RTK Query error can be handled with a toast if desired.
//                                 }
//                               }}
//                               className="flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-[#F7B83E] dark:bg-[#F7B83E] px-3 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-50"
//                             >
//                               <Plus size={15} />
//                               {isAddingEvent ? "جاري الإضافة..." : `إضافة "${eventNameText.trim()}"`}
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

//             <FormGroup label="اسم الترنيمة">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Music2 size={16} />}
//                 onAdd={() => openAddModal("song")}
//               >
//                 <select
//                   value={hymnName}
//                   onChange={(e) => setHymnName(e.target.value)}
//                   className={selectClass}
//                   disabled={songsIsLoading}
//                 >
//                   <option value="">
//                     {songsIsLoading ? "جاري تحميل الترانيم..." : "اختر ترنيمة"}
//                   </option>

//                   {songs.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* SPEAKERS */}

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

//             {/* <FormGroup label="اسم المتكلم">
//               <SpeakersSelector
//                 onAdd={() => openAddModal("speaker")}
//                 isAdmin={isAdmin}
//                 speakers={speakers}
//                 selectedCodes={selectedSpeakerCode}
//                 disabled={speakersIsLoading}
//                 loading={speakersIsLoading}
//                 onSelectedChange={setSelectedSpeakerCode}
//               />
//             </FormGroup> */}

//             {/* CONTENT TYPE */}

//             {isAdmin && (
//               <FormGroup label="نوع المحتوى">
//                 <SelectWrapper icon={<Layers size={16} />}>
//                   <select
//                     value={contentType}
//                     onChange={(e) => setContentType(e.target.value)}
//                     className={selectClass}
//                     disabled={contentTypesIsLoading}
//                   >
//                     <option value="">
//                       {contentTypesIsLoading ? "جاري تحميل أنواع المحتوى..." : "اختر نوع المحتوى"}
//                     </option>

//                     {contentTypes.map((entry: any) => (
//                       <option key={entry.Code} value={entry.Code}>
//                         {entry.DescA}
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
//                     disabled={channelsIsLoading}
//                   >
//                     <option value="">
//                       {channelsIsLoading ? "جاري تحميل القنوات..." : "اختر قناة"}
//                     </option>

//                     {channels.map((entry: any) => (
//                       <option key={entry.Code} value={entry.Code}>
//                         {entry.DescA}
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
//                       className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#F7B83E]/20 dark:border-[#F7B83E]/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-[#F7B83E] dark:text-[#F7B83E] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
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
//             {[
//               { label: "المحتوى 1", value: content1, setter: setContent1, icon: <Package size={16} /> },
//               { label: "المحتوى 2", value: content2, setter: setContent2, icon: <Package size={16} /> },
//               { label: "المحتوى 3", value: content3, setter: setContent3, icon: <Package size={16} /> },
//               { label: "المحتوى 4", value: content4, setter: setContent4, icon: <Package size={16} /> },
//               { label: " شخصية محورية ", value: content5, setter: setContent5, icon: <User2Icon size={16} /> },
//             ].map((field) => (
//               <FormGroup key={field.label} label={field.label}>
//                 <InputWrapper icon={field.icon}>
//                   <input
//                     type="text"
//                     value={field.value}
//                     onChange={(e) => {
//                       const value = e.target.value;

//                       if (countWords(value) <= 2) {
//                         field.setter(value);
//                       }
//                     }}
//                     placeholder={field.label}
//                     className={inputClass}
//                   />
//                 </InputWrapper>
//               </FormGroup>
//             ))}
//           </div>

//         </div>

//         <div className="p-6 max-[600px]:p-4">
//           <FormGroup label="ملاحظات">
//               <textarea
//                 value={remarks}
//                 onChange={(e) => setRemarks(e.target.value)}
//                 rows={4}
//                 maxLength={300}
//                 placeholder="أضف أي ملاحظات خاصة بالمنتج..."
//                 className="w-full resize-y rounded-lg border border-[#E6DCC6] bg-white px-3 py-3 text-xs font-medium text-[#363636] outline-none transition-colors placeholder:text-[#8F887A] focus:border-[#B86E00] dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC] dark:placeholder:text-[#B8B0A0]"
//               />
//               <span className="text-[10px] text-[#8F887A] dark:text-[#B8B0A0]">
//                 {remarks.length}/300
//               </span>
//             </FormGroup>
//         </div>
//       </section>

//       {/* ==================================================
//           VIDEO FILE
//           ================================================== */}

//       <section className="mb-5.5 mt-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <div className="flex min-h-19.5 items-center justify-between gap-3 border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:flex-col max-[600px]:items-start max-[600px]:px-4">
//           <div className="flex items-center gap-3">
//             <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
//               <FileVideo size={20} />
//             </div>

//             <div>
//               <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
//                 ملف الفيديو
//               </h3>

//               <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                 اختر ملف الفيديو المراد إضافته للأرشيف
//               </span>
//             </div>
//           </div>

//           <span className="text-xs text-[#766F63] dark:text-[#B8B0A0]">
//             {videoSource === "server"
//               ? selectedServerVideo?.name ?? "لم يتم اختيار فيديو من السيرفر"
//               : videoFile?.name ?? "لم يتم اختيار فيديو"}
//           </span>
//         </div>

//         <div className="p-6 max-[600px]:p-4">
//           <input
//             ref={videoInputRef}
//             type="file"
//             accept="video/mp4,video/webm,video/ogg,.mkv,.avi,.mov"
//             onChange={handleVideoSelect}
//             hidden
//           />

//           {/* SOURCE SELECTOR */}

//           <div className="mb-5 grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
//             <button
//               type="button"
//               onClick={chooseDeviceSource}
//               className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
//                 videoSource === "device"
//                   ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F0A81F] dark:text-[#F7B83E]"
//                   : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-50 dark:hover:bg-[#26231F]"
//               }`}
//             >
//               <UploadCloud size={18} />
//               اختيار من الجهاز
//             </button>

//             <button
//               type="button"
//               onClick={openServerBrowser}
//               className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
//                 videoSource === "server"
//                   ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F0A81F] dark:text-[#F7B83E]"
//                   : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-50 dark:hover:bg-[#26231F]"
//               }`}
//             >
//               <HardDrive size={18} />
//               اختيار من ملفات السيرفر
//             </button>
//           </div>

//           {/* DEVICE SOURCE */}

//           {videoSource === "device" ? (
//             <div
//               onDragOver={handleVideoDragOver}
//               onDragLeave={handleVideoDragLeave}
//               onDrop={handleVideoDrop}
//               className={`rounded-xl border-2 border-dashed p-3 transition-colors ${
//                 isVideoDragging
//                   ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]"
//                   : "border-transparent"
//               }`}
//             >
//               <p className="mb-3 text-center text-xs text-slate-500 dark:text-[#B8B0A0]">
//                 اسحب ملف الفيديو وأفلته هنا، أو اضغط لاختياره من جهازك
//               </p>

//               {!videoFile ? (
//                 <button
//                   type="button"
//                   onClick={() => videoInputRef.current?.click()}
//                   className="flex min-h-57.5 w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFDF8] dark:bg-[#26231F] px-5 text-center transition hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
//                 >
//                   <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7B83E]">
//                     <UploadCloud size={30} />
//                   </div>

//                   <h3 className="mb-1 text-sm font-bold text-[#4A4A4A] dark:text-[#E6E0D3]">
//                     لم يتم اختيار ملف فيديو
//                   </h3>

//                   <p className="text-xs text-[#766F63] dark:text-[#B8B0A0]">
//                     اضغط هنا لاختيار الفيديو من جهازك
//                   </p>

//                   <span className="mt-3 text-[11px] text-[#8F887A] dark:text-[#B8B0A0]">
//                     MP4 · WebM · MOV · AVI · MKV
//                   </span>
//                 </button>
//               ) : (
//                 <div className="overflow-hidden rounded-xl border border-[#E6DCC6] dark:border-[#4A443B] bg-[#0f172a]">
//                   <div className="flex min-h-62.5 items-center justify-center bg-black">
//                     <video
//                       src={videoUrl}
//                       controls
//                       className="max-h-125 w-full object-contain"
//                     />
//                   </div>

//                   <div className="flex items-center justify-between gap-4 bg-white dark:bg-[#2E2A25] p-4 max-[600px]:flex-col max-[600px]:items-stretch">
//                     <div className="flex min-w-0 items-center gap-3">
//                       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
//                         <FileVideo size={21} />
//                       </div>

//                       <div className="min-w-0">
//                         <div className="truncate text-sm font-semibold text-[#363636] dark:text-[#FAF6EC]">
//                           {videoFile.name}
//                         </div>

//                         <div className="mt-1 flex gap-4 text-[11px] text-[#8F887A] dark:text-[#B8B0A0]">
//                           <span>{formatFileSize(videoFile.size)}</span>
//                           {videoDuration && <span>{videoDuration}</span>}
//                         </div>
//                       </div>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={handleRemoveVideo}
//                       className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-500 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10"
//                     >
//                       <Trash2 size={15} />
//                       حذف الفيديو
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           ) : (
//             /* SERVER SOURCE */

//             <div className="space-y-4">
//               {selectedServerVideo && (
//                 <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 p-4 dark:bg-emerald-500/10 max-[600px]:flex-col max-[600px]:items-stretch">
//                   <div className="flex min-w-0 items-center gap-3">
//                     <HardDrive className="shrink-0 text-emerald-700 dark:text-emerald-300" size={22} />

//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-bold text-emerald-900 dark:text-emerald-300">
//                         {selectedServerVideo.name}
//                       </p>

//                       <p className="mt-1 break-all text-[11px] text-emerald-700 dark:text-emerald-300">
//                         {selectedServerVideo.relativePath}
//                       </p>

//                       <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-300">
//                         {formatFileSize(selectedServerVideo.size)} · آخر تعديل:{" "}
//                         {formatServerDate(selectedServerVideo.modifiedAt)}
//                       </p>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={handleRemoveVideo}
//                     className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
//                   >
//                     <Trash2 size={15} />
//                     إلغاء الاختيار
//                   </button>
//                 </div>
//               )}

//               {showServerBrowser && (
//                 <div className="rounded-xl border border-slate-200 dark:border-[#4A443B] bg-slate-50 dark:bg-[#26231F] p-4">
//                   <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
//                     <div>
//                       <h4 className="text-sm font-bold text-slate-800 dark:text-[#FAF6EC]">
//                         ملفات الفيديو الموجودة على السيرفر
//                       </h4>

//                       <p className="mt-1 text-[11px] text-slate-500 dark:text-[#B8B0A0]">
//                         اختر ملفًا موجودًا بالفعل؛ لن يتم رفعه أو نسخه مرة أخرى.
//                       </p>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => void loadServerVideos(1, serverSearch)}
//                       disabled={isLoadingServerVideos}
//                       className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-100 dark:hover:bg-[#38332D] disabled:opacity-50"
//                     >
//                       <RefreshCw
//                         size={14}
//                         className={isLoadingServerVideos ? "animate-spin" : ""}
//                       />
//                       تحديث
//                     </button>
//                   </div>

//                   {/* SEARCH */}

//                   <div className="mb-3 flex gap-2">
//                     <div className="relative min-w-0 flex-1">
//                       <Search
//                         size={16}
//                         className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#B8B0A0]"
//                       />

//                       <input
//                         value={serverSearch}
//                         onChange={(e) => setServerSearch(e.target.value)}
//                         onKeyDown={(e) => {
//                           if (e.key === "Enter") {
//                             setServerPage(1);
//                             void loadServerVideos(1, serverSearch);
//                           }
//                         }}
//                         placeholder="ابحث باسم الفيديو..."
//                         className="h-10 w-full rounded-lg border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] pr-9 pl-3 text-xs outline-none focus:border-[#B86E00] dark:focus:border-[#B86E00]"
//                       />
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => {
//                         setServerPage(1);
//                         void loadServerVideos(1, serverSearch);
//                       }}
//                       className="h-10 rounded-lg bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C]"
//                     >
//                       بحث
//                     </button>
//                   </div>

//                   {serverVideosError && (
//                     <div className="mb-3 rounded-lg border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-300">
//                       {serverVideosError}
//                     </div>
//                   )}

//                   {/* FILES */}

//                   {isLoadingServerVideos ? (
//                     <div className="flex min-h-32 items-center justify-center gap-2 text-xs text-slate-500 dark:text-[#B8B0A0]">
//                       <RefreshCw size={16} className="animate-spin" />
//                       جاري تحميل ملفات السيرفر...
//                     </div>
//                   ) : serverVideos.length === 0 ? (
//                     <div className="rounded-lg border border-dashed border-slate-300 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] py-10 text-center text-xs text-slate-500 dark:text-[#B8B0A0]">
//                       لا توجد ملفات فيديو مطابقة.
//                     </div>
//                   ) : (
//                     <div className="max-h-100 space-y-2 overflow-y-auto">
//                       {serverVideos.map((file) => {
//                         const isSelected =
//                           selectedServerVideo?.relativePath === file.relativePath;

//                         return (
//                           <button
//                             key={file.relativePath}
//                             type="button"
//                             onClick={() => chooseServerVideo(file)}
//                             className={`flex w-full items-center justify-between gap-3 rounded-lg border p-3 text-right transition max-[600px]:items-start ${
//                               isSelected
//                                 ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]"
//                                 : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]/50"
//                             }`}
//                           >
//                             <span className="flex min-w-0 items-center gap-3">
//                               <FileVideo size={20} className="shrink-0 text-[#F7B83E] dark:text-[#F7B83E]" />

//                               <span className="min-w-0">
//                                 <span className="block truncate text-xs font-semibold text-slate-800 dark:text-[#FAF6EC]">
//                                   {file.name}
//                                 </span>

//                                 <span className="mt-1 block truncate text-[10px] text-slate-500 dark:text-[#B8B0A0]">
//                                   {file.relativePath}
//                                 </span>

//                                 <span className="mt-1 block text-[10px] text-slate-400 dark:text-[#B8B0A0]">
//                                   {formatFileSize(file.size)} ·{" "}
//                                   {formatServerDate(file.modifiedAt)}
//                                 </span>
//                               </span>
//                             </span>

//                             <span
//                               className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-bold ${
//                                 isSelected
//                                   ? "bg-[#F7B83E] text-[#2B2B2B]"
//                                   : "bg-slate-100 dark:bg-[#38332D] text-slate-500 dark:text-[#B8B0A0]"
//                               }`}
//                             >
//                               {isSelected ? "تم الاختيار" : "اختيار"}
//                             </span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   )}

//                   {/* PAGINATION */}

//                   <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-[#B8B0A0]">
//                     <span>إجمالي الملفات: {serverTotal}</span>

//                     <div className="flex items-center gap-2">
//                       <button
//                         type="button"
//                         disabled={serverPage <= 1 || isLoadingServerVideos}
//                         onClick={() =>
//                           void loadServerVideos(serverPage - 1, serverSearch)
//                         }
//                         className="rounded-md border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 py-1.5 disabled:opacity-40"
//                       >
//                         السابق
//                       </button>

//                       <span>
//                         {serverPage} / {serverTotalPages}
//                       </span>

//                       <button
//                         type="button"
//                         disabled={
//                           serverPage >= serverTotalPages ||
//                           isLoadingServerVideos
//                         }
//                         onClick={() =>
//                           void loadServerVideos(serverPage + 1, serverSearch)
//                         }
//                         className="rounded-md border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 py-1.5 disabled:opacity-40"
//                       >
//                         التالي
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {!showServerBrowser && selectedServerVideo && (
//                 <button
//                   type="button"
//                   onClick={openServerBrowser}
//                   className="w-full rounded-lg border border-dashed border-slate-300 dark:border-[#4A443B] bg-slate-50 dark:bg-[#26231F] py-3 text-xs font-semibold text-slate-600 dark:text-[#E6E0D3] hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
//                 >
//                   تغيير ملف الفيديو من السيرفر
//                 </button>
//               )}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* ==================================================
//           THUMBNAIL
//           ================================================== */}

//       <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <SectionHeader
//           icon={<ImageIcon size={20} />}
//           title="صور تعريفية"
//           description="صورة تعريفية تظهر أثناء تصفح أرشيف الفيديوهات"
//         />

//         <div className="p-6 max-[600px]:p-4">
//           <input
//             ref={thumbnailInputRef}
//             type="file"
//             accept="image/png,image/jpeg,image/webp"
//             onChange={handleThumbnailSelect}
//             hidden
//           />

//           <div className="flex items-center gap-6 max-[600px]:flex-col max-[600px]:items-stretch">
//             <div className="flex h-45 w-70 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFDF8] dark:bg-[#26231F] max-[600px]:w-full">
//               {thumbnailUrl ? (
//                 // eslint-disable-next-line @next/next/no-img-element
//                 <img
//                   src={thumbnailUrl}
//                   alt="Video thumbnail"
//                   className="h-full w-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center gap-2 text-[#8F887A] dark:text-[#B8B0A0]">
//                   <ImagePlus size={30} />
//                   <span className="text-xs">لم يتم اختيار صورة</span>
//                 </div>
//               )}
//             </div>

//             <div className="flex flex-wrap gap-2">
//               <button
//                 type="button"
//                 onClick={() => thumbnailInputRef.current?.click()}
//                 className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
//               >
//                 <ImagePlus size={16} />
//                 اختيار صورة
//               </button>

//               {thumbnailFile && (
//                 <button
//                   type="button"
//                   onClick={handleRemoveThumbnail}
//                   className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-red-500 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10"
//                 >
//                   <Trash2 size={16} />
//                   حذف الصورة
//                 </button>
//               )}
//             </div>
//           </div>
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
//           ADD ITEM MODAL
//           ================================================== */}

//       <AddItemModal
//         isOpen={isAddModalOpen}
//         title={getAddModalTitle()}
//         value={newValue}
//         onChange={setNewValue}
//         onClose={closeAddModal}
//         onSave={handleAddItem}
//         loading={isAddingLookup}
//       />
//     </main>
//   );
// }

// // ==================================================
// // SECTION HEADER
// // ==================================================

// function SectionHeader({
//   icon,
//   title,
//   description,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   description: string;
// }) {
//   return (
//     <div className="flex items-center gap-3 border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-4 max-[600px]:px-4">
//       <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7B83E]">
//         {icon}
//       </div>

//       <div>
//         <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
//           {title}
//         </h3>

//         <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//           {description}
//         </span>
//       </div>
//     </div>
//   );
// }




// // ==================================================
// // FORM GROUP
// // ==================================================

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
//             title="هذا الحقل مطلوب"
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

// // ==================================================
// // INPUT WRAPPER
// // ==================================================

// function InputWrapper({
//   icon,
//   children,
// }: {
//   icon: React.ReactNode;
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="group relative w-full">
//       <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#8F887A] transition-colors group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0] dark:group-focus-within:text-[#F7B83E]">
//         {icon}
//       </span>

//       {children}
//     </div>
//   );
// }

// // ==================================================
// // SELECT WRAPPER
// // ==================================================

// function SelectWrapper({
//   icon,
//   children,
//   onAdd,
//   disabled = false,
//   isAdmin = false,
// }: {
//   icon: React.ReactNode;
//   children: React.ReactNode;
//   onAdd?: () => void;
//   disabled?: boolean;
//   isAdmin?: boolean;
// }) {
//   return (
//     <div className="flex w-full items-center gap-2">
//       <div className="group relative min-w-0 flex-1">
//         <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#8F887A] transition-colors group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0] dark:group-focus-within:text-[#F7B83E]">
//           {icon}
//         </span>

//         <span className="pointer-events-none absolute left-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#766F63] dark:text-[#B8B0A0]">
//           <ChevronDown size={16} strokeWidth={2} />
//         </span>

//         {children}
//       </div>

//       {isAdmin && (
//         <button
//           type="button"
//           title="إضافة"
//           aria-label="إضافة"
//           onClick={onAdd}
//           disabled={disabled}
//           className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E6DCC6] bg-white text-[#766F63] transition-all duration-200 hover:border-[#F7B83E] hover:bg-[#FFF6E0] hover:text-[#F7B83E] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#B8B0A0] dark:hover:border-[#F7B83E] dark:hover:bg-[#26231F] dark:hover:text-[#F7B83E]"
//         >
//           <Plus size={18} strokeWidth={2} />
//         </button>
//       )}
//     </div>
//   );
// }

// // ==================================================
// // SHARED FIELD STYLE
// // ==================================================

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

// // ==================================================
// // SELECT STYLE
// // ==================================================

// const selectClass = `
//   h-11
//   w-full
//   appearance-none
//   rounded-lg
//   border
//   border-[#E6DCC6] dark:border-[#4A443B]
//   bg-[#FFFFFF] dark:bg-[#26231F]
//   pr-[42px]
//   pl-[38px]
//   text-xs
//   font-medium
//   text-[#363636] dark:text-[#FAF6EC]
//   outline-none
//   transition-colors duration-200
//   cursor-pointer
//   focus:border-[#B86E00] dark:focus:border-[#B86E00]
//   focus:bg-white dark:focus:bg-[#26231F]
// `;















// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import Link from "next/link";
// import { useAddVideo } from "@/app/hooks/useAddVideo";
// import { useSavedTheme } from "@/app/components/Layout/navbar";

// import {
//   RefreshCw,
//   Save,
//   UploadCloud,
//   Video,
//   Grid3X3,
//   Grid2X2,
//   Rows3,
//   Calendar,
//   Folder,
//   Building2,
//   Layers,
//   Languages,
//   Package,
//   CalendarDays,
//   Workflow,
//   ListOrdered,
//   Music2,
//   Share2,
//   Globe2,
//   Plus,
//   FileVideo,
//   HardDrive,
//   Trash2,
//   Search,
//   Image as ImageIcon,
//   ImagePlus,
//   ChevronDown,
//   Home,
//   ChevronLeft,
//   Quote,
// } from "lucide-react";


// import SpeakersSelector from "../../ui/SpeakersSelector";
// import AddItemModal from "@/app/(archive)/videos/add/AddItemModal";
// import { countWords, formatFileSize, formatServerDate } from "@/app/helpers/videoHelper";
// import { getArabicDayName } from "@/app/helpers/getArabicDayName";
// import { useRef } from "react";


// // ==================================================
// // PAGE
// // ==================================================

// export default function AddVideoPage() {
//   const darkMode = useSavedTheme();
//   const nextInputRef = useRef<HTMLSelectElement>(null);

//   const {
//     // Authentication
//     isAdmin,
//     authLoading,
//     isAuthenticated,

//     // Refs
//     videoInputRef,
//     thumbnailInputRef,
//     dateInputRef,
//     translationInputRef,

//     // Video
//     videoSource,
//     videoFile,
//     videoUrl,
//     videoDuration,
//     isVideoDragging,
//     handleVideoSelect,
//     handleVideoDragOver,
//     handleVideoDragLeave,
//     handleVideoDrop,
//     handleRemoveVideo,

//     // Server videos
//     showServerBrowser,
//     serverVideos,
//     serverSearch,
//     setServerSearch,
//     serverPage,
//     setServerPage,
//     serverTotalPages,
//     serverTotal,
//     serverVideosError,
//     isLoadingServerVideos,
//     loadServerVideos,
//     openServerBrowser,
//     chooseServerVideo,
//     chooseDeviceSource,
//     selectedServerVideo,

//     // Thumbnail
//     thumbnailFile,
//     thumbnailUrl,
//     handleThumbnailSelect,
//     handleRemoveThumbnail,

//     // Basic information
//     date,
//     setDate,
//     openDatePicker,

//     // Social links
//     youtubeLink,
//     setYoutubeLink,
//     facebookLink,
//     setFacebookLink,
//     instagramLink,
//     setInstagramLink,

//     // Content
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
//     contentType,
//     setContentType,

//     // Lookup data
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

//     // Add mutations
//     addEvent,
//     isAddingEvent,

//     // Product
//     productType,
//     setProductType,
//     item,
//     setItem,
//     productName,
//     setProductName,
//     productSerial,
//     setProductSerial,

//     // Production
//     production1,
//     setProduction1,
//     production2,
//     setProduction2,
//     productionLine,
//     setProductionLine,
//     isLiturgiesServices,

//     // Sector / translation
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

//     // Event
//     eventType,
//     setEventType,
//     eventName,
//     setEventName,
//     eventNameText,
//     setEventNameText,
//     showEventSuggestions,
//     setShowEventSuggestions,
//     filteredEvents,

//     // Hymn / speakers / channel
//     hymnName,
//     setHymnName,
//     selectedSpeakerCode,
//     setSelectedSpeakerCode,
//     manualSpeakers,
//     setManualSpeakers,
//     channelName,
//     setChannelName,

//     // Repeated
//     isRepeated,
//     setIsRepeated,

//     // Layout
//     formLayout,
//     changeFormLayout,

//     // Upload
//     uploadProgress,
//     uploadPhase,
//     isSaving,

//     // Error
//     error,

//     // Add Item Modal
//     isAddModalOpen,
//     newValue,
//     setNewValue,
//     openAddModal,
//     closeAddModal,
//     getAddModalTitle,
//     handleAddItem,
//     isAddingLookup,

//     // Actions
//     handleRefresh,
//     handleSave,
//   } = useAddVideo();

//   const isSeparateTranslation =
//     translations.find(
//       (entry: any) => String(entry.Code) === String(translation)
//     )?.DescA?.trim().toLowerCase() === "separate";

//   // ==================================================
//   // AUTH
//   // ==================================================

//   if (authLoading) {
//     return (
//       <main
//         dir="rtl"
//         className={`flex min-h-[calc(100vh-74px)] items-center justify-center ${darkMode ? "bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`}
//       >
//         <div className="flex flex-col items-center gap-4">
//           <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 dark:border-[#4A443B] border-t-[#F7B83E] dark:border-t-[#F7B83E]" />
//           <p className="text-sm text-slate-500 dark:text-[#B8B0A0]">
//             جاري التحقق من الصلاحيات...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   if (!isAuthenticated) return null;

//   // ==================================================
//   // RENDER
//   // ==================================================

//   return (
//     <main
//       dir="rtl"
//       className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`}>
      

//       {/* ==================================================
//           PAGE HEADING
//           ================================================== */}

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
//             إضافة منتج
//           </span>
//         </nav>

//         <div className="flex items-center gap-2.5">
//           <button
//             type="button"
//             onClick={handleRefresh}
//             disabled={isSaving}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E] disabled:opacity-50"
//           >
//             <RefreshCw size={16} />
//             تحديث
//           </button>

//           <button
//             type="button"
//             onClick={handleSave}
//             disabled={isSaving}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {isSaving ? (
//               <RefreshCw size={16} className="animate-spin" />
//             ) : (
//               <Save size={16} />
//             )}
//             حفظ المنتج
//           </button>
//         </div>
//       </div>

//       {/* ==================================================
//           ERROR
//           ================================================== */}

//       {error && (
//         <div className="mb-5 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 px-4 py-3 text-xs leading-7 text-red-700 dark:text-red-300">
//           {error}
//         </div>
//       )}

//       {/* ==================================================
//           UPLOAD PROGRESS
//           ================================================== */}

//       {isSaving && (
//         <section className="mb-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] p-5 shadow-sm">
//           <div className="mb-3 flex items-center justify-between gap-3">
//             <div className="flex items-center gap-2">
//               {uploadPhase === "uploading" ? (
//                 <UploadCloud size={19} className="text-[#F7B83E] dark:text-[#F7B83E]" />
//               ) : (
//                 <RefreshCw size={19} className="animate-spin text-[#F7B83E] dark:text-[#F7B83E]" />
//               )}

//               <span className="text-sm font-semibold text-[#363636] dark:text-[#FAF6EC]">
//                 {videoSource === "server"
//                   ? "جاري إنشاء المسودة باستخدام ملف السيرفر..."
//                   : uploadPhase === "uploading"
//                     ? "جاري رفع الفيديو..."
//                     : "تم رفع الملف، جاري حفظ البيانات على السيرفر..."}
//               </span>
//             </div>

//             <span className="text-sm font-bold tabular-nums text-[#F7B83E] dark:text-[#F7B83E]">
//               {uploadProgress}%
//             </span>
//           </div>

//           <div
//             className="h-2.5 w-full overflow-hidden rounded-full bg-[#F0E8D6] dark:bg-[#38332D]"
//             role="progressbar"
//             aria-valuenow={uploadProgress}
//             aria-valuemin={0}
//             aria-valuemax={100}
//           >
//             <div
//               className="h-full rounded-full bg-[#F7B83E] dark:bg-[#F7B83E] transition-[width] duration-200 ease-out"
//               style={{ width: `${uploadProgress}%` }}
//             />
//           </div>

//           <div className="mt-3 flex justify-between text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//             <span>
//               {videoSource === "server"
//                 ? "لا يتم نقل الملف؛ يتم ربط المسودة بالملف الموجود على السيرفر"
//                 : uploadPhase === "uploading"
//                   ? "يتم نقل الملف إلى السيرفر"
//                   : "في انتظار استجابة السيرفر"}
//             </span>

//             {videoSource === "device" && videoFile && (
//               <span>{formatFileSize(videoFile.size)}</span>
//             )}

//             {videoSource === "server" && selectedServerVideo && (
//               <span>{formatFileSize(selectedServerVideo.size)}</span>
//             )}
//           </div>
//         </section>
//       )}

//       {/* ==================================================
//           VIDEO INFORMATION
//           ================================================== */}

//       <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <div className="flex items-center justify-between border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:px-4">
//           <div className="flex flex-1 items-center gap-3">
//             <div className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7B83E]">
//               <Video size={20} />
//             </div>

//             <div>
//               <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
//                 بيانات المنتج
//               </h3>

//               <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                 المعلومات الأساسية للمنتج
//               </span>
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
//                     onChange={(e) => {
//                       setDate(e.target.value);

//                       // Focus the next input after selecting a date
//                       requestAnimationFrame(() => {
//                         nextInputRef.current?.focus();
//                       });
//                     }}
//                     className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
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
//               >
//                 <select
//                   ref={nextInputRef}
//                   value={item}
//                   onChange={(e) => setItem(e.target.value)}
//                   className={selectClass}
//                   disabled={itemsIsLoading}
//                 >
//                   <option value="">
//                     {itemsIsLoading ? "جاري تحميل الأصناف..." : "اختر الصنف"}
//                   </option>

//                   {items.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={production1}
//                   onChange={(e) => {
//                     setProduction1(e.target.value);
//                     setProduction2("");
//                   }}
//                   className={selectClass}
//                   disabled={productEntitiesOneIsLoading}
//                 >
//                   <option value="">
//                     {productEntitiesOneIsLoading
//                       ? "جاري تحميل حركة الانتاج..."
//                       : "اختر حركة الانتاج"}
//                   </option>

//                   {productEntitiesOne.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//                 >
//                   <select
//                     value={production2}
//                     onChange={(e) => setProduction2(e.target.value)}
//                     className={selectClass}
//                     disabled={productEntitiesTwoIsLoading}
//                     required
//                   >
//                     <option value="">
//                       {productEntitiesTwoIsLoading
//                         ? "جاري تحميل جهة الانتاج..."
//                         : "اختر جهة الانتاج"}
//                     </option>

//                     {productEntitiesTwo.map((entry: any) => (
//                       <option key={entry.Code} value={entry.Code}>
//                         {entry.DescA}
//                       </option>
//                     ))}
//                   </select>
//                 </SelectWrapper>
//               </FormGroup>
//             )}

//             {/* <FormGroup label="جهة الانتاج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Building2 size={16} />}
//                 onAdd={() => openAddModal("production2")}
//               >
//                 <select
//                   value={production2}
//                   onChange={(e) => setProduction2(e.target.value)}
//                   className={selectClass}
//                   disabled={productEntitiesTwoIsLoading}
//                 >
//                   <option value="">
//                     {productEntitiesTwoIsLoading ? "جاري تحميل جهة الانتاج..." : "اختر جهة الانتاج"}
//                   </option>

//                   {productEntitiesTwo.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup> */}

//             {/* SECTOR */}

//             <FormGroup label="القطاع" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Layers size={16} />}
//                 onAdd={() => openAddModal("sector")}
//               >
//                 <select
//                   value={sector}
//                   onChange={(e) => setSector(e.target.value)}
//                   className={selectClass}
//                   disabled={sectorsIsLoading}
//                 >
//                   <option value="">
//                     {sectorsIsLoading ? "جاري تحميل القطاعات..." : "اختر القطاع"}
//                   </option>

//                   {sectors.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={translation}
//                   onChange={(e) => {
//                     const value = e.target.value;
//                     setTranslation(value);

//                     const selected = translations.find(
//                       (entry: any) => String(entry.Code) === String(value)
//                     );

//                     if (
//                       selected?.DescA?.trim().toLowerCase() !== "separate"
//                     ) {
//                       handleRemoveTranslationFile();
//                     }
//                   }}
//                   className={selectClass}
//                   disabled={translationsIsLoading}
//                 >
//                   <option value="">
//                     {translationsIsLoading
//                       ? "جاري تحميل الترجمات..."
//                       : "اختر ترجمة للمنتج"}
//                   </option>

//                   {translations.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* SEPARATE TRANSLATION FILE - A REGULAR GRID ITEM */}

//             {isSeparateTranslation && (
//               <FormGroup label="ملف الترجمة" required>
//                 <input
//                   ref={translationInputRef}
//                   type="file"
//                   accept=".srt,.vtt,.txt,.ass,.ssa"
//                   hidden
//                   onChange={handleTranslationSelect}
//                 />

//                 <div
//                   onDragOver={handleTranslationDragOver}
//                   onDragLeave={handleTranslationDragLeave}
//                   onDrop={handleTranslationDrop}
//                   className={`group relative flex h-11 w-full min-w-0 items-center rounded-lg border bg-white transition-colors dark:bg-[#26231F] ${
//                     isTranslationDragging
//                       ? "border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]"
//                       : "border-[#E6DCC6] dark:border-[#4A443B]"
//                   }`}
//                 >
//                   <UploadCloud
//                     size={16}
//                     className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8F887A] transition-colors group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0]"
//                   />

//                   {!translationFile ? (
//                     <button
//                       type="button"
//                       onClick={() => translationInputRef.current?.click()}
//                       className="flex h-full min-w-0 w-full items-center justify-between gap-2 rounded-lg py-0 pr-10.5 pl-3 text-right text-xs font-medium text-[#8F887A] transition hover:text-[#F7B83E] dark:text-[#B8B0A0] dark:hover:text-[#F7B83E]"
//                     >
//                       <span className="truncate">
//                         اسحب ملف الترجمة هنا أو اختره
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
//                         className="shrink-0 rounded-md px-2 py-1.5 text-[11px] font-semibold text-[#9A5B00] transition hover:bg-[#FFF6E0] dark:text-[#F7B83E] dark:hover:bg-[#38332D]"
//                       >
//                         تغيير
//                       </button>

//                       <button
//                         type="button"
//                         onClick={handleRemoveTranslationFile}
//                         className="shrink-0 rounded-md p-1.5 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-500/10"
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
//               >
//                 <select
//                   value={productType}
//                   onChange={(e) => setProductType(e.target.value)}
//                   className={selectClass}
//                   disabled={itemsTypeIsLoading}
//                 >
//                   <option value="">
//                     {itemsTypeIsLoading ? "جاري تحميل أنواع المنتجات..." : "اختر نوع المنتج"}
//                   </option>

//                   {itemsType.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={eventType}
//                   onChange={(e) => setEventType(e.target.value)}
//                   className={selectClass}
//                   disabled={eventTypesIsLoading}
//                 >
//                   <option value="">
//                     {eventTypesIsLoading ? "جاري تحميل أنواع ال Events ..." : "اختر نوع ال Event"}
//                   </option>

//                   {eventTypes.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={productionLine}
//                   onChange={(e) => setProductionLine(e.target.value)}
//                   className={selectClass}
//                   disabled={productionLinesIsLoading}
//                 >
//                   <option value="">
//                     {productionLinesIsLoading ? "جاري تحميل خطوط الانتاج..." : "اختر خط انتاج"}
//                   </option>

//                   {productionLines.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//                 />
//               </InputWrapper>
//             </FormGroup>

//             {/* PRODUCT SERIAL */}

//             <FormGroup label="تسلسل المنتج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<ListOrdered size={16} />}
//                 onAdd={() => openAddModal("productSerial")}
//               >
//                 <select
//                   value={productSerial}
//                   onChange={(e) => setProductSerial(e.target.value)}
//                   className={selectClass}
//                   disabled={itemsSerIsLoading}
//                 >
//                   <option value="">
//                     {itemsSerIsLoading ? "جاري تحميل التسلسل..." : "اختر تسلسل المنتج"}
//                   </option>

//                   {itemsSer.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* REPEATED + EVENT NAME */}

//             <div className="col-span-1 grid grid-cols-[0.65fr_1.35fr] items-end gap-5 max-[600px]:grid-cols-1">
//               <FormGroup label="حالة ال Event">
//                 <div className="flex h-11 w-full items-center justify-between rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFFFF] dark:bg-[#26231F] px-3">
//                   <span
//                     className={`text-xs font-medium transition-colors ${
//                       isRepeated ? "text-[#F7B83E] dark:text-[#F7B83E]" : "text-[#766F63] dark:text-[#B8B0A0]"
//                     }`}
//                   >
//                     {isRepeated ? "مكرر" : "غير مكرر"}
//                   </span>

//                   <label className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center">
//                     <input
//                       type="checkbox"
//                       checked={isRepeated}
//                       onChange={(e) => {
//                         setIsRepeated(e.target.checked);
//                         setEventName("");
//                         setEventNameText("");
//                       }}
//                       className="peer sr-only"
//                     />

//                     <span className="absolute inset-0 rounded-full bg-[#E6DCC6] transition-all duration-200 peer-checked:bg-[#F7B83E] dark:bg-[#F7B83E] peer-focus:ring-2 peer-focus:ring-[#B86E00]/20" />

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
//                       disabled={eventsIsLoading}
//                     >
//                       <option value="">
//                         {eventsIsLoading ? "جاري تحميل الأحداث..." : "اختر الحدث المكرر"}
//                       </option>

//                       {events.map((entry: any) => (
//                         <option key={entry.Code} value={entry.Code}>
//                           {entry.DescA}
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
//                       />
//                     </InputWrapper>

//                     {showEventSuggestions && eventNameText.trim() && (
//                       <div className="absolute right-0 left-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_10px_30px_rgba(15,23,42,0.10)]">
//                         {filteredEvents.length > 0 ? (
//                           <div className="max-h-55 overflow-y-auto py-1">
//                             {filteredEvents.map((entry: any) => (
//                               <button
//                                 key={entry.Code}
//                                 type="button"
//                                 onMouseDown={(e) => {
//                                   e.preventDefault();
//                                   setEventNameText(entry.DescA);
//                                   setEventName(String(entry.Code));
//                                   setShowEventSuggestions(false);
//                                 }}
//                                 className="flex w-full items-center gap-2 px-3 py-2.5 text-right text-xs text-[#4A4A4A] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
//                               >
//                                 <CalendarDays size={14} className="shrink-0 text-[#8F887A] dark:text-[#B8B0A0]" />
//                                 <span className="truncate">{entry.DescA}</span>
//                               </button>
//                             ))}
//                           </div>
//                         ) : (
//                           <div className="p-3">
//                             <div className="mb-2 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                               لا يوجد Event مطابق
//                             </div>

//                             <button
//                               type="button"
//                               disabled={isAddingEvent}
//                               onMouseDown={(e) => e.preventDefault()}
//                               onClick={async () => {
//                                 const value = eventNameText.trim();

//                                 if (!value || isAddingEvent) return;

//                                 try {
//                                   const result = await addEvent({
//                                     DescA: value,
//                                   }).unwrap();

//                                   const newCode =
//                                     result?.Code ?? result?.data?.Code;

//                                   if (newCode == null) {
//                                     return;
//                                   }

//                                   setEventNameText(value);
//                                   setEventName(String(newCode));
//                                   setShowEventSuggestions(false);

//                                   await refetchEvents();
//                                 } catch {
//                                   // RTK Query error can be handled with a toast if desired.
//                                 }
//                               }}
//                               className="flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-[#F7B83E] dark:bg-[#F7B83E] px-3 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-50"
//                             >
//                               <Plus size={15} />
//                               {isAddingEvent ? "جاري الإضافة..." : `إضافة "${eventNameText.trim()}"`}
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

//             <FormGroup label="اسم الترنيمة">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Music2 size={16} />}
//                 onAdd={() => openAddModal("song")}
//               >
//                 <select
//                   value={hymnName}
//                   onChange={(e) => setHymnName(e.target.value)}
//                   className={selectClass}
//                   disabled={songsIsLoading}
//                 >
//                   <option value="">
//                     {songsIsLoading ? "جاري تحميل الترانيم..." : "اختر ترنيمة"}
//                   </option>

//                   {songs.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* SPEAKERS */}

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

//             {/* <FormGroup label="اسم المتكلم">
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
//             </FormGroup> */}

//             {/* CONTENT TYPE */}

//             {isAdmin && (
//               <FormGroup label="نوع المحتوى">
//                 <SelectWrapper icon={<Layers size={16} />}>
//                   <select
//                     value={contentType}
//                     onChange={(e) => setContentType(e.target.value)}
//                     className={selectClass}
//                     disabled={contentTypesIsLoading}
//                   >
//                     <option value="">
//                       {contentTypesIsLoading ? "جاري تحميل أنواع المحتوى..." : "اختر نوع المحتوى"}
//                     </option>

//                     {contentTypes.map((entry: any) => (
//                       <option key={entry.Code} value={entry.Code}>
//                         {entry.DescA}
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
//                     disabled={channelsIsLoading}
//                   >
//                     <option value="">
//                       {channelsIsLoading ? "جاري تحميل القنوات..." : "اختر قناة"}
//                     </option>

//                     {channels.map((entry: any) => (
//                       <option key={entry.Code} value={entry.Code}>
//                         {entry.DescA}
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
//                       className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#F7B83E]/20 dark:border-[#F7B83E]/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-[#F7B83E] dark:text-[#F7B83E] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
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
//             {[
//               { label: "المحتوى 1", value: content1, setter: setContent1 },
//               { label: "المحتوى 2", value: content2, setter: setContent2 },
//               { label: "المحتوى 3", value: content3, setter: setContent3 },
//               { label: "المحتوى 4", value: content4, setter: setContent4 },
//               { label: " شخصية محورية ", value: content5, setter: setContent5 },
//             ].map((field) => (
//               <FormGroup key={field.label} label={field.label}>
//                 <InputWrapper icon={<Package size={16} />}>
//                   <input
//                     type="text"
//                     value={field.value}
//                     onChange={(e) => {
//                       const value = e.target.value;

//                       if (countWords(value) <= 2) {
//                         field.setter(value);
//                       }
//                     }}
//                     placeholder={field.label}
//                     className={inputClass}
//                   />
//                 </InputWrapper>
//               </FormGroup>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ==================================================
//           VIDEO FILE
//           ================================================== */}

//       <section className="mb-5.5 mt-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <div className="flex min-h-19.5 items-center justify-between gap-3 border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:flex-col max-[600px]:items-start max-[600px]:px-4">
//           <div className="flex items-center gap-3">
//             <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
//               <FileVideo size={20} />
//             </div>

//             <div>
//               <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
//                 ملف الفيديو
//               </h3>

//               <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                 اختر ملف الفيديو المراد إضافته للأرشيف
//               </span>
//             </div>
//           </div>

//           <span className="text-xs text-[#766F63] dark:text-[#B8B0A0]">
//             {videoSource === "server"
//               ? selectedServerVideo?.name ?? "لم يتم اختيار فيديو من السيرفر"
//               : videoFile?.name ?? "لم يتم اختيار فيديو"}
//           </span>
//         </div>

//         <div className="p-6 max-[600px]:p-4">
//           <input
//             ref={videoInputRef}
//             type="file"
//             accept="video/mp4,video/webm,video/ogg,.mkv,.avi,.mov"
//             onChange={handleVideoSelect}
//             hidden
//           />

//           {/* SOURCE SELECTOR */}

//           <div className="mb-5 grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
//             <button
//               type="button"
//               onClick={chooseDeviceSource}
//               className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
//                 videoSource === "device"
//                   ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F0A81F] dark:text-[#F7B83E]"
//                   : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-50 dark:hover:bg-[#26231F]"
//               }`}
//             >
//               <UploadCloud size={18} />
//               اختيار من الجهاز
//             </button>

//             <button
//               type="button"
//               onClick={openServerBrowser}
//               className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
//                 videoSource === "server"
//                   ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F0A81F] dark:text-[#F7B83E]"
//                   : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-50 dark:hover:bg-[#26231F]"
//               }`}
//             >
//               <HardDrive size={18} />
//               اختيار من ملفات السيرفر
//             </button>
//           </div>

//           {/* DEVICE SOURCE */}

//           {videoSource === "device" ? (
//             <div
//               onDragOver={handleVideoDragOver}
//               onDragLeave={handleVideoDragLeave}
//               onDrop={handleVideoDrop}
//               className={`rounded-xl border-2 border-dashed p-3 transition-colors ${
//                 isVideoDragging
//                   ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]"
//                   : "border-transparent"
//               }`}
//             >
//               <p className="mb-3 text-center text-xs text-slate-500 dark:text-[#B8B0A0]">
//                 اسحب ملف الفيديو وأفلته هنا، أو اضغط لاختياره من جهازك
//               </p>

//               {!videoFile ? (
//                 <button
//                   type="button"
//                   onClick={() => videoInputRef.current?.click()}
//                   className="flex min-h-57.5 w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFDF8] dark:bg-[#26231F] px-5 text-center transition hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
//                 >
//                   <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7B83E]">
//                     <UploadCloud size={30} />
//                   </div>

//                   <h3 className="mb-1 text-sm font-bold text-[#4A4A4A] dark:text-[#E6E0D3]">
//                     لم يتم اختيار ملف فيديو
//                   </h3>

//                   <p className="text-xs text-[#766F63] dark:text-[#B8B0A0]">
//                     اضغط هنا لاختيار الفيديو من جهازك
//                   </p>

//                   <span className="mt-3 text-[11px] text-[#8F887A] dark:text-[#B8B0A0]">
//                     MP4 · WebM · MOV · AVI · MKV
//                   </span>
//                 </button>
//               ) : (
//                 <div className="overflow-hidden rounded-xl border border-[#E6DCC6] dark:border-[#4A443B] bg-[#0f172a]">
//                   <div className="flex min-h-62.5 items-center justify-center bg-black">
//                     <video
//                       src={videoUrl}
//                       controls
//                       className="max-h-125 w-full object-contain"
//                     />
//                   </div>

//                   <div className="flex items-center justify-between gap-4 bg-white dark:bg-[#2E2A25] p-4 max-[600px]:flex-col max-[600px]:items-stretch">
//                     <div className="flex min-w-0 items-center gap-3">
//                       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
//                         <FileVideo size={21} />
//                       </div>

//                       <div className="min-w-0">
//                         <div className="truncate text-sm font-semibold text-[#363636] dark:text-[#FAF6EC]">
//                           {videoFile.name}
//                         </div>

//                         <div className="mt-1 flex gap-4 text-[11px] text-[#8F887A] dark:text-[#B8B0A0]">
//                           <span>{formatFileSize(videoFile.size)}</span>
//                           {videoDuration && <span>{videoDuration}</span>}
//                         </div>
//                       </div>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={handleRemoveVideo}
//                       className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-500 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10"
//                     >
//                       <Trash2 size={15} />
//                       حذف الفيديو
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           ) : (
//             /* SERVER SOURCE */

//             <div className="space-y-4">
//               {selectedServerVideo && (
//                 <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 p-4 dark:bg-emerald-500/10 max-[600px]:flex-col max-[600px]:items-stretch">
//                   <div className="flex min-w-0 items-center gap-3">
//                     <HardDrive className="shrink-0 text-emerald-700 dark:text-emerald-300" size={22} />

//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-bold text-emerald-900 dark:text-emerald-300">
//                         {selectedServerVideo.name}
//                       </p>

//                       <p className="mt-1 break-all text-[11px] text-emerald-700 dark:text-emerald-300">
//                         {selectedServerVideo.relativePath}
//                       </p>

//                       <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-300">
//                         {formatFileSize(selectedServerVideo.size)} · آخر تعديل:{" "}
//                         {formatServerDate(selectedServerVideo.modifiedAt)}
//                       </p>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={handleRemoveVideo}
//                     className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
//                   >
//                     <Trash2 size={15} />
//                     إلغاء الاختيار
//                   </button>
//                 </div>
//               )}

//               {showServerBrowser && (
//                 <div className="rounded-xl border border-slate-200 dark:border-[#4A443B] bg-slate-50 dark:bg-[#26231F] p-4">
//                   <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
//                     <div>
//                       <h4 className="text-sm font-bold text-slate-800 dark:text-[#FAF6EC]">
//                         ملفات الفيديو الموجودة على السيرفر
//                       </h4>

//                       <p className="mt-1 text-[11px] text-slate-500 dark:text-[#B8B0A0]">
//                         اختر ملفًا موجودًا بالفعل؛ لن يتم رفعه أو نسخه مرة أخرى.
//                       </p>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => void loadServerVideos(1, serverSearch)}
//                       disabled={isLoadingServerVideos}
//                       className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-100 dark:hover:bg-[#38332D] disabled:opacity-50"
//                     >
//                       <RefreshCw
//                         size={14}
//                         className={isLoadingServerVideos ? "animate-spin" : ""}
//                       />
//                       تحديث
//                     </button>
//                   </div>

//                   {/* SEARCH */}

//                   <div className="mb-3 flex gap-2">
//                     <div className="relative min-w-0 flex-1">
//                       <Search
//                         size={16}
//                         className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#B8B0A0]"
//                       />

//                       <input
//                         value={serverSearch}
//                         onChange={(e) => setServerSearch(e.target.value)}
//                         onKeyDown={(e) => {
//                           if (e.key === "Enter") {
//                             setServerPage(1);
//                             void loadServerVideos(1, serverSearch);
//                           }
//                         }}
//                         placeholder="ابحث باسم الفيديو..."
//                         className="h-10 w-full rounded-lg border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] pr-9 pl-3 text-xs outline-none focus:border-[#B86E00] dark:focus:border-[#B86E00]"
//                       />
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => {
//                         setServerPage(1);
//                         void loadServerVideos(1, serverSearch);
//                       }}
//                       className="h-10 rounded-lg bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C]"
//                     >
//                       بحث
//                     </button>
//                   </div>

//                   {serverVideosError && (
//                     <div className="mb-3 rounded-lg border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-300">
//                       {serverVideosError}
//                     </div>
//                   )}

//                   {/* FILES */}

//                   {isLoadingServerVideos ? (
//                     <div className="flex min-h-32 items-center justify-center gap-2 text-xs text-slate-500 dark:text-[#B8B0A0]">
//                       <RefreshCw size={16} className="animate-spin" />
//                       جاري تحميل ملفات السيرفر...
//                     </div>
//                   ) : serverVideos.length === 0 ? (
//                     <div className="rounded-lg border border-dashed border-slate-300 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] py-10 text-center text-xs text-slate-500 dark:text-[#B8B0A0]">
//                       لا توجد ملفات فيديو مطابقة.
//                     </div>
//                   ) : (
//                     <div className="max-h-100 space-y-2 overflow-y-auto">
//                       {serverVideos.map((file) => {
//                         const isSelected =
//                           selectedServerVideo?.relativePath === file.relativePath;

//                         return (
//                           <button
//                             key={file.relativePath}
//                             type="button"
//                             onClick={() => chooseServerVideo(file)}
//                             className={`flex w-full items-center justify-between gap-3 rounded-lg border p-3 text-right transition max-[600px]:items-start ${
//                               isSelected
//                                 ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]"
//                                 : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]/50"
//                             }`}
//                           >
//                             <span className="flex min-w-0 items-center gap-3">
//                               <FileVideo size={20} className="shrink-0 text-[#F7B83E] dark:text-[#F7B83E]" />

//                               <span className="min-w-0">
//                                 <span className="block truncate text-xs font-semibold text-slate-800 dark:text-[#FAF6EC]">
//                                   {file.name}
//                                 </span>

//                                 <span className="mt-1 block truncate text-[10px] text-slate-500 dark:text-[#B8B0A0]">
//                                   {file.relativePath}
//                                 </span>

//                                 <span className="mt-1 block text-[10px] text-slate-400 dark:text-[#B8B0A0]">
//                                   {formatFileSize(file.size)} ·{" "}
//                                   {formatServerDate(file.modifiedAt)}
//                                 </span>
//                               </span>
//                             </span>

//                             <span
//                               className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-bold ${
//                                 isSelected
//                                   ? "bg-[#F7B83E] text-[#2B2B2B]"
//                                   : "bg-slate-100 dark:bg-[#38332D] text-slate-500 dark:text-[#B8B0A0]"
//                               }`}
//                             >
//                               {isSelected ? "تم الاختيار" : "اختيار"}
//                             </span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   )}

//                   {/* PAGINATION */}

//                   <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-[#B8B0A0]">
//                     <span>إجمالي الملفات: {serverTotal}</span>

//                     <div className="flex items-center gap-2">
//                       <button
//                         type="button"
//                         disabled={serverPage <= 1 || isLoadingServerVideos}
//                         onClick={() =>
//                           void loadServerVideos(serverPage - 1, serverSearch)
//                         }
//                         className="rounded-md border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 py-1.5 disabled:opacity-40"
//                       >
//                         السابق
//                       </button>

//                       <span>
//                         {serverPage} / {serverTotalPages}
//                       </span>

//                       <button
//                         type="button"
//                         disabled={
//                           serverPage >= serverTotalPages ||
//                           isLoadingServerVideos
//                         }
//                         onClick={() =>
//                           void loadServerVideos(serverPage + 1, serverSearch)
//                         }
//                         className="rounded-md border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 py-1.5 disabled:opacity-40"
//                       >
//                         التالي
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {!showServerBrowser && selectedServerVideo && (
//                 <button
//                   type="button"
//                   onClick={openServerBrowser}
//                   className="w-full rounded-lg border border-dashed border-slate-300 dark:border-[#4A443B] bg-slate-50 dark:bg-[#26231F] py-3 text-xs font-semibold text-slate-600 dark:text-[#E6E0D3] hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
//                 >
//                   تغيير ملف الفيديو من السيرفر
//                 </button>
//               )}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* ==================================================
//           THUMBNAIL
//           ================================================== */}

//       <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <SectionHeader
//           icon={<ImageIcon size={20} />}
//           title="صور تعريفية"
//           description="صورة تعريفية تظهر أثناء تصفح أرشيف الفيديوهات"
//         />

//         <div className="p-6 max-[600px]:p-4">
//           <input
//             ref={thumbnailInputRef}
//             type="file"
//             accept="image/png,image/jpeg,image/webp"
//             onChange={handleThumbnailSelect}
//             hidden
//           />

//           <div className="flex items-center gap-6 max-[600px]:flex-col max-[600px]:items-stretch">
//             <div className="flex h-45 w-70 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFDF8] dark:bg-[#26231F] max-[600px]:w-full">
//               {thumbnailUrl ? (
//                 // eslint-disable-next-line @next/next/no-img-element
//                 <img
//                   src={thumbnailUrl}
//                   alt="Video thumbnail"
//                   className="h-full w-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center gap-2 text-[#8F887A] dark:text-[#B8B0A0]">
//                   <ImagePlus size={30} />
//                   <span className="text-xs">لم يتم اختيار صورة</span>
//                 </div>
//               )}
//             </div>

//             <div className="flex flex-wrap gap-2">
//               <button
//                 type="button"
//                 onClick={() => thumbnailInputRef.current?.click()}
//                 className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
//               >
//                 <ImagePlus size={16} />
//                 اختيار صورة
//               </button>

//               {thumbnailFile && (
//                 <button
//                   type="button"
//                   onClick={handleRemoveThumbnail}
//                   className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-red-500 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10"
//                 >
//                   <Trash2 size={16} />
//                   حذف الصورة
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </section>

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
//           ADD ITEM MODAL
//           ================================================== */}

//       <AddItemModal
//         isOpen={isAddModalOpen}
//         title={getAddModalTitle()}
//         value={newValue}
//         onChange={setNewValue}
//         onClose={closeAddModal}
//         onSave={handleAddItem}
//         loading={isAddingLookup}
//       />
//     </main>
//   );
// }

// // ==================================================
// // SECTION HEADER
// // ==================================================

// function SectionHeader({
//   icon,
//   title,
//   description,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   description: string;
// }) {
//   return (
//     <div className="flex items-center gap-3 border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-4 max-[600px]:px-4">
//       <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7B83E]">
//         {icon}
//       </div>

//       <div>
//         <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
//           {title}
//         </h3>

//         <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//           {description}
//         </span>
//       </div>
//     </div>
//   );
// }




// // ==================================================
// // FORM GROUP
// // ==================================================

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
//             title="هذا الحقل مطلوب"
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

// // ==================================================
// // INPUT WRAPPER
// // ==================================================

// function InputWrapper({
//   icon,
//   children,
// }: {
//   icon: React.ReactNode;
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="group relative w-full">
//       <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#8F887A] transition-colors group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0] dark:group-focus-within:text-[#F7B83E]">
//         {icon}
//       </span>

//       {children}
//     </div>
//   );
// }

// // ==================================================
// // SELECT WRAPPER
// // ==================================================

// function SelectWrapper({
//   icon,
//   children,
//   onAdd,
//   disabled = false,
//   isAdmin = false,
// }: {
//   icon: React.ReactNode;
//   children: React.ReactNode;
//   onAdd?: () => void;
//   disabled?: boolean;
//   isAdmin?: boolean;
// }) {
//   return (
//     <div className="flex w-full items-center gap-2">
//       <div className="group relative min-w-0 flex-1">
//         <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#8F887A] transition-colors group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0] dark:group-focus-within:text-[#F7B83E]">
//           {icon}
//         </span>

//         <span className="pointer-events-none absolute left-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#766F63] dark:text-[#B8B0A0]">
//           <ChevronDown size={16} strokeWidth={2} />
//         </span>

//         {children}
//       </div>

//       {isAdmin && (
//         <button
//           type="button"
//           title="إضافة"
//           aria-label="إضافة"
//           onClick={onAdd}
//           disabled={disabled}
//           className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E6DCC6] bg-white text-[#766F63] transition-all duration-200 hover:border-[#F7B83E] hover:bg-[#FFF6E0] hover:text-[#F7B83E] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#B8B0A0] dark:hover:border-[#F7B83E] dark:hover:bg-[#26231F] dark:hover:text-[#F7B83E]"
//         >
//           <Plus size={18} strokeWidth={2} />
//         </button>
//       )}
//     </div>
//   );
// }

// // ==================================================
// // SHARED FIELD STYLE
// // ==================================================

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

// // ==================================================
// // SELECT STYLE
// // ==================================================

// const selectClass = `
//   h-11
//   w-full
//   appearance-none
//   rounded-lg
//   border
//   border-[#E6DCC6] dark:border-[#4A443B]
//   bg-[#FFFFFF] dark:bg-[#26231F]
//   pr-[42px]
//   pl-[38px]
//   text-xs
//   font-medium
//   text-[#363636] dark:text-[#FAF6EC]
//   outline-none
//   transition-colors duration-200
//   cursor-pointer
//   focus:border-[#B86E00] dark:focus:border-[#B86E00]
//   focus:bg-white dark:focus:bg-[#26231F]
// `;










// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import Link from "next/link";
// import { useAddVideo } from "@/app/hooks/useAddVideo";
// import { useSavedTheme } from "@/app/components/Layout/navbar";

// import {
//   RefreshCw,
//   Save,
//   UploadCloud,
//   Video,
//   Grid3X3,
//   Grid2X2,
//   Rows3,
//   Calendar,
//   Folder,
//   Building2,
//   Layers,
//   Languages,
//   Package,
//   CalendarDays,
//   Workflow,
//   ListOrdered,
//   Music2,
//   Share2,
//   Globe2,
//   Plus,
//   FileVideo,
//   HardDrive,
//   Trash2,
//   Search,
//   Image as ImageIcon,
//   ImagePlus,
//   ChevronDown,
//   Home,
//   ChevronLeft,
//   Quote,
// } from "lucide-react";


// import SpeakersSelector from "../../ui/SpeakersSelector";
// import AddItemModal from "@/app/(archive)/videos/add/AddItemModal";
// import { countWords, formatFileSize, formatServerDate } from "@/app/helpers/videoHelper";
// import { getArabicDayName } from "@/app/helpers/getArabicDayName";
// import { useRef } from "react";


// // ==================================================
// // PAGE
// // ==================================================

// export default function AddVideoPage() {
//   const darkMode = useSavedTheme();
//   const nextInputRef = useRef<HTMLSelectElement>(null);

//   const {
//     // Authentication
//     isAdmin,
//     authLoading,
//     isAuthenticated,

//     // Refs
//     videoInputRef,
//     thumbnailInputRef,
//     dateInputRef,

//     // Video
//     videoSource,
//     videoFile,
//     videoUrl,
//     videoDuration,
//     isVideoDragging,
//     handleVideoSelect,
//     handleVideoDragOver,
//     handleVideoDragLeave,
//     handleVideoDrop,
//     handleRemoveVideo,

//     // Server videos
//     showServerBrowser,
//     serverVideos,
//     serverSearch,
//     setServerSearch,
//     serverPage,
//     setServerPage,
//     serverTotalPages,
//     serverTotal,
//     serverVideosError,
//     isLoadingServerVideos,
//     loadServerVideos,
//     openServerBrowser,
//     chooseServerVideo,
//     chooseDeviceSource,
//     selectedServerVideo,

//     // Thumbnail
//     thumbnailFile,
//     thumbnailUrl,
//     handleThumbnailSelect,
//     handleRemoveThumbnail,

//     // Basic information
//     date,
//     setDate,
//     openDatePicker,

//     // Social links
//     youtubeLink,
//     setYoutubeLink,
//     facebookLink,
//     setFacebookLink,
//     instagramLink,
//     setInstagramLink,

//     // Content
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
//     contentType,
//     setContentType,

//     // Lookup data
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

//     // Add mutations
//     addEvent,
//     isAddingEvent,

//     // Product
//     productType,
//     setProductType,
//     item,
//     setItem,
//     productName,
//     setProductName,
//     productSerial,
//     setProductSerial,

//     // Production
//     production1,
//     setProduction1,
//     production2,
//     setProduction2,
//     productionLine,
//     setProductionLine,
//     isLiturgiesServices,

//     // Sector / translation
//     sector,
//     setSector,
//     translation,
//     setTranslation,

//     // Event
//     eventType,
//     setEventType,
//     eventName,
//     setEventName,
//     eventNameText,
//     setEventNameText,
//     showEventSuggestions,
//     setShowEventSuggestions,
//     filteredEvents,

//     // Hymn / speakers / channel
//     hymnName,
//     setHymnName,
//     selectedSpeakerCode,
//     setSelectedSpeakerCode,
//     manualSpeakers,
//     setManualSpeakers,
//     channelName,
//     setChannelName,

//     // Repeated
//     isRepeated,
//     setIsRepeated,

//     // Layout
//     formLayout,
//     changeFormLayout,

//     // Upload
//     uploadProgress,
//     uploadPhase,
//     isSaving,

//     // Error
//     error,

//     // Add Item Modal
//     isAddModalOpen,
//     newValue,
//     setNewValue,
//     openAddModal,
//     closeAddModal,
//     getAddModalTitle,
//     handleAddItem,
//     isAddingLookup,

//     // Actions
//     handleRefresh,
//     handleSave,
//   } = useAddVideo();

//   // ==================================================
//   // AUTH
//   // ==================================================

//   if (authLoading) {
//     return (
//       <main
//         dir="rtl"
//         className={`flex min-h-[calc(100vh-74px)] items-center justify-center ${darkMode ? "bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`}
//       >
//         <div className="flex flex-col items-center gap-4">
//           <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 dark:border-[#4A443B] border-t-[#F7B83E] dark:border-t-[#F7B83E]" />
//           <p className="text-sm text-slate-500 dark:text-[#B8B0A0]">
//             جاري التحقق من الصلاحيات...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   if (!isAuthenticated) return null;

//   // ==================================================
//   // RENDER
//   // ==================================================

//   return (
//     <main
//       dir="rtl"
//       className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`}>
      

//       {/* ==================================================
//           PAGE HEADING
//           ================================================== */}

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
//             إضافة منتج
//           </span>
//         </nav>

//         <div className="flex items-center gap-2.5">
//           <button
//             type="button"
//             onClick={handleRefresh}
//             disabled={isSaving}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E] disabled:opacity-50"
//           >
//             <RefreshCw size={16} />
//             تحديث
//           </button>

//           <button
//             type="button"
//             onClick={handleSave}
//             disabled={isSaving}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {isSaving ? (
//               <RefreshCw size={16} className="animate-spin" />
//             ) : (
//               <Save size={16} />
//             )}
//             حفظ المنتج
//           </button>
//         </div>
//       </div>

//       {/* ==================================================
//           ERROR
//           ================================================== */}

//       {error && (
//         <div className="mb-5 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 px-4 py-3 text-xs leading-7 text-red-700 dark:text-red-300">
//           {error}
//         </div>
//       )}

//       {/* ==================================================
//           UPLOAD PROGRESS
//           ================================================== */}

//       {isSaving && (
//         <section className="mb-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] p-5 shadow-sm">
//           <div className="mb-3 flex items-center justify-between gap-3">
//             <div className="flex items-center gap-2">
//               {uploadPhase === "uploading" ? (
//                 <UploadCloud size={19} className="text-[#F7B83E] dark:text-[#F7B83E]" />
//               ) : (
//                 <RefreshCw size={19} className="animate-spin text-[#F7B83E] dark:text-[#F7B83E]" />
//               )}

//               <span className="text-sm font-semibold text-[#363636] dark:text-[#FAF6EC]">
//                 {videoSource === "server"
//                   ? "جاري إنشاء المسودة باستخدام ملف السيرفر..."
//                   : uploadPhase === "uploading"
//                     ? "جاري رفع الفيديو..."
//                     : "تم رفع الملف، جاري حفظ البيانات على السيرفر..."}
//               </span>
//             </div>

//             <span className="text-sm font-bold tabular-nums text-[#F7B83E] dark:text-[#F7B83E]">
//               {uploadProgress}%
//             </span>
//           </div>

//           <div
//             className="h-2.5 w-full overflow-hidden rounded-full bg-[#F0E8D6] dark:bg-[#38332D]"
//             role="progressbar"
//             aria-valuenow={uploadProgress}
//             aria-valuemin={0}
//             aria-valuemax={100}
//           >
//             <div
//               className="h-full rounded-full bg-[#F7B83E] dark:bg-[#F7B83E] transition-[width] duration-200 ease-out"
//               style={{ width: `${uploadProgress}%` }}
//             />
//           </div>

//           <div className="mt-3 flex justify-between text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//             <span>
//               {videoSource === "server"
//                 ? "لا يتم نقل الملف؛ يتم ربط المسودة بالملف الموجود على السيرفر"
//                 : uploadPhase === "uploading"
//                   ? "يتم نقل الملف إلى السيرفر"
//                   : "في انتظار استجابة السيرفر"}
//             </span>

//             {videoSource === "device" && videoFile && (
//               <span>{formatFileSize(videoFile.size)}</span>
//             )}

//             {videoSource === "server" && selectedServerVideo && (
//               <span>{formatFileSize(selectedServerVideo.size)}</span>
//             )}
//           </div>
//         </section>
//       )}

//       {/* ==================================================
//           VIDEO INFORMATION
//           ================================================== */}

//       <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <div className="flex items-center justify-between border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:px-4">
//           <div className="flex flex-1 items-center gap-3">
//             <div className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7B83E]">
//               <Video size={20} />
//             </div>

//             <div>
//               <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
//                 بيانات المنتج
//               </h3>

//               <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                 المعلومات الأساسية للمنتج
//               </span>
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
//                     onChange={(e) => {
//                       setDate(e.target.value);

//                       // Focus the next input after selecting a date
//                       requestAnimationFrame(() => {
//                         nextInputRef.current?.focus();
//                       });
//                     }}
//                     className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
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
//               >
//                 <select
//                   ref={nextInputRef}
//                   value={item}
//                   onChange={(e) => setItem(e.target.value)}
//                   className={selectClass}
//                   disabled={itemsIsLoading}
//                 >
//                   <option value="">
//                     {itemsIsLoading ? "جاري تحميل الأصناف..." : "اختر الصنف"}
//                   </option>

//                   {items.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={production1}
//                   onChange={(e) => {
//                     setProduction1(e.target.value);
//                     setProduction2("");
//                   }}
//                   className={selectClass}
//                   disabled={productEntitiesOneIsLoading}
//                 >
//                   <option value="">
//                     {productEntitiesOneIsLoading
//                       ? "جاري تحميل حركة الانتاج..."
//                       : "اختر حركة الانتاج"}
//                   </option>

//                   {productEntitiesOne.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//                 >
//                   <select
//                     value={production2}
//                     onChange={(e) => setProduction2(e.target.value)}
//                     className={selectClass}
//                     disabled={productEntitiesTwoIsLoading}
//                     required
//                   >
//                     <option value="">
//                       {productEntitiesTwoIsLoading
//                         ? "جاري تحميل جهة الانتاج..."
//                         : "اختر جهة الانتاج"}
//                     </option>

//                     {productEntitiesTwo.map((entry: any) => (
//                       <option key={entry.Code} value={entry.Code}>
//                         {entry.DescA}
//                       </option>
//                     ))}
//                   </select>
//                 </SelectWrapper>
//               </FormGroup>
//             )}

//             {/* <FormGroup label="جهة الانتاج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Building2 size={16} />}
//                 onAdd={() => openAddModal("production2")}
//               >
//                 <select
//                   value={production2}
//                   onChange={(e) => setProduction2(e.target.value)}
//                   className={selectClass}
//                   disabled={productEntitiesTwoIsLoading}
//                 >
//                   <option value="">
//                     {productEntitiesTwoIsLoading ? "جاري تحميل جهة الانتاج..." : "اختر جهة الانتاج"}
//                   </option>

//                   {productEntitiesTwo.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup> */}

//             {/* SECTOR */}

//             <FormGroup label="القطاع" required>
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Layers size={16} />}
//                 onAdd={() => openAddModal("sector")}
//               >
//                 <select
//                   value={sector}
//                   onChange={(e) => setSector(e.target.value)}
//                   className={selectClass}
//                   disabled={sectorsIsLoading}
//                 >
//                   <option value="">
//                     {sectorsIsLoading ? "جاري تحميل القطاعات..." : "اختر القطاع"}
//                   </option>

//                   {sectors.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={translation}
//                   onChange={(e) => setTranslation(e.target.value)}
//                   className={selectClass}
//                   disabled={translationsIsLoading}
//                 >
//                   <option value="">
//                     {translationsIsLoading ? "جاري تحميل الترجمات..." : "اختر ترجمة للمنتج"}
//                   </option>

//                   {translations.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={productType}
//                   onChange={(e) => setProductType(e.target.value)}
//                   className={selectClass}
//                   disabled={itemsTypeIsLoading}
//                 >
//                   <option value="">
//                     {itemsTypeIsLoading ? "جاري تحميل أنواع المنتجات..." : "اختر نوع المنتج"}
//                   </option>

//                   {itemsType.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={eventType}
//                   onChange={(e) => setEventType(e.target.value)}
//                   className={selectClass}
//                   disabled={eventTypesIsLoading}
//                 >
//                   <option value="">
//                     {eventTypesIsLoading ? "جاري تحميل أنواع ال Events ..." : "اختر نوع ال Event"}
//                   </option>

//                   {eventTypes.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//               >
//                 <select
//                   value={productionLine}
//                   onChange={(e) => setProductionLine(e.target.value)}
//                   className={selectClass}
//                   disabled={productionLinesIsLoading}
//                 >
//                   <option value="">
//                     {productionLinesIsLoading ? "جاري تحميل خطوط الانتاج..." : "اختر خط انتاج"}
//                   </option>

//                   {productionLines.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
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
//                 />
//               </InputWrapper>
//             </FormGroup>

//             {/* PRODUCT SERIAL */}

//             <FormGroup label="تسلسل المنتج">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<ListOrdered size={16} />}
//                 onAdd={() => openAddModal("productSerial")}
//               >
//                 <select
//                   value={productSerial}
//                   onChange={(e) => setProductSerial(e.target.value)}
//                   className={selectClass}
//                   disabled={itemsSerIsLoading}
//                 >
//                   <option value="">
//                     {itemsSerIsLoading ? "جاري تحميل التسلسل..." : "اختر تسلسل المنتج"}
//                   </option>

//                   {itemsSer.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* REPEATED + EVENT NAME */}

//             <div className="col-span-1 grid grid-cols-[0.65fr_1.35fr] items-end gap-5 max-[600px]:grid-cols-1">
//               <FormGroup label="حالة ال Event">
//                 <div className="flex h-11 w-full items-center justify-between rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFFFF] dark:bg-[#26231F] px-3">
//                   <span
//                     className={`text-xs font-medium transition-colors ${
//                       isRepeated ? "text-[#F7B83E] dark:text-[#F7B83E]" : "text-[#766F63] dark:text-[#B8B0A0]"
//                     }`}
//                   >
//                     {isRepeated ? "مكرر" : "غير مكرر"}
//                   </span>

//                   <label className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center">
//                     <input
//                       type="checkbox"
//                       checked={isRepeated}
//                       onChange={(e) => {
//                         setIsRepeated(e.target.checked);
//                         setEventName("");
//                         setEventNameText("");
//                       }}
//                       className="peer sr-only"
//                     />

//                     <span className="absolute inset-0 rounded-full bg-[#E6DCC6] transition-all duration-200 peer-checked:bg-[#F7B83E] dark:bg-[#F7B83E] peer-focus:ring-2 peer-focus:ring-[#B86E00]/20" />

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
//                       disabled={eventsIsLoading}
//                     >
//                       <option value="">
//                         {eventsIsLoading ? "جاري تحميل الأحداث..." : "اختر الحدث المكرر"}
//                       </option>

//                       {events.map((entry: any) => (
//                         <option key={entry.Code} value={entry.Code}>
//                           {entry.DescA}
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
//                       />
//                     </InputWrapper>

//                     {showEventSuggestions && eventNameText.trim() && (
//                       <div className="absolute right-0 left-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_10px_30px_rgba(15,23,42,0.10)]">
//                         {filteredEvents.length > 0 ? (
//                           <div className="max-h-55 overflow-y-auto py-1">
//                             {filteredEvents.map((entry: any) => (
//                               <button
//                                 key={entry.Code}
//                                 type="button"
//                                 onMouseDown={(e) => {
//                                   e.preventDefault();
//                                   setEventNameText(entry.DescA);
//                                   setEventName(String(entry.Code));
//                                   setShowEventSuggestions(false);
//                                 }}
//                                 className="flex w-full items-center gap-2 px-3 py-2.5 text-right text-xs text-[#4A4A4A] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
//                               >
//                                 <CalendarDays size={14} className="shrink-0 text-[#8F887A] dark:text-[#B8B0A0]" />
//                                 <span className="truncate">{entry.DescA}</span>
//                               </button>
//                             ))}
//                           </div>
//                         ) : (
//                           <div className="p-3">
//                             <div className="mb-2 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                               لا يوجد Event مطابق
//                             </div>

//                             <button
//                               type="button"
//                               disabled={isAddingEvent}
//                               onMouseDown={(e) => e.preventDefault()}
//                               onClick={async () => {
//                                 const value = eventNameText.trim();

//                                 if (!value || isAddingEvent) return;

//                                 try {
//                                   const result = await addEvent({
//                                     DescA: value,
//                                   }).unwrap();

//                                   const newCode =
//                                     result?.Code ?? result?.data?.Code;

//                                   if (newCode == null) {
//                                     return;
//                                   }

//                                   setEventNameText(value);
//                                   setEventName(String(newCode));
//                                   setShowEventSuggestions(false);

//                                   await refetchEvents();
//                                 } catch {
//                                   // RTK Query error can be handled with a toast if desired.
//                                 }
//                               }}
//                               className="flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-[#F7B83E] dark:bg-[#F7B83E] px-3 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-50"
//                             >
//                               <Plus size={15} />
//                               {isAddingEvent ? "جاري الإضافة..." : `إضافة "${eventNameText.trim()}"`}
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

//             <FormGroup label="اسم الترنيمة">
//               <SelectWrapper
//                 isAdmin={isAdmin}
//                 icon={<Music2 size={16} />}
//                 onAdd={() => openAddModal("song")}
//               >
//                 <select
//                   value={hymnName}
//                   onChange={(e) => setHymnName(e.target.value)}
//                   className={selectClass}
//                   disabled={songsIsLoading}
//                 >
//                   <option value="">
//                     {songsIsLoading ? "جاري تحميل الترانيم..." : "اختر ترنيمة"}
//                   </option>

//                   {songs.map((entry: any) => (
//                     <option key={entry.Code} value={entry.Code}>
//                       {entry.DescA}
//                     </option>
//                   ))}
//                 </select>
//               </SelectWrapper>
//             </FormGroup>

//             {/* SPEAKERS */}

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

//             {/* <FormGroup label="اسم المتكلم">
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
//             </FormGroup> */}

//             {/* CONTENT TYPE */}

//             {isAdmin && (
//               <FormGroup label="نوع المحتوى">
//                 <SelectWrapper icon={<Layers size={16} />}>
//                   <select
//                     value={contentType}
//                     onChange={(e) => setContentType(e.target.value)}
//                     className={selectClass}
//                     disabled={contentTypesIsLoading}
//                   >
//                     <option value="">
//                       {contentTypesIsLoading ? "جاري تحميل أنواع المحتوى..." : "اختر نوع المحتوى"}
//                     </option>

//                     {contentTypes.map((entry: any) => (
//                       <option key={entry.Code} value={entry.Code}>
//                         {entry.DescA}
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
//                     disabled={channelsIsLoading}
//                   >
//                     <option value="">
//                       {channelsIsLoading ? "جاري تحميل القنوات..." : "اختر قناة"}
//                     </option>

//                     {channels.map((entry: any) => (
//                       <option key={entry.Code} value={entry.Code}>
//                         {entry.DescA}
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
//                       className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#F7B83E]/20 dark:border-[#F7B83E]/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-[#F7B83E] dark:text-[#F7B83E] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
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
//             {[
//               { label: "المحتوى 1", value: content1, setter: setContent1 },
//               { label: "المحتوى 2", value: content2, setter: setContent2 },
//               { label: "المحتوى 3", value: content3, setter: setContent3 },
//               { label: "المحتوى 4", value: content4, setter: setContent4 },
//               { label: " شخصية محورية ", value: content5, setter: setContent5 },
//             ].map((field) => (
//               <FormGroup key={field.label} label={field.label}>
//                 <InputWrapper icon={<Package size={16} />}>
//                   <input
//                     type="text"
//                     value={field.value}
//                     onChange={(e) => {
//                       const value = e.target.value;

//                       if (countWords(value) <= 2) {
//                         field.setter(value);
//                       }
//                     }}
//                     placeholder={field.label}
//                     className={inputClass}
//                   />
//                 </InputWrapper>
//               </FormGroup>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ==================================================
//           VIDEO FILE
//           ================================================== */}

//       <section className="mb-5.5 mt-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <div className="flex min-h-19.5 items-center justify-between gap-3 border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:flex-col max-[600px]:items-start max-[600px]:px-4">
//           <div className="flex items-center gap-3">
//             <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
//               <FileVideo size={20} />
//             </div>

//             <div>
//               <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
//                 ملف الفيديو
//               </h3>

//               <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//                 اختر ملف الفيديو المراد إضافته للأرشيف
//               </span>
//             </div>
//           </div>

//           <span className="text-xs text-[#766F63] dark:text-[#B8B0A0]">
//             {videoSource === "server"
//               ? selectedServerVideo?.name ?? "لم يتم اختيار فيديو من السيرفر"
//               : videoFile?.name ?? "لم يتم اختيار فيديو"}
//           </span>
//         </div>

//         <div className="p-6 max-[600px]:p-4">
//           <input
//             ref={videoInputRef}
//             type="file"
//             accept="video/mp4,video/webm,video/ogg,.mkv,.avi,.mov"
//             onChange={handleVideoSelect}
//             hidden
//           />

//           {/* SOURCE SELECTOR */}

//           <div className="mb-5 grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
//             <button
//               type="button"
//               onClick={chooseDeviceSource}
//               className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
//                 videoSource === "device"
//                   ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F0A81F] dark:text-[#F7B83E]"
//                   : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-50 dark:hover:bg-[#26231F]"
//               }`}
//             >
//               <UploadCloud size={18} />
//               اختيار من الجهاز
//             </button>

//             <button
//               type="button"
//               onClick={openServerBrowser}
//               className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
//                 videoSource === "server"
//                   ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F0A81F] dark:text-[#F7B83E]"
//                   : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-50 dark:hover:bg-[#26231F]"
//               }`}
//             >
//               <HardDrive size={18} />
//               اختيار من ملفات السيرفر
//             </button>
//           </div>

//           {/* DEVICE SOURCE */}

//           {videoSource === "device" ? (
//             <div
//               onDragOver={handleVideoDragOver}
//               onDragLeave={handleVideoDragLeave}
//               onDrop={handleVideoDrop}
//               className={`rounded-xl border-2 border-dashed p-3 transition-colors ${
//                 isVideoDragging
//                   ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]"
//                   : "border-transparent"
//               }`}
//             >
//               <p className="mb-3 text-center text-xs text-slate-500 dark:text-[#B8B0A0]">
//                 اسحب ملف الفيديو وأفلته هنا، أو اضغط لاختياره من جهازك
//               </p>

//               {!videoFile ? (
//                 <button
//                   type="button"
//                   onClick={() => videoInputRef.current?.click()}
//                   className="flex min-h-57.5 w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFDF8] dark:bg-[#26231F] px-5 text-center transition hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
//                 >
//                   <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7B83E]">
//                     <UploadCloud size={30} />
//                   </div>

//                   <h3 className="mb-1 text-sm font-bold text-[#4A4A4A] dark:text-[#E6E0D3]">
//                     لم يتم اختيار ملف فيديو
//                   </h3>

//                   <p className="text-xs text-[#766F63] dark:text-[#B8B0A0]">
//                     اضغط هنا لاختيار الفيديو من جهازك
//                   </p>

//                   <span className="mt-3 text-[11px] text-[#8F887A] dark:text-[#B8B0A0]">
//                     MP4 · WebM · MOV · AVI · MKV
//                   </span>
//                 </button>
//               ) : (
//                 <div className="overflow-hidden rounded-xl border border-[#E6DCC6] dark:border-[#4A443B] bg-[#0f172a]">
//                   <div className="flex min-h-62.5 items-center justify-center bg-black">
//                     <video
//                       src={videoUrl}
//                       controls
//                       className="max-h-125 w-full object-contain"
//                     />
//                   </div>

//                   <div className="flex items-center justify-between gap-4 bg-white dark:bg-[#2E2A25] p-4 max-[600px]:flex-col max-[600px]:items-stretch">
//                     <div className="flex min-w-0 items-center gap-3">
//                       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
//                         <FileVideo size={21} />
//                       </div>

//                       <div className="min-w-0">
//                         <div className="truncate text-sm font-semibold text-[#363636] dark:text-[#FAF6EC]">
//                           {videoFile.name}
//                         </div>

//                         <div className="mt-1 flex gap-4 text-[11px] text-[#8F887A] dark:text-[#B8B0A0]">
//                           <span>{formatFileSize(videoFile.size)}</span>
//                           {videoDuration && <span>{videoDuration}</span>}
//                         </div>
//                       </div>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={handleRemoveVideo}
//                       className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-500 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10"
//                     >
//                       <Trash2 size={15} />
//                       حذف الفيديو
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           ) : (
//             /* SERVER SOURCE */

//             <div className="space-y-4">
//               {selectedServerVideo && (
//                 <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 p-4 dark:bg-emerald-500/10 max-[600px]:flex-col max-[600px]:items-stretch">
//                   <div className="flex min-w-0 items-center gap-3">
//                     <HardDrive className="shrink-0 text-emerald-700 dark:text-emerald-300" size={22} />

//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-bold text-emerald-900 dark:text-emerald-300">
//                         {selectedServerVideo.name}
//                       </p>

//                       <p className="mt-1 break-all text-[11px] text-emerald-700 dark:text-emerald-300">
//                         {selectedServerVideo.relativePath}
//                       </p>

//                       <p className="mt-1 text-[11px] text-emerald-700 dark:text-emerald-300">
//                         {formatFileSize(selectedServerVideo.size)} · آخر تعديل:{" "}
//                         {formatServerDate(selectedServerVideo.modifiedAt)}
//                       </p>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={handleRemoveVideo}
//                     className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
//                   >
//                     <Trash2 size={15} />
//                     إلغاء الاختيار
//                   </button>
//                 </div>
//               )}

//               {showServerBrowser && (
//                 <div className="rounded-xl border border-slate-200 dark:border-[#4A443B] bg-slate-50 dark:bg-[#26231F] p-4">
//                   <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
//                     <div>
//                       <h4 className="text-sm font-bold text-slate-800 dark:text-[#FAF6EC]">
//                         ملفات الفيديو الموجودة على السيرفر
//                       </h4>

//                       <p className="mt-1 text-[11px] text-slate-500 dark:text-[#B8B0A0]">
//                         اختر ملفًا موجودًا بالفعل؛ لن يتم رفعه أو نسخه مرة أخرى.
//                       </p>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => void loadServerVideos(1, serverSearch)}
//                       disabled={isLoadingServerVideos}
//                       className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-100 dark:hover:bg-[#38332D] disabled:opacity-50"
//                     >
//                       <RefreshCw
//                         size={14}
//                         className={isLoadingServerVideos ? "animate-spin" : ""}
//                       />
//                       تحديث
//                     </button>
//                   </div>

//                   {/* SEARCH */}

//                   <div className="mb-3 flex gap-2">
//                     <div className="relative min-w-0 flex-1">
//                       <Search
//                         size={16}
//                         className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#B8B0A0]"
//                       />

//                       <input
//                         value={serverSearch}
//                         onChange={(e) => setServerSearch(e.target.value)}
//                         onKeyDown={(e) => {
//                           if (e.key === "Enter") {
//                             setServerPage(1);
//                             void loadServerVideos(1, serverSearch);
//                           }
//                         }}
//                         placeholder="ابحث باسم الفيديو..."
//                         className="h-10 w-full rounded-lg border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] pr-9 pl-3 text-xs outline-none focus:border-[#B86E00] dark:focus:border-[#B86E00]"
//                       />
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => {
//                         setServerPage(1);
//                         void loadServerVideos(1, serverSearch);
//                       }}
//                       className="h-10 rounded-lg bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C]"
//                     >
//                       بحث
//                     </button>
//                   </div>

//                   {serverVideosError && (
//                     <div className="mb-3 rounded-lg border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-300">
//                       {serverVideosError}
//                     </div>
//                   )}

//                   {/* FILES */}

//                   {isLoadingServerVideos ? (
//                     <div className="flex min-h-32 items-center justify-center gap-2 text-xs text-slate-500 dark:text-[#B8B0A0]">
//                       <RefreshCw size={16} className="animate-spin" />
//                       جاري تحميل ملفات السيرفر...
//                     </div>
//                   ) : serverVideos.length === 0 ? (
//                     <div className="rounded-lg border border-dashed border-slate-300 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] py-10 text-center text-xs text-slate-500 dark:text-[#B8B0A0]">
//                       لا توجد ملفات فيديو مطابقة.
//                     </div>
//                   ) : (
//                     <div className="max-h-100 space-y-2 overflow-y-auto">
//                       {serverVideos.map((file) => {
//                         const isSelected =
//                           selectedServerVideo?.relativePath === file.relativePath;

//                         return (
//                           <button
//                             key={file.relativePath}
//                             type="button"
//                             onClick={() => chooseServerVideo(file)}
//                             className={`flex w-full items-center justify-between gap-3 rounded-lg border p-3 text-right transition max-[600px]:items-start ${
//                               isSelected
//                                 ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]"
//                                 : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]/50"
//                             }`}
//                           >
//                             <span className="flex min-w-0 items-center gap-3">
//                               <FileVideo size={20} className="shrink-0 text-[#F7B83E] dark:text-[#F7B83E]" />

//                               <span className="min-w-0">
//                                 <span className="block truncate text-xs font-semibold text-slate-800 dark:text-[#FAF6EC]">
//                                   {file.name}
//                                 </span>

//                                 <span className="mt-1 block truncate text-[10px] text-slate-500 dark:text-[#B8B0A0]">
//                                   {file.relativePath}
//                                 </span>

//                                 <span className="mt-1 block text-[10px] text-slate-400 dark:text-[#B8B0A0]">
//                                   {formatFileSize(file.size)} ·{" "}
//                                   {formatServerDate(file.modifiedAt)}
//                                 </span>
//                               </span>
//                             </span>

//                             <span
//                               className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-bold ${
//                                 isSelected
//                                   ? "bg-[#F7B83E] text-[#2B2B2B]"
//                                   : "bg-slate-100 dark:bg-[#38332D] text-slate-500 dark:text-[#B8B0A0]"
//                               }`}
//                             >
//                               {isSelected ? "تم الاختيار" : "اختيار"}
//                             </span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   )}

//                   {/* PAGINATION */}

//                   <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-[#B8B0A0]">
//                     <span>إجمالي الملفات: {serverTotal}</span>

//                     <div className="flex items-center gap-2">
//                       <button
//                         type="button"
//                         disabled={serverPage <= 1 || isLoadingServerVideos}
//                         onClick={() =>
//                           void loadServerVideos(serverPage - 1, serverSearch)
//                         }
//                         className="rounded-md border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 py-1.5 disabled:opacity-40"
//                       >
//                         السابق
//                       </button>

//                       <span>
//                         {serverPage} / {serverTotalPages}
//                       </span>

//                       <button
//                         type="button"
//                         disabled={
//                           serverPage >= serverTotalPages ||
//                           isLoadingServerVideos
//                         }
//                         onClick={() =>
//                           void loadServerVideos(serverPage + 1, serverSearch)
//                         }
//                         className="rounded-md border border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 py-1.5 disabled:opacity-40"
//                       >
//                         التالي
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {!showServerBrowser && selectedServerVideo && (
//                 <button
//                   type="button"
//                   onClick={openServerBrowser}
//                   className="w-full rounded-lg border border-dashed border-slate-300 dark:border-[#4A443B] bg-slate-50 dark:bg-[#26231F] py-3 text-xs font-semibold text-slate-600 dark:text-[#E6E0D3] hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
//                 >
//                   تغيير ملف الفيديو من السيرفر
//                 </button>
//               )}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* ==================================================
//           THUMBNAIL
//           ================================================== */}

//       <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
//         <SectionHeader
//           icon={<ImageIcon size={20} />}
//           title="صور تعريفية"
//           description="صورة تعريفية تظهر أثناء تصفح أرشيف الفيديوهات"
//         />

//         <div className="p-6 max-[600px]:p-4">
//           <input
//             ref={thumbnailInputRef}
//             type="file"
//             accept="image/png,image/jpeg,image/webp"
//             onChange={handleThumbnailSelect}
//             hidden
//           />

//           <div className="flex items-center gap-6 max-[600px]:flex-col max-[600px]:items-stretch">
//             <div className="flex h-45 w-70 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFDF8] dark:bg-[#26231F] max-[600px]:w-full">
//               {thumbnailUrl ? (
//                 // eslint-disable-next-line @next/next/no-img-element
//                 <img
//                   src={thumbnailUrl}
//                   alt="Video thumbnail"
//                   className="h-full w-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center gap-2 text-[#8F887A] dark:text-[#B8B0A0]">
//                   <ImagePlus size={30} />
//                   <span className="text-xs">لم يتم اختيار صورة</span>
//                 </div>
//               )}
//             </div>

//             <div className="flex flex-wrap gap-2">
//               <button
//                 type="button"
//                 onClick={() => thumbnailInputRef.current?.click()}
//                 className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#F7B83E] dark:hover:text-[#F7B83E]"
//               >
//                 <ImagePlus size={16} />
//                 اختيار صورة
//               </button>

//               {thumbnailFile && (
//                 <button
//                   type="button"
//                   onClick={handleRemoveThumbnail}
//                   className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-red-500 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10"
//                 >
//                   <Trash2 size={16} />
//                   حذف الصورة
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </section>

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
//           ADD ITEM MODAL
//           ================================================== */}

//       <AddItemModal
//         isOpen={isAddModalOpen}
//         title={getAddModalTitle()}
//         value={newValue}
//         onChange={setNewValue}
//         onClose={closeAddModal}
//         onSave={handleAddItem}
//         loading={isAddingLookup}
//       />
//     </main>
//   );
// }

// // ==================================================
// // SECTION HEADER
// // ==================================================

// function SectionHeader({
//   icon,
//   title,
//   description,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   description: string;
// }) {
//   return (
//     <div className="flex items-center gap-3 border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-4 max-[600px]:px-4">
//       <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E] dark:text-[#F7B83E]">
//         {icon}
//       </div>

//       <div>
//         <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
//           {title}
//         </h3>

//         <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
//           {description}
//         </span>
//       </div>
//     </div>
//   );
// }




// // ==================================================
// // FORM GROUP
// // ==================================================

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
//             title="هذا الحقل مطلوب"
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

// // ==================================================
// // INPUT WRAPPER
// // ==================================================

// function InputWrapper({
//   icon,
//   children,
// }: {
//   icon: React.ReactNode;
//   children: React.ReactNode;
// }) {
//   return (
//     <div className="group relative w-full">
//       <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#8F887A] transition-colors group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0] dark:group-focus-within:text-[#F7B83E]">
//         {icon}
//       </span>

//       {children}
//     </div>
//   );
// }

// // ==================================================
// // SELECT WRAPPER
// // ==================================================

// function SelectWrapper({
//   icon,
//   children,
//   onAdd,
//   disabled = false,
//   isAdmin = false,
// }: {
//   icon: React.ReactNode;
//   children: React.ReactNode;
//   onAdd?: () => void;
//   disabled?: boolean;
//   isAdmin?: boolean;
// }) {
//   return (
//     <div className="flex w-full items-center gap-2">
//       <div className="group relative min-w-0 flex-1">
//         <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#8F887A] transition-colors group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0] dark:group-focus-within:text-[#F7B83E]">
//           {icon}
//         </span>

//         <span className="pointer-events-none absolute left-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#766F63] dark:text-[#B8B0A0]">
//           <ChevronDown size={16} strokeWidth={2} />
//         </span>

//         {children}
//       </div>

//       {isAdmin && (
//         <button
//           type="button"
//           title="إضافة"
//           aria-label="إضافة"
//           onClick={onAdd}
//           disabled={disabled}
//           className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E6DCC6] bg-white text-[#766F63] transition-all duration-200 hover:border-[#F7B83E] hover:bg-[#FFF6E0] hover:text-[#F7B83E] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#B8B0A0] dark:hover:border-[#F7B83E] dark:hover:bg-[#26231F] dark:hover:text-[#F7B83E]"
//         >
//           <Plus size={18} strokeWidth={2} />
//         </button>
//       )}
//     </div>
//   );
// }

// // ==================================================
// // SHARED FIELD STYLE
// // ==================================================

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

// // ==================================================
// // SELECT STYLE
// // ==================================================

// const selectClass = `
//   h-11
//   w-full
//   appearance-none
//   rounded-lg
//   border
//   border-[#E6DCC6] dark:border-[#4A443B]
//   bg-[#FFFFFF] dark:bg-[#26231F]
//   pr-[42px]
//   pl-[38px]
//   text-xs
//   font-medium
//   text-[#363636] dark:text-[#FAF6EC]
//   outline-none
//   transition-colors duration-200
//   cursor-pointer
//   focus:border-[#B86E00] dark:focus:border-[#B86E00]
//   focus:bg-white dark:focus:bg-[#26231F]
// `;
