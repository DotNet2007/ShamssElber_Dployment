



// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";
// import {
//   User,
//   UserPlus,
//   X,
//   Check,
//   ChevronDown,
//   Plus,
// } from "lucide-react";
// import { useSavedTheme } from "@/app/components/Layout/navbar";

// type Speaker = {
//   Code: number;
//   DescA: string | null;
// };

// type Props = {
//   speakers: Speaker[];
//   selectedCodes: number | null;
//   manualSpeakers: string[];
//   isAdmin: boolean;
//   disabled?: boolean;
//   loading?: boolean;
//   onSelectedChange: (code: number | null) => void;
//   onManualChange: (names: string[]) => void;
//   onAdd: () => void;
// };

// export default function SpeakersSelector({
//   speakers,
//   selectedCodes,
//   manualSpeakers,
//   isAdmin,
//   disabled = false,
//   loading = false,
//   onSelectedChange,
//   onManualChange,
//   onAdd,
// }: Props) {
//   const darkMode = useSavedTheme();

//   const [search, setSearch] = useState("");
//   const [manualInput, setManualInput] = useState("");
//   const [showList, setShowList] = useState(false);
//   const [showManualInput, setShowManualInput] = useState(false);

//   const dropdownRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         dropdownRef.current &&
//         !dropdownRef.current.contains(event.target as Node)
//       ) {
//         setShowList(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const filteredSpeakers = useMemo(
//     () =>
//       speakers.filter((speaker) =>
//         (speaker.DescA || "").toLowerCase().includes(search.toLowerCase())
//       ),
//     [speakers, search]
//   );

//   const toggleSpeaker = (code: number) => {
//     if (disabled) return;
//     onSelectedChange(selectedCodes === code ? null : code);
//   };

//   const addManualSpeaker = () => {
//     const name = manualInput.trim();
//     if (!name) return;

//     const alreadyExists = manualSpeakers.some(
//       (item) => item.toLowerCase() === name.toLowerCase()
//     );

//     if (alreadyExists) {
//       setManualInput("");
//       return;
//     }

//     onManualChange([...manualSpeakers, name]);
//     setManualInput("");
//     setShowManualInput(false);
//   };

//   const removeManualSpeaker = (name: string) => {
//     onManualChange(manualSpeakers.filter((item) => item !== name));
//   };

//   const selectedSpeaker = speakers.find(
//     (speaker) => speaker.Code === selectedCodes
//   );

//   const fieldClass = darkMode
//     ? "border-[#303030] bg-[#111111] text-[#F5F5F5] placeholder:text-[#737373] focus-within:border-[#FFAD70]"
//     : "border-[#dfe5ed] bg-[#fbfcfe] text-[#172033] placeholder:text-[#a0aec0] focus-within:border-[#E66A22]";

//   const mutedText = darkMode ? "text-[#A3A3A3]" : "text-slate-500";
//   const dropdownClass = darkMode
//     ? "border-[#292929] bg-[#080808] shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
//     : "border-slate-200 bg-white shadow-xl";
//   const neutralButton = darkMode
//     ? "text-[#D4D4D4] hover:bg-[#202020] hover:text-[#FFAD70]"
//     : "text-slate-500 hover:bg-slate-100";
//   // const manualAccent = darkMode
//   //   ? "border-[#5A3824] bg-[#211909] text-[#FFAD70]"
//   //   : "border-emerald-100 bg-emerald-50 text-emerald-700";

//   return (
//     <div dir="rtl" className={darkMode ? "text-[#F5F5F5]" : "text-[#172033]"}>
//       {/* Registered speakers */}
//       <div className="relative z-50 space-y-2">
//         <div className="flex items-center gap-2">
//           <div ref={dropdownRef} className="relative z-50 min-w-0 flex-1">
//             <div
//               className={`flex h-11 items-center gap-2 rounded-lg border px-3 transition-colors ${fieldClass}`}
//             >
//               <User
//                 size={16}
//                 className={`shrink-0 ${darkMode ? "text-[#A3A3A3]" : "text-slate-400"}`}
//               />

//               <input
//                 value={search}
//                 onChange={(e) => {
//                   setSearch(e.target.value);
//                   setShowList(true);
//                 }}
//                 onFocus={() => setShowList(true)}
//                 placeholder="اختر متكلم أو ابحث عنه ..."
//                 disabled={disabled || loading}
//                 className="w-full bg-transparent text-xs outline-none disabled:cursor-not-allowed"
//               />

