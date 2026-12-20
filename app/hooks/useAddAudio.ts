// import { useRouter } from "next/navigation";
// import { ChangeEvent, useEffect, useRef, useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import {
//   registerAudioUploadProgress,
//   ServerAudioFile,
//   unregisterAudioUploadProgress,
//   useCreateServerAudioDraftMutation,
//   useCreateAudioWithProgressMutation,
//   useLazyGetServerAudioFilesQuery,
//   useCheckAudioDuplicatesMutation,
// } from "../services/audios-api";
// import { getErrorMessage } from "../helpers/edit-video/editVideo.helpers";
// import { toast } from "sonner";
// import { getCurrentDateTime } from "../helpers/getCurentDate";
// import { useGetItemTypesQuery, useGetEventTypesQuery, useGetProdLinesQuery, useGetSectorsQuery, useGetProductEntityOneQuery, useGetProductEntityTwoQuery, useGetSermonsQuery, useGetSpeakersQuery, useGetEventsQuery, useGetItemsQuery, useGetItemsSerQuery, useGetChannelsQuery, useGetContentTypesQuery, useAddProductEntityOneMutation, useAddProductEntityTwoMutation, useAddSectorMutation, useAddItemTypeMutation, useAddEventTypeMutation, useAddProdLineMutation, useAddSermonMutation, useAddSpeakerMutation, useAddItemMutation, useAddItemSerMutation, useAddChannelMutation, useAddEventMutation } from "../services/sectors-api";
// import type { DragEvent } from "react";
// import { useLazyGetRandomMotivationalPhraseQuery } from "../services/motivationalPhrases-api";

// const formatAudioDuration = (seconds: number) => {
//   if (!Number.isFinite(seconds)) return "";

//   const hours = Math.floor(seconds / 3600);
//   const minutes = Math.floor((seconds % 3600) / 60);
//   const remainingSeconds = Math.floor(seconds % 60);

//   return [hours, minutes, remainingSeconds]
//     .map((value) => String(value).padStart(2, "0"))
//     .join(":");
// };
// export function useAddAudio() {
//   const router = useRouter();

//   // ==================================================
//   // REFS
//   // ==================================================

//   const audioInputRef = useRef<HTMLInputElement>(null);
//   const dateInputRef = useRef<HTMLInputElement>(null);

//   // ==================================================
//   // AUTHENTICATION
//   // ==================================================

//   const { user, isLoading: authLoading, isAuthenticated, } = useAuth();
//   const isAdmin = user?.isAdmin === true;

//   // ==================================================
//   // MOTIVATIONAL PHRASE
//   // ==================================================

//   const [ getRandomPhrase, { data: phraseResponse, isFetching: isPhraseLoading, error: phraseError, }, ] = useLazyGetRandomMotivationalPhraseQuery();

//   useEffect(() => {
//     if (!authLoading && isAuthenticated) {
//       void getRandomPhrase();
//     }
//   }, [authLoading, isAuthenticated, getRandomPhrase]);

//   const motivationalPhrase = phraseResponse?.data?.Phrase;

//   useEffect(() => {
//     if (!authLoading && !isAuthenticated) {
//       router.replace("/sign-in");
//     }
//   }, [authLoading, isAuthenticated, router]);

//   // ==================================================
//   // AUDIO SOURCE
//   // ==================================================

//   const [audioSource, setAudioSource] = useState<"device" | "server">("device");

//   const [audioFile, setAudioFile] = useState<File | null>(null);
//   const [audioUrl, setAudioUrl] = useState("");
//   const [audioDuration, setAudioDuration] = useState("");
//   const [isAudioDragging, setIsAudioDragging] = useState(false);

//   const [selectedServerAudio, setSelectedServerAudio] = useState<ServerAudioFile | null>(null);

//   // ==================================================
//   // SERVER AUDIO BROWSER
//   // ==================================================

//   const [showServerBrowser, setShowServerBrowser] = useState(false);
//   const [serverAudios, setServerAudios] = useState<ServerAudioFile[]>([]);
//   const [serverSearch, setServerSearch] = useState("");
//   const [serverPage, setServerPage] = useState(1);
//   const [serverTotalPages, setServerTotalPages] = useState(1);
//   const [serverTotal, setServerTotal] = useState(0);
//   const [serverAudiosError, setServerAudiosError] = useState("");

//   const [
//     getServerAudioFiles, { isFetching: isLoadingServerAudios } ] = useLazyGetServerAudioFilesQuery();

//   const loadServerAudios = async ( page = serverPage, search = serverSearch ) => {
//     setServerAudiosError("");
//     try {
//       const response = await getServerAudioFiles({ page, limit: 30, search: search.trim(), }).unwrap();
//       const data = response.data;
//       setServerAudios(data.audios ?? []);
//       setServerPage(data.pagination?.page ?? page);
//       setServerTotalPages(data.pagination?.totalPages ?? 1);
//       setServerTotal(data.pagination?.total ?? 0);
//     } catch (requestError: unknown) {
//       setServerAudiosError(getErrorMessage( requestError, "تعذر تحميل الملفات الصوتية من السيرفر" ));
//       setServerAudios([]);
//     }
//   };

//   const openServerBrowser = () => {
//     setAudioSource("server");
//     setShowServerBrowser(true);
//     setServerPage(1);
//     void loadServerAudios(1, serverSearch);
//   };

//   const chooseServerAudio = (file: ServerAudioFile) => {
//     if (audioUrl) {
//       URL.revokeObjectURL(audioUrl);
//     }

//     setSelectedServerAudio(file);
//     setAudioSource("server");
//     setShowServerBrowser(false);

//     setAudioFile(null);
//     setAudioUrl("");
//     setAudioDuration("");

//     if (audioInputRef.current) {
//       audioInputRef.current.value = "";
//     }
//   };

//   const chooseDeviceSource = () => {
//     setAudioSource("device");
//     setSelectedServerAudio(null);
//     setShowServerBrowser(false);
//   };

//   // ==================================================
//   // REMOVE AUDIO
//   // ==================================================

//   const handleRemoveAudio = () => {
//     if (audioUrl) {
//       URL.revokeObjectURL(audioUrl);
//     }

//     setAudioFile(null);
//     setAudioUrl("");
//     setAudioDuration("");
//     setSelectedServerAudio(null);

//     if (audioInputRef.current) {
//       audioInputRef.current.value = "";
//     }
//   };

//   // ==================================================
//   // CLEANUP OBJECT URLS
//   // ==================================================

//   useEffect(() => {
//     return () => {
//       if (audioUrl) {
//         URL.revokeObjectURL(audioUrl);
//       }
//     };
//   }, [audioUrl]);


//   // ==================================================
//   // AUDIO INFORMATION
//   // ==================================================

//   const [title, setTitle] = useState("");
//   const [date, setDate] = useState(getCurrentDateTime());

//   const openDatePicker = () => {
//     dateInputRef.current?.showPicker();
//   };

//   // ==================================================
//   // SOCIAL LINKS
//   // ==================================================

//   const [youtubeLink, setYoutubeLink] = useState("");
//   const [facebookLink, setFacebookLink] = useState("");
//   const [instagramLink, setInstagramLink] = useState("");
//   const [soundcloudLink, setSoundcloudLink] = useState("");

//   // ==================================================
//   // CONTENT
//   // ==================================================

//   const [content1, setContent1] = useState("");
//   const [content2, setContent2] = useState("");
//   const [content3, setContent3] = useState("");
//   const [content4, setContent4] = useState("");
//   const [content5, setContent5] = useState("");
//   const [contentType, setContentType] = useState("");
//   const [remarks, setRemarks] = useState("");

//   // ==================================================
//   // LOOKUP DATA
//   // ==================================================

