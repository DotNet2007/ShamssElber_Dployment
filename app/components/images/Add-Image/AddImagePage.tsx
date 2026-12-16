/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useAddImage } from "@/app/hooks/useAddImage";
import { useSavedTheme } from "@/app/components/Layout/navbar";

import {
  AlertTriangle,
  Building2,
  Calendar,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ExternalLink,
  FileImage,
  Folder,
  Grid2X2,
  Grid3X3,
  HardDrive,
  Home,
  Image as ImageIcon,
  Layers,
  ListOrdered,
  Package,
  Plus,
  RefreshCw,
  Rows3,
  Save,
  Search,
  Trash2,
  UploadCloud,
  Workflow,
  X,
} from "lucide-react";


import AddItemModal from "@/app/(archive)/videos/add/AddItemModal";
import { formatFileSize, formatServerDate } from "@/app/helpers/videoHelper";
import { getArabicDayName } from "@/app/helpers/getArabicDayName";
import { useRef } from "react";
import Link from "next/link";
import { toast } from "sonner";


export default function AddImagePage() {
  const darkMode = useSavedTheme();
  const nextInputRef = useRef<HTMLSelectElement>(null);

  const {
    isAdmin, authLoading, isAuthenticated,
    imageInputRef, dateInputRef,
    imageSource, imageFile, imageUrl, isImageDragging,
    handleImageSelect, handleImageDragOver, handleImageDragLeave,
    handleImageDrop, handleRemoveImage,
    showServerBrowser, serverImages, serverSearch, setServerSearch,
    serverPage, setServerPage, serverTotalPages, serverTotal,
    serverImagesError, isLoadingServerImages, loadServerImages,
    openServerBrowser, chooseServerImage, chooseDeviceSource, selectedServerImage,
    date, setDate, openDatePicker,
    content5, setContent5, contentType, setContentType, remarks, setRemarks,
    itemsType, itemsTypeIsLoading, eventTypes, eventTypesIsLoading,
    productionLines, productionLinesIsLoading, sectors, sectorsIsLoading,
    productEntitiesOne, productEntitiesOneIsLoading,
    productEntitiesTwo, productEntitiesTwoIsLoading,
    events, eventsIsLoading, refetchEvents, items, itemsIsLoading,
    itemsSer, itemsSerIsLoading, contentTypes, contentTypesIsLoading,
    addEvent, isAddingEvent,
    productType, setProductType, item, setItem, productName, setProductName,
    productSerial, setProductSerial, production1, setProduction1,
    production2, setProduction2, productionLine, setProductionLine,
    isLiturgiesServices, sector, setSector,
    eventType, setEventType, eventName, setEventName,
    eventNameText, setEventNameText, showEventSuggestions,
    setShowEventSuggestions, filteredEvents,
    isRepeated, setIsRepeated, formLayout, changeFormLayout,
    uploadProgress, uploadPhase, isSaving, error,
    isAddModalOpen, newValue, setNewValue, openAddModal, closeAddModal,
    getAddModalTitle, handleAddItem, isAddingLookup,
    handleRefresh, handleSave, handleSaveAnyway,
    showDuplicateModal, duplicateMatches, isCheckingDuplicates,
    closeDuplicateModal, motivationalPhrase, isPhraseLoading,
  } = useAddImage();

  if (authLoading) return <AddImagePageSkeleton darkMode={darkMode} />;
  if (!isAuthenticated) return null;

  const textMuted = "text-[#766F63] dark:text-[#B8B0A0]";



  return (
    <main dir="rtl" className={`w-auto max-w-none px-4 py-7 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8.75 transition-colors duration-200 ${darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"}`}>
      
      {/* ===== PAGE HEADING ===== */}

      <div className="mb-6.25 flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
        <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm">
          <Link href="/" className={`flex items-center gap-1.5 transition-colors ${darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-[#5E5A52] hover:text-[#9A5B00]"}`}>
            <Home size={15} strokeWidth={1.8} /><span>الرئيسية</span>
          </Link>
          <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-[#E6DCC6]"} />
          <span className={`flex items-center gap-1.5 font-semibold ${darkMode ? "text-[#B8B0A0]" : "text-[#5E5A52]"}`}>
            <ImageIcon size={15} strokeWidth={1.8} /> أرشيف الصور
          </span>
          <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-[#E6DCC6]"} />
          <span aria-current="page" className={`flex items-center gap-1.5 font-semibold ${darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]"}`}>
            <ImageIcon size={15} strokeWidth={1.8} /> إضافة منتج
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

      {error && <div className="mb-5 rounded-[9px] border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 px-4 py-3 text-xs leading-7 text-red-700 dark:text-red-300"> {error}</div> }

      {/* ===== UPLOAD PROGRESS ===== */}
      {isSaving && (
        <section className="mb-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <UploadCloud size={19} className="text-[#F7B83E]" />
              {imageSource === "server" ? "جاري إنشاء المسودة باستخدام صورة السيرفر..." : uploadPhase === "uploading" ? "جاري رفع الصورة..." : "تم رفع الصورة، جاري حفظ البيانات..."}
            </div>
            <span className="text-sm font-bold tabular-nums text-[#F7B83E]">{uploadProgress}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F0E8D6] dark:bg-[#38332D]">
            <div className="h-full rounded-full bg-[#F7B83E] transition-[width] duration-200" style={{ width: `${uploadProgress}%` }} />
          </div>
          <p className={`mt-3 text-[11px] ${textMuted}`}>{imageSource === "server" ? "يتم ربط المسودة بالصورة الموجودة على السيرفر دون نقلها." : uploadPhase === "uploading" ? "يتم نقل الصورة إلى السيرفر." : "في انتظار استجابة السيرفر."}</p>
        </section>
      )}

      {/* ===== IMAGE INFORMATION ===== */}
      <section className="mb-5.5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
        <div className="flex items-center justify-between border-b border-[#E6DCC6] px-6 py-5 dark:border-[#4A443B] max-[600px]:px-4">
            
            <div className="flex flex-1 items-center gap-3">
                <div className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#26231F] text-[#F7B83E]">
                    <ImageIcon size={20} /> 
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
            <LayoutButton active={formLayout === "grid3"} onClick={() => changeFormLayout("grid3")}><Grid3X3 size={17} /></LayoutButton>
            <LayoutButton active={formLayout === "grid2"} onClick={() => changeFormLayout("grid2")}><Grid2X2 size={17} /></LayoutButton>
            <LayoutButton active={formLayout === "full"} onClick={() => changeFormLayout("full")}><Rows3 size={17} /></LayoutButton>
          </div>
        </div>

        <div className="p-6 max-[600px]:p-4">
          <div className={`grid gap-5 ${formLayout === "grid3" ? "grid-cols-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1" : formLayout === "grid2" ? "grid-cols-2 max-[600px]:grid-cols-1" : "grid-cols-1"}`}>
            
            {/* DATE */}
            <FormGroup label="التاريخ" required>
              <InputWrapper icon={<Calendar size={16} />}>
                <div onClick={openDatePicker} className={`${inputClass} relative flex cursor-pointer items-center`}>
                  <span className="pointer-events-none">{getArabicDayName(date)}</span>
                  <input ref={dateInputRef} type="date" value={date} onChange={(e) => { setDate(e.target.value); requestAnimationFrame(() => { nextInputRef.current?.focus(); nextInputRef.current?.click(); }); }} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" tabIndex={-1} />
                </div>
              </InputWrapper>
            </FormGroup>

            {/* ITEM */}
            <FormGroup label="الصنف" required>
                <SelectWrapper isAdmin={isAdmin} icon={<Folder size={16} />} onAdd={() => openAddModal("item")} >
                    <select ref={nextInputRef} value={item} onChange={(e) => setItem(e.target.value)} className={selectClass} disabled={itemsIsLoading} >
                        <option value=""> {itemsIsLoading ? "جاري تحميل الأصناف..." : "اختر الصنف"} </option>
                        {items.map((entry: any) => (<option key={entry.Code} value={entry.Code}> {entry.DescA} </option>))}
                    </select>
                </SelectWrapper>
            </FormGroup>

            {/* PRODUCTION 1 */}
            <FormGroup label="حركة الانتاج" required>
                <SelectWrapper isAdmin={isAdmin} icon={<Building2 size={16} />} onAdd={() => openAddModal("production1")} >
                    <select value={production1} onChange={(e) => { setProduction1(e.target.value); setProduction2(""); }} className={selectClass} disabled={productEntitiesOneIsLoading} >
                        <option value="">{productEntitiesOneIsLoading ? "جاري تحميل حركة الانتاج..." : "اختر حركة الانتاج"}</option>
                        {productEntitiesOne.map((entry: any) => ( <option key={entry.Code} value={entry.Code}> {entry.DescA} </option>))}
                    </select>
                </SelectWrapper>
            </FormGroup>

            {/* PRODUCTION 2 */}
            {isLiturgiesServices && (
                <FormGroup label="جهة الانتاج" required>
                    <SelectWrapper isAdmin={isAdmin} icon={<Building2 size={16} />} onAdd={() => openAddModal("production2")} >
                        <select value={production2} onChange={(e) => setProduction2(e.target.value)} className={selectClass} disabled={productEntitiesTwoIsLoading} required >
                            <option value=""> {productEntitiesTwoIsLoading ? "جاري تحميل جهة الانتاج..." : "اختر جهة الانتاج"} </option>
                            {productEntitiesTwo.map((entry: any) => (<option key={entry.Code} value={entry.Code}>{entry.DescA}</option>))}
                        </select>
                    </SelectWrapper>
                </FormGroup>
            )}

            {/* SECTOR */}
            <FormGroup label="القطاع" required>
                <SelectWrapper isAdmin={isAdmin} icon={<Layers size={16} />} onAdd={() => openAddModal("sector")} >
                    <select value={sector} onChange={(e) => setSector(e.target.value)} className={selectClass} disabled={sectorsIsLoading} >
                        <option value=""> {sectorsIsLoading ? "جاري تحميل القطاعات..." : "اختر القطاع"} </option>
                        {sectors.map((entry: any) => ( <option key={entry.Code} value={entry.Code}> {entry.DescA} </option> ))}
                    </select>
                </SelectWrapper>
            </FormGroup>

            {/* PRODUCT TYPE */}
            <FormGroup label="نوع المنتج">
                <SelectWrapper isAdmin={isAdmin} icon={<Package size={16} />} onAdd={() => openAddModal("productType")} >
                    <select value={productType} onChange={(e) => setProductType(e.target.value)} className={selectClass} disabled={itemsTypeIsLoading} >
                        <option value=""> {itemsTypeIsLoading ? "جاري تحميل أنواع المنتجات..." : "اختر نوع المنتج"} </option>
                        {itemsType.map((entry: any) => ( <option key={entry.Code} value={entry.Code}> {entry.DescA} </option> ))}
                    </select>
                </SelectWrapper>
            </FormGroup>

            {/* EVENT TYPE */}
            <FormGroup label="نوع ال Event">
                <SelectWrapper isAdmin={isAdmin} icon={<CalendarDays size={16} />} onAdd={() => openAddModal("eventType")} >
                    <select value={eventType} onChange={(e) => setEventType(e.target.value)} className={selectClass} disabled={eventTypesIsLoading} >
                        <option value=""> {eventTypesIsLoading ? "جاري تحميل أنواع ال Events ..." : "اختر نوع ال Event"} </option>
                        {eventTypes.map((entry: any) => (<option key={entry.Code} value={entry.Code}>{entry.DescA}</option>))}
                    </select>
                </SelectWrapper>
            </FormGroup>

            {/* PRODUCTION LINE */}
            <FormGroup label="خط الانتاج">
                <SelectWrapper isAdmin={isAdmin} icon={<Workflow size={16} />} onAdd={() => openAddModal("productionLine")} >
                    <select value={productionLine} onChange={(e) => setProductionLine(e.target.value)} className={selectClass} disabled={productionLinesIsLoading} >
                        <option value=""> {productionLinesIsLoading ? "جاري تحميل خطوط الانتاج..." : "اختر خط انتاج"} </option>
                        {productionLines.map((entry: any) => ( <option key={entry.Code} value={entry.Code}> {entry.DescA} </option> ))}
                    </select>
                </SelectWrapper>
            </FormGroup>

            {/* PRODUCT NAME */}
            <FormGroup label="اسم المنتج" required>
                <InputWrapper icon={<Package size={16} />}>
                    <input type="text" value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="اسم المنتج" className={inputClass} />
                </InputWrapper>
            </FormGroup>

            {/* PRODUCT SERIAL */}
            <FormGroup label="تسلسل المنتج">
                <SelectWrapper isAdmin={isAdmin} icon={<ListOrdered size={16} />} onAdd={() => openAddModal("productSerial")} >
                    <select value={productSerial} onChange={(e) => setProductSerial(e.target.value)} className={selectClass} disabled={itemsSerIsLoading} >
                        <option value=""> {itemsSerIsLoading ? "جاري تحميل التسلسل..." : "اختر تسلسل المنتج"} </option>
                        {itemsSer.map((entry: any) => ( <option key={entry.Code} value={entry.Code}> {entry.DescA} </option> ))}
                    </select>
                </SelectWrapper>
            </FormGroup>

            {/* REPEATED + EVENT NAME */}
            <div className="col-span-1 grid grid-cols-[0.65fr_1.35fr] items-start gap-5 max-[600px]:grid-cols-1">
                <FormGroup label="حالة ال Event">
                <div className="flex h-11 w-full items-center justify-between rounded-[9px] border border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFFFF] dark:bg-[#26231F] px-3">
                    <span className={`text-xs font-medium transition-colors ${ isRepeated ? "text-[#F7B83E] dark:text-[#F7B83E]" : "text-[#766F63] dark:text-[#B8B0A0]" }`} >{isRepeated ? "مكرر" : "غير مكرر"}</span>
                    <label className="relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center">
                        <input type="checkbox" checked={isRepeated} onChange={(e) => { setIsRepeated(e.target.checked); setEventName(""); setEventNameText(""); }} className="peer sr-only" />
                        <span className="absolute inset-0 rounded-full bg-[#E6DCC6] transition-all duration-200 peer-checked:bg-[#F7B83E] dark:bg-[#F7B83E] peer-focus:ring-2 peer-focus:ring-[#B86E00]/20" />
                        <span className="absolute right-4.5 top-0.5 h-4 w-4 rounded-full bg-white dark:bg-[#2E2A25] shadow-sm transition-all duration-200 peer-checked:right-0.5" />
                    </label>
                </div>
                </FormGroup>

                <FormGroup label="اسم ال Event">
                    {isRepeated ? (
                        <SelectWrapper icon={<CalendarDays size={16} />}>
                            <select value={eventName} onChange={(e) => setEventName(e.target.value)} className={selectClass} disabled={eventsIsLoading} >
                                <option value="">{eventsIsLoading ? "جاري تحميل الأحداث..." : "اختر الحدث المكرر"}</option>
                                {events.filter((entry: any) => entry.IsRepeated === true).map((entry: any) => (<option key={entry.Code} value={entry.Code}>{entry.DescA}</option>))}
                            </select>
                        </SelectWrapper>
                    ) : (
                        <div className="relative w-full">
                            <InputWrapper icon={<CalendarDays size={16} />}>
                                <input type="text" value={eventNameText} onChange={(e) => { const value = e.target.value; setEventNameText(value); setEventName(""); setShowEventSuggestions(value.trim().length > 0); }} onFocus={() => { if (eventNameText.trim()) { setShowEventSuggestions(true); } }} onBlur={() => { setTimeout(() => { setShowEventSuggestions(false); }, 150); }} placeholder="اكتب اسم ال Event" className={inputClass} />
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

            {/* CONTENT TYPE */}
            {isAdmin && (
                <FormGroup label="نوع المحتوى">
                    <SelectWrapper icon={<Layers size={16} />}>
                        <select value={contentType} onChange={(e) => setContentType(e.target.value)} className={selectClass} disabled={contentTypesIsLoading} >
                            <option value=""> {contentTypesIsLoading ? "جاري تحميل أنواع المحتوى..." : "اختر نوع المحتوى"} </option>
                            {contentTypes.map((entry: any) => ( <option key={entry.Code} value={entry.Code}> {entry.DescA} </option> ))}
                        </select>
                    </SelectWrapper>
                </FormGroup>
            )}
             
          </div>
        </div>
      </section>

      {/* ===== PRODUCT CONTENT ===== */}
      <section className="mt-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
        <SectionHeader icon={<Package size={19} />} title="محتوى المنتج" description="البيانات الأساسية لمحتوى المنتج" />
        
        <div className="p-6 max-[600px]:p-4">

            <div className="grid grid-cols-2 gap-5 max-[600px]:grid-cols-1 max-[600px]:p-4">
                <div className="col-span-full">
                    <FormGroup label="شخصيات محورية">
                        <InputWrapper icon={<Package size={16} />}>
                        <input value={content5} onChange={(e) => setContent5(e.target.value)} placeholder="شخصية محورية" className={inputClass} />
                        </InputWrapper>
                    </FormGroup>
                </div>
            
                <div className="col-span-full">
                    <FormGroup label="ملاحظات">
                    <textarea value={remarks} onChange={(e) => setRemarks(e.target.value)} maxLength={1000} rows={4} placeholder="اكتب أي ملاحظات إضافية..." className="w-full resize-y rounded-[9px] border border-[#E6DCC6] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#F7B83E] dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC]" />
                    <div className={`mt-1 text-left text-[11px] ${textMuted}`}>{remarks.length}/1000</div>
                    </FormGroup>
                </div>
            </div>

        </div>
      </section>

      {/* ===== IMAGE FILE ===== */}
      <section className="mb-5.5 mt-5 overflow-hidden rounded-[14px] border border-[#E6DCC6] dark:border-[#4A443B] bg-white dark:bg-[#2E2A25] shadow-[0_5px_20px_rgba(15,23,42,0.035)]">
        
        <div className="flex min-h-19.5 items-center justify-between gap-3 border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-5 max-[600px]:flex-col max-[600px]:items-start max-[600px]:px-4">
          <SectionHeader icon={<FileImage size={20} />} title="ملف الصورة" description="اختر الصورة المراد إضافتها إلى الأرشيف" />
          <span className={`text-xs ${textMuted}`}>{imageSource === "server" ? selectedServerImage?.name ?? "لم يتم اختيار صورة من السيرفر" : imageFile?.name ?? "لم يتم اختيار صورة"}</span>
        </div>

        <div className="p-6 max-[600px]:p-4">
          <input ref={imageInputRef} type="file" accept="image/*,.jpg,.jpeg,.png,.webp,.gif,.tif,.tiff,.bmp" onChange={handleImageSelect} hidden />
          <div className="mb-5 grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
            <SourceButton active={imageSource === "device"} onClick={chooseDeviceSource}><UploadCloud size={18} /> اختيار من الجهاز</SourceButton>
            <SourceButton active={imageSource === "server"} onClick={openServerBrowser}><HardDrive size={18} /> اختيار من ملفات السيرفر</SourceButton>
          </div>

          {imageSource === "device" ? (
            <div onDragOver={handleImageDragOver} onDragLeave={handleImageDragLeave} onDrop={handleImageDrop} className={`rounded-xl border-2 border-dashed p-3 transition-colors ${isImageDragging ? "border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#26231F]" : "border-transparent"}`}>
              <p className={`mb-3 text-center text-xs ${textMuted}`}>اسحب الصورة وأفلتها هنا، أو اضغط لاختيارها من جهازك</p>
              {!imageFile ? (
                <button type="button" onClick={() => imageInputRef.current?.click()} className="flex min-h-57.5 w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#E6DCC6] bg-[#FFFDF8] px-5 text-center transition hover:border-[#F7B83E] hover:bg-[#FFF6E0] dark:border-[#4A443B] dark:bg-[#26231F]">
                  <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF6E0] text-[#B86E00] dark:bg-[#38332D] dark:text-[#F7B83E]"><UploadCloud size={30} /></span>
                  <strong className="mb-1 text-sm">لم يتم اختيار صورة</strong>
                  <span className={`text-xs ${textMuted}`}>اضغط هنا لاختيار صورة من جهازك</span>
                  <span className={`mt-3 text-[11px] ${textMuted}`}>JPG · PNG · WEBP · GIF · TIFF</span>
                </button>
              ) : (
                <div className="overflow-hidden rounded-xl border border-[#E6DCC6] dark:border-[#4A443B]">
                  {imageUrl ? <div className="flex max-h-140 min-h-60 items-center justify-center bg-[#F4F0E8] p-3 dark:bg-[#1F1D1A]"><img src={imageUrl} alt="معاينة الصورة المختارة" className="max-h-130 max-w-full object-contain" /></div> : null}
                  <div className="flex items-center justify-between gap-4 bg-white p-4 dark:bg-[#2E2A25] max-[600px]:flex-col max-[600px]:items-stretch">
                    <div className="flex min-w-0 items-center gap-3">
                      <FileImage size={22} className="shrink-0 text-[#F7B83E]" />
                      <div className="min-w-0"><p className="truncate text-sm font-semibold">{imageFile.name}</p><p className={`mt-1 text-[11px] ${textMuted}`}>{formatFileSize(imageFile.size)}</p></div>
                    </div>
                    <button type="button" onClick={handleRemoveImage} className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 text-xs font-semibold text-red-500 hover:bg-red-50"><Trash2 size={15} /> حذف الصورة</button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {selectedServerImage && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 max-[600px]:flex-col max-[600px]:items-stretch">
                  <div className="flex min-w-0 items-center gap-3">
                    <HardDrive className="shrink-0 text-emerald-700" size={22} />
                    <div className="min-w-0"><p className="truncate text-sm font-bold text-emerald-900">{selectedServerImage.name}</p><p className="mt-1 break-all text-[11px] text-emerald-700">{selectedServerImage.relativePath}</p><p className="mt-1 text-[11px] text-emerald-700">{formatFileSize(selectedServerImage.size)} · آخر تعديل: {formatServerDate(selectedServerImage.modifiedAt)}</p></div>
                  </div>
                  <button type="button" onClick={handleRemoveImage} className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg border border-red-200 bg-white px-3 text-xs font-semibold text-red-500 hover:bg-red-50"><Trash2 size={15} /> إلغاء الاختيار</button>
                </div>
              )}
              {showServerBrowser && (
                <div className="rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] p-4 dark:border-[#4A443B] dark:bg-[#26231F]">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <div><h4 className="text-sm font-bold">الصور الموجودة على السيرفر</h4><p className={`mt-1 text-[11px] ${textMuted}`}>اختر صورة موجودة بالفعل؛ لن يتم رفعها أو نسخها مرة أخرى.</p></div>
                    <button type="button" onClick={() => void loadServerImages(1, serverSearch)} disabled={isLoadingServerImages} className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E6DCC6] bg-white px-3 text-xs font-semibold dark:border-[#4A443B] dark:bg-[#2E2A25] disabled:opacity-50"><RefreshCw size={14} className={isLoadingServerImages ? "animate-spin" : ""} /> تحديث</button>
                  </div>
                  <div className="mb-3 flex gap-2">
                    <div className="relative min-w-0 flex-1"><Search size={16} className={`absolute right-3 top-1/2 -translate-y-1/2 ${textMuted}`} /><input value={serverSearch} onChange={(e) => setServerSearch(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { setServerPage(1); void loadServerImages(1, serverSearch); } }} placeholder="ابحث باسم الصورة..." className="h-10 w-full rounded-lg border border-[#E6DCC6] bg-white pr-9 pl-3 text-xs outline-none focus:border-[#B86E00] dark:border-[#4A443B] dark:bg-[#2E2A25]" /></div>
                    <button type="button" onClick={() => { setServerPage(1); void loadServerImages(1, serverSearch); }} className="h-10 rounded-lg bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B]">بحث</button>
                  </div>
                  {serverImagesError && <div className="mb-3 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">{serverImagesError}</div>}
                  {isLoadingServerImages ? <div className={`flex min-h-32 items-center justify-center gap-2 text-xs ${textMuted}`}><RefreshCw size={16} className="animate-spin" /> جاري تحميل صور السيرفر...</div> : serverImages.length === 0 ? <div className={`rounded-lg border border-dashed border-[#D8CEBA] bg-white py-10 text-center text-xs dark:border-[#4A443B] dark:bg-[#2E2A25] ${textMuted}`}>لا توجد صور مطابقة.</div> : (
                    <div className="grid max-h-110 grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-3 lg:grid-cols-4">
                      {serverImages.map((file) => {
                        const selected = selectedServerImage?.relativePath === file.relativePath;
                        return <button key={file.relativePath} type="button" onClick={() => chooseServerImage(file)} className={`overflow-hidden rounded-lg border text-right transition ${selected ? "border-[#F7B83E] bg-[#FFF6E0] dark:bg-[#38332D]" : "border-[#E6DCC6] bg-white hover:border-[#F7B83E] dark:border-[#4A443B] dark:bg-[#2E2A25]"}`}>
                          <div className="flex h-32 items-center justify-center bg-[#F4F0E8] dark:bg-[#1F1D1A]"><ImageIcon size={32} className="text-[#B8A98E]" /></div>
                          <div className="p-2.5"><p className="truncate text-xs font-semibold">{file.name}</p><p className={`mt-1 text-[10px] ${textMuted}`}>{formatFileSize(file.size)}</p><span className={`mt-2 inline-block rounded-md px-2 py-1 text-[10px] font-bold ${selected ? "bg-[#F7B83E] text-[#2B2B2B]" : "bg-[#F0E8D6] text-[#766F63] dark:bg-[#38332D] dark:text-[#B8B0A0]"}`}>{selected ? "تم الاختيار" : "اختيار"}</span></div>
                        </button>;
                      })}
                    </div>
                  )}
                  <div className={`mt-3 flex items-center justify-between gap-3 text-[11px] ${textMuted}`}>
                    <span>إجمالي الصور: {serverTotal}</span>
                    <div className="flex items-center gap-2">
                      <button type="button" disabled={serverPage <= 1 || isLoadingServerImages} onClick={() => void loadServerImages(serverPage - 1, serverSearch)} className="rounded-md border border-[#E6DCC6] px-3 py-1.5 disabled:opacity-40 dark:border-[#4A443B]">السابق</button>
                      <span>{serverPage} / {serverTotalPages}</span>
                      <button type="button" disabled={serverPage >= serverTotalPages || isLoadingServerImages} onClick={() => void loadServerImages(serverPage + 1, serverSearch)} className="rounded-md border border-[#E6DCC6] px-3 py-1.5 disabled:opacity-40 dark:border-[#4A443B]">التالي</button>
                    </div>
                  </div>
                </div>
              )}
              {!showServerBrowser && selectedServerImage && <button type="button" onClick={openServerBrowser} className="w-full rounded-lg border border-dashed border-[#D8CEBA] py-3 text-xs font-semibold hover:border-[#F7B83E]">تغيير الصورة من السيرفر</button>}
            </div>
          )}
        </div>
      </section>

      <section className={`group relative mt-8 overflow-hidden rounded-3xl border px-6 py-9 text-center shadow-sm sm:px-10 sm:py-12 ${darkMode ? "border-[#66502D] bg-[linear-gradient(135deg,#29251F_0%,#383025_50%,#30271D_100%)]" : "border-[#EAD8AE] bg-[linear-gradient(135deg,#FFF1D1_0%,#FFF9EA_48%,#F6E7C8_100%)]"}`}>
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
          <blockquote className={`max-w-3xl text-center text-lg font-extrabold leading-loose sm:text-xl lg:text-2xl ${darkMode ? "text-[#FAF6EC]" : "text-[#403526]"}`}>{isPhraseLoading ? "جاري تحميل رسالتك التحفيزية..." : motivationalPhrase || "ما نحفظه اليوم، يصبح نورًا يهتدي به الغد"}</blockquote>
          <div className="mt-5 flex items-center gap-3"><span className="h-px w-12 bg-[#C77A00]/30" /><span className="h-2 w-2 rotate-45 bg-[#C77A00]" /><span className="h-px w-12 bg-[#C77A00]/30" /></div>
        </div>
      </section>

      {showDuplicateModal && (
        <div className="fixed inset-0 z-10000 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && closeDuplicateModal()}>
          <section role="dialog" aria-modal="true" className={`max-h-[88vh] w-full max-w-2xl overflow-hidden rounded-2xl border shadow-2xl ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#FAF6EC]" : "border-[#E6DCC6] bg-white text-[#363636]"}`}>
            <header className="flex items-center justify-between border-b border-[#E6DCC6] px-5 py-4 dark:border-[#4A443B]">
              <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500"><AlertTriangle size={21} /></span><div><h2 className="text-sm font-bold">تم العثور على بيانات مكررة</h2><p className={`mt-1 text-[11px] ${textMuted}`}>راجع الصور السابقة قبل الحفظ.</p></div></div>
              <button type="button" onClick={closeDuplicateModal} className="rounded-lg p-2"><X size={18} /></button>
            </header>
            <div className="max-h-[calc(88vh-150px)] space-y-4 overflow-y-auto p-5">
              {duplicateMatches.productMatches.length > 0 && <DuplicateGroup title="اسم المنتج مكرر" matches={duplicateMatches.productMatches} />}
              {duplicateMatches.eventMatches.length > 0 && <DuplicateGroup title="الحدث مستخدم سابقًا" matches={duplicateMatches.eventMatches} />}
            </div>
            <footer className="flex justify-end gap-2 border-t border-[#E6DCC6] bg-[#FFFDF8] px-5 py-4 dark:border-[#4A443B] dark:bg-[#26231F]">
              <button type="button" onClick={closeDuplicateModal} className="rounded-lg border border-[#D8CEBA] px-4 py-2.5 text-xs font-semibold">إلغاء</button>
              <button type="button" onClick={handleSaveAnyway} disabled={isSaving || isCheckingDuplicates} className="rounded-lg bg-[#F7B83E] px-4 py-2.5 text-xs font-bold text-[#2B2B2B] disabled:opacity-60">حفظ على أي حال</button>
            </footer>
          </section>
        </div>
      )}

      <AddItemModal isOpen={isAddModalOpen} title={getAddModalTitle()} value={newValue} onChange={setNewValue} onClose={closeAddModal} onSave={handleAddItem} loading={isAddingLookup} />
    </main>
  );
}

function DuplicateGroup({ title, matches }: { title: string; matches: any[] }) {
  return <section><h3 className="mb-3 text-xs font-bold">{title}</h3><div className="space-y-2">{matches.map((match, index) => <div key={`${match.imageCode ?? match.videoCode ?? match.productName}-${index}`} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] p-3 dark:border-[#4A443B] dark:bg-[#26231F]"><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">{match.productName || "بدون اسم"}</p><p className="mt-1 text-[11px] text-[#766F63] dark:text-[#B8B0A0]">اسم الحدث: {match.eventName || "—"}</p><p className="mt-1 text-[10px] text-[#8F887A]">{match.date ? new Date(match.date).toLocaleDateString("ar-EG") : "—"}</p></div>{match.imageCode != null && <button type="button" onClick={() => window.open(`/images/edit/${match.imageCode}`, "_blank", "noopener,noreferrer")} className="inline-flex items-center gap-2 rounded-lg border border-[#F7B83E]/50 px-3 py-2 text-[11px] font-semibold text-[#A96800] dark:text-[#F7B83E]"><ExternalLink size={14} /> مشاهدة</button>}</div>)}</div></section>;
}

function AddImagePageSkeleton({ darkMode }: { darkMode: boolean }) {
  const page = darkMode ? "bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]";
  const panel = darkMode ? "border-[#4A443B] bg-[#2E2A25]" : "border-[#E6DCC6] bg-white";
  const skeleton = darkMode ? "bg-[#4A443B]" : "bg-[#EDE5D5]";
  return <main dir="rtl" aria-busy="true" className={`min-h-[calc(100vh-74px)] px-4 py-7 sm:px-6 sm:py-9 ${page}`}><div className="mb-6 flex items-center justify-between gap-4"><div className={`h-3 w-40 animate-pulse rounded ${skeleton}`} /><div className="flex gap-2"><div className={`h-10 w-24 animate-pulse rounded-lg ${skeleton}`} /><div className={`h-10 w-36 animate-pulse rounded-lg ${skeleton}`} /></div></div>{[0,1,2].map((section) => <section key={section} className={`mb-5 overflow-hidden rounded-[14px] border ${panel}`}><div className={`border-b px-6 py-5 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}><div className={`h-4 w-36 animate-pulse rounded ${skeleton}`} /></div><div className="grid grid-cols-3 gap-5 p-6 max-[700px]:grid-cols-1">{Array.from({length: section === 2 ? 1 : 6}).map((_,i) => <div key={i} className="space-y-2"><div className={`h-3 w-20 animate-pulse rounded ${skeleton}`} /><div className={`h-11 w-full animate-pulse rounded-lg ${skeleton}`} /></div>)}</div></section>)}<p className={`mt-5 text-center text-xs ${darkMode ? "text-[#B8B0A0]" : "text-[#8F887A]"}`}>جاري تحميل صفحة إضافة صورة...</p></main>;
}

function SectionHeader({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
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

function FormGroup({ label, children, required = false }: { label: string; children: React.ReactNode; required?: boolean }) {
  return <div className="flex min-w-0 flex-col gap-1.75"><label className="text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3]">{label}{required && <span className="mr-1 text-[14px] font-bold text-red-500">*</span>}</label>{children}</div>;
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

function LayoutButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" onClick={onClick} className={`rounded-md p-1.5 transition ${active ? "bg-[#FFF6E0] text-[#F7B83E] dark:bg-[#26231F]" : "text-[#766F63] hover:bg-[#FFFDF8] hover:text-[#F7B83E] dark:text-[#B8B0A0] dark:hover:bg-[#26231F]"}`}>{children}</button>;
}

function SourceButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button type="button" onClick={onClick} className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${active ? "border-[#F7B83E] bg-[#FFF6E0] text-[#9A5B00] dark:bg-[#26231F] dark:text-[#F7B83E]" : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0] dark:border-[#4A443B] dark:bg-[#2E2A25] dark:text-[#E6E0D3]"}`}>{children}</button>;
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


