/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useAddAudio } from "@/app/hooks/useAddAudio";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import Link from "next/link";

import {
  RefreshCw,
  Save,
  UploadCloud,
  AudioLines,
  Grid3X3,
  Grid2X2,
  Rows3,
  Calendar,
  Folder,
  Building2,
  Layers,
  Package,
  CalendarDays,
  Workflow,
  ListOrdered,
  Music2,
  Share2,
  Globe2,
  Plus,
  FileAudio,
  HardDrive,
  Trash2,
  Search,
  ChevronDown,
  Home,
  ChevronLeft,
  ExternalLink,
  X,
  AlertTriangle,
} from "lucide-react";


// import SpeakersSelector from "../../ui/SpeakersSelector";
import AddItemModal from "@/app/(archive)/videos/add/AddItemModal";
import { countWords, formatFileSize, formatServerDate } from "@/app/helpers/videoHelper";
import { getArabicDayName } from "@/app/helpers/getArabicDayName";
import { useRef } from "react";
import SpeakersSelector from "../../ui/SpeakersSelector";
import { toast } from "sonner";


// ==================================================
// PAGE
// ==================================================

export default function AddAudioPage() {
  const darkMode = useSavedTheme();
  const nextInputRef = useRef<HTMLSelectElement>(null);

  const {
    // Authentication
    isAdmin,
    authLoading,
    isAuthenticated,

    // Refs
    audioInputRef,
    dateInputRef,

    // Audio
    audioSource,
    audioFile,
    audioUrl,
    audioDuration,
    isAudioDragging,
    handleAudioSelect,
    handleAudioDragOver,
    handleAudioDragLeave,
    handleAudioDrop,
    handleRemoveAudio,

    // Server audios
    showServerBrowser,
    serverAudios,
    serverSearch,
    setServerSearch,
    serverPage,
    setServerPage,
    serverTotalPages,
    serverTotal,
    serverAudiosError,
    isLoadingServerAudios,
    loadServerAudios,
    openServerBrowser,
    chooseServerAudio,
    chooseDeviceSource,
    selectedServerAudio,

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
    soundcloudLink,
    setSoundcloudLink,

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
    contentWriter,
    setContentWriter,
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
    sermons,
    sermonsIsLoading,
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
    contentTypes,
    contentTypesIsLoading,

    // Add mutations
    addEvent,
    isAddingEvent,

    // Product
    productType,
    setProductType,
    isBrokenWord,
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
    isRadio,

    // Sector 
    sector,
    setSector,
   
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

    // Sermon / speakers / channel
    sermonName,
    setSermonName,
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
    handleSaveAnyway,
    handleSave,

    showDuplicateModal,
    duplicateMatches,
    isCheckingDuplicates,
    closeDuplicateModal,

    motivationalPhrase,
    isPhraseLoading,
  } = useAddAudio();

  // ==================================================
  // AUTH
  // ==================================================

  if (authLoading) {
    return <AddAudioPageSkeleton darkMode={darkMode} />;
  }

  if (!isAuthenticated) return null;

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <main
      dir="rtl"
      className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`}
    >
      {/* ==================================================
          PAGE HEADING
          ================================================== */}

      <div className="mb-6.25 flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
        <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm">
          <Link href="/" className={`flex items-center gap-1.5 transition-colors ${darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-[#5E5A52] hover:text-[#9A5B00]"}`}>
            <Home size={15} strokeWidth={1.8} /><span>الرئيسية</span>
          </Link>
          <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-[#E6DCC6]"} />
          <span className={`flex items-center gap-1.5 font-semibold ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
            <AudioLines size={15} strokeWidth={1.8} /> أرشيف الصوت
          </span>
          <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-[#E6DCC6]"} />
          <span aria-current="page" className={`flex items-center gap-1.5 font-semibold ${darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]"}`}>
            <AudioLines size={15} strokeWidth={1.8} /> إضافة منتج
          </span>
        </nav>
        <div className="flex items-center gap-2.5 max-[600px]:w-full">
          <button type="button" onClick={handleRefresh} disabled={isSaving}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-4 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F] hover:text-[#9A5B00] dark:hover:text-[#F7B83E] disabled:opacity-50">
            <RefreshCw size={16} /> تحديث
          </button>
          <button type="button" onClick={() => handleSave()} disabled={isSaving || isCheckingDuplicates}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60">
            {isSaving ? <RefreshCw size={16} className="animate-spin" /> : <Save size={16} />}
            {isSaving ? "جاري الحفظ..." : "حفظ المنتج"}
          </button>
        </div>
      </div>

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
                <UploadCloud size={19} className="text-[#F7B83E]" />
              ) : (
                <RefreshCw size={19} className="animate-spin text-[#F7B83E]" />
              )}

              <span className="text-sm font-semibold text-[#363636] dark:text-[#FAF6EC]">
                {audioSource === "server"
                  ? "جاري إنشاء المسودة باستخدام ملف السيرفر..."
                  : uploadPhase === "uploading"
                    ? "جاري رفع الملف الصوتي..."
                    : "تم رفع الملف، جاري حفظ بيانات الملف الصوتي على السيرفر..."}
              </span>
            </div>

            <span className="text-sm font-bold tabular-nums text-[#F7B83E]">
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
              className="h-full rounded-full bg-[#F7B83E] transition-[width] duration-200 ease-out"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>

          <div className="mt-3 flex justify-between text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
            <span>
              {audioSource === "server"
                ? "لا يتم نقل الملف؛ يتم ربط المسودة بالملف الموجود على السيرفر"
                : uploadPhase === "uploading"
                  ? "يتم نقل الملف إلى السيرفر"
                  : "في انتظار استجابة السيرفر"}
            </span>

            {audioSource === "device" && audioFile && (
              <span>{formatFileSize(audioFile.size)}</span>
            )}

            {audioSource === "server" && selectedServerAudio && (
              <span>{formatFileSize(selectedServerAudio.size)}</span>
            )}
          </div>
        </section>
      )}

      {/* ==================================================
          AUDIO INFORMATION
          ================================================== */}

      <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
        <div className="flex items-center justify-between border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:px-4">
          <div className="flex flex-1 items-center gap-3">
            <div className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E]">
              <AudioLines size={20} />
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

                      // Move to the first dropdown after selecting the date.
                      requestAnimationFrame(() => {
                        const firstSelect = nextInputRef.current;
                        firstSelect?.focus();
                        firstSelect?.click();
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
                    {itemsTypeIsLoading
                      ? "جاري تحميل أنواع المنتجات..."
                      : "اختر نوع المنتج"}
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

            {isRadio && (
              <FormGroup label="خط الانتاج" required>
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
            )}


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

            <div className="col-span-1 grid grid-cols-[0.65fr_1.35fr] items-start gap-5 max-[600px]:grid-cols-1">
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

                      {/* {events.map((entry: any) => (
                        <option key={entry.Code} value={entry.Code}>
                          {entry.DescA}
                        </option>
                      ))} */}
                      {events
                      .filter((entry: any) => entry.IsRepeated === true)
                      .map((entry: any) => (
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
                                    isRepeated: false,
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
                                  toast.success("تمت إضافة ال Event بنجاح");
                                } catch (error: unknown) {
                                  console.error("Event Error:", error);

                                  toast.error(
                                      "حدث خطأ أثناء حفظ ال Event"
                                  );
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

            {/* SERMON */}

            {isBrokenWord && (
              <FormGroup label="مصدر التقطيع" required>
                <SelectWrapper
                  isAdmin={isAdmin}
                  icon={<Music2 size={16} />}
                  onAdd={() => openAddModal("sermon")}
                >
                  <select
                    value={sermonName}
                    onChange={(e) => setSermonName(e.target.value)}
                    className={selectClass}
                    disabled={sermonsIsLoading}
                  >
                    <option value="">
                      {sermonsIsLoading ? "جاري تحميل مصادر التقطيع..." : "اختر مصدر التقطيع"}
                    </option>

                    {sermons.map((entry) => (
                      <option key={entry.Code} value={entry.Code}>
                        {entry.DescA}
                      </option>
                    ))}
                  </select>
                </SelectWrapper>
              </FormGroup>
            )}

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

            {isRadio && (
              <FormGroup label="كاتب المحتوى" required>
                <InputWrapper icon={<Package size={16} />}>
                  <input
                    type="text"
                    value={contentWriter}
                    onChange={(e) => setContentWriter(e.target.value)}
                    placeholder="اسم كاتب المحتوى"
                    className={inputClass}
                  />
                </InputWrapper>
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
                    disabled={contentTypesIsLoading}
                  >
                    <option value="">
                      {contentTypesIsLoading
                        ? "جاري تحميل أنواع المحتوى..."
                        : "اختر نوع المحتوى"}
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
            {/* <div className="grid grid-cols-4 gap-5 max-[1100px]:grid-cols-2 max-[600px]:grid-cols-1"> */}
            <div className="grid grid-cols-5 gap-5 max-[1100px]:grid-cols-3 max-[600px]:grid-cols-1">
              <FormGroup label="قناة / صفحة الرفع الرئيسية">
                <SelectWrapper
                  isAdmin={isAdmin}
                  icon={<AudioLines size={16} />}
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
                <InputWrapper icon={<AudioLines size={16} />}>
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

              <FormGroup label="رابط SoundCloud">
                <InputWrapper icon={<Music2 size={16} />}>
                  <input
                    type="url"
                    value={soundcloudLink}
                    onChange={(e) => setSoundcloudLink(e.target.value)}
                    placeholder="رابط SoundCloud"
                    className={inputClass}
                  />
                </InputWrapper>
              </FormGroup>
            </div>

            {(youtubeLink.trim() ||
              facebookLink.trim() ||
              instagramLink.trim() ||
              soundcloudLink.trim()) && (
              <div className="mt-4">
                <div className="mb-2 text-[11px] font-semibold text-[#766F63] dark:text-[#B8B0A0]">
                  روابط النشر
                </div>

                <div className="grid grid-cols-4 gap-3 max-[600px]:grid-cols-1">
                  {youtubeLink.trim() && (
                    <a
                      href={youtubeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-600 dark:text-red-400 transition hover:bg-red-50 dark:hover:bg-red-500/10"
                    >
                      <AudioLines size={15} />
                      فتح YouTube
                    </a>
                  )}

                  {facebookLink.trim() && (
                    <a
                      href={facebookLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-[#F7B83E]/20 dark:border-[#F7D75A]/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-[#F7B83E] dark:text-[#F7D75A] transition hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
                    >
                      <Share2 size={15} />
                      فتح Facebook
                    </a>
                  )}

                  {instagramLink.trim() && (
                    <a
                      href={instagramLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-pink-200 dark:border-pink-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-pink-600 dark:text-pink-400 transition hover:bg-pink-50 dark:hover:bg-pink-500/10"
                    >
                      <Globe2 size={15} />
                      فتح Instagram
                    </a>
                  )}

                  {soundcloudLink.trim() && (
                    <a
                      href={soundcloudLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 items-center justify-center gap-2 rounded-[9px] border border-orange-200 dark:border-orange-500/30 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-orange-600 dark:text-orange-400 transition hover:bg-orange-50 dark:hover:bg-orange-500/10"
                    >
                      <Music2 size={15} />
                      فتح SoundCloud
                    </a>
                  )}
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
              { label: "المحتوى 1", value: content1, setter: setContent1 },
              { label: "المحتوى 2", value: content2, setter: setContent2 },
              { label: "المحتوى 3", value: content3, setter: setContent3 },
              { label: "المحتوى 4", value: content4, setter: setContent4 },
              { label: "شخصية محورية", value: content5, setter: setContent5 },
            ].map((field) => (
              <FormGroup key={field.label} label={field.label}>
                <InputWrapper icon={<Package size={16} />}>
                  <input
                    type="text"
                    value={field.value}
                    onChange={(e) => { 
                      if (countWords(e.target.value) <= 2) {
                        field.setter(e.target.value);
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

        {/* REMARKS */}
        <div className="p-6 max-[600px]:p-4">
          <FormGroup label="ملاحظات">
            <textarea
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              // disabled={isLocked}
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
          AUDIO FILE
          ================================================== */}

      <section className="mb-5.5 mt-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
        <div className="flex min-h-19.5 items-center justify-between gap-3 border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:flex-col max-[600px]:items-start max-[600px]:px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E]">
              <FileAudio size={20} />
            </div>

            <div>
              <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
                الملف الصوتي
              </h3>

              <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
                اختر الملف الصوتي المراد إضافته للأرشيف
              </span>
            </div>
          </div>

          <span className="text-xs text-[#766F63] dark:text-[#B8B0A0]">
            {audioSource === "server"
              ? selectedServerAudio?.name ?? "لم يتم اختيار ملف صوتي من السيرفر"
              : audioFile?.name ?? "لم يتم اختيار ملف صوتي"}
          </span>
        </div>

        <div className="p-6 max-[600px]:p-4">
          <input
            ref={audioInputRef}
            type="file"
            accept="audio/*,.mp3,.wav,.m4a,.aac,.ogg,.oga,.flac,.wma,.aiff,.aif"
            onChange={handleAudioSelect}
            hidden
          />

          {/* SOURCE SELECTOR */}

          <div className="mb-5 grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
            <button
              type="button"
              onClick={chooseDeviceSource}
              className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                audioSource === "device"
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
                audioSource === "server"
                  ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F0A81F] dark:text-[#F7B83E]"
                  : "border-slate-200 dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] text-slate-600 dark:text-[#E6E0D3] hover:bg-slate-50 dark:hover:bg-[#26231F]"
              }`}
            >
              <HardDrive size={18} />
              اختيار من ملفات السيرفر
            </button>
          </div>

          {/* DEVICE SOURCE */}

          {audioSource === "device" ? (
            <div
              onDragOver={handleAudioDragOver}
              onDragLeave={handleAudioDragLeave}
              onDrop={handleAudioDrop}
              className={`rounded-xl border-2 border-dashed p-3 transition-colors ${
                isAudioDragging
                  ? "border-[#F7B83E] dark:border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]"
                  : "border-transparent"
              }`}
            >
              <p className="mb-3 text-center text-xs text-[#766F63] dark:text-[#B8B0A0]">
                اسحب الملف الصوتي وأفلته هنا، أو اضغط لاختياره من جهازك
              </p>

              {!audioFile ? (
                <button
                  type="button"
                  onClick={() => audioInputRef.current?.click()}
                  className="flex min-h-57.5 flex-1 w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFDF8] dark:bg-[#26231F] px-5 text-center transition hover:border-[#F7B83E] dark:hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF6E0] dark:bg-[#3d2d0d] text-[#F7B83E] dark:text-[#F7B83E]">
                    <UploadCloud size={30} />
                  </div>

                  <h3 className="mb-1 text-sm font-bold text-[#4A4A4A] dark:text-[#E6E0D3]">
                    لم يتم اختيار ملف صوتي
                  </h3>

                  <p className="text-xs text-[#766F63] dark:text-[#B8B0A0]">
                    اضغط هنا لاختيار الملف الصوتي من جهازك
                  </p>

                  <span className="mt-3 text-[11px] text-[#8F887A] dark:text-[#B8B0A0]">
                    MP3 · WAV · M4A · AAC · OGG · FLAC
                  </span>
                </button>
              ) : (
                <div className="overflow-hidden rounded-xl border border-[#E6DCC6] dark:border-[#4A443B] bg-[#0f172a]">
                  <div className="flex min-h-62.5 items-center justify-center bg-black">
                    <audio
                      src={audioUrl}
                      controls
                      preload="metadata"
                      className="w-full"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 bg-white dark:bg-[#2E2A25] p-4 max-[600px]:flex-col max-[600px]:items-stretch">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E]">
                        <FileAudio size={21} />
                      </div>

                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[#363636] dark:text-[#FAF6EC]">
                          {audioFile.name}
                        </div>

                        <div className="mt-1 flex gap-4 text-[11px] text-[#8F887A] dark:text-[#B8B0A0]">
                          <span>{formatFileSize(audioFile.size)}</span>
                          {audioDuration && <span>{audioDuration}</span>}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleRemoveAudio}
                      className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-500 transition hover:bg-red-50"
                    >
                      <Trash2 size={15} />
                      حذف الملف الصوتي
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* SERVER SOURCE */

            <div className="space-y-4">
              {selectedServerAudio && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 max-[600px]:flex-col max-[600px]:items-stretch">
                  <div className="flex min-w-0 items-center gap-3">
                    <HardDrive className="shrink-0 text-emerald-700" size={22} />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-emerald-900">
                        {selectedServerAudio.name}
                      </p>

                      <p className="mt-1 break-all text-[11px] text-emerald-700">
                        {selectedServerAudio.relativePath}
                      </p>

                      <p className="mt-1 text-[11px] text-emerald-700">
                        {formatFileSize(selectedServerAudio.size)} · آخر تعديل:{" "}
                        {formatServerDate(selectedServerAudio.modifiedAt)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleRemoveAudio}
                    className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={15} />
                    إلغاء الاختيار
                  </button>
                </div>
              )}

              {showServerBrowser && (
                <div className="rounded-xl border border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFDF8] dark:bg-[#26231F] p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-[#363636] dark:text-[#FAF6EC]">
                        الملفات الصوتية الموجودة على السيرفر
                      </h4>

                      <p className="mt-1 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
                        اختر ملفًا موجودًا بالفعل؛ لن يتم رفعه أو نسخه مرة أخرى.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => void loadServerAudios(1, serverSearch)}
                      disabled={isLoadingServerAudios}
                      className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] hover:bg-[#F0E8D6] disabled:opacity-50"
                    >
                      <RefreshCw
                        size={14}
                        className={isLoadingServerAudios ? "animate-spin" : ""}
                      />
                      تحديث
                    </button>
                  </div>

                  {/* SEARCH */}

                  <div className="mb-3 flex gap-2">
                    <div className="relative min-w-0 flex-1">
                      <Search
                        size={16}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8F887A] dark:text-[#B8B0A0]"
                      />

                      <input
                        value={serverSearch}
                        onChange={(e) => setServerSearch(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            setServerPage(1);
                            void loadServerAudios(1, serverSearch);
                          }
                        }}
                        placeholder="ابحث باسم الملف الصوتي..."
                        className="h-10 w-full rounded-lg border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] pr-9 pl-3 text-xs outline-none focus:border-[#B86E00] dark:focus:border-[#B86E00]"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setServerPage(1);
                        void loadServerAudios(1, serverSearch);
                      }}
                      className="h-10 rounded-lg bg-[#F7B83E] px-4 text-xs font-semibold text-white hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C]"
                    >
                      بحث
                    </button>
                  </div>

                  {serverAudiosError && (
                    <div className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                      {serverAudiosError}
                    </div>
                  )}

                  {/* FILES */}

                  {isLoadingServerAudios ? (
                    <div className="flex min-h-32 items-center justify-center gap-2 text-xs text-[#766F63] dark:text-[#B8B0A0]">
                      <RefreshCw size={16} className="animate-spin" />
                      جاري تحميل ملفات السيرفر...
                    </div>
                  ) : serverAudios.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-[#D8CEBA] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] py-10 text-center text-xs text-[#766F63] dark:text-[#B8B0A0]">
                      لا توجد ملفات صوتية مطابقة.
                    </div>
                  ) : (
                    <div className="max-h-100 space-y-2 overflow-y-auto">
                      {serverAudios.map((file) => {
                        const isSelected =
                          selectedServerAudio?.relativePath === file.relativePath;

                        return (
                          <button
                            key={file.relativePath}
                            type="button"
                            onClick={() => chooseServerAudio(file)}
                            className={`flex w-full items-center justify-between gap-3 rounded-lg border p-3 text-right transition max-[600px]:items-start ${
                              isSelected
                                ? "border-[#F7B83E] bg-[#FFF6E0] dark:border-[#F7B83E] dark:bg-[#26231F]"
                                : "border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:hover:bg-[#26231F]"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <FileAudio size={20} className="shrink-0 text-[#F7B83E]" />

                              <span className="min-w-0">
                                <span className="block truncate text-xs font-semibold text-[#363636] dark:text-[#FAF6EC]">
                                  {file.name}
                                </span>

                                <span className="mt-1 block truncate text-[10px] text-[#766F63] dark:text-[#B8B0A0]">
                                  {file.relativePath}
                                </span>

                                <span className="mt-1 block text-[10px] text-[#8F887A] dark:text-[#B8B0A0]">
                                  {formatFileSize(file.size)} ·{" "}
                                  {formatServerDate(file.modifiedAt)}
                                </span>
                              </span>
                            </span>

                            <span
                              className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-bold ${
                                isSelected
                                  ? "bg-[#F7B83E] text-[#2B2B2B]"
                                  : "bg-[#F0E8D6] dark:bg-[#38332D] text-[#766F63] dark:text-[#B8B0A0]"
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

                  <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">
                    <span>إجمالي الملفات: {serverTotal}</span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={serverPage <= 1 || isLoadingServerAudios}
                        onClick={() =>
                          void loadServerAudios(serverPage - 1, serverSearch)
                        }
                        className="rounded-md border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 py-1.5 disabled:opacity-40"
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
                          isLoadingServerAudios
                        }
                        onClick={() =>
                          void loadServerAudios(serverPage + 1, serverSearch)
                        }
                        className="rounded-md border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] px-3 py-1.5 disabled:opacity-40"
                      >
                        التالي
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {!showServerBrowser && selectedServerAudio && (
                <button
                  type="button"
                  onClick={openServerBrowser}
                  className="w-full rounded-lg border border-dashed border-[#D8CEBA] dark:border-[#4A443B] bg-[#FFFDF8] dark:bg-[#26231F] py-3 text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3] hover:border-blue-400 hover:bg-blue-50 hover:text-[#F7B83E]"
                >
                  تغيير الملف الصوتي من السيرفر
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ==================================================
          Motivational phrase
          ================================================== */}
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
          className="fixed inset-0 z-10000 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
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
                    راجع ملف الصوتيات السابق قبل الحفظ.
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
                      {duplicateMatches.productMatches.length} ملف صوتي
                    </span>
                  </div>

                  <div className="space-y-2">
                    {duplicateMatches.productMatches.map((match) => (
                      <div
                        key={`product-${match.audioCode ?? match.videoCode ?? match.productName}`}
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

                        {match.audioCode != null && (
                          <button
                            type="button"
                            onClick={() => {
                              window.open(
                                `/audios/edit/${match.audioCode}`,
                                "_blank",
                                "noopener,noreferrer"
                              );
                            }}
                            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#F7B83E]/50 px-3 py-2 text-[11px] font-semibold text-[#A96800] transition hover:bg-[#FFF6E0] dark:text-[#F7B83E] dark:hover:bg-[#38332D]"
                          >
                            <ExternalLink size={14} />
                            مشاهدة
                          </button>
                        )}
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
                      {duplicateMatches.eventMatches.length} ملف صوتي
                    </span>
                  </div>

                  <div className="space-y-2">
                    {duplicateMatches.eventMatches.map((match) => (
                      <div
                        key={`event-${match.audioCode ?? match.videoCode ?? match.productName}`}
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
                              `/audios/edit/${match.audioCode}`,
                              "_blank",
                              "noopener,noreferrer"
                            );
                          }}
                          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#F7B83E]/50 px-3 py-2 text-[11px] font-semibold text-[#A96800] transition hover:bg-[#FFF6E0] dark:text-[#F7B83E] dark:hover:bg-[#38332D]"
                        >
                          <ExternalLink size={14} />
                          مشاهدة  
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
                disabled={isSaving || isCheckingDuplicates}
                className="rounded-lg bg-[#F7B83E] px-4 py-2.5 text-xs font-bold text-[#2B2B2B] transition hover:bg-[#F0A81F] disabled:cursor-not-allowed disabled:opacity-60"
              >
                حفظ على أي حال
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


function AddAudioPageSkeleton({ darkMode }: { darkMode: boolean }) {
  const page = darkMode ? "bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]";
  const panel = darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white";
  const skeleton = darkMode ? "bg-[#4A443B]" : "bg-[#EDE5D5]";
  return (
    <main dir="rtl" aria-busy="true" className={`min-h-[calc(100vh-74px)] px-4 py-7 sm:px-6 sm:py-9 ${page}`}>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className={`h-3 w-14 animate-pulse rounded ${skeleton}`} />
          <div className={`h-3 w-3 animate-pulse rounded-full ${skeleton}`} />
          <div className={`h-3 w-28 animate-pulse rounded ${skeleton}`} />
        </div>
        <div className="flex gap-2">
          <div className={`h-10 w-24 animate-pulse rounded-lg ${skeleton}`} />
          <div className={`h-10 w-36 animate-pulse rounded-lg ${skeleton}`} />
        </div>
      </div>
      {[0, 1, 2].map((section) => (
        <section key={section} className={`mb-5 overflow-hidden rounded-[14px] border ${panel}`}>
          <div className={`border-b px-6 py-5 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
            <div className={`h-4 w-36 animate-pulse rounded ${skeleton}`} />
          </div>
          <div className="grid grid-cols-3 gap-5 p-6 max-[700px]:grid-cols-1">
            {Array.from({ length: section === 2 ? 1 : 6 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className={`h-3 w-20 animate-pulse rounded ${skeleton}`} />
                <div className={`h-11 w-full animate-pulse rounded-lg ${skeleton}`} />
              </div>
            ))}
          </div>
        </section>
      ))}
      <p className={`mt-5 text-center text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"}`}>جاري تحميل صفحة إضافة ملف صوتي...</p>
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