//   const { data: itemsType = [], isLoading: itemsTypeIsLoading, refetch: refetchItemsType } = useGetItemTypesQuery();
//   const { data: eventTypes = [], isLoading: eventTypesIsLoading, refetch: refetchEventTypes } = useGetEventTypesQuery();
//   const { data: productionLines = [], isLoading: productionLinesIsLoading, refetch: refetchProductionLines } = useGetProdLinesQuery();
  
//   const { data: sectors = [], isLoading: sectorsIsLoading, refetch: refetchSectors } = useGetSectorsQuery();
//   const { data: productEntitiesOne = [], isLoading: productEntitiesOneIsLoading, refetch: refetchProductEntitiesOne } = useGetProductEntityOneQuery();
//   const { data: productEntitiesTwo = [], isLoading: productEntitiesTwoIsLoading, refetch: refetchProductEntitiesTwo } = useGetProductEntityTwoQuery();

//   const { data: sermons = [], isLoading: sermonsIsLoading, refetch: refetchSermons } = useGetSermonsQuery();
//   const { data: speakers = [], isLoading: speakersIsLoading, refetch: refetchSpeakers } = useGetSpeakersQuery();
//   const { data: events = [], isLoading: eventsIsLoading, isFetching: eventsIsFetching, refetch: refetchEvents, } = useGetEventsQuery();

//   const { data: items = [], isLoading: itemsIsLoading, refetch: refetchItems } = useGetItemsQuery();
//   const { data: itemsSer = [], isLoading: itemsSerIsLoading, refetch: refetchItemsSer } = useGetItemsSerQuery();
//   const { data: channels = [], isLoading: channelsIsLoading, refetch: refetchChannels } = useGetChannelsQuery();

//   const { data: contentTypes = [], isLoading: contentTypesIsLoading } = useGetContentTypesQuery(undefined, { skip: !isAdmin });


//   // ==================================================
//   // ADD LOOKUP MUTATIONS
//   // ==================================================

//   const [addProductEntityOne] = useAddProductEntityOneMutation();
//   const [addProductEntityTwo] = useAddProductEntityTwoMutation();
//   const [addSector] = useAddSectorMutation();
//   const [addItemType] = useAddItemTypeMutation();
//   const [addEventType] = useAddEventTypeMutation();
//   const [addProdLine] = useAddProdLineMutation();
//   const [addSermon] = useAddSermonMutation();
//   const [addSpeaker] = useAddSpeakerMutation();
//   const [addItem] = useAddItemMutation();
//   const [addItemSer] = useAddItemSerMutation();
//   const [addChannel] = useAddChannelMutation();

//   const [addEvent, { isLoading: isAddingEvent }] = useAddEventMutation();

//   // ==================================================
//   // ADD ITEM MODAL
//   // ==================================================

//   type AddableLookupType =
//     | "item"
//     | "production1"
//     | "production2"
//     | "sector"
//     | "translation"
//     | "productType"
//     | "eventType"
//     | "productionLine"
//     | "productSerial"
//     | "sermon"
//     | "speaker"
//     | "channel";

//   const [addModalType, setAddModalType] =
//   useState<AddableLookupType | null>(null);

//   const [newValue, setNewValue] = useState("");
//   const [isAddingLookup, setIsAddingLookup] = useState(false);

//   const isAddModalOpen = addModalType !== null;

//   const openAddModal = (type: AddableLookupType) => {
//     setNewValue("");
//     setAddModalType(type);
//   };

//   const closeAddModal = () => {
//     if (isAddingLookup) return;

//     setAddModalType(null);
//     setNewValue("");
//   };

//   const modalTitles: Record<AddableLookupType, string> = {
//     item: "إضافة صنف جديد",
//     production1: "إضافة جهة إنتاج 1",
//     production2: "إضافة جهة إنتاج 2",
//     sector: "إضافة قطاع جديد",
//     translation: "إضافة ترجمة جديدة",
//     productType: "إضافة نوع منتج",
//     eventType: "إضافة نوع حدث",
//     productionLine: "إضافة خط إنتاج",
//     productSerial: "إضافة تسلسل منتج",
//     sermon: "إضافة عظه جديده",
//     speaker: "إضافة متكلم جديد",
//     channel: "إضافة قناة جديدة",
//   };

//   const getAddModalTitle = () => {
//     return addModalType ? modalTitles[addModalType] : "";
//   };

//   const handleAddItem = async () => {
//   const value = newValue.trim();

//   if (!addModalType || !value || isAddingLookup) return;

//   setIsAddingLookup(true);

//   try {
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     let result: any;

//     switch (addModalType) {
//     case "item": {
//         result = await addItem({ DescA: value }).unwrap();
//         await refetchItems();

//         const code = result?.Code ?? result?.data?.Code;
//         if (code != null) setItem(String(code));
//         break;
//     }

//     case "production1": {
//         result = await addProductEntityOne({ DescA: value }).unwrap();
//         await refetchProductEntitiesOne();

//         const code = result?.Code ?? result?.data?.Code;
//         if (code != null) setProduction1(String(code));
//         break;
//     }

//     case "production2": {
//         result = await addProductEntityTwo({ DescA: value }).unwrap();
//         await refetchProductEntitiesTwo();

//         const code = result?.Code ?? result?.data?.Code;
//         if (code != null) setProduction2(String(code));
//         break;
//     }

//     case "sector": {
//         result = await addSector({ DescA: value }).unwrap();
//         await refetchSectors();

//         const code = result?.Code ?? result?.data?.Code;
//         if (code != null) setSector(String(code));
//         break;
//     }

//     case "productType": {
//         result = await addItemType({ DescA: value }).unwrap();
//         await refetchItemsType();

//         const code = result?.Code ?? result?.data?.Code;
//         if (code != null) setProductType(String(code));
//         break;
//     }

//     case "eventType": {
//         result = await addEventType({ DescA: value }).unwrap();
//         await refetchEventTypes();

//         const code = result?.Code ?? result?.data?.Code;
//         if (code != null) setEventType(String(code));
//         break;
//     }

//     case "productionLine": {
//         result = await addProdLine({ DescA: value }).unwrap();
//         await refetchProductionLines();

//         const code = result?.Code ?? result?.data?.Code;
//         if (code != null) setProductionLine(String(code));
//         break;
//     }

//     case "productSerial": {
//         result = await addItemSer({ DescA: value }).unwrap();
//         await refetchItemsSer();

//         const code = result?.Code ?? result?.data?.Code;
//         if (code != null) setProductSerial(String(code));
//         break;
//     }

//     case "sermon": {
//         result = await addSermon({ DescA: value }).unwrap();
//         await refetchSermons();

//         const code = result?.Code ?? result?.data?.Code;
//         if (code != null) setSermonName(String(code));
//         break;
//     }

//     case "speaker": {
//       result = await addSpeaker({ DescA: value }).unwrap();
//       await refetchSpeakers();

//       const code = result?.Code ?? result?.data?.Code;

//       if (code != null) {
//         setSelectedSpeakerCode((prev) => {
//           if (prev.includes(Number(code))) return prev;

//           return [...prev, Number(code)];
//         });
//       }

//       break;
//     }

//     case "channel": {
//         result = await addChannel({ DescA: value }).unwrap();
//         await refetchChannels();

//         const code = result?.Code ?? result?.data?.Code;
//         if (code != null) setChannelName(String(code));
//         break;
//     }
//     }

//     toast.success("تمت إضافة العنصر بنجاح");

//     setAddModalType(null);
//     setNewValue("");
// } catch (addError: unknown) {
//     const message = getErrorMessage(
//     addError,
//     "حدث خطأ أثناء إضافة العنصر."
//     );

//     toast.error(message);
// } finally {
//     setIsAddingLookup(false);
// }
// };

//   // ==================================================
//   // PRODUCT
//   // ==================================================

//   const [productType, setProductType] = useState("");
//   const [item, setItem] = useState("");
//   const [productName, setProductName] = useState("");
//   const [productSerial, setProductSerial] = useState("");

