"use client";

import { useState } from "react";
import { useEditAudio } from "@/app/hooks/useEditAudio";

import {
  Building2,
  Calendar,
  CalendarDays,
  FileAudio,
  Folder,
  Globe2,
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
  AudioLines,
  Workflow,
  Grid3X3,
  Grid2X2,
  Rows3,
  Pencil,
  AlertTriangle,
  X,
  ChevronRight,
  ChevronLeft,
  Download,
  RefreshCw,
  ChevronDown,
} from "lucide-react";

import { formatFileSize } from "@/app/helpers/videoHelper";
import { getArabicDayName } from "@/app/helpers/getArabicDayName";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/app/helpers/edit-video/editVideo.helpers";
import { useAuth } from "@/app/context/AuthContext";
// import SpeakersSelector from "../../ui/SpeakersSelector";
import AddItemModal from "@/app/(archive)/videos/add/AddItemModal";

type AudioSource = "device" | "server";

export default function EditAudioPage() {
  const { user, isLoading: isAuthLoading } = useAuth();

  const isViewer = user?.isViewer === true;

  const [audioSource, setAudioSource] = useState<AudioSource>("device");
  const [isServerBrowserOpen, setIsServerBrowserOpen] = useState(false);

  const {

    audioInputRef,
    dateInputRef,
    router,

    audioFile,
    audioUrl,
    audioDuration,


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

    // speakers,
    // speakersIsLoading,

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

    AudioLines: audioRecord,
    isAudioLoading,
    isAudioError,
    audioError,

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

    isAudioDragging,
    setIsAudioDragging,

    existingAudioFileName,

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

    hymnName,
    setHymnName,

    // speakerName,
    // setSpeakerName,

    // selectedSpeakerCode,
    // setSelectedSpeakerCode,

    // manualSpeakers,
    // setManualSpeakers,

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

    // Device audio
    handleAudioSelect,
    handleAudioDrop,
    handleRemoveAudio,


    // Save / submit / delete
    handleSave,
    handleSubmit,

    showDeleteModal,
    setShowDeleteModal,
    handleDelete,

    // Server audio browser
    serverFileName,
    serverAudios,
    serverSearch,
    serverPage,
    serverTotalPages,
    serverTotal,
    serverAudiosError,
    isLoadingServerAudios,

    openServerBrowser,
    closeServerBrowser,
    handleServerSearch,
    handleServerPageChange,
    handleServerAudioSelect,

    handleDownloadAudio,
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



  } = useEditAudio();

  const handleOpenServerBrowser = () => {
    setIsServerBrowserOpen(true);
    openServerBrowser();
  };

  const handleCloseServerBrowser = () => {
    setIsServerBrowserOpen(false);
    closeServerBrowser();
  };


  // ==================================================
  // LOADING
  // ==================================================

  if (
    authLoading ||
    !isAuthenticated ||
    isAudioLoading ||
    isAuthLoading
  ) {
    return (
      <main
        dir="rtl"
        className="mx-auto w-full max-w-300 px-5 py-17.5"
      >
        <div className="rounded-[14px] border border-[#e6eaf0] bg-white p-8 text-center text-sm text-[#718096]">
          جاري تحميل بيانات الصوت...
        </div>
      </main>
    );
  }

  // ==================================================
  // ERROR
  // ==================================================

  if (isAudioError || !audioRecord) {
    return (
      <main
        dir="rtl"
        className="mx-auto w-full max-w-300 px-5 py-17.5"
      >
        <div className="rounded-[14px] border border-red-100 bg-purple-50 p-8 text-center text-sm text-red-700">
          {getApiErrorMessage(
            audioError,
            "تعذر تحميل بيانات الصوت."
          )}
        </div>
      </main>
    );
  }

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <main
      dir="rtl"
      className="mx-auto w-full max-w-400 py-10"
    >
      {/* ==================================================
          PAGE HEADING
          ================================================== */}

      <div
        className="
          mb-6.25
          flex
          items-center
          justify-between
          gap-5
          max-[600px]:flex-col
          max-[600px]:items-start
        "
      >
        <div>
          <div className="flex items-center gap-3">
            <h2 className="mb-1 text-2xl font-bold text-[#172033]">
              تعديل الأوديو
            </h2>

            {!isViewer && audioRecord.RecordStatus === "DRAFT" && (
              <span
                className="
                  inline-flex
                  items-center
                  rounded-full
                  border
                  border-amber-200
                  bg-amber-50
                  px-3
                  py-1
                  text-[11px]
                  font-semibold
                  text-amber-700
                "
              >
                مسودة
              </span>
            )}
          </div>

          <p className="text-[13px] text-[#718096]">
            تعديل بيانات الأوديو وإدارة ملفاته داخل أرشيف الملفات الصوتية
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {!isViewer && (
            <>
              <button
                type="button"
                onClick={() => {
                  if (hasUnsavedChanges) {
                    setPendingNavigation("/audios/add");
                    setShowUnsavedModal(true);
                    return;
                  }

                  router.push("/audios/add");
                }}
                className="
                  inline-flex items-center gap-2 rounded-lg
                  border border-slate-200 bg-white px-4 py-2
                  text-sm font-semibold text-slate-700
                  transition hover:bg-slate-50
                "
              >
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
                    rounded-[9px] border border-red-200 bg-white px-4
                    text-xs font-semibold text-purple-600 transition
                    hover:bg-purple-50 disabled:cursor-not-allowed
                    disabled:opacity-60
                  "
                >
                  <Trash2 size={16} />
                  {isDeleting ? "جاري الحذف..." : "حذف"}
                </button>
              )}

              <button
                type="button"
                onClick={handleSave}
                disabled={
                  // !isFormInitialized ||
                  isSaving ||
                  isSubmitting ||
                  isDeleting ||
                  !canEdit ||
                  !hasUnsavedChanges ||
                  isSavingUpdate
                }
                className="
                  inline-flex h-10 items-center justify-center gap-2
                  rounded-[9px] bg-[#2563eb] px-4 text-xs font-semibold
                  text-white transition hover:bg-[#1d4ed8]
                  disabled:cursor-not-allowed disabled:opacity-60
                "
              >
                <Save size={16} />
                {isSaving ? "جاري الحفظ..." : "حفظ التعديلات"}
              </button>

              {audioRecord.RecordStatus === "DRAFT" && canEdit && (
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
                  {isSubmitting ? "جاري التقديم..." : "تقديم"}
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* ==================================================
          ERROR
          ================================================== */}

      {error && (
        <div
          className="
            mb-5 rounded-[9px] border border-red-200
            bg-purple-50 px-4 py-3 text-xs leading-7 text-red-700
          "
        >
          {error}
        </div>
      )}


      {/* ==================================================
          DEVICE AUDIO UPLOAD PROGRESS
          ================================================== */}

      {isSavingUpdate && audioFile && (
        <section className="mb-5 overflow-hidden rounded-[14px] border border-[#e6eaf0] bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {uploadPhase === "processing" ? (
                <RefreshCw
                  size={18}
                  className="animate-spin text-blue-600"
                />
              ) : (
                <UploadCloud size={18} className="text-blue-600" />
              )}

              <span className="text-sm font-semibold text-[#172033]">
                {uploadPhase === "processing"
                  ? "اكتمل الرفع، جاري معالجة الصوت..."
                  : "جاري رفع الصوت من الجهاز"}
              </span>
            </div>

            <span className="text-sm font-bold tabular-nums text-blue-600">
              {uploadProgress}%
            </span>
          </div>

          <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-200"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 text-xs text-[#718096]">
            <span className="max-w-[75%] truncate">
              {audioFile.name}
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
          AUDIO INFORMATION
          ================================================== */}

      {!isViewer && (
        <section
          className="
            mb-5.5 overflow-hidden rounded-[14px]
            border border-[#e6eaf0] bg-white
            shadow-[0_5px_20px_rgba(15,23,42,0.035)]
          "
        >
          {/* HEADER */}

          <div
            className="
              flex items-center justify-between border-b
              border-[#e6eaf0] px-6 py-5 max-[600px]:px-4
            "
          >
            <div className="flex flex-1 items-center gap-3">
              <div
                className="
                  flex h-9.5 w-9.5 shrink-0 items-center
                  justify-center rounded-[10px] bg-[#eef2ff]
                  text-[#4f46e5]
                "
              >
                <AudioLines size={20} />
              </div>

              <div>
                <h3 className="text-[15px] font-bold text-[#172033]">
                  بيانات الأوديو
                </h3>

                <span className="mt-0.5 block text-[11px] text-[#718096]">
                  المعلومات الأساسية للملف الصوتي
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
                    ? "bg-[#EEF4FF] text-[#2563EB]"
                    : "text-[#718096] hover:bg-[#F5F7FA] hover:text-[#2563EB]"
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
                    ? "bg-[#EEF4FF] text-[#2563EB]"
                    : "text-[#718096] hover:bg-[#F5F7FA] hover:text-[#2563EB]"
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
                    ? "bg-[#EEF4FF] text-[#2563EB]"
                    : "text-[#718096] hover:bg-[#F5F7FA] hover:text-[#2563EB]"
                }`}
              >
                <Rows3 size={17} />
              </button>
            </div>
          </div>

          {/* BODY */}

          <div className="p-6.25 max-[600px]:p-4">
            <div
              className={`
                grid gap-5
                ${
                  formLayout === "grid3"
                    ? "grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1"
                    : formLayout === "grid2"
                      ? "grid-cols-2 max-[600px]:grid-cols-1"
                      : "grid-cols-1"
                }
              `}
            >
              {/* DATE */}

              <FormGroup label="التاريخ" required>
                <InputWrapper icon={<Calendar size={16} />}>
                  <div
                    className={`${inputClass} relative w-full cursor-pointer`}
                    onClick={openDatePicker}
                  >
                    <div
                      className="
                        pointer-events-none flex h-full w-full
                        items-center overflow-hidden whitespace-nowrap
                        text-[13px] text-[#172033]
                      "
                    >
                      {date ? getArabicDayName(date) : "اختر التاريخ"}
                    </div>

                    <input
                      ref={dateInputRef}
                      type="datetime-local"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      disabled={isLocked}
                      className="
                        absolute inset-0 h-full w-full
                        cursor-pointer opacity-0
                      "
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
                    value={item}
                    onChange={(e) => setItem(e.target.value)}
                    className={selectClass}
                    disabled={isLocked || itemsIsLoading}
                  >
                    <option value="">
                      {itemsIsLoading
                        ? "جاري تحميل الاصناف ..."
                        : "اختر الصنف"}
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

              <FormGroup label="جهة انتاج 1" required>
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
                        ? "جاري تحميل جهة الانتاج..."
                        : "اختر جهة الانتاج"}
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

              <FormGroup label="جهة انتاج 2">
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
                  >
                    <option value="">
                      {productEntitiesTwoIsLoading
                        ? "جاري تحميل جهة الانتاج..."
                        : "اختر جهة الانتاج"}
                    </option>

                    {productEntitiesTwo.map((entity) => (
                      <option key={entity.Code} value={entity.Code}>
                        {entity.DescA}
                      </option>
                    ))}
                  </select>
                </SelectWrapper>
              </FormGroup>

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
                      {sectorsIsLoading
                        ? "جاري تحميل القطاعات..."
                        : "اختر القطاعات"}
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

              <FormGroup label="الترجمه">
                <SelectWrapper
                  isAdmin={isAdmin}
                  icon={<Languages size={16} />}
                  onAdd={() => openAddModal("translation")}
                  disabled={isLocked || translationsIsLoading}
                >
                  <select
                    value={translation}
                    onChange={(e) => setTranslation(e.target.value)}
                    className={selectClass}
                    disabled={isLocked || translationsIsLoading}
                  >
                    <option value="">
                      {translationsIsLoading
                        ? "جاري تحميل الترجمات ..."
                        : "اختر ترجمه للمنتج"}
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
                      {itemsTypeIsLoading
                        ? "جاري تحميل أنواع المنتجات..."
                        : "اختر نوع المنتج"}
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

              <FormGroup label="نوع الحدث">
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
                      {eventTypesIsLoading
                        ? "جاري تحميل أنواع الاحداث..."
                        : "اختر نوع الحدث"}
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
                      {productionLinesIsLoading
                        ? "جاري تحميل خطوط الانتاج..."
                        : "اختر خط إنتاج"}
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
                      {itemsSerIsLoading
                        ? "جاري تحميل التسلسل ..."
                        : "اختر تسلسل للمنتج"}
                    </option>

                    {itemsSer.map((itemSer) => (
                      <option key={itemSer.Code} value={itemSer.Code}>
                        {itemSer.DescA}
                      </option>
                    ))}
                  </select>
                </SelectWrapper>
              </FormGroup>

              {/* EVENT STATUS + EVENT NAME */}

              <div
                className="
                  col-span-1 grid grid-cols-[0.65fr_1.35fr]
                  items-end gap-5 max-[600px]:grid-cols-1
                "
              >
                <FormGroup label="حالة الحدث">
                  <div
                    className="
                      flex h-11 w-full items-center justify-between
                      rounded-[9px] border border-[#dfe5ed]
                      bg-[#fbfcfe] px-3
                    "
                  >
                    <span
                      className={`text-xs font-medium transition-colors ${
                        isRepeated ? "text-[#2563eb]" : "text-[#718096]"
                      }`}
                    >
                      {isRepeated ? "مكرر" : "غير مكرر"}
                    </span>

                    <label
                      className="
                        relative inline-flex h-5 w-9 shrink-0
                        cursor-pointer items-center
                      "
                    >
                      <input
                        type="checkbox"
                        checked={isRepeated}
                        disabled={isLocked || eventsIsLoading}
                        onChange={(e) => {
                          const checked = e.target.checked;

                          setIsRepeated(checked);
                          setEventName("");
                          setEventNameText("");
                          setShowEventSuggestions(false);
                        }}
                        className="peer sr-only"
                      />

                      <span
                        className="
                          absolute inset-0 rounded-full bg-[#cbd5e1]
                          transition-all duration-200
                          peer-checked:bg-[#2563eb]
                          peer-focus:ring-2 peer-focus:ring-blue-500/20
                        "
                      />

                      <span
                        className="
                          absolute right-4.5 top-0.5 h-4 w-4
                          rounded-full bg-white shadow-sm
                          transition-all duration-200
                          peer-checked:right-0.5
                        "
                      />
                    </label>
                  </div>
                </FormGroup>

                <FormGroup label="اسم الحدث">
                  {isRepeated ? (
                    <SelectWrapper icon={<CalendarDays size={16} />}>
                      <select
                        value={eventName}
                        onChange={(e) => setEventName(e.target.value)}
                        className={selectClass}
                        disabled={isLocked || eventsIsLoading}
                      >
                        <option value="">
                          {eventsIsLoading
                            ? "جاري تحميل الأحداث..."
                            : "اختر الحدث المكرر"}
                        </option>

                        {events.map((event) => (
                          <option key={event.Code} value={event.Code}>
                            {event.DescA}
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
                          placeholder="اكتب اسم الحدث"
                          className={inputClass}
                          disabled={isLocked}
                        />
                      </InputWrapper>

                      {showEventSuggestions && eventNameText.trim() && (
                        <div
                          className="
                            absolute right-0 left-0 top-[calc(100%+6px)]
                            z-50 overflow-hidden rounded-[9px]
                            border border-[#e6eaf0] bg-white
                            shadow-[0_10px_30px_rgba(15,23,42,0.10)]
                          "
                        >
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
                                  className="
                                    flex w-full items-center gap-2 px-3
                                    py-2.5 text-right text-xs text-[#334155]
                                    transition hover:bg-[#f5f8ff]
                                    hover:text-[#2563eb]
                                  "
                                >
                                  <CalendarDays
                                    size={14}
                                    className="shrink-0 text-[#94a3b8]"
                                  />

                                  <span className="truncate">
                                    {event.DescA}
                                  </span>
                                </button>
                              ))}
                            </div>
                          ) : (
                            <div className="p-3">
                              <div className="mb-2 text-[11px] text-[#718096]">
                                {eventName
                                  ? "تم تعديل اسم الحدث"
                                  : "لا يوجد حدث مطابق"}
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

                                      toast.success("تم تعديل الحدث بنجاح");
                                      return;
                                    }

                                    const result = await addEvent({
                                      DescA: value,
                                      isRepeated: false,
                                    }).unwrap();

                                    const newCode =
                                      result?.Code ?? result?.data?.Code;

                                    if (!newCode) {
                                      toast.error(
                                        "تمت إضافة الحدث ولكن لم يتم إرجاع الكود"
                                      );
                                      return;
                                    }

                                    setEventName(String(newCode));
                                    setEventNameText(value);
                                    setOriginalEventNameText(value);
                                    setShowEventSuggestions(false);

                                    await refetchEvents();

                                    toast.success("تمت إضافة الحدث بنجاح");
                                  } catch (error: unknown) {
                                    console.error("Event Error:", error);

                                    toast.error(
                                      getApiErrorMessage(
                                        error,
                                        "حدث خطأ أثناء حفظ الحدث"
                                      )
                                    );
                                  }
                                }}
                                className="
                                  flex h-9 w-full items-center
                                  justify-center gap-2 rounded-lg
                                  bg-[#2563eb] px-3 text-xs font-semibold
                                  text-white transition hover:bg-[#1d4ed8]
                                  active:scale-[0.98]
                                  disabled:cursor-not-allowed disabled:opacity-50
                                "
                              >
                                {eventName ? (
                                  <>
                                    <Pencil size={15} />
                                    {isUpdatingEvent
                                      ? "جاري التعديل..."
                                      : `تعديل "${eventNameText.trim()}"`}
                                  </>
                                ) : (
                                  <>
                                    <Plus size={15} />
                                    {isAddingEvent
                                      ? "جاري الإضافة..."
                                      : `إضافة "${eventNameText.trim()}"`}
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
                      {songsIsLoading
                        ? "جاري تحميل الترانيم..."
                        : "اختر ترنيمه"}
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

              {/* <FormGroup label="اسم المتكلم">
                <SpeakersSelector
                  onAdd={() => openAddModal("speaker")}
                  isAdmin={isAdmin}
                  speakers={speakers}
                  selectedCodes={selectedSpeakerCode}
                  manualSpeakers={manualSpeakers}
                  disabled={isLocked}
                  loading={speakersIsLoading}
                  onSelectedChange={setSelectedSpeakerCode}
                  onManualChange={setManualSpeakers}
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
                      disabled={isLocked || contentTypesIsLoading}
                    >
                      <option value="">
                        {contentTypesIsLoading
                          ? "جاري تحميل أنواع المحتوى..."
                          : "اختر نوع المحتوى"}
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
              <div
                className="
                  grid grid-cols-4 gap-5
                  max-[1100px]:grid-cols-2
                  max-[600px]:grid-cols-1
                "
              >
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
                      disabled={isLocked || channelsIsLoading}
                    >
                      <option value="">
                        {channelsIsLoading
                          ? "جاري تحميل القنوات..."
                          : "اختر قناة"}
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
                  <InputWrapper icon={<AudioLines size={16} />}>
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
                    <div className="mb-2 text-[11px] font-semibold text-[#718096]">
                      روابط النشر
                    </div>

                    <div className="grid grid-cols-3 gap-3 max-[600px]:grid-cols-1">
                      <a
                        href={youtubeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          flex h-10 items-center justify-center gap-2
                          rounded-[9px] border border-red-200 bg-white
                          px-3 text-xs font-semibold text-purple-600
                          transition hover:bg-purple-50
                        "
                      >
                        <AudioLines size={15} />
                        فتح YouTube
                      </a>

                      <a
                        href={facebookLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          flex h-10 items-center justify-center gap-2
                          rounded-[9px] border border-blue-200 bg-white
                          px-3 text-xs font-semibold text-blue-600
                          transition hover:bg-blue-50
                        "
                      >
                        <Share2 size={15} />
                        فتح Facebook
                      </a>

                      <a
                        href={instagramLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          flex h-10 items-center justify-center gap-2
                          rounded-[9px] border border-pink-200 bg-white
                          px-3 text-xs font-semibold text-pink-600
                          transition hover:bg-pink-50
                        "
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
      )}

      {/* ==================================================
          PRODUCT CONTENT
          ================================================== */}

      {!isViewer && (
        <section
          className="
            mt-5 overflow-hidden rounded-[14px]
            border border-[#e6eaf0] bg-white
            shadow-[0_5px_20px_rgba(15,23,42,0.035)]
          "
        >
          <div
            className="
              flex items-center gap-3 border-b
              border-[#e6eaf0] px-6 py-4 max-[600px]:px-4
            "
          >
            <div
              className="
                flex h-9.5 w-9.5 items-center justify-center
                rounded-[10px] bg-[#eef2ff] text-[#4f46e5]
              "
            >
              <Package size={19} />
            </div>

            <div>
              <h3 className="text-[15px] font-bold text-[#172033]">
                محتوى المنتج
              </h3>

              <span className="mt-0.5 block text-[11px] text-[#718096]">
                البيانات الأساسية لمحتوى المنتج
              </span>
            </div>
          </div>

          <div className="p-6 max-[600px]:p-4">
            <div
              className="
                grid grid-cols-5 gap-5
                max-[1100px]:grid-cols-3
                max-[700px]:grid-cols-2
                max-[500px]:grid-cols-1
              "
            >
              <FormGroup label="المحتوى 1">
                <InputWrapper icon={<Package size={16} />}>
                  <input
                    type="text"
                    value={content1}
                    onChange={(e) => setContent1(e.target.value)}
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
                    onChange={(e) => setContent2(e.target.value)}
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
                    onChange={(e) => setContent3(e.target.value)}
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
                    onChange={(e) => setContent4(e.target.value)}
                    placeholder="المحتوى 4"
                    className={inputClass}
                    disabled={isLocked}
                  />
                </InputWrapper>
              </FormGroup>

              <FormGroup label="المحتوى 5">
                <InputWrapper icon={<Package size={16} />}>
                  <input
                    type="text"
                    value={content5}
                    onChange={(e) => setContent5(e.target.value)}
                    placeholder="المحتوى 5"
                    className={inputClass}
                    disabled={isLocked}
                  />
                </InputWrapper>
              </FormGroup>
            </div>
          </div>
        </section>
      )}

      {/* ==================================================
          AUDIO FILE
          ================================================== */}

      <section
        className="
          mb-5.5 overflow-hidden rounded-[14px]
          border border-[#e6eaf0] bg-white
          shadow-[0_5px_20px_rgba(15,23,42,0.035)]
        "
      >
        {/* HEADER */}
        <div
          className="
            flex min-h-19.5 items-center justify-between gap-3
            border-b border-[#e6eaf0] px-6 py-5
            max-[600px]:flex-col max-[600px]:items-start
            max-[600px]:px-4
          "
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-purple-50 text-purple-600">
              <FileAudio size={20} />
            </div>

            <div>
              <h3 className="text-[15px] font-bold text-[#172033]">
                ملف الصوت
              </h3>

              <span className="mt-0.5 block text-[11px] text-[#718096]">
                {isViewer
                  ? "استماع للصوت"
                  : "اختر ملف الصوت المراد إضافته للأرشيف"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!isViewer && (
              <span className="max-w-full truncate text-xs text-[#718096]">
                {audioFile?.name ||
                  serverFileName ||
                  existingAudioFileName ||
                  "لم يتم اختيار ملف صوتي"}
              </span>
            )}

            {isViewer && (
              <button
                type="button"
                onClick={handleDownloadAudio}
                disabled={!audioRecord}
                className="
                  inline-flex h-9 items-center justify-center gap-2
                  rounded-lg border border-blue-200 bg-blue-50
                  px-4 text-xs font-semibold text-blue-700
                  transition hover:bg-blue-100
                  disabled:cursor-not-allowed disabled:opacity-50
                "
              >
                <Download size={16} />
                تحميل الملف الصوتي
              </button>
            )}
          </div>
        </div>

        {/* <div
          className="
            flex min-h-19.5 items-center justify-between gap-3
            border-b border-[#e6eaf0] px-6 py-5
            max-[600px]:flex-col max-[600px]:items-start
            max-[600px]:px-4
          "
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-purple-50 text-purple-600">
              <FileAudio size={20} />
            </div>

            <div>
              <h3 className="text-[15px] font-bold text-[#172033]">
                ملف الصوت
              </h3>

              <span className="mt-0.5 block text-[11px] text-[#718096]">
                {isViewer
                  ? "استماع للصوت"
                  : "اختر ملف الصوت المراد إضافته للأرشيف"}
              </span>
            </div>
          </div>

          {!isViewer && (
            <span className="max-w-full truncate text-xs text-[#718096]">
              {audioFile?.name ||
                serverFileName ||
                existingAudioFileName ||
                "لم يتم اختيار ملف صوتي"}
            </span>
          )}
        </div> */}

        {/* BODY */}

        <div className="p-6 max-[600px]:p-4">
          {isViewer ? (
            audioUrl ? (
              <div className="overflow-hidden rounded-xl border border-[#e6eaf0] bg-black">
                <audio
                  src={audioUrl}
                  controls
                                    preload="metadata"
                  className="w-full"
                >
                  متصفحك لا يدعم تشغيل الملف الصوتي.
                </audio>
              </div>
            ) : (
              <div className="flex min-h-64 items-center justify-center rounded-xl bg-slate-50 text-sm text-slate-500">
                <div className="text-center">
                  <FileAudio
                    size={42}
                    className="mx-auto mb-3 text-slate-300"
                  />
                  لا يوجد ملف صوتي متاح للمشاهدة
                </div>
              </div>
            )
          ) : (
            <>
              {/* Hidden device input */}

              <input
                ref={audioInputRef}
                type="file"
                accept="audio/*,.mp3,.wav,.m4a,.aac,.ogg,.oga,.flac,.wma,.aiff,.aif,.opus,.amr"
                onChange={handleAudioSelect}
                disabled={isLocked}
                hidden
              />

              {/* SOURCE SELECTOR */}

              <div className="mb-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setAudioSource("device");
                    handleCloseServerBrowser();

                    audioInputRef.current?.click();
                  }}
                  disabled={isLocked}
                  className={`
                    flex h-12 items-center justify-center gap-2
                    rounded-lg border text-sm font-semibold transition
                    ${
                      audioSource === "device"
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }
                    disabled:cursor-not-allowed disabled:opacity-50
                  `}
                >
                  <UploadCloud size={18} />
                  رفع من الجهاز
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAudioSource("server");
                    openServerBrowser();
                  }}
                  disabled={isLocked}
                  className={`
                    flex h-12 items-center justify-center gap-2
                    rounded-lg border text-sm font-semibold transition
                    ${
                      audioSource === "server"
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }
                    disabled:cursor-not-allowed disabled:opacity-50
                  `}
                >
                  <Folder size={18} />
                  اختيار من السيرفر
                </button>
              </div>

              {/* DEVICE UPLOAD */}

              {audioSource === "device" && (
                <div
                  onDragOver={(event) => {
                    event.preventDefault();

                    if (!isLocked) {
                      setIsAudioDragging(true);
                    }
                  }}
                  onDragLeave={(event) => {
                    if (
                      !event.currentTarget.contains(
                        event.relatedTarget as Node
                      )
                    ) {
                      setIsAudioDragging(false);
                    }
                  }}
                  onDrop={handleAudioDrop}
                  className={`
                    rounded-xl border-2 border-dashed p-3
                    transition-colors
                    ${
                      isAudioDragging
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200"
                    }
                  `}
                >
                  <div className="mb-3 text-center text-xs text-slate-500">
                    اسحب الصوت من جهازك وأفلته هنا، أو اضغط لاختياره
                  </div>

                  {!audioFile ? (
                    <button
                      type="button"
                      onClick={() => audioInputRef.current?.click()}
                      disabled={isLocked}
                      className="
                        flex min-h-48 w-full flex-col items-center
                        justify-center rounded-xl border border-dashed
                        border-slate-300 bg-slate-50 px-5 text-center
                        transition hover:border-blue-400 hover:bg-blue-50
                        disabled:cursor-not-allowed disabled:opacity-50
                      "
                    >
                      <UploadCloud
                        size={32}
                        className="mb-3 text-blue-600"
                      />

                      <span className="text-sm font-bold text-slate-700">
                        اختر ملف صوتي من جهازك
                      </span>

                      <span className="mt-2 text-xs text-slate-400">
                        MP3 · WAV · M4A · AAC · OGG · FLAC
                      </span>
                    </button>
                  ) : (
                    <div className="rounded-xl border border-slate-200 bg-white p-4">
                      {audioUrl && (
                        <div className="mb-4 overflow-hidden rounded-lg bg-black">
                          <audio
                            src={audioUrl}
                            controls
                                                        preload="metadata"
                            className="w-full"
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <FileAudio
                            className="shrink-0 text-purple-600"
                            size={25}
                          />

                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-800">
                              {audioFile.name}
                            </p>

                            <p className="text-xs text-slate-400">
                              {formatFileSize(audioFile.size)}
                              {audioDuration ? ` · ${audioDuration}` : ""}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleRemoveAudio}
                          disabled={isLocked}
                          className="
                            rounded-lg border border-red-200 p-2
                            text-purple-600 transition hover:bg-purple-50
                            disabled:cursor-not-allowed disabled:opacity-50
                          "
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* SERVER AUDIO BROWSER */}

              {audioSource === "server" && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  {/* Browser header */}

                  <div className="border-b border-slate-200 p-4">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div>
                        <h4 className="text-sm font-bold text-slate-800">
                          الملفات الصوتية الموجودة على السيرفر
                        </h4>

                        <p className="mt-1 text-[11px] text-slate-400">
                          اختر ملف صوتي موجودًا بالفعل دون إعادة رفعه
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          handleCloseServerBrowser();
                          setAudioSource("device");
                        }}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100"
                        aria-label="إغلاق متصفح السيرفر"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    {/* Search */}

                    <input
                      type="search"
                      value={serverSearch}
                      onChange={(e) => handleServerSearch(e.target.value)}
                      placeholder="ابحث باسم الصوت..."
                      className="
                        h-10 w-full rounded-lg border border-slate-200
                        px-3 text-sm outline-none transition
                        focus:border-blue-400 focus:ring-2
                        focus:ring-blue-100
                      "
                    />
                  </div>

                  {/* Browser content */}

                  <div className="max-h-80 overflow-y-auto">
                    {isLoadingServerAudios ? (
                      <div className="p-8 text-center text-sm text-slate-500">
                        <div className="mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
                        جاري تحميل الملفات الصوتية من السيرفر...
                      </div>
                    ) : serverAudiosError ? (
                      <div className="p-6 text-center">
                        <AlertTriangle
                          size={28}
                          className="mx-auto mb-2 text-red-400"
                        />

                        <p className="text-sm text-purple-600">
                          {getApiErrorMessage(
                            serverAudiosError,
                            "تعذر تحميل الملفات الصوتية من السيرفر."
                          )}
                        </p>

                        <button
                          type="button"
                          onClick={handleOpenServerBrowser}
                          className="
                            mt-3 rounded-lg bg-blue-600 px-4 py-2
                            text-xs font-semibold text-white
                            hover:bg-blue-700
                          "
                        >
                          إعادة المحاولة
                        </button>
                      </div>
                    ) : serverAudios.length === 0 ? (
                      <div className="p-8 text-center text-sm text-slate-500">
                        <Folder
                          size={30}
                          className="mx-auto mb-3 text-slate-300"
                        />

                        لا توجد ملفات صوتية مطابقة للبحث
                      </div>
                    ) : (
                      serverAudios.map((serverAudio) => {
                        const isSelected =
                          serverFileName === serverAudio.name ||
                          serverFileName === serverAudio.relativePath;

                        return (
                          <button
                            key={serverAudio.relativePath}
                            type="button"
                            onClick={() => {
                              handleServerAudioSelect(serverAudio.relativePath);
                              handleCloseServerBrowser();
                            }}
                            className={`
                              flex w-full items-center gap-3
                              border-b border-slate-100 p-3
                              text-right transition hover:bg-blue-50
                              ${
                                isSelected
                                  ? "bg-blue-50"
                                  : "bg-white"
                              }
                            `}
                          >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
                              <FileAudio size={21} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-slate-700">
                                {serverAudio.name}
                              </p>

                              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-slate-400">
                                <span>
                                  {formatFileSize(serverAudio.size)}
                                </span>

                                {serverAudio.modifiedAt && (
                                  <span>
                                    {new Date(
                                      serverAudio.modifiedAt
                                    ).toLocaleDateString("ar-EG")}
                                  </span>
                                )}
                              </div>
                            </div>

                            {isSelected && (
                              <span className="shrink-0 text-xs font-semibold text-blue-600">
                                تم الاختيار
                              </span>
                            )}
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* Pagination */}

                  {!isLoadingServerAudios &&
                    !serverAudiosError &&
                    serverTotalPages > 1 && (
                      <div
                        className="
                          flex items-center justify-between gap-3
                          border-t border-slate-200 bg-slate-50
                          px-4 py-3
                        "
                      >
                        <span className="text-[11px] text-slate-500">
                          {serverTotal} ملف صوتي
                          <span className="mx-1">·</span>
                          صفحة {serverPage} من {serverTotalPages}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleServerPageChange(serverPage - 1)
                            }
                            disabled={serverPage <= 1}
                            className="
                              inline-flex h-8 items-center gap-1
                              rounded-lg border border-slate-200
                              bg-white px-3 text-xs font-medium
                              text-slate-600 transition hover:bg-slate-100
                              disabled:cursor-not-allowed disabled:opacity-40
                            "
                          >
                            <ChevronRight size={14} />
                            السابق
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleServerPageChange(serverPage + 1)
                            }
                            disabled={serverPage >= serverTotalPages}
                            className="
                              inline-flex h-8 items-center gap-1
                              rounded-lg border border-slate-200
                              bg-white px-3 text-xs font-medium
                              text-slate-600 transition hover:bg-slate-100
                              disabled:cursor-not-allowed disabled:opacity-40
                            "
                          >
                            التالي
                            <ChevronLeft size={14} />
                          </button>
                        </div>
                      </div>
                    )}
                </div>
              )}

              {/* CURRENT SERVER AUDIO */}

              {audioSource === "server" &&
                !isServerBrowserOpen &&
                serverFileName && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-blue-200 bg-blue-50/50">
                    {audioUrl && (
                      <div className="overflow-hidden bg-black">
                        <audio
                          src={audioUrl}
                          controls
                                                    preload="metadata"
                          className="w-full"
                        >
                          متصفحك لا يدعم تشغيل الملف الصوتي.
                        </audio>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3 p-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <FileAudio
                          size={24}
                          className="shrink-0 text-blue-600"
                        />

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {serverFileName}
                          </p>

                          <p className="mt-1 text-[11px] text-blue-600">
                            ملف صوتي مختار من السيرفر
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleOpenServerBrowser}
                        disabled={isLocked}
                        className="
                          inline-flex shrink-0 items-center gap-2
                          rounded-lg border border-blue-200 bg-white
                          px-3 py-2 text-xs font-semibold text-blue-600
                          transition hover:bg-blue-50
                          disabled:cursor-not-allowed disabled:opacity-50
                        "
                      >
                        <Folder size={14} />
                        تغيير الملف الصوتي
                      </button>
                    </div>
                  </div>
                )}

              {/* CURRENT AUDIO - no replacement selected */}

              {audioSource === "device" &&
                !audioFile &&
                existingAudioFileName && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
                    {audioUrl && (
                      <div className="overflow-hidden bg-black">
                        <audio
                          src={audioUrl}
                          controls
                                                    preload="metadata"
                          className="w-full"
                        >
                          متصفحك لا يدعم تشغيل الملف الصوتي.
                        </audio>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-3 p-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <FileAudio
                          size={24}
                          className="shrink-0 text-slate-500"
                        />

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {existingAudioFileName}
                          </p>

                          <p className="mt-1 text-[11px] text-slate-400">
                            الصوت الحالي
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => audioInputRef.current?.click()}
                        disabled={isLocked}
                        className="
                          inline-flex shrink-0 items-center gap-2
                          rounded-lg border border-slate-200 bg-white
                          px-3 py-2 text-xs font-semibold text-slate-600
                          transition hover:bg-slate-50
                          disabled:cursor-not-allowed disabled:opacity-50
                        "
                      >
                        <UploadCloud size={14} />
                        استبدال الملف الصوتي
                      </button>
                    </div>
                  </div>
                )}
            </>
          )}
        </div>
      </section>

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
            className="
              w-full max-w-md overflow-hidden rounded-2xl
              border border-slate-200 bg-white shadow-2xl
            "
          >
            <div className="flex items-start gap-4 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <AlertTriangle size={25} />
              </div>

              <div className="flex-1">
                <h3
                  id="unsaved-title"
                  className="text-lg font-bold text-slate-900"
                >
                  تعديلات غير محفوظة
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  أنت أجريت تعديلات على بيانات الصوت ولم تحفظها بعد.
                  هل تريد الخروج بدون حفظ التغييرات؟
                </p>
              </div>

              <button
                type="button"
                onClick={cancelNavigation}
                aria-label="إغلاق النافذة"
                className="
                  rounded-lg p-1.5 text-slate-400 transition
                  hover:bg-slate-100 hover:text-slate-700
                "
              >
                <X size={19} />
              </button>
            </div>

            <div
              className="
                flex flex-col-reverse gap-3 border-t border-slate-100
                bg-slate-50 p-4 sm:flex-row sm:justify-start
              "
            >
              <button
                type="button"
                onClick={cancelNavigation}
                className="
                  rounded-lg border border-slate-200 bg-white
                  px-5 py-2.5 text-sm font-semibold text-slate-700
                  transition hover:bg-slate-100
                "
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
            className="
              w-full max-w-md overflow-hidden rounded-2xl
              border border-slate-200 bg-white shadow-2xl
            "
          >
            <div className="flex items-start gap-4 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <Trash2 size={25} />
              </div>

              <div className="flex-1">
                <h3
                  id="delete-modal-title"
                  className="text-lg font-bold text-slate-900"
                >
                  تأكيد حذف الصوت
                </h3>

                <p className="mt-2 text-sm leading-7 text-slate-600">
                  هل أنت متأكد أنك تريد حذف هذا الصوت؟

                  <span className="mt-1 block font-semibold text-purple-600">
                    لا يمكن التراجع عن هذه العملية.
                  </span>
                </p>
              </div>
            </div>

            <div
              className="
                flex flex-col-reverse gap-3 border-t border-slate-100
                bg-slate-50 p-4 sm:flex-row sm:justify-start
              "
            >
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setShowDeleteModal(false)}
                className="
                  rounded-lg border border-slate-200 bg-white
                  px-5 py-2.5 text-sm font-semibold text-slate-700
                  transition hover:bg-slate-100
                  disabled:cursor-not-allowed disabled:opacity-50
                "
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
      <label className="text-xs font-semibold text-[#4a5568]">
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
    <div className="relative w-full">
      <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#a0aec0]">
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
      <div className="relative min-w-0 flex-1">
        <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#a0aec0]">
          {icon}
        </span>

        <span className="pointer-events-none absolute left-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#718096]">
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
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[9px] border border-[#dfe5ed] bg-white text-[#718096] transition-all duration-200 hover:border-[#2563eb] hover:bg-[#eff6ff] hover:text-[#2563eb] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={18} strokeWidth={2} />
        </button>
      )}
    </div>
  );
}

// ==================================================
// INPUT STYLE
// ==================================================

const inputClass = `
  h-11
  w-full
  rounded-[9px]
  border
  border-[#dfe5ed]
  bg-[#fbfcfe]
  pr-[42px]
  pl-3
  text-xs
  text-[#172033]
  outline-none
  transition
  placeholder:text-[#a0aec0]
  focus:border-[#2563eb]
  focus:bg-white
  focus:ring-[3px]
  focus:ring-blue-500/10
`;

// ==================================================
// SELECT STYLE
// ==================================================

const selectClass = `
  h-11
  w-full
  appearance-none
  rounded-[9px]
  border
  border-[#dfe5ed]
  bg-[#fbfcfe]
  pr-[42px]
  pl-[38px]
  text-xs
  text-[#172033]
  outline-none
  transition
  cursor-pointer
  focus:border-[#2563eb]
  focus:bg-white
  focus:ring-[3px]
  focus:ring-blue-500/10
`;