//               <button
//                 type="button"
//                 onClick={() => setShowList((prev) => !prev)}
//                 disabled={disabled || loading}
//                 aria-label={showList ? "إغلاق القائمة" : "فتح القائمة"}
//                 className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition disabled:cursor-not-allowed disabled:opacity-50 ${neutralButton}`}
//               >
//                 <ChevronDown
//                   size={17}
//                   className={`transition-transform duration-200 ${
//                     showList ? "rotate-180" : ""
//                   }`}
//                 />
//               </button>
//             </div>

//             {showList && !disabled && (
//               <div
//                 className={`absolute right-0 left-0 top-full z-9000 mt-1 max-h-37 overflow-y-auto rounded-lg border p-1 ${dropdownClass}`}
//               >
//                 {loading ? (
//                   <p className={`p-3 text-center text-xs ${mutedText}`}>
//                     جاري تحميل المتكلمين...
//                   </p>
//                 ) : filteredSpeakers.length === 0 ? (
//                   <p className={`p-3 text-center text-xs ${mutedText}`}>
//                     لا يوجد متكلم مطابق
//                   </p>
//                 ) : (
//                   filteredSpeakers.map((speaker) => {
//                     const checked = selectedCodes === speaker.Code;

//                     return (
//                       <button
//                         key={speaker.Code}
//                         type="button"
//                         onClick={() => toggleSpeaker(speaker.Code)}
//                         className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-right text-xs transition ${
//                           checked
//                             ? darkMode
//                               ? "bg-[#211909] text-[#FFAD70]"
//                               : "bg-[#FFF3EA] text-[#C6531B]"
//                             : darkMode
//                               ? "text-[#D4D4D4] hover:bg-[#202020]"
//                               : "text-slate-700 hover:bg-slate-50"
//                         }`}
//                       >
//                         <span className="flex items-center gap-2">
//                           <User size={14} />
//                           {speaker.DescA}
//                         </span>
//                         {checked && <Check size={15} />}
//                       </button>
//                     );
//                   })
//                 )}
//               </div>
//             )}
//           </div>

//           {isAdmin && (
//             <button
//               type="button"
//               title="إضافة متكلم للقائمة الرئيسية"
//               aria-label="إضافة متكلم"
//               onClick={onAdd}
//               disabled={disabled}
//               className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[9px] border transition-all duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${
//                 darkMode
//                   ? "border-[#303030] bg-[#111111] text-[#D4D4D4] hover:border-[#FFAD70] hover:bg-[#211909] hover:text-[#FFAD70]"
//                   : "border-[#dfe5ed] bg-white text-[#718096] hover:border-[#E66A22] hover:bg-[#FFF3EA] hover:text-[#C6531B]"
//               }`}
//             >
//               <Plus size={18} strokeWidth={2} />
//             </button>
//           )}
//         </div>

//         {/* Selected registered speaker */}
//         <div className="flex flex-wrap gap-2">
//           {selectedSpeaker && (
//             <span
//               className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
//                 darkMode
//                   ? "border-[#5A3824] bg-[#211909] text-[#FFAD70]"
//                   : "border-[#F4D5C2] bg-[#FFF3EA] text-[#C6531B]"
//               }`}
//             >
//               {selectedSpeaker.DescA}
//               {!disabled && (
//                 <button
//                   type="button"
//                   onClick={() => onSelectedChange(null)}
//                   aria-label={`حذف ${selectedSpeaker.DescA}`}
//                   className="transition hover:text-red-500"
//                 >
//                   <X size={13} />
//                 </button>
//               )}
//             </span>
//           )}
//         </div>
//       </div>

//       {/* Manual speakers */}
//       <div className="relative mt-2 space-y-3 pt-3">
//         <div className="flex items-center justify-between">
//           {!disabled && (
//             <>
//               <button
//                 type="button"
//                 onClick={() => setShowManualInput((prev) => !prev)}
//                 className={`inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold transition-colors ${
//                   darkMode
//                     ? "text-[#D4D4D4] hover:text-[#FFAD70]"
//                     : "text-slate-600 hover:text-[#C6531B]"
//                 }`}
//               >
//                 <UserPlus size={14} />
//                 {showManualInput ? "إلغاء إضافة متكلم" : "إضافة متكلم"}
//               </button>

//               <span
//                 className={`text-[10px] ${
//                   darkMode ? "text-[#FFAD70]" : "text-emerald-600"
//                 }`}
//               >
//                 لا يضافون إلى القائمة الرئيسية
//               </span>
//             </>
//           )}
//         </div>