//   // ==================================================
//   // PRODUCTION
//   // ==================================================

//   const [production1, setProduction1] = useState("");
//   const [production2, setProduction2] = useState("");
//   const [productionLine, setProductionLine] = useState("");

//   const isLiturgiesServices = productEntitiesOne.some(
//     // eslint-disable-next-line @typescript-eslint/no-explicit-any
//     (entry: any) =>
//       String(entry.Code) === String(production1) &&
//       entry.DescA?.trim() === "ليتورجيات وخدمات"
//   );

//   // ==================================================
//   // SECTOR
//   // ==================================================

//   const [sector, setSector] = useState("");


//   // ==================================================
//   // EVENT
//   // ==================================================

//   const [eventType, setEventType] = useState("");
//   const [eventName, setEventName] = useState("");
//   const [eventNameText, setEventNameText] = useState("");
//   const [showEventSuggestions, setShowEventSuggestions] = useState(false);

//   const filteredEvents = events.filter((event) =>
//     String(event.DescA ?? "").toLowerCase().includes(eventNameText.trim().toLowerCase())
//   );

//   // ==================================================
//   // HYMN / SPEAKER / CHANNEL
//   // ==================================================

//   const [sermonName, setSermonName] = useState("");
//   const [selectedSpeakerCode, setSelectedSpeakerCode] = useState<number[]>([]);
//   const [channelName, setChannelName] = useState("");

//   // ==================================================
//   // REPEATED
//   // ==================================================

//   const [isRepeated, setIsRepeated] = useState(false);
//   const [repeatType, setRepeatType] = useState("");

//   // ==================================================
//   // DUPLICATE CHECK
//   // ==================================================

//   type DuplicateMatch = {
//     audioCode?: number;
//     videoCode?: number;
//     productName: string;
//     eventName: string;
//     date: string;
//   };

//   const [showDuplicateModal, setShowDuplicateModal] = useState(false);
//   const [duplicateMatches, setDuplicateMatches] = useState<{
//     productMatches: DuplicateMatch[];
//     eventMatches: DuplicateMatch[];
//   }>({
//     productMatches: [],
//     eventMatches: [],
//   });

//   const closeDuplicateModal = () => setShowDuplicateModal(false);

//   // ==================================================
//   // FORM LAYOUT
//   // ==================================================

//   const [formLayout, setFormLayout] = useState<"grid3" | "grid2" | "full">(() => {
//     if (typeof window === "undefined") {
//       return "grid2";
//     }

//     const saved = localStorage.getItem("audio-form-layout");

//     if (
//       saved === "grid3" ||
//       saved === "grid2" ||
//       saved === "full"
//     ) {
//       return saved;
//     }

//     return "grid2";
//   });

//   const changeFormLayout = (
//     layout: "grid3" | "grid2" | "full"
//   ) => {
//     setFormLayout(layout);
//     localStorage.setItem("audio-form-layout", layout);
//   };

//   // ==================================================
//   // UPLOAD PROGRESS
//   // ==================================================

//   type UploadPhase =
//     | "idle"
//     | "uploading"
//     | "processing"
//     | "completed";

//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [uploadPhase, setUploadPhase] = useState<UploadPhase>("idle");
//   const [isSaving, setIsSaving] = useState(false);

//   const [ createAudioWithProgress, { isLoading: isRegularSavingUpload }, ] = useCreateAudioWithProgressMutation();

//   const [createServerAudioDraft] = useCreateServerAudioDraftMutation();
//   const [checkAudioDuplicates, { isLoading: isCheckingDuplicates }] =
//     useCheckAudioDuplicatesMutation();

//   const isSavingUploadAudio = isSaving || isRegularSavingUpload;

//   // ==================================================
//   // ERROR
//   // ==================================================

//   const [error, setError] = useState("");

//   // ==================================================
//   // AUDIO SELECT
//   // ==================================================

//   const processAudioFile = (file?: File) => {
//     if (!file) return;

//     setError("");

//     const extension = file.name.split(".").pop()?.toLowerCase();

//     const supportedExtensions = [
//       "mp3",
//       "wav",
//       "m4a",
//       "aac",
//       "ogg",
//       "oga",
//       "flac",
//       "wma",
//       "aiff",
//       "aif",
//     ];

//     const isAudio =
//       file.type.startsWith("audio/") ||
//       supportedExtensions.includes(extension ?? "");

//     if (!isAudio) {
//       toast.error(
//         "من فضلك اختر ملف صوتي صالح (MP3, WAV, M4A, AAC, OGG, FLAC)."
//       );

//       if (audioInputRef.current) {
//         audioInputRef.current.value = "";
//       }

//       return;
//     }

//     if (audioUrl) {
//       URL.revokeObjectURL(audioUrl);
//     }

//     const previewUrl = URL.createObjectURL(file);

//     setAudioFile(file);
//     setAudioUrl(previewUrl);
//     setAudioSource("device");
//     setSelectedServerAudio(null);
//     setAudioDuration("");

//     const audio = document.createElement("audio");
//     audio.preload = "metadata";

//     audio.onloadedmetadata = () => {
//       if (Number.isFinite(audio.duration)) {
//         setAudioDuration(formatAudioDuration(audio.duration));
//       }

//       audio.removeAttribute("src");
//       audio.load();
//     };

//     audio.onerror = () => {
//       setAudioDuration("");
//     };

//     audio.src = previewUrl;
//   };

//   const handleAudioSelect = (
//     event: ChangeEvent<HTMLInputElement>
//   ) => {
//     processAudioFile(event.target.files?.[0]);
//   };

//   const handleAudioDragOver = (
//     event: DragEvent<HTMLDivElement>
//   ) => {
//     event.preventDefault();
//     event.dataTransfer.dropEffect = "copy";
//     setIsAudioDragging(true);
//   };

//   const handleAudioDragLeave = (
//     event: DragEvent<HTMLDivElement>
//   ) => {
//     if (
//       !event.currentTarget.contains(
//         event.relatedTarget as Node | null
//       )
//     ) {
//       setIsAudioDragging(false);
//     }
//   };

//   const handleAudioDrop = (
//     event: DragEvent<HTMLDivElement>
//   ) => {
//     event.preventDefault();
//     setIsAudioDragging(false);
//     processAudioFile(event.dataTransfer.files?.[0]);
//   };

//   // ==================================================
//   // RESET FORM
//   // ==================================================

//   const handleRefresh = () => {
//     setTitle("");
//     setDate(getCurrentDateTime());

//     setProduction1("");
//     setProduction2("");
//     setProductionLine("");

//     setSector("");

//     setProductType("");
//     setItem("");
//     setProductName("");
//     setProductSerial("");

//     setEventType("");
//     setEventName("");
//     setEventNameText("");
//     setShowEventSuggestions(false);

//     setSermonName("");
//     setSelectedSpeakerCode([]);
//     setChannelName("");

//     setIsRepeated(false);
//     setRepeatType("");

//     setYoutubeLink("");
//     setFacebookLink("");
//     setInstagramLink("");
//     setSoundcloudLink("");

//     setContent1("");
//     setContent2("");
//     setContent3("");
//     setContent4("");
//     setContent5("");
//     setContentType("");
//     setRemarks("");

//     setDuplicateMatches({ productMatches: [], eventMatches: [] });
//     setShowDuplicateModal(false);
//     setError("");

//     handleRemoveAudio();

//     setAudioSource("device");
//     setShowServerBrowser(false);
//     setServerSearch("");
//     setServerPage(1);
//     setServerAudios([]);
//     setServerAudiosError("");

//     setUploadProgress(0);
//     setUploadPhase("idle");
//   };

//   // ==================================================
//   // SAVE AUDIO
//   // ==================================================

//   const handleSave = async (skipDuplicateCheck = false) => {
//     setError("");

//     if (isSaving) return;

//     if (!item) {
//       setError("من فضلك اختر الصنف.");
//       return;
//     }

//     if (!production1) {
//       setError("من فضلك اختر جهة الإنتاج 1.");
//       return;
//     }

//     if (!sector) {
//       setError("من فضلك اختر القطاع.");
//       return;
//     }

//     if (!productName.trim()) {
//       setError("من فضلك أدخل اسم المنتج.");
//       return;
//     }

//     if (audioSource === "device" && !audioFile) {
//       setError("من فضلك اختر الملف الصوتي من جهازك.");
//       return;
//     }

//     if (audioSource === "server" && !selectedServerAudio) {
//       setError("من فضلك اختر ملف صوتي من السيرفر.");
//       return;
//     }

//     if (isLiturgiesServices && !production2) {
//       toast.error("يجب اختيار جهة الانتاج");
//       return;
//     }

//     // ==================================================
//     // CHECK DUPLICATES BEFORE CREATING THE AUDIO
//     // The event is optional. The API uses eventName for the selected event code.
//     // ==================================================

//     if (!skipDuplicateCheck) {
//       try {
//         const selectedEventCode =
//           eventName && String(eventName).trim() !== ""
//             ? Number(eventName)
//             : null;

//         if (
//           selectedEventCode !== null &&
//           (!Number.isInteger(selectedEventCode) || selectedEventCode <= 0)
//         ) {
//           toast.error("كود المناسبة غير صحيح.");
//           return;
//         }

//         const duplicateResponse = await checkAudioDuplicates({
//           productName: productName.trim(),
//           eventName: selectedEventCode,
//           isRepeated,
//         }).unwrap();

//         const productMatches: DuplicateMatch[] =
//           duplicateResponse?.data?.productMatches ?? [];
//         const eventMatches: DuplicateMatch[] =
//           duplicateResponse?.data?.eventMatches ?? [];

//         if (productMatches.length > 0 || eventMatches.length > 0) {
//           setDuplicateMatches({ productMatches, eventMatches });
//           setShowDuplicateModal(true);
//           return;
//         }
//       } catch (duplicateError: unknown) {
//         const message = getErrorMessage(
//           duplicateError,
//           "تعذر فحص تكرار اسم المنتج أو الحدث."
//         );

//         setError(message);
//         toast.error(message);
//         return;
//       }
//     }

//     const formData = new FormData();

//     formData.append("date", date || "");
//     formData.append("title", title.trim());

//     formData.append("production1", production1 || "");
//     formData.append("production2", production2 || "");

//     formData.append("sector", sector || "");

//     formData.append("productType", productType || "");
//     formData.append("item", item || "");
//     formData.append("productName", productName.trim());
//     formData.append("productSerial", productSerial || "");

//     formData.append("eventType", eventType || "");
//     formData.append("eventName", eventName || "");
//     formData.append("productionLine", productionLine || "");

//     formData.append("sermonName", sermonName || "");
//     formData.append("speakerCodes", JSON.stringify(selectedSpeakerCode));

//     formData.append("isRepeated", String(isRepeated));
//     formData.append("repeatType", repeatType || "");
//     formData.append("channelName", channelName || "");

//     formData.append("youtubeLink", youtubeLink.trim());
//     formData.append("facebookLink", facebookLink.trim());
//     formData.append("instagramLink", instagramLink.trim());
//     formData.append("soundcloudLink", soundcloudLink.trim());

//     formData.append("content1", content1.trim());
//     formData.append("content2", content2.trim());
//     formData.append("content3", content3.trim());
//     formData.append("content4", content4.trim());
//     formData.append("content5", content5.trim());
//     formData.append("remarks", remarks.trim());

//     if (isAdmin) {
//       formData.append("contentType", contentType || "");
//     }

//     try {
//       setIsSaving(true);
//       setUploadProgress(0);

//       let result: unknown;

//       if (audioSource === "device") {
//         if (!audioFile) {
//           throw new Error("من فضلك اختر ملف صوتي من جهازك.");
//         }

//         formData.append("audioFile", audioFile, audioFile.name);
//         setUploadPhase("uploading");

//         const uploadId =
//           `${Date.now()}-${Math.random().toString(36).slice(2)}`;

//         registerAudioUploadProgress(uploadId, {
//           onProgress: (percentage) => {
//             setUploadProgress(percentage);
//           },
//           onUploadComplete: () => {
//             setUploadPhase("processing");
//           },
//         });

//         try {
//           result = await createAudioWithProgress({
//             formData,
//             uploadId,
//           }).unwrap();
//         } finally {
//           unregisterAudioUploadProgress(uploadId);
//         }
//       } else {
//         if (!selectedServerAudio) {
//           throw new Error("من فضلك اختر ملف صوتي من السيرفر.");
//         }

//         setUploadPhase("processing");

//         const payload: Record<string, string> = {};

//         formData.forEach((value, key) => {
//           if (typeof value === "string") {
//             payload[key] = value;
//           }
//         });

//         result = await createServerAudioDraft({
//           ...payload,
//           serverRelativePath: selectedServerAudio.relativePath,
//         }).unwrap();
//       }

//       setUploadProgress(100);
//       setUploadPhase("completed");

//       console.log("Audio created successfully:", result);

//       toast.success("تم حفظ الملف الصوتي كمسودة بنجاح");
//       router.push("/audios");
//     } catch (saveError: unknown) {
//       setUploadPhase("idle");
//       setUploadProgress(0);

//       const message = getErrorMessage(
//         saveError,
//         "حدث خطأ أثناء حفظ الملف الصوتي."
//       );

//       setError(message);
//       toast.error(message);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   // Continue creating the audio after the user confirms the duplicate warning.
//   const handleSaveAnyway = () => {
//     setShowDuplicateModal(false);
//     void handleSave(true);
//   };

//   // ==================================================
//   // RETURN
//   // ==================================================

//   return {
//     // Refs
//     audioInputRef,
//     dateInputRef,

//     // Authentication
//     user,
//     isAdmin,
//     authLoading,
//     isAuthenticated,

//     // Audio
//     audioSource,
//     setAudioSource,
//     audioFile,
//     audioUrl,
//     audioDuration,
//     isAudioDragging,
//     handleAudioSelect,
//     handleAudioDragOver,
//     handleAudioDragLeave,
//     handleAudioDrop,
//     processAudioFile,
//     handleRemoveAudio,

//     // Server audios
//     showServerBrowser,
//     setShowServerBrowser,
//     serverAudios,
//     serverSearch,
//     setServerSearch,
//     serverPage,
//     setServerPage,
//     serverTotalPages,
//     serverTotal,
//     serverAudiosError,
//     isLoadingServerAudios,
//     loadServerAudios,
//     openServerBrowser,
//     chooseServerAudio,
//     chooseDeviceSource,
//     selectedServerAudio,

//     // Basic information
//     title,
//     setTitle,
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
//     soundcloudLink,
//     setSoundcloudLink,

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
//     remarks,
//     setRemarks,

//     // Lookup data
//     itemsType,
//     itemsTypeIsLoading,
//     refetchItemsType,
//     eventTypes,
//     eventTypesIsLoading,
//     refetchEventTypes,
//     productionLines,
//     productionLinesIsLoading,
//     refetchProductionLines,
//     sectors,
//     sectorsIsLoading,
//     refetchSectors,
//     productEntitiesOne,
//     productEntitiesOneIsLoading,
//     refetchProductEntitiesOne,
//     productEntitiesTwo,
//     productEntitiesTwoIsLoading,
//     refetchProductEntitiesTwo,
//     sermons,
//     sermonsIsLoading,
//     refetchSermons,
//     speakers,
//     speakersIsLoading,
//     refetchSpeakers,
//     events,
//     eventsIsLoading,
//     eventsIsFetching,
//     refetchEvents,
//     items,
//     itemsIsLoading,
//     refetchItems,
//     itemsSer,
//     itemsSerIsLoading,
//     refetchItemsSer,
//     channels,
//     channelsIsLoading,
//     refetchChannels,
//     contentTypes,
//     contentTypesIsLoading,