//         {showManualInput && !disabled && (
//           <div
//             className={`flex items-center gap-2 rounded-lg border p-2 ${
//               darkMode
//                 ? "border-[#5A3824] bg-[#211909]"
//                 : "border-emerald-100 bg-emerald-50/50"
//             }`}
//           >
//             <input
//               value={manualInput}
//               onChange={(e) => setManualInput(e.target.value)}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter") {
//                   e.preventDefault();
//                   addManualSpeaker();
//                 }
//               }}
//               placeholder="اكتب اسم المتحدث..."
//               className={`h-9 min-w-0 flex-1 rounded-md border px-3 text-xs outline-none transition ${
//                 darkMode
//                   ? "border-[#303030] bg-[#111111] text-[#F5F5F5] placeholder:text-[#737373] focus:border-[#FFAD70]"
//                   : "border-slate-200 bg-white text-slate-800 focus:border-emerald-400"
//               }`}
//               autoFocus
//             />

//             <button
//               type="button"
//               onClick={addManualSpeaker}
//               disabled={!manualInput.trim()}
//               className={`flex h-9 cursor-pointer items-center gap-1.5 rounded-md px-3 text-xs font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40 ${
//                 darkMode
//                   ? "bg-[#E66A22] hover:bg-[#FF8958]"
//                   : "bg-emerald-600 hover:bg-emerald-700"
//               }`}
//             >
//               <Check size={14} />
//               إضافة
//             </button>
//           </div>
//         )}

//         {/* Manual speaker chips */}
//         <div className="flex flex-wrap gap-2">
//           {manualSpeakers.map((name) => (
//             <span
//               key={name}
//               className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
//                 darkMode
//                   ? "border-[#5A3824] bg-[#211909] text-[#FFAD70]"
//                   : "border-emerald-100 bg-emerald-50 text-emerald-700"
//               }`}
//             >
//               {name}
//               {!disabled && (
//                 <button
//                   type="button"
//                   onClick={() => removeManualSpeaker(name)}
//                   aria-label={`حذف ${name}`}
//                   className="transition hover:text-red-500"
//                 >
//                   <X size={13} />
//                 </button>
//               )}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  User,
  Users,
  X,
  Check,
  ChevronDown,
  Plus,
} from "lucide-react";

import { useSavedTheme } from "@/app/components/Layout/navbar";

type Speaker = {
  Code: number;
  DescA: string | null;
};

type Props = {
  speakers: Speaker[];
  selectedCodes: number[];
  isAdmin: boolean;
  disabled?: boolean;
  loading?: boolean;
  onSelectedChange: (codes: number[] | ((prev: number[]) => number[])) => void;
  onAdd: () => void;
};

type SelectionMode = "single" | "multiple";

const MAX_SPEAKERS = 2;