//     // Add mutations
//     addProductEntityOne,
//     addProductEntityTwo,
//     addSector,
//     addItemType,
//     addEventType,
//     addProdLine,
//     addSermon,
//     addSpeaker,
//     addItem,
//     addItemSer,
//     addChannel,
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

//     // Sector 
//     sector,
//     setSector,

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

//     // Sermon / speakers / channel
//     sermonName,
//     setSermonName,
//     selectedSpeakerCode,
//     setSelectedSpeakerCode,

//     channelName,
//     setChannelName,

//     // Repeated
//     isRepeated,
//     setIsRepeated,
//     repeatType,
//     setRepeatType,

//     // Layout
//     formLayout,
//     setFormLayout,
//     changeFormLayout,

//     // Upload
//     uploadProgress,
//     uploadPhase,
//     isSaving,
//     isSavingUploadAudio,

//     // Error
//     error,
//     setError,

//     // Duplicate check
//     showDuplicateModal,
//     duplicateMatches,
//     isCheckingDuplicates,
//     closeDuplicateModal,
//     handleSaveAnyway,

//     // Actions
//     handleRefresh,
//     handleSave,

//     motivationalPhrase,
//     isPhraseLoading,
//     phraseError,

//     isAddModalOpen,
//     newValue,
//     setNewValue,
//     openAddModal,
//     closeAddModal,
//     getAddModalTitle,
//     handleAddItem,
//     isAddingLookup,
//   };
// }




import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  registerAudioUploadProgress,
  ServerAudioFile,
  unregisterAudioUploadProgress,
  useCreateServerAudioDraftMutation,
  useCreateAudioWithProgressMutation,
  useLazyGetServerAudioFilesQuery,
  useCheckAudioDuplicatesMutation,
} from "../services/audios-api";
import { getErrorMessage } from "../helpers/edit-video/editVideo.helpers";
import { toast } from "sonner";
import { getCurrentDateTime } from "../helpers/getCurentDate";
import { useGetItemTypesQuery, useGetEventTypesQuery, useGetProdLinesQuery, useGetSectorsQuery, useGetProductEntityOneQuery, useGetProductEntityTwoQuery, useGetSermonsQuery, useGetSpeakersQuery, useGetEventsQuery, useGetItemsQuery, useGetItemsSerQuery, useGetChannelsQuery, useGetContentTypesQuery, useAddProductEntityOneMutation, useAddProductEntityTwoMutation, useAddSectorMutation, useAddItemTypeMutation, useAddEventTypeMutation, useAddProdLineMutation, useAddSermonMutation, useAddSpeakerMutation, useAddItemMutation, useAddItemSerMutation, useAddChannelMutation, useAddEventMutation } from "../services/sectors-api";
import type { DragEvent } from "react";
import { useLazyGetRandomMotivationalPhraseQuery } from "../services/motivationalPhrases-api";