export default function SpeakersSelector({
  speakers,
  selectedCodes,
  isAdmin,
  disabled = false,
  loading = false,
  onSelectedChange,
  onAdd,
}: Props) {
  const darkMode = useSavedTheme();

  // ==================================================
  // STATE
  // ==================================================

  const [search, setSearch] = useState("");
  const [showList, setShowList] = useState(false);

  const [selectionMode, setSelectionMode] =
    useState<SelectionMode>("single");

  // Derive the effective mode from the current selection. This avoids
  // synchronously updating state inside an effect when existing selections load.
  const effectiveSelectionMode: SelectionMode =
    selectedCodes.length > 1 ? "multiple" : selectionMode;

  const dropdownRef = useRef<HTMLDivElement>(null);

  // ==================================================
  // CLICK OUTSIDE
  // ==================================================

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowList(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ==================================================
  // FILTER SPEAKERS
  // ==================================================

  const filteredSpeakers = useMemo(() => {
    return speakers.filter((speaker) =>
      (speaker.DescA || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [speakers, search]);

  // ==================================================
  // SELECTED SPEAKERS
  // ==================================================

  const selectedSpeakers = useMemo(() => {
    return selectedCodes
      .map((code) =>
        speakers.find((speaker) => speaker.Code === code)
      )
      .filter((speaker): speaker is Speaker => Boolean(speaker));
  }, [speakers, selectedCodes]);

  // ==================================================
  // SELECTION MODE
  // ==================================================

  const changeSelectionMode = (mode: SelectionMode) => {
    if (disabled) return;

    setSelectionMode(mode);

    if (mode === "single") {
      onSelectedChange((prev) =>
        prev.length > 1 ? [prev[0]] : prev
      );
    }

    setSearch("");
    setShowList(false);
  };

  // ==================================================
  // TOGGLE SPEAKER
  // ==================================================

  const toggleSpeaker = (code: number) => {
    if (disabled) return;

    if (effectiveSelectionMode === "single") {
      onSelectedChange((prev) =>
        prev.includes(code) ? [] : [code]
      );

      setShowList(false);
      setSearch("");
      return;
    }

    onSelectedChange((prev) => {
      // Remove if already selected
      if (prev.includes(code)) {
        return prev.filter((item) => item !== code);
      }

      // Maximum two speakers
      if (prev.length >= MAX_SPEAKERS) {
        return prev;
      }

      return [...prev, code];
    });

    // Keep dropdown open to select the second speaker
    setSearch("");
  };

  // ==================================================
  // REMOVE SELECTED SPEAKER
  // ==================================================

  const removeSelectedSpeaker = (code: number) => {
    onSelectedChange((prev) =>
      prev.filter((item) => item !== code)
    );
  };

  // ==================================================
  // THEME
  // ==================================================

  const fieldClass = darkMode
    ? "border-[#4A443B] bg-[#26231F] text-[#FAF6EC] placeholder:text-[#737373] focus-within:border-[#F7D75A]"
    : "border-[#E6DCC6] bg-[#FFFFFF] text-[#363636] placeholder:text-[#8F887A] focus-within:border-[#9A5B00]";

  const mutedText = darkMode
    ? "text-[#B8B0A0]"
    : "text-[#766F63]";

  const dropdownClass = darkMode
    ? "border-[#4A443B] bg-[#38332D] shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
    : "border-[#E6DCC6] bg-white shadow-xl";

  const neutralButton = darkMode
    ? "text-[#E6E0D3] hover:bg-[#38332D] hover:text-[#F7D75A]"
    : "text-[#766F63] hover:bg-[#FFF6E0]";

  const selectedChipClass = darkMode
    ? "border-0 bg-transparent text-white font-bold"
    : "border-0 bg-transparent text-black font-bold";

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <div
      dir="rtl"
      className={darkMode ? "text-[#FAF6EC]" : "text-[#363636]"}
    >
      {/* ==================================================
          REGISTERED SPEAKERS
      ================================================== */}

      <div className="relative z-50 space-y-2">

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">

          {/* SELECTION MODE TOGGLE */}

          <div
            className={`order-1 flex h-10 w-fit shrink-0 items-center rounded-lg border p-1 sm:h-11 ${
              darkMode
                ? "border-[#4A443B] bg-[#26231F]"
                : "border-[#E6DCC6] bg-[#FFFFFF]"
            }`}
          >
            {/* SINGLE SPEAKER */}

            <button
              type="button"
              onClick={() => changeSelectionMode("single")}
              disabled={disabled}
              aria-label="متكلم واحد"
              title="متكلم واحد"
              aria-pressed={effectiveSelectionMode === "single"}
              className={`flex h-full items-center justify-center rounded-md px-3 transition ${
                effectiveSelectionMode === "single"
                  ? darkMode
                    ? "bg-[#3D3320] text-[#F7D75A]"
                    : "bg-[#FFF0C7] text-[#9A5B00]"
                  : darkMode
                    ? "text-[#B8B0A0] hover:text-white"
                    : "text-[#766F63] hover:text-[#363636]"
              }`}
            >
              <User size={16} />
            </button>

            {/* MULTIPLE SPEAKERS */}

            <button
              type="button"
              onClick={() => changeSelectionMode("multiple")}
              disabled={disabled}
              aria-label="أكثر من متكلم"
              title="أكثر من متكلم (بحد أقصى شخصين)"
              aria-pressed={effectiveSelectionMode === "multiple"}
              className={`flex h-full items-center justify-center rounded-md px-3 transition ${
                effectiveSelectionMode === "multiple"
                  ? darkMode
                    ? "bg-[#3D3320] text-[#F7D75A]"
                    : "bg-[#FFF0C7] text-[#9A5B00]"
                  : darkMode
                    ? "text-[#B8B0A0] hover:text-white"
                    : "text-[#766F63] hover:text-[#363636]"
              }`}
            >
              <Users size={17} />
            </button>
          </div>

          {/* SPEAKER INPUT */}

          <div
            ref={dropdownRef}
            className="relative order-3 w-full min-w-0 flex-1 basis-full sm:order-2 sm:w-auto sm:min-w-50 sm:basis-auto"
          >
            <div
              className={`flex min-h-11 min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 rounded-lg border px-2.5 py-2 transition-colors sm:flex-nowrap sm:px-3 ${fieldClass}`}
            >
              {selectedCodes.length > 1 ? (
                <Users
                  size={16}
                  className={`shrink-0 ${
                    darkMode
                      ? "text-[#B8B0A0]"
                      : "text-[#8F887A]"
                  }`}
                />
              ) : (
                <User
                  size={16}
                  className={`shrink-0 ${
                    darkMode
                      ? "text-[#B8B0A0]"
                      : "text-[#8F887A]"
                  }`}
                />
              )}

              {/* SELECTED SPEAKERS INSIDE INPUT */}

              {selectedSpeakers.map((speaker) => (
                <span
                  key={speaker.Code}
                  className={`inline-flex max-w-full min-w-0 items-center gap-1 px-1 py-1 text-[11px] sm:max-w-[45%] ${selectedChipClass}`}
                >
                  <span className="max-w-[min(9rem,55vw)] truncate sm:max-w-32">
                    {speaker.DescA}
                  </span>

                  {/* REMOVE BUTTON: MULTIPLE MODE ONLY */}

                  {!disabled && effectiveSelectionMode === "multiple" && (
                    <button
                      type="button"
                      onClick={() =>
                        removeSelectedSpeaker(speaker.Code)
                      }
                      aria-label={`حذف ${speaker.DescA}`}
                      className="shrink-0 rounded-full transition hover:text-red-500"
                    >
                      <X size={12} />
                    </button>
                  )}
                </span>
              ))}

              {/* SEARCH INPUT */}

              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setShowList(true);
                }}
                onFocus={() => setShowList(true)}
                placeholder={
                  selectedCodes.length > 0
                    ? ""
                    : "اختر متكلم أو ابحث عنه..."
                }
                disabled={disabled || loading}
                className="h-8 min-w-22.5 flex-1 basis-20 bg-transparent text-xs outline-none disabled:cursor-not-allowed sm:basis-auto"              />

              {/* DROPDOWN BUTTON */}

              <button
                type="button"
                onClick={() => setShowList((prev) => !prev)}
                disabled={disabled || loading}
                aria-label={
                  showList ? "إغلاق القائمة" : "فتح القائمة"
                }
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition disabled:cursor-not-allowed disabled:opacity-50 ${neutralButton}`}              >
                <ChevronDown
                  size={17}
                  className={`transition-transform duration-200 ${
                    showList ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {/* ==================================================
                DROPDOWN
            ================================================== */}

            {showList && !disabled && (
              <div
                className={`absolute right-0 left-0 top-full mt-1 h-30 max-h-43 overflow-y-auto overscroll-contain rounded-lg border p-1 z-9999 sm:max-h-72 ${dropdownClass}`}
              >
                {loading ? (
                  <p className={`p-3 text-center text-xs ${mutedText}`}>
                    جاري تحميل المتكلمين...
                  </p>
                ) : filteredSpeakers.length === 0 ? (
                  <p className={`p-3 text-center text-xs ${mutedText}`}>
                    لا يوجد متكلم مطابق
                  </p>
                ) : (
                  filteredSpeakers.map((speaker) => {
                    const checked = selectedCodes.includes(
                      speaker.Code
                    );

                    const limitReached =
                      effectiveSelectionMode === "multiple" &&
                      selectedCodes.length >= MAX_SPEAKERS &&
                      !checked;

                    return (
                      <button
                        key={speaker.Code}
                        type="button"
                        disabled={limitReached}
                        onClick={() => toggleSpeaker(speaker.Code)}
                        className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-right text-xs transition ${
                          limitReached
                            ? "cursor-not-allowed opacity-40"
                            : "cursor-pointer"
                        } ${
                          checked
                            ? darkMode
                              ? "bg-[#3D3320] text-[#F7D75A]"
                              : "bg-[#FFF0C7] text-[#9A5B00]"
                            : darkMode
                              ? "text-[#E6E0D3] hover:bg-[#38332D]"
                              : "text-[#4A4A4A] hover:bg-[#FFF6E0]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <User size={14} />
                          {speaker.DescA}
                        </span>

                        {checked && <Check size={15} />}
                      </button>
                    );
                  })
                )}

                {/* MAXIMUM SELECTION MESSAGE */}

                {effectiveSelectionMode === "multiple" &&
                  selectedCodes.length >= MAX_SPEAKERS && (
                    <p
                      className={`border-t px-3 py-2 text-center text-[10px] ${
                        darkMode
                          ? "border-[#4A443B] text-[#F7D75A]"
                          : "border-[#E6DCC6] text-[#9A5B00]"
                      }`}
                    >
                      تم اختيار الحد الأقصى (متكلمان)
                    </p>
                  )}
              </div>
            )}
          </div>

          {/* ADD SPEAKER */}

          {isAdmin && (
            <button
              type="button"
              title="إضافة متكلم للقائمة الرئيسية"
              aria-label="إضافة متكلم"
              onClick={onAdd}
              disabled={disabled}
              className={`order-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-[9px] border transition-all duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 sm:order-3 sm:h-11 sm:w-11 ${
                darkMode
                  ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:border-[#F7D75A] hover:bg-[#3D3320] hover:text-[#F7D75A]"
                  : "border-[#E6DCC6] bg-white text-[#766F63] hover:border-[#9A5B00] hover:bg-[#FFF0C7] hover:text-[#9A5B00]"
              }`}
            >
              <Plus size={18} strokeWidth={2} />
            </button>
          )}
        </div>

        {/* SELECTION MODE DESCRIPTION */}

        <p className={`px-1 text-[10px] leading-relaxed ${mutedText}`}>
          {effectiveSelectionMode === "single"
            ? "يمكنك اختيار متكلم واحد فقط"
            : `يمكنك اختيار متكلمين بحد أقصى (${selectedCodes.length}/2)`}
        </p>
      </div>

      
    </div>
  );
}



// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";
// import {
//   User,
//   Users,
//   X,
//   Check,
//   ChevronDown,
//   Plus,
// } from "lucide-react";

// import { useSavedTheme } from "@/app/components/Layout/navbar";

// type Speaker = {
//   Code: number;
//   DescA: string | null;
// };

// type Props = {
//   speakers: Speaker[];
//   selectedCodes: number[];
//   manualSpeakers: string[];
//   isAdmin: boolean;
//   disabled?: boolean;
//   loading?: boolean;
//   onSelectedChange: (codes: number[] | ((prev: number[]) => number[])) => void;
//   onManualChange: (names: string[]) => void;
//   onAdd: () => void;
// };

// type SelectionMode = "single" | "multiple";

// const MAX_SPEAKERS = 2;

// export default function SpeakersSelector({
//   speakers,
//   selectedCodes,
//   isAdmin,
//   disabled = false,
//   loading = false,
//   onSelectedChange,
//   onAdd,
// }: Props) {
//   const darkMode = useSavedTheme();

//   // ==================================================
//   // STATE
//   // ==================================================

//   const [search, setSearch] = useState("");
//   const [showList, setShowList] = useState(false);

//   const [selectionMode, setSelectionMode] =
//     useState<SelectionMode>("single");

//   const dropdownRef = useRef<HTMLDivElement>(null);

//   // ==================================================
//   // CLICK OUTSIDE
//   // ==================================================

//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (
//         dropdownRef.current &&
//         !dropdownRef.current.contains(event.target as Node)
//       ) {
//         setShowList(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   // ==================================================
//   // FILTER SPEAKERS
//   // ==================================================

//   const filteredSpeakers = useMemo(() => {
//     return speakers.filter((speaker) =>
//       (speaker.DescA || "")
//         .toLowerCase()
//         .includes(search.toLowerCase())
//     );
//   }, [speakers, search]);

//   // ==================================================
//   // SELECTED SPEAKERS
//   // ==================================================

//   const selectedSpeakers = useMemo(() => {
//     return selectedCodes
//       .map((code) =>
//         speakers.find((speaker) => speaker.Code === code)
//       )
//       .filter((speaker): speaker is Speaker => Boolean(speaker));
//   }, [speakers, selectedCodes]);

//   // ==================================================
//   // SELECTION MODE
//   // ==================================================

//   const changeSelectionMode = (mode: SelectionMode) => {
//     if (disabled) return;

//     setSelectionMode(mode);

//     if (mode === "single") {
//       onSelectedChange((prev) =>
//         prev.length > 1 ? [prev[0]] : prev
//       );
//     }

//     setSearch("");
//     setShowList(false);
//   };

//   // ==================================================
//   // TOGGLE SPEAKER
//   // ==================================================

//   const toggleSpeaker = (code: number) => {
//     if (disabled) return;

//     if (selectionMode === "single") {
//       onSelectedChange((prev) =>
//         prev.includes(code) ? [] : [code]
//       );

//       setShowList(false);
//       setSearch("");
//       return;
//     }

//     onSelectedChange((prev) => {
//       // Remove if already selected
//       if (prev.includes(code)) {
//         return prev.filter((item) => item !== code);
//       }

//       // Maximum two speakers
//       if (prev.length >= MAX_SPEAKERS) {
//         return prev;
//       }

//       return [...prev, code];
//     });

//     // Keep dropdown open to select the second speaker
//     setSearch("");
//   };

//   // ==================================================
//   // REMOVE SELECTED SPEAKER
//   // ==================================================

//   const removeSelectedSpeaker = (code: number) => {
//     onSelectedChange((prev) =>
//       prev.filter((item) => item !== code)
//     );
//   };

//   // ==================================================
//   // THEME
//   // ==================================================

//   const fieldClass = darkMode
//     ? "border-[#303030] bg-[#111111] text-[#F5F5F5] placeholder:text-[#737373] focus-within:border-[#FFAD70]"
//     : "border-[#dfe5ed] bg-[#fbfcfe] text-[#172033] placeholder:text-[#a0aec0] focus-within:border-[#E66A22]";

//   const mutedText = darkMode
//     ? "text-[#A3A3A3]"
//     : "text-slate-500";

//   const dropdownClass = darkMode
//     ? "border-[#292929] bg-[#080808] shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
//     : "border-slate-200 bg-white shadow-xl";

//   const neutralButton = darkMode
//     ? "text-[#D4D4D4] hover:bg-[#202020] hover:text-[#FFAD70]"
//     : "text-slate-500 hover:bg-slate-100";

//   const selectedChipClass = darkMode
//     ? "border-0 bg-transparent text-white font-bold"
//     : "border-0 bg-transparent text-black font-bold";

//   // ==================================================
//   // RENDER
//   // ==================================================

//   return (
//     <div
//       dir="rtl"
//       className={darkMode ? "text-[#F5F5F5]" : "text-[#172033]"}
//     >
//       {/* ==================================================
//           REGISTERED SPEAKERS
//       ================================================== */}

//       <div className="relative z-50 space-y-2">

//         <div className="flex flex-wrap items-center gap-2 sm:gap-3">

//           {/* SELECTION MODE TOGGLE */}

//           <div
//             className={`order-1 flex h-10 w-fit shrink-0 items-center rounded-lg border p-1 sm:h-11 ${
//               darkMode
//                 ? "border-[#303030] bg-[#111111]"
//                 : "border-[#dfe5ed] bg-[#fbfcfe]"
//             }`}
//           >
//             {/* SINGLE SPEAKER */}

//             <button
//               type="button"
//               onClick={() => changeSelectionMode("single")}
//               disabled={disabled}
//               aria-label="متكلم واحد"
//               title="متكلم واحد"
//               aria-pressed={selectionMode === "single"}
//               className={`flex h-full items-center justify-center rounded-md px-3 transition ${
//                 selectionMode === "single"
//                   ? darkMode
//                     ? "bg-[#3A2518] text-[#FFAD70]"
//                     : "bg-[#FFF1E8] text-[#C6531B]"
//                   : darkMode
//                     ? "text-[#A3A3A3] hover:text-white"
//                     : "text-slate-500 hover:text-slate-800"
//               }`}
//             >
//               <User size={16} />
//             </button>

//             {/* MULTIPLE SPEAKERS */}

//             <button
//               type="button"
//               onClick={() => changeSelectionMode("multiple")}
//               disabled={disabled}
//               aria-label="أكثر من متكلم"
//               title="أكثر من متكلم (بحد أقصى شخصين)"
//               aria-pressed={selectionMode === "multiple"}
//               className={`flex h-full items-center justify-center rounded-md px-3 transition ${
//                 selectionMode === "multiple"
//                   ? darkMode
//                     ? "bg-[#3A2518] text-[#FFAD70]"
//                     : "bg-[#FFF1E8] text-[#C6531B]"
//                   : darkMode
//                     ? "text-[#A3A3A3] hover:text-white"
//                     : "text-slate-500 hover:text-slate-800"
//               }`}
//             >
//               <Users size={17} />
//             </button>
//           </div>

//           {/* SPEAKER INPUT */}

//           <div
//             ref={dropdownRef}
//             className="relative order-3 w-full min-w-0 flex-1 basis-full sm:order-2 sm:w-auto sm:min-w-50 sm:basis-auto"
//           >
//             <div
//               className={`flex min-h-11 min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1 rounded-lg border px-2.5 py-2 transition-colors sm:flex-nowrap sm:px-3 ${fieldClass}`}
//             >
//               <User
//                 size={16}
//                 className={`shrink-0 ${
//                   darkMode
//                     ? "text-[#A3A3A3]"
//                     : "text-slate-400"
//                 }`}
//               />

//               {/* SELECTED SPEAKERS INSIDE INPUT */}

//               {selectedSpeakers.map((speaker) => (
//                 <span
//                   key={speaker.Code}
//                   className={`inline-flex max-w-full min-w-0 items-center gap-1 px-1 py-1 text-[11px] sm:max-w-[45%] ${selectedChipClass}`}
//                 >
//                   <span className="max-w-[min(9rem,55vw)] truncate sm:max-w-32">
//                     {speaker.DescA}
//                   </span>

//                   {/* REMOVE BUTTON: MULTIPLE MODE ONLY */}

//                   {!disabled && selectionMode === "multiple" && (
//                     <button
//                       type="button"
//                       onClick={() =>
//                         removeSelectedSpeaker(speaker.Code)
//                       }
//                       aria-label={`حذف ${speaker.DescA}`}
//                       className="shrink-0 rounded-full transition hover:text-red-500"
//                     >
//                       <X size={12} />
//                     </button>
//                   )}
//                 </span>
//               ))}

//               {/* SEARCH INPUT */}

//               <input
//                 value={search}
//                 onChange={(e) => {
//                   setSearch(e.target.value);
//                   setShowList(true);
//                 }}
//                 onFocus={() => setShowList(true)}
//                 placeholder={
//                   selectedCodes.length > 0
//                     ? ""
//                     : "اختر متكلم أو ابحث عنه..."
//                 }
//                 disabled={disabled || loading}
//                 className="h-8 min-w-22.5 flex-1 basis-20 bg-transparent text-xs outline-none disabled:cursor-not-allowed sm:basis-auto"              />

//               {/* DROPDOWN BUTTON */}

//               <button
//                 type="button"
//                 onClick={() => setShowList((prev) => !prev)}
//                 disabled={disabled || loading}
//                 aria-label={
//                   showList ? "إغلاق القائمة" : "فتح القائمة"
//                 }
//                 className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition disabled:cursor-not-allowed disabled:opacity-50 ${neutralButton}`}              >
//                 <ChevronDown
//                   size={17}
//                   className={`transition-transform duration-200 ${
//                     showList ? "rotate-180" : ""
//                   }`}
//                 />
//               </button>
//             </div>

//             {/* ==================================================
//                 DROPDOWN
//             ================================================== */}

//             {showList && !disabled && (
//               <div
//                 className={`absolute right-0 left-0 top-full mt-1 h-30 max-h-43 overflow-y-auto overscroll-contain rounded-lg border p-1 z-9999 sm:max-h-72 ${dropdownClass}`}
//               >
//                 {loading ? (
//                   <p className={`p-3 text-center text-xs ${mutedText}`}>
//                     جاري تحميل المتكلمين...
//                   </p>
//                 ) : filteredSpeakers.length === 0 ? (
//                   <p className={`p-3 text-center text-xs ${mutedText}`}>
//                     لا يوجد متكلم مطابق
//                   </p>
//                 ) : (
//                   filteredSpeakers.map((speaker) => {
//                     const checked = selectedCodes.includes(
//                       speaker.Code
//                     );

//                     const limitReached =
//                       selectionMode === "multiple" &&
//                       selectedCodes.length >= MAX_SPEAKERS &&
//                       !checked;

//                     return (
//                       <button
//                         key={speaker.Code}
//                         type="button"
//                         disabled={limitReached}
//                         onClick={() => toggleSpeaker(speaker.Code)}
//                         className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-right text-xs transition ${
//                           limitReached
//                             ? "cursor-not-allowed opacity-40"
//                             : "cursor-pointer"
//                         } ${
//                           checked
//                             ? darkMode
//                               ? "bg-[#211909] text-[#FFAD70]"
//                               : "bg-[#FFF3EA] text-[#C6531B]"
//                             : darkMode
//                               ? "text-[#D4D4D4] hover:bg-[#202020]"
//                               : "text-slate-700 hover:bg-slate-50"
//                         }`}
//                       >
//                         <span className="flex items-center gap-2">
//                           <User size={14} />
//                           {speaker.DescA}
//                         </span>

//                         {checked && <Check size={15} />}
//                       </button>
//                     );
//                   })
//                 )}

//                 {/* MAXIMUM SELECTION MESSAGE */}

//                 {selectionMode === "multiple" &&
//                   selectedCodes.length >= MAX_SPEAKERS && (
//                     <p
//                       className={`border-t px-3 py-2 text-center text-[10px] ${
//                         darkMode
//                           ? "border-[#292929] text-[#FFAD70]"
//                           : "border-slate-200 text-[#C6531B]"
//                       }`}
//                     >
//                       تم اختيار الحد الأقصى (متكلمان)
//                     </p>
//                   )}
//               </div>
//             )}
//           </div>

//           {/* ADD SPEAKER */}

//           {isAdmin && (
//             <button
//               type="button"
//               title="إضافة متكلم للقائمة الرئيسية"
//               aria-label="إضافة متكلم"
//               onClick={onAdd}
//               disabled={disabled}
//               className={`order-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-[9px] border transition-all duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 sm:order-3 sm:h-11 sm:w-11 ${
//                 darkMode
//                   ? "border-[#303030] bg-[#111111] text-[#D4D4D4] hover:border-[#FFAD70] hover:bg-[#211909] hover:text-[#FFAD70]"
//                   : "border-[#dfe5ed] bg-white text-[#718096] hover:border-[#E66A22] hover:bg-[#FFF3EA] hover:text-[#C6531B]"
//               }`}
//             >
//               <Plus size={18} strokeWidth={2} />
//             </button>
//           )}
//         </div>

//         {/* SELECTION MODE DESCRIPTION */}

//         <p className={`px-1 text-[10px] leading-relaxed ${mutedText}`}>
//           {selectionMode === "single"
//             ? "يمكنك اختيار متكلم واحد فقط"
//             : `يمكنك اختيار متكلمين بحد أقصى (${selectedCodes.length}/2)`}
//         </p>
//       </div>

      
//     </div>
//   );
// }