const formatAudioDuration = (seconds: number) => {
  if (!Number.isFinite(seconds)) return "";

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return [hours, minutes, remainingSeconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
};
export function useAddAudio() {
  const router = useRouter();

  // ==================================================
  // REFS
  // ==================================================

  const audioInputRef = useRef<HTMLInputElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  // ==================================================
  // AUTHENTICATION
  // ==================================================

  const { user, isLoading: authLoading, isAuthenticated, } = useAuth();
  const isAdmin = user?.isAdmin === true;

  // ==================================================
  // MOTIVATIONAL PHRASE
  // ==================================================

  const [ getRandomPhrase, { data: phraseResponse, isFetching: isPhraseLoading, error: phraseError, }, ] = useLazyGetRandomMotivationalPhraseQuery();

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      void getRandomPhrase();
    }
  }, [authLoading, isAuthenticated, getRandomPhrase]);

  const motivationalPhrase = phraseResponse?.data?.Phrase;

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace("/sign-in");
    }
  }, [authLoading, isAuthenticated, router]);

  // ==================================================
  // AUDIO SOURCE
  // ==================================================

  const [audioSource, setAudioSource] = useState<"device" | "server">("device");

  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState("");
  const [audioDuration, setAudioDuration] = useState("");
  const [isAudioDragging, setIsAudioDragging] = useState(false);

  const [selectedServerAudio, setSelectedServerAudio] = useState<ServerAudioFile | null>(null);

  // ==================================================
  // SERVER AUDIO BROWSER
  // ==================================================

  const [showServerBrowser, setShowServerBrowser] = useState(false);
  const [serverAudios, setServerAudios] = useState<ServerAudioFile[]>([]);
  const [serverSearch, setServerSearch] = useState("");
  const [serverPage, setServerPage] = useState(1);
  const [serverTotalPages, setServerTotalPages] = useState(1);
  const [serverTotal, setServerTotal] = useState(0);
  const [serverAudiosError, setServerAudiosError] = useState("");

  const [
    getServerAudioFiles, { isFetching: isLoadingServerAudios } ] = useLazyGetServerAudioFilesQuery();

  const loadServerAudios = async ( page = serverPage, search = serverSearch ) => {
    setServerAudiosError("");
    try {
      const response = await getServerAudioFiles({ page, limit: 30, search: search.trim(), }).unwrap();
      const data = response.data;
      setServerAudios(data.audios ?? []);
      setServerPage(data.pagination?.page ?? page);
      setServerTotalPages(data.pagination?.totalPages ?? 1);
      setServerTotal(data.pagination?.total ?? 0);
    } catch (requestError: unknown) {
      setServerAudiosError(getErrorMessage( requestError, "تعذر تحميل الملفات الصوتية من السيرفر" ));
      setServerAudios([]);
    }
  };

  const openServerBrowser = () => {
    setAudioSource("server");
    setShowServerBrowser(true);
    setServerPage(1);
    void loadServerAudios(1, serverSearch);
  };

  const chooseServerAudio = (file: ServerAudioFile) => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }

    setSelectedServerAudio(file);
    setAudioSource("server");
    setShowServerBrowser(false);

    setAudioFile(null);
    setAudioUrl("");
    setAudioDuration("");

    if (audioInputRef.current) {
      audioInputRef.current.value = "";
    }
  };

  const chooseDeviceSource = () => {
    setAudioSource("device");
    setSelectedServerAudio(null);
    setShowServerBrowser(false);
  };

  // ==================================================
  // REMOVE AUDIO
  // ==================================================

  const handleRemoveAudio = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }

    setAudioFile(null);
    setAudioUrl("");
    setAudioDuration("");
    setSelectedServerAudio(null);

    if (audioInputRef.current) {
      audioInputRef.current.value = "";
    }
  };

  // ==================================================
  // CLEANUP OBJECT URLS
  // ==================================================

  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);


  // ==================================================
  // AUDIO INFORMATION
  // ==================================================

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(getCurrentDateTime());

  const openDatePicker = () => {
    dateInputRef.current?.showPicker();
  };

  // ==================================================
  // SOCIAL LINKS
  // ==================================================

  const [youtubeLink, setYoutubeLink] = useState("");
  const [facebookLink, setFacebookLink] = useState("");
  const [instagramLink, setInstagramLink] = useState("");
  const [soundcloudLink, setSoundcloudLink] = useState("");

  // ==================================================
  // CONTENT
  // ==================================================

  const [content1, setContent1] = useState("");
  const [content2, setContent2] = useState("");
  const [content3, setContent3] = useState("");
  const [content4, setContent4] = useState("");
  const [content5, setContent5] = useState("");
  const [contentType, setContentType] = useState("");
  const [remarks, setRemarks] = useState("");

  // ==================================================
  // LOOKUP DATA
  // ==================================================

  const { data: itemsType = [], isLoading: itemsTypeIsLoading, refetch: refetchItemsType } = useGetItemTypesQuery();
  const { data: eventTypes = [], isLoading: eventTypesIsLoading, refetch: refetchEventTypes } = useGetEventTypesQuery();
  const { data: productionLines = [], isLoading: productionLinesIsLoading, refetch: refetchProductionLines } = useGetProdLinesQuery();
  
  const { data: sectors = [], isLoading: sectorsIsLoading, refetch: refetchSectors } = useGetSectorsQuery();
  const { data: productEntitiesOne = [], isLoading: productEntitiesOneIsLoading, refetch: refetchProductEntitiesOne } = useGetProductEntityOneQuery();
  const { data: productEntitiesTwo = [], isLoading: productEntitiesTwoIsLoading, refetch: refetchProductEntitiesTwo } = useGetProductEntityTwoQuery();

  const { data: sermons = [], isLoading: sermonsIsLoading, refetch: refetchSermons } = useGetSermonsQuery();
  const { data: speakers = [], isLoading: speakersIsLoading, refetch: refetchSpeakers } = useGetSpeakersQuery();
  const { data: events = [], isLoading: eventsIsLoading, isFetching: eventsIsFetching, refetch: refetchEvents, } = useGetEventsQuery();

  const { data: items = [], isLoading: itemsIsLoading, refetch: refetchItems } = useGetItemsQuery();
  const { data: itemsSer = [], isLoading: itemsSerIsLoading, refetch: refetchItemsSer } = useGetItemsSerQuery();
  const { data: channels = [], isLoading: channelsIsLoading, refetch: refetchChannels } = useGetChannelsQuery();

  const { data: contentTypes = [], isLoading: contentTypesIsLoading } = useGetContentTypesQuery(undefined, { skip: !isAdmin });


  // ==================================================
  // ADD LOOKUP MUTATIONS
  // ==================================================

  const [addProductEntityOne] = useAddProductEntityOneMutation();
  const [addProductEntityTwo] = useAddProductEntityTwoMutation();
  const [addSector] = useAddSectorMutation();
  const [addItemType] = useAddItemTypeMutation();
  const [addEventType] = useAddEventTypeMutation();
  const [addProdLine] = useAddProdLineMutation();
  const [addSermon] = useAddSermonMutation();
  const [addSpeaker] = useAddSpeakerMutation();
  const [addItem] = useAddItemMutation();
  const [addItemSer] = useAddItemSerMutation();
  const [addChannel] = useAddChannelMutation();

  const [addEvent, { isLoading: isAddingEvent }] = useAddEventMutation();

  // ==================================================
  // ADD ITEM MODAL
  // ==================================================

  type AddableLookupType =
    | "item"
    | "production1"
    | "production2"
    | "sector"
    | "translation"
    | "productType"
    | "eventType"
    | "productionLine"
    | "productSerial"
    | "sermon"
    | "speaker"
    | "channel";

  const [addModalType, setAddModalType] =
  useState<AddableLookupType | null>(null);

  const [newValue, setNewValue] = useState("");
  const [isAddingLookup, setIsAddingLookup] = useState(false);

  const isAddModalOpen = addModalType !== null;

  const openAddModal = (type: AddableLookupType) => {
    setNewValue("");
    setAddModalType(type);
  };

  const closeAddModal = () => {
    if (isAddingLookup) return;

    setAddModalType(null);
    setNewValue("");
  };

  const modalTitles: Record<AddableLookupType, string> = {
    item: "إضافة صنف جديد",
    production1: "إضافة جهة إنتاج 1",
    production2: "إضافة جهة إنتاج 2",
    sector: "إضافة قطاع جديد",
    translation: "إضافة ترجمة جديدة",
    productType: "إضافة نوع منتج",
    eventType: "إضافة نوع حدث",
    productionLine: "إضافة خط إنتاج",
    productSerial: "إضافة تسلسل منتج",
    sermon: "إضافة عظه جديده",
    speaker: "إضافة متكلم جديد",
    channel: "إضافة قناة جديدة",
  };

  const getAddModalTitle = () => {
    return addModalType ? modalTitles[addModalType] : "";
  };

  const handleAddItem = async () => {
  const value = newValue.trim();

  if (!addModalType || !value || isAddingLookup) return;

  setIsAddingLookup(true);

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let result: any;

    switch (addModalType) {
    case "item": {
        result = await addItem({ DescA: value }).unwrap();
        await refetchItems();

        const code = result?.Code ?? result?.data?.Code;
        if (code != null) setItem(String(code));
        break;
    }

    case "production1": {
        result = await addProductEntityOne({ DescA: value }).unwrap();
        await refetchProductEntitiesOne();

        const code = result?.Code ?? result?.data?.Code;
        if (code != null) setProduction1(String(code));
        break;
    }

    case "production2": {
        result = await addProductEntityTwo({ DescA: value }).unwrap();
        await refetchProductEntitiesTwo();

        const code = result?.Code ?? result?.data?.Code;
        if (code != null) setProduction2(String(code));
        break;
    }

    case "sector": {
        result = await addSector({ DescA: value }).unwrap();
        await refetchSectors();

        const code = result?.Code ?? result?.data?.Code;
        if (code != null) setSector(String(code));
        break;
    }

    case "productType": {
        result = await addItemType({ DescA: value }).unwrap();
        await refetchItemsType();

        const code = result?.Code ?? result?.data?.Code;
        if (code != null) setProductType(String(code));
        break;
    }

    case "eventType": {
        result = await addEventType({ DescA: value }).unwrap();
        await refetchEventTypes();

        const code = result?.Code ?? result?.data?.Code;
        if (code != null) setEventType(String(code));
        break;
    }

    case "productionLine": {
        result = await addProdLine({ DescA: value }).unwrap();
        await refetchProductionLines();

        const code = result?.Code ?? result?.data?.Code;
        if (code != null) setProductionLine(String(code));
        break;
    }

    case "productSerial": {
        result = await addItemSer({ DescA: value }).unwrap();
        await refetchItemsSer();

        const code = result?.Code ?? result?.data?.Code;
        if (code != null) setProductSerial(String(code));
        break;
    }

    case "sermon": {
        result = await addSermon({ DescA: value }).unwrap();
        await refetchSermons();

        const code = result?.Code ?? result?.data?.Code;
        if (code != null) setSermonName(String(code));
        break;
    }

    case "speaker": {
      result = await addSpeaker({ DescA: value }).unwrap();
      await refetchSpeakers();

      const code = result?.Code ?? result?.data?.Code;

      if (code != null) {
        setSelectedSpeakerCode((prev) => {
          if (prev.includes(Number(code))) return prev;

          return [...prev, Number(code)];
        });
      }

      break;
    }

    case "channel": {
        result = await addChannel({ DescA: value }).unwrap();
        await refetchChannels();

        const code = result?.Code ?? result?.data?.Code;
        if (code != null) setChannelName(String(code));
        break;
    }
    }

    toast.success("تمت إضافة العنصر بنجاح");

    setAddModalType(null);
    setNewValue("");
} catch (addError: unknown) {
    const message = getErrorMessage(
    addError,
    "حدث خطأ أثناء إضافة العنصر."
    );

    toast.error(message);
} finally {
    setIsAddingLookup(false);
}
};

  // ==================================================
  // PRODUCT
  // ==================================================

  const [productType, setProductType] = useState("");
  const [item, setItem] = useState("");
  const [productName, setProductName] = useState("");
  const [productSerial, setProductSerial] = useState("");

  const isBrokenWord = itemsType.some(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (entry: any) =>
      String(entry.Code) === String(productType) &&
      entry.DescA?.trim() === "كلمة متقطعة"
  );

  // ==================================================
  // PRODUCTION
  // ==================================================

  const [production1, setProduction1] = useState("");
  const [production2, setProduction2] = useState("");
  const [productionLine, setProductionLine] = useState("");

  const isLiturgiesServices = productEntitiesOne.some(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (entry: any) =>
      String(entry.Code) === String(production1) &&
      entry.DescA?.trim() === "ليتورجيات وخدمات"
  );

  const isRadio = productEntitiesOne.some(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (entry: any) =>
      String(entry.Code) === String(production1) &&
      entry.DescA?.trim() === "راديو"
  );

  // ==================================================
  // SECTOR
  // ==================================================

  const [sector, setSector] = useState("");


  // ==================================================
  // EVENT
  // ==================================================

  const [eventType, setEventType] = useState("");
  const [eventName, setEventName] = useState("");
  const [eventNameText, setEventNameText] = useState("");
  const [showEventSuggestions, setShowEventSuggestions] = useState(false);

  const filteredEvents = events.filter((event) =>
    String(event.DescA ?? "").toLowerCase().includes(eventNameText.trim().toLowerCase())
  );

  // ==================================================
  // HYMN / SPEAKER / CHANNEL
  // ==================================================

  const [sermonName, setSermonName] = useState("");
  const [selectedSpeakerCode, setSelectedSpeakerCode] = useState<number[]>([]);
  const [channelName, setChannelName] = useState("");

  const [contentWriter, setContentWriter] = useState("");

  // ==================================================
  // REPEATED
  // ==================================================

  const [isRepeated, setIsRepeated] = useState(false);
  const [repeatType, setRepeatType] = useState("");

  // ==================================================
  // DUPLICATE CHECK
  // ==================================================

  type DuplicateMatch = {
    audioCode?: number;
    videoCode?: number;
    productName: string;
    eventName: string;
    date: string;
  };

  const [showDuplicateModal, setShowDuplicateModal] = useState(false);
  const [duplicateMatches, setDuplicateMatches] = useState<{
    productMatches: DuplicateMatch[];
    eventMatches: DuplicateMatch[];
  }>({
    productMatches: [],
    eventMatches: [],
  });

  const closeDuplicateModal = () => setShowDuplicateModal(false);

  // ==================================================
  // FORM LAYOUT
  // ==================================================

  const [formLayout, setFormLayout] = useState<"grid3" | "grid2" | "full">(() => {
    if (typeof window === "undefined") {
      return "grid2";
    }

    const saved = localStorage.getItem("audio-form-layout");

    if (
      saved === "grid3" ||
      saved === "grid2" ||
      saved === "full"
    ) {
      return saved;
    }

    return "grid2";
  });

  const changeFormLayout = (
    layout: "grid3" | "grid2" | "full"
  ) => {
    setFormLayout(layout);
    localStorage.setItem("audio-form-layout", layout);
  };

  // ==================================================
  // UPLOAD PROGRESS
  // ==================================================

  type UploadPhase =
    | "idle"
    | "uploading"
    | "processing"
    | "completed";

  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadPhase, setUploadPhase] = useState<UploadPhase>("idle");
  const [isSaving, setIsSaving] = useState(false);

  const [ createAudioWithProgress, { isLoading: isRegularSavingUpload }, ] = useCreateAudioWithProgressMutation();

  const [createServerAudioDraft] = useCreateServerAudioDraftMutation();
  const [checkAudioDuplicates, { isLoading: isCheckingDuplicates }] =
    useCheckAudioDuplicatesMutation();

  const isSavingUploadAudio = isSaving || isRegularSavingUpload;

  // ==================================================
  // ERROR
  // ==================================================

  const [error, setError] = useState("");

  // ==================================================
  // AUDIO SELECT
  // ==================================================

  const processAudioFile = (file?: File) => {
    if (!file) return;

    setError("");

    const extension = file.name.split(".").pop()?.toLowerCase();

    const supportedExtensions = [
      "mp3",
      "wav",
      "m4a",
      "aac",
      "ogg",
      "oga",
      "flac",
      "wma",
      "aiff",
      "aif",
    ];

    const isAudio =
      file.type.startsWith("audio/") ||
      supportedExtensions.includes(extension ?? "");

    if (!isAudio) {
      toast.error(
        "من فضلك اختر ملف صوتي صالح (MP3, WAV, M4A, AAC, OGG, FLAC)."
      );

      if (audioInputRef.current) {
        audioInputRef.current.value = "";
      }

      return;
    }

    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }

    const previewUrl = URL.createObjectURL(file);

    setAudioFile(file);
    setAudioUrl(previewUrl);
    setAudioSource("device");
    setSelectedServerAudio(null);
    setAudioDuration("");

    const audio = document.createElement("audio");
    audio.preload = "metadata";

    audio.onloadedmetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setAudioDuration(formatAudioDuration(audio.duration));
      }

      audio.removeAttribute("src");
      audio.load();
    };

    audio.onerror = () => {
      setAudioDuration("");
    };

    audio.src = previewUrl;
  };

  const handleAudioSelect = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    processAudioFile(event.target.files?.[0]);
  };

  const handleAudioDragOver = (
    event: DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    setIsAudioDragging(true);
  };

  const handleAudioDragLeave = (
    event: DragEvent<HTMLDivElement>
  ) => {
    if (
      !event.currentTarget.contains(
        event.relatedTarget as Node | null
      )
    ) {
      setIsAudioDragging(false);
    }
  };

  const handleAudioDrop = (
    event: DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsAudioDragging(false);
    processAudioFile(event.dataTransfer.files?.[0]);
  };

  // ==================================================
  // RESET FORM
  // ==================================================

  const handleRefresh = () => {
    setTitle("");
    setDate(getCurrentDateTime());

    setProduction1("");
    setProduction2("");
    setProductionLine("");

    setSector("");

    setProductType("");
    setItem("");
    setProductName("");
    setProductSerial("");

    setEventType("");
    setEventName("");
    setEventNameText("");
    setShowEventSuggestions(false);

    setSermonName("");
    setSelectedSpeakerCode([]);
    setChannelName("");

    setIsRepeated(false);
    setRepeatType("");

    setYoutubeLink("");
    setFacebookLink("");
    setInstagramLink("");
    setSoundcloudLink("");

    setContent1("");
    setContent2("");
    setContent3("");
    setContent4("");
    setContent5("");
    setContentWriter("");
    setContentType("");
    setRemarks("");

    setDuplicateMatches({ productMatches: [], eventMatches: [] });
    setShowDuplicateModal(false);
    setError("");

    handleRemoveAudio();

    setAudioSource("device");
    setShowServerBrowser(false);
    setServerSearch("");
    setServerPage(1);
    setServerAudios([]);
    setServerAudiosError("");

    setUploadProgress(0);
    setUploadPhase("idle");
  };

  // ==================================================
  // SAVE AUDIO
  // ==================================================

  const handleSave = async (skipDuplicateCheck = false) => {
    setError("");

    if (isSaving) return;

    if (!item) {
      setError("من فضلك اختر الصنف.");
      return;
    }

    if (!production1) {
      setError("من فضلك اختر جهة الإنتاج 1.");
      return;
    }

    if (!sector) {
      setError("من فضلك اختر القطاع.");
      return;
    }

    if (!productName.trim()) {
      setError("من فضلك أدخل اسم المنتج.");
      return;
    }

    if (audioSource === "device" && !audioFile) {
      setError("من فضلك اختر الملف الصوتي من جهازك.");
      return;
    }

    if (audioSource === "server" && !selectedServerAudio) {
      setError("من فضلك اختر ملف صوتي من السيرفر.");
      return;
    }

    if (isLiturgiesServices && !production2) {
      toast.error("يجب اختيار جهة الانتاج");
      return;
    }

    if (isRadio && !productionLine && !contentWriter) {
      toast.error("من فضلك اختر خط الانتاج وادخل كاتب المحتوي");
      return;
    }

    if (isRadio && !productionLine) {
      toast.error("يجب اختيار خط الانتاج");
      return;
    }

    if (isRadio && !contentWriter) {
      toast.error("من فضلك ادخل كاتب المحتوي");
      return;
    }

    if (isBrokenWord && !sermonName) {
      toast.error("يجب اختيار مصدر التقطبع");
      return;
    }


    // ==================================================
    // CHECK DUPLICATES BEFORE CREATING THE AUDIO
    // eventCode is the selected event's numeric Code; it is optional.
    // ==================================================

    if (!skipDuplicateCheck) {
      try {
        const selectedEventCode =
          eventName && String(eventName).trim() !== ""
            ? Number(eventName)
            : null;

        if (
          selectedEventCode !== null &&
          (!Number.isInteger(selectedEventCode) || selectedEventCode <= 0)
        ) {
          toast.error("كود المناسبة غير صحيح.");
          return;
        }

        const duplicateResponse = await checkAudioDuplicates({
          productName: productName.trim(),
          eventName: selectedEventCode,
          isRepeated,
        }).unwrap();

        const duplicateData = duplicateResponse?.data ?? duplicateResponse;

        const productMatches: DuplicateMatch[] =
          duplicateData?.productMatches ?? [];
        const eventMatches: DuplicateMatch[] =
          duplicateData?.eventMatches ?? [];

        if (productMatches.length > 0 || eventMatches.length > 0) {
          setDuplicateMatches({ productMatches, eventMatches });
          setShowDuplicateModal(true);
          return;
        }
      } catch (duplicateError: unknown) {
        const message = getErrorMessage(
          duplicateError,
          "تعذر فحص تكرار اسم المنتج أو الحدث."
        );

        setError(message);
        toast.error(message);
        return;
      }
    }

    const formData = new FormData();

    formData.append("date", date || "");
    formData.append("title", title.trim());

    formData.append("production1", production1 || "");
    formData.append("production2", production2 || "");

    formData.append("sector", sector || "");

    formData.append("productType", productType || "");
    formData.append("item", item || "");
    formData.append("productName", productName.trim());
    formData.append("productSerial", productSerial || "");

    formData.append("eventType", eventType || "");
    formData.append("eventName", eventName || "");
    formData.append("productionLine", productionLine || "");

    formData.append("sermonName", sermonName || "");
    formData.append("speakerCodes", JSON.stringify(selectedSpeakerCode));

    formData.append("isRepeated", String(isRepeated));
    formData.append("repeatType", repeatType || "");
    formData.append("channelName", channelName || "");

    formData.append("youtubeLink", youtubeLink.trim());
    formData.append("facebookLink", facebookLink.trim());
    formData.append("instagramLink", instagramLink.trim());
    formData.append("soundCloudLink", soundcloudLink.trim());
    formData.append("contentWriter", contentWriter.trim());

    formData.append("content1", content1.trim());
    formData.append("content2", content2.trim());
    formData.append("content3", content3.trim());
    formData.append("content4", content4.trim());
    formData.append("content5", content5.trim());
    formData.append("remarks", remarks.trim());

    if (isAdmin) {
      formData.append("contentType", contentType || "");
    }

    try {
      setIsSaving(true);
      setUploadProgress(0);

      let result: unknown;

      if (audioSource === "device") {
        if (!audioFile) {
          throw new Error("من فضلك اختر ملف صوتي من جهازك.");
        }

        formData.append("audioFile", audioFile, audioFile.name);
        setUploadPhase("uploading");

        const uploadId =
          `${Date.now()}-${Math.random().toString(36).slice(2)}`;

        registerAudioUploadProgress(uploadId, {
          onProgress: (percentage) => {
            setUploadProgress(percentage);
          },
          onUploadComplete: () => {
            setUploadPhase("processing");
          },
        });

        try {
          result = await createAudioWithProgress({
            formData,
            uploadId,
          }).unwrap();
        } finally {
          unregisterAudioUploadProgress(uploadId);
        }
      } else {
        if (!selectedServerAudio) {
          throw new Error("من فضلك اختر ملف صوتي من السيرفر.");
        }

        setUploadPhase("processing");

        const payload: Record<string, string> = {};

        formData.forEach((value, key) => {
          if (typeof value === "string") {
            payload[key] = value;
          }
        });

        result = await createServerAudioDraft({
          ...payload,
          serverRelativePath: selectedServerAudio.relativePath,
        }).unwrap();
      }

      setUploadProgress(100);
      setUploadPhase("completed");

      console.log("Audio created successfully:", result);

      toast.success("تم حفظ الملف الصوتي كمسودة بنجاح");
      router.push("/audios");
    } catch (saveError: unknown) {
      setUploadPhase("idle");
      setUploadProgress(0);

      const message = getErrorMessage(
        saveError,
        "حدث خطأ أثناء حفظ الملف الصوتي."
      );

      setError(message);
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  // Continue creating the audio after the user confirms the duplicate warning.
  const handleSaveAnyway = () => {
    setShowDuplicateModal(false);
    void handleSave(true);
  };

  // ==================================================
  // RETURN
  // ==================================================

  return {
    // Refs
    audioInputRef,
    dateInputRef,

    // Authentication
    user,
    isAdmin,
    authLoading,
    isAuthenticated,

    // Audio
    audioSource,
    setAudioSource,
    audioFile,
    audioUrl,
    audioDuration,
    isAudioDragging,
    handleAudioSelect,
    handleAudioDragOver,
    handleAudioDragLeave,
    handleAudioDrop,
    processAudioFile,
    handleRemoveAudio,

    // Server audios
    showServerBrowser,
    setShowServerBrowser,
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
    title,
    setTitle,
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
    contentType,
    setContentType,
    remarks,
    setRemarks,

    // Lookup data
    itemsType,
    itemsTypeIsLoading,
    refetchItemsType,
    eventTypes,
    eventTypesIsLoading,
    refetchEventTypes,
    productionLines,
    productionLinesIsLoading,
    refetchProductionLines,
    sectors,
    sectorsIsLoading,
    refetchSectors,
    productEntitiesOne,
    productEntitiesOneIsLoading,
    refetchProductEntitiesOne,
    productEntitiesTwo,
    productEntitiesTwoIsLoading,
    refetchProductEntitiesTwo,
    sermons,
    sermonsIsLoading,
    refetchSermons,
    speakers,
    speakersIsLoading,
    refetchSpeakers,
    events,
    eventsIsLoading,
    eventsIsFetching,
    refetchEvents,
    items,
    itemsIsLoading,
    refetchItems,
    itemsSer,
    itemsSerIsLoading,
    refetchItemsSer,
    channels,
    channelsIsLoading,
    refetchChannels,
    contentTypes,
    contentTypesIsLoading,

    // Add mutations
    addProductEntityOne,
    addProductEntityTwo,
    addSector,
    addItemType,
    addEventType,
    addProdLine,
    addSermon,
    addSpeaker,
    addItem,
    addItemSer,
    addChannel,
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
    isBrokenWord,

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
    repeatType,
    setRepeatType,

    // Layout
    formLayout,
    setFormLayout,
    changeFormLayout,

    // Upload
    uploadProgress,
    uploadPhase,
    isSaving,
    isSavingUploadAudio,

    // Error
    error,
    setError,

    // Duplicate check
    showDuplicateModal,
    duplicateMatches,
    isCheckingDuplicates,
    closeDuplicateModal,
    handleSaveAnyway,

    // Actions
    handleRefresh,
    handleSave,

    motivationalPhrase,
    isPhraseLoading,
    phraseError,

    isAddModalOpen,
    newValue,
    setNewValue,
    openAddModal,
    closeAddModal,
    getAddModalTitle,
    handleAddItem,
    isAddingLookup,
  };
}
