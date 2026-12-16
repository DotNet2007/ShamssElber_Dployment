// import { useRouter } from "next/navigation";
// import { ChangeEvent, useEffect, useRef, useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import {
//   registerImageUploadProgress,
//   ServerImageFile,
//   unregisterImageUploadProgress,
//   useCreateServerImageDraftMutation,
//   useCreateImageWithProgressMutation,
//   useLazyGetServerImageFilesQuery,
//   useCheckImageDuplicatesMutation,
// } from "../services/images-api";

// import { getErrorMessage } from "../helpers/edit-video/editVideo.helpers";
// import { toast } from "sonner";
// import { getCurrentDateTime } from "../helpers/getCurentDate";
// import { useGetItemTypesQuery, useGetEventTypesQuery, useGetProdLinesQuery, useGetSectorsQuery, useGetProductEntityOneQuery, useGetProductEntityTwoQuery, useGetEventsQuery, useGetItemsQuery, useGetItemsSerQuery, useGetContentTypesQuery, useAddProductEntityOneMutation, useAddProductEntityTwoMutation, useAddSectorMutation, useAddItemTypeMutation, useAddEventTypeMutation, useAddProdLineMutation, useAddItemMutation, useAddItemSerMutation, useAddEventMutation } from "../services/sectors-api";
// import type { DragEvent } from "react";
// import { useLazyGetRandomMotivationalPhraseQuery } from "../services/motivationalPhrases-api";



// export function useAddImage() {
//   const router = useRouter();

//   // ==================================================
//   // REFS
//   // ==================================================

//   const imageInputRef = useRef<HTMLInputElement>(null);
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
//   // IMAGE SOURCE
//   // ==================================================

//   const [imageSource, setImageSource] = useState<"device" | "server">("device");

//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [imageUrl, setImageUrl] = useState("");
//   const [isImageDragging, setIsImageDragging] = useState(false);

//   const [selectedServerImage, setSelectedServerImage] = useState<ServerImageFile | null>(null);

//   // ==================================================
//   // SERVER IMAGES BROWSER
//   // ==================================================

//   const [showServerBrowser, setShowServerBrowser] = useState(false);
//   const [serverImages, setServerImages] = useState<ServerImageFile[]>([]);
//   const [serverSearch, setServerSearch] = useState("");
//   const [serverPage, setServerPage] = useState(1);
//   const [serverTotalPages, setServerTotalPages] = useState(1);
//   const [serverTotal, setServerTotal] = useState(0);
//   const [serverImagesError, setServerImagesError] = useState("");

//   const [
//     getServerImageFiles, { isFetching: isLoadingServerImages } ] = useLazyGetServerImageFilesQuery();

//   const loadServerImages = async ( page = serverPage, search = serverSearch ) => {
//     setServerImagesError("");
//     try {
//       const response = await getServerImageFiles({ page, limit: 30, search: search.trim(), }).unwrap();
//       const data = response.data;
//       setServerImages(data.images ?? []);
//       setServerPage(data.pagination?.page ?? page);
//       setServerTotalPages(data.pagination?.totalPages ?? 1);
//       setServerTotal(data.pagination?.total ?? 0);
//     } catch (requestError: unknown) {
//       setServerImagesError(getErrorMessage( requestError, "تعذر تحميل الصور من السيرفر" ));
//       setServerImages([]);
//     }
//   };

//   const openServerBrowser = () => {
//     setImageSource("server");
//     setShowServerBrowser(true);
//     setServerPage(1);
//     void loadServerImages(1, serverSearch);
//   };

//   const chooseServerImage = (file: ServerImageFile) => {
//     if (imageUrl) {
//       URL.revokeObjectURL(imageUrl);
//     }

//     setSelectedServerImage(file);
//     setImageSource("server");
//     setShowServerBrowser(false);

//     setImageFile(null);
//     setImageUrl("");

//     if (imageInputRef.current) {
//       imageInputRef.current.value = "";
//     }
//   };

//   const chooseDeviceSource = () => {
//     setImageSource("device");
//     setSelectedServerImage(null);
//     setShowServerBrowser(false);
//   };

//   // ==================================================
//   // REMOVE IMAGE
//   // ==================================================

//   const handleRemoveImage = () => {
//     if (imageUrl) {
//       URL.revokeObjectURL(imageUrl);
//     }

//     setImageFile(null);
//     setImageUrl("");
//     setSelectedServerImage(null);

//     if (imageInputRef.current) {
//       imageInputRef.current.value = "";
//     }
//   };

//   // ==================================================
//   // CLEANUP OBJECT URLS
//   // ==================================================

//   useEffect(() => {
//     return () => {
//       if (imageUrl) {
//         URL.revokeObjectURL(imageUrl);
//       }
//     };
//   }, [imageUrl]);


//   // ==================================================
//   // IMAGE INFORMATION
//   // ==================================================

//   const [title, setTitle] = useState("");
//   const [date, setDate] = useState(getCurrentDateTime());

//   const openDatePicker = () => {
//     dateInputRef.current?.showPicker();
//   };

//   // ==================================================
//   // SOCIAL LINKS
//   // ==================================================

//   // ==================================================
//   // CONTENT
//   // ==================================================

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

//   const { data: events = [], isLoading: eventsIsLoading, isFetching: eventsIsFetching, refetch: refetchEvents, } = useGetEventsQuery();

//   const { data: items = [], isLoading: itemsIsLoading, refetch: refetchItems } = useGetItemsQuery();
//   const { data: itemsSer = [], isLoading: itemsSerIsLoading, refetch: refetchItemsSer } = useGetItemsSerQuery();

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
//   const [addItem] = useAddItemMutation();
//   const [addItemSer] = useAddItemSerMutation();

//   const [addEvent, { isLoading: isAddingEvent }] = useAddEventMutation();

//   // ==================================================
//   // ADD ITEM MODAL
//   // ==================================================

//   type AddableLookupType =
//     | "item"
//     | "production1"
//     | "production2"
//     | "sector"
//     | "productType"
//     | "eventType"
//     | "productionLine"
//     | "productSerial";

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
//     productType: "إضافة نوع منتج",
//     eventType: "إضافة نوع حدث",
//     productionLine: "إضافة خط إنتاج",
//     productSerial: "إضافة تسلسل منتج",
    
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
//   // REPEATED
//   // ==================================================

//   const [isRepeated, setIsRepeated] = useState(false);
//   const [repeatType, setRepeatType] = useState("");

//   // ==================================================
//   // DUPLICATE CHECK
//   // ==================================================

//   type DuplicateMatch = {
//     imageCode?: number;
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

//     const saved = localStorage.getItem("image-form-layout");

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
//     localStorage.setItem("image-form-layout", layout);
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

//   const [ createImageWithProgress, { isLoading: isRegularSavingUpload }, ] = useCreateImageWithProgressMutation();

//   const [createServerImageDraft] = useCreateServerImageDraftMutation();
//   const [checkImageDuplicates, { isLoading: isCheckingDuplicates }] =
//     useCheckImageDuplicatesMutation();

//   const isSavingUploadImage = isSaving || isRegularSavingUpload;

//   // ==================================================
//   // ERROR
//   // ==================================================

//   const [error, setError] = useState("");

//   // ==================================================
//   // IMAGE SELECT
//   // ==================================================

//   const processImageFile = (file?: File) => {
//     if (!file) return;

//     setError("");

//     const extension = file.name.split(".").pop()?.toLowerCase();

//     const supportedExtensions = [
//       "jpg", "jpeg", "png", "gif", "webp", "bmp", "tif", "tiff", "svg", "avif",
//     ];

//     const isImage =
//       file.type.startsWith("image/") ||
//       supportedExtensions.includes(extension ?? "");

//     if (!isImage) {
//       toast.error(
//         "من فضلك اختر صورة صالحة (JPG, JPEG, PNG, GIF, WEBP, BMP, TIFF, SVG, AVIF)."
//       );

//       if (imageInputRef.current) {
//         imageInputRef.current.value = "";
//       }

//       return;
//     }

//     if (imageUrl) {
//       URL.revokeObjectURL(imageUrl);
//     }

//     const previewUrl = URL.createObjectURL(file);

//     setImageFile(file);
//     setImageUrl(previewUrl);
//     setImageSource("device");
//     setSelectedServerImage(null);
//   };

//   const handleImageSelect = (
//     event: ChangeEvent<HTMLInputElement>
//   ) => {
//     processImageFile(event.target.files?.[0]);
//   };

//   const handleImageDragOver = (
//     event: DragEvent<HTMLDivElement>
//   ) => {
//     event.preventDefault();
//     event.dataTransfer.dropEffect = "copy";
//     setIsImageDragging(true);
//   };

//   const handleImageDragLeave = (
//     event: DragEvent<HTMLDivElement>
//   ) => {
//     if (
//       !event.currentTarget.contains(
//         event.relatedTarget as Node | null
//       )
//     ) {
//       setIsImageDragging(false);
//     }
//   };

//   const handleImageDrop = (
//     event: DragEvent<HTMLDivElement>
//   ) => {
//     event.preventDefault();
//     setIsImageDragging(false);
//     processImageFile(event.dataTransfer.files?.[0]);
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



//     setIsRepeated(false);
//     setRepeatType("");

//     setContent5("");

//     setContentType("");
//     setRemarks("");

//     setDuplicateMatches({ productMatches: [], eventMatches: [] });
//     setShowDuplicateModal(false);
//     setError("");

//     handleRemoveImage();

//     setImageSource("device");
//     setShowServerBrowser(false);
//     setServerSearch("");
//     setServerPage(1);
//     setServerImages([]);
//     setServerImagesError("");

//     setUploadProgress(0);
//     setUploadPhase("idle");
//   };

//   // ==================================================
//   // SAVE IMAGE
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

//     if (imageSource === "device" && !imageFile) {
//       setError("من فضلك اختر الصورة من جهازك.");
//       return;
//     }

//     if (imageSource === "server" && !selectedServerImage) {
//       setError("من فضلك اختر صورة من السيرفر.");
//       return;
//     }

//     if (isLiturgiesServices && !production2) {
//       toast.error("يجب اختيار جهة الانتاج");
//       return;
//     }

//     // ==================================================
//     // CHECK DUPLICATES BEFORE CREATING THE IMAGE
//     // eventCode is the selected event's numeric Code; it is optional.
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

//         const duplicateResponse = await checkImageDuplicates({
//           productName: productName.trim(),
//           eventCode: selectedEventCode ?? undefined,
//         //   isRepeated,
//         }).unwrap();

//         const duplicateData = duplicateResponse?.data ?? duplicateResponse;

//         const productMatches: DuplicateMatch[] =
//           duplicateData?.productMatches ?? [];
//         const eventMatches: DuplicateMatch[] =
//           duplicateData?.eventMatches ?? [];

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

//     formData.append("isRepeated", String(isRepeated));
//     formData.append("repeatType", repeatType || "");
//     formData.append("content5", content5.trim());
//     formData.append("remarks", remarks.trim());

//     if (isAdmin) {
//       formData.append("contentType", contentType || "");
//     }

//     try {
//       setIsSaving(true);
//       setUploadProgress(0);

//       let result: unknown;

//       if (imageSource === "device") {
//         if (!imageFile) {
//           throw new Error("من فضلك اختر صورة من جهازك.");
//         }

//         formData.append("imageFile", imageFile, imageFile.name);
//         setUploadPhase("uploading");

//         const uploadId =
//           `${Date.now()}-${Math.random().toString(36).slice(2)}`;

//         registerImageUploadProgress(uploadId, {
//           onProgress: (percentage) => {
//             setUploadProgress(percentage);
//           },
//           onUploadComplete: () => {
//             setUploadPhase("processing");
//           },
//         });

//         try {
//           result = await createImageWithProgress({
//             formData,
//             uploadId,
//           }).unwrap();
//         } finally {
//           unregisterImageUploadProgress(uploadId);
//         }
//       } else {
//         if (!selectedServerImage) {
//           throw new Error("من فضلك اختر صورة من السيرفر.");
//         }

//         setUploadPhase("processing");

//         const payload: Record<string, string> = {};

//         formData.forEach((value, key) => {
//           if (typeof value === "string") {
//             payload[key] = value;
//           }
//         });

//         result = await createServerImageDraft({
//           ...payload,
//           serverRelativePath: selectedServerImage.relativePath,
//         }).unwrap();
//       }

//       setUploadProgress(100);
//       setUploadPhase("completed");

//       console.log("Image created successfully:", result);

//       toast.success("تم حفظ الصورة كمسودة بنجاح");
//       router.push("/images");
//     } catch (saveError: unknown) {
//       setUploadPhase("idle");
//       setUploadProgress(0);

//       const message = getErrorMessage(
//         saveError,
//         "حدث خطأ أثناء حفظ الصورة."
//       );

//       setError(message);
//       toast.error(message);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   // Continue creating the image after the user confirms the duplicate warning.
//   const handleSaveAnyway = () => {
//     setShowDuplicateModal(false);
//     void handleSave(true);
//   };

//   // ==================================================
//   // RETURN
//   // ==================================================

//   return {
//     // Refs
//     imageInputRef,
//     dateInputRef,

//     // Authentication
//     user,
//     isAdmin,
//     authLoading,
//     isAuthenticated,

//     // Image
//     imageSource,
//     setImageSource,
//     imageFile,
//     imageUrl,
//     isImageDragging,
//     handleImageSelect,
//     handleImageDragOver,
//     handleImageDragLeave,
//     handleImageDrop,
//     processImageFile,
//     handleRemoveImage,

//     // Server images
//     showServerBrowser,
//     setShowServerBrowser,
//     serverImages,
//     serverSearch,
//     setServerSearch,
//     serverPage,
//     setServerPage,
//     serverTotalPages,
//     serverTotal,
//     serverImagesError,
//     isLoadingServerImages,
//     loadServerImages,
//     openServerBrowser,
//     chooseServerImage,
//     chooseDeviceSource,
//     selectedServerImage,

//     // Basic information
//     title,
//     setTitle,
//     date,
//     setDate,
//     openDatePicker,


//     // Content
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
//     contentTypes,
//     contentTypesIsLoading,

//     // Add mutations
//     addProductEntityOne,
//     addProductEntityTwo,
//     addSector,
//     addItemType,
//     addEventType,
//     addProdLine,
//     addItem,
//     addItemSer,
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
//     isSavingUploadImage,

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
  registerImageUploadProgress,
  ServerImageFile,
  unregisterImageUploadProgress,
  useCreateServerImageDraftMutation,
  useCreateImageWithProgressMutation,
  useLazyGetServerImageFilesQuery,
  useCheckImageDuplicatesMutation,
} from "../services/images-api";

import { getErrorMessage } from "../helpers/edit-video/editVideo.helpers";
import { toast } from "sonner";
import { getCurrentDateTime } from "../helpers/getCurentDate";
import { useGetItemTypesQuery, useGetEventTypesQuery, useGetProdLinesQuery, useGetSectorsQuery, useGetProductEntityOneQuery, useGetProductEntityTwoQuery, useGetEventsQuery, useGetItemsQuery, useGetItemsSerQuery, useGetContentTypesQuery, useAddProductEntityOneMutation, useAddProductEntityTwoMutation, useAddSectorMutation, useAddItemTypeMutation, useAddEventTypeMutation, useAddProdLineMutation, useAddItemMutation, useAddItemSerMutation, useAddEventMutation } from "../services/sectors-api";
import type { DragEvent } from "react";
import { useLazyGetRandomMotivationalPhraseQuery } from "../services/motivationalPhrases-api";



export function useAddImage() {
  const router = useRouter();

  // ==================================================
  // REFS
  // ==================================================

  const imageInputRef = useRef<HTMLInputElement>(null);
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
  // IMAGE SOURCE
  // ==================================================

  const [imageSource, setImageSource] = useState<"device" | "server">("device");

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [isImageDragging, setIsImageDragging] = useState(false);

  const [selectedServerImage, setSelectedServerImage] = useState<ServerImageFile | null>(null);

  // ==================================================
  // SERVER IMAGES BROWSER
  // ==================================================

  const [showServerBrowser, setShowServerBrowser] = useState(false);
  const [serverImages, setServerImages] = useState<ServerImageFile[]>([]);
  const [serverSearch, setServerSearch] = useState("");
  const [serverPage, setServerPage] = useState(1);
  const [serverTotalPages, setServerTotalPages] = useState(1);
  const [serverTotal, setServerTotal] = useState(0);
  const [serverImagesError, setServerImagesError] = useState("");

  const [
    getServerImageFiles, { isFetching: isLoadingServerImages } ] = useLazyGetServerImageFilesQuery();

  const loadServerImages = async ( page = serverPage, search = serverSearch ) => {
    setServerImagesError("");
    try {
      const response = await getServerImageFiles({ page, limit: 30, search: search.trim(), }).unwrap();
      const data = response.data;
      setServerImages(data.images ?? []);
      setServerPage(data.pagination?.page ?? page);
      setServerTotalPages(data.pagination?.totalPages ?? 1);
      setServerTotal(data.pagination?.total ?? 0);
    } catch (requestError: unknown) {
      setServerImagesError(getErrorMessage( requestError, "تعذر تحميل الصور من السيرفر" ));
      setServerImages([]);
    }
  };

  const openServerBrowser = () => {
    setImageSource("server");
    setShowServerBrowser(true);
    setServerPage(1);
    void loadServerImages(1, serverSearch);
  };

  const chooseServerImage = (file: ServerImageFile) => {
    if (imageUrl) {
      URL.revokeObjectURL(imageUrl);
    }

    setSelectedServerImage(file);
    setImageSource("server");
    setShowServerBrowser(false);

    setImageFile(null);
    setImageUrl("");

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  };

  const chooseDeviceSource = () => {
    setImageSource("device");
    setSelectedServerImage(null);
    setShowServerBrowser(false);
  };

  // ==================================================
  // REMOVE IMAGE
  // ==================================================

  const handleRemoveImage = () => {
    if (imageUrl) {
      URL.revokeObjectURL(imageUrl);
    }

    setImageFile(null);
    setImageUrl("");
    setSelectedServerImage(null);

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  };

  // ==================================================
  // CLEANUP OBJECT URLS
  // ==================================================

  useEffect(() => {
    return () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [imageUrl]);


  // ==================================================
  // IMAGE INFORMATION
  // ==================================================

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(getCurrentDateTime());

  const openDatePicker = () => {
    dateInputRef.current?.showPicker();
  };

  // ==================================================
  // SOCIAL LINKS
  // ==================================================

  // ==================================================
  // CONTENT
  // ==================================================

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

  const { data: events = [], isLoading: eventsIsLoading, isFetching: eventsIsFetching, refetch: refetchEvents, } = useGetEventsQuery();

  const { data: items = [], isLoading: itemsIsLoading, refetch: refetchItems } = useGetItemsQuery();
  const { data: itemsSer = [], isLoading: itemsSerIsLoading, refetch: refetchItemsSer } = useGetItemsSerQuery();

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
  const [addItem] = useAddItemMutation();
  const [addItemSer] = useAddItemSerMutation();

  const [addEvent, { isLoading: isAddingEvent }] = useAddEventMutation();

  // ==================================================
  // ADD ITEM MODAL
  // ==================================================

  type AddableLookupType =
    | "item"
    | "production1"
    | "production2"
    | "sector"
    | "productType"
    | "eventType"
    | "productionLine"
    | "productSerial";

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
    productType: "إضافة نوع منتج",
    eventType: "إضافة نوع حدث",
    productionLine: "إضافة خط إنتاج",
    productSerial: "إضافة تسلسل منتج",
    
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
  // REPEATED
  // ==================================================

  const [isRepeated, setIsRepeated] = useState(false);
  const [repeatType, setRepeatType] = useState("");

  // ==================================================
  // DUPLICATE CHECK
  // ==================================================

  type DuplicateMatch = {
    imageCode?: number;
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

    const saved = localStorage.getItem("image-form-layout");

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
    localStorage.setItem("image-form-layout", layout);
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

  const [ createImageWithProgress, { isLoading: isRegularSavingUpload }, ] = useCreateImageWithProgressMutation();

  const [createServerImageDraft] = useCreateServerImageDraftMutation();
  const [checkImageDuplicates, { isLoading: isCheckingDuplicates }] =
    useCheckImageDuplicatesMutation();

  const isSavingUploadImage = isSaving || isRegularSavingUpload;

  // ==================================================
  // ERROR
  // ==================================================

  const [error, setError] = useState("");

  // ==================================================
  // IMAGE SELECT
  // ==================================================

  const processImageFile = (file?: File) => {
    if (!file) return;

    setError("");

    const extension = file.name.split(".").pop()?.toLowerCase();

    const supportedExtensions = [
      "jpg", "jpeg", "png", "gif", "webp", "bmp", "tif", "tiff", "svg", "avif",
    ];

    const isImage =
      file.type.startsWith("image/") ||
      supportedExtensions.includes(extension ?? "");

    if (!isImage) {
      toast.error(
        "من فضلك اختر صورة صالحة (JPG, JPEG, PNG, GIF, WEBP, BMP, TIFF, SVG, AVIF)."
      );

      if (imageInputRef.current) {
        imageInputRef.current.value = "";
      }

      return;
    }

    if (imageUrl) {
      URL.revokeObjectURL(imageUrl);
    }

    const previewUrl = URL.createObjectURL(file);

    setImageFile(file);
    setImageUrl(previewUrl);
    setImageSource("device");
    setSelectedServerImage(null);
  };

  const handleImageSelect = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    processImageFile(event.target.files?.[0]);
  };

  const handleImageDragOver = (
    event: DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    setIsImageDragging(true);
  };

  const handleImageDragLeave = (
    event: DragEvent<HTMLDivElement>
  ) => {
    if (
      !event.currentTarget.contains(
        event.relatedTarget as Node | null
      )
    ) {
      setIsImageDragging(false);
    }
  };

  const handleImageDrop = (
    event: DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsImageDragging(false);
    processImageFile(event.dataTransfer.files?.[0]);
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



    setIsRepeated(false);
    setRepeatType("");

    setContent5("");

    setContentType("");
    setRemarks("");

    setDuplicateMatches({ productMatches: [], eventMatches: [] });
    setShowDuplicateModal(false);
    setError("");

    handleRemoveImage();

    setImageSource("device");
    setShowServerBrowser(false);
    setServerSearch("");
    setServerPage(1);
    setServerImages([]);
    setServerImagesError("");

    setUploadProgress(0);
    setUploadPhase("idle");
  };

  // ==================================================
  // SAVE IMAGE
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

    if (imageSource === "device" && !imageFile) {
      setError("من فضلك اختر الصورة من جهازك.");
      return;
    }

    if (imageSource === "server" && !selectedServerImage) {
      setError("من فضلك اختر صورة من السيرفر.");
      return;
    }

    if (isLiturgiesServices && !production2) {
      toast.error("يجب اختيار جهة الانتاج");
      return;
    }

    // ==================================================
    // CHECK DUPLICATES BEFORE CREATING THE IMAGE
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

        const duplicateResponse = await checkImageDuplicates({
          productName: productName.trim(),
          eventCode: selectedEventCode ?? undefined,
        //   isRepeated,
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

    formData.append("isRepeated", String(isRepeated));
    formData.append("repeatType", repeatType || "");
    formData.append("content5", content5.trim());
    formData.append("remarks", remarks.trim());

    if (isAdmin) {
      formData.append("contentType", contentType || "");
    }

    try {
      setIsSaving(true);
      setUploadProgress(0);

      let result: unknown;

      if (imageSource === "device") {
        if (!imageFile) {
          throw new Error("من فضلك اختر صورة من جهازك.");
        }

        formData.append("imageFile", imageFile, imageFile.name);
        setUploadPhase("uploading");

        const uploadId =
          `${Date.now()}-${Math.random().toString(36).slice(2)}`;

        registerImageUploadProgress(uploadId, {
          onProgress: (percentage) => {
            setUploadProgress(percentage);
          },
          onUploadComplete: () => {
            setUploadPhase("processing");
          },
        });

        try {
          result = await createImageWithProgress({
            formData,
            uploadId,
          }).unwrap();
        } finally {
          unregisterImageUploadProgress(uploadId);
        }
      } else {
        if (!selectedServerImage) {
          throw new Error("من فضلك اختر صورة من السيرفر.");
        }

        setUploadPhase("processing");

        const payload: Record<string, string> = {};

        formData.forEach((value, key) => {
          if (typeof value === "string") {
            payload[key] = value;
          }
        });

        if (
          !Number.isSafeInteger(selectedServerImage.shareId) ||
          selectedServerImage.shareId <= 0
        ) {
          throw new Error("Storage Share ID غير صالح للصورة المختارة.");
        }

        result = await createServerImageDraft({
          ...payload,
          shareId: selectedServerImage.shareId,
          serverFileName: selectedServerImage.relativePath,
        }).unwrap();
      }

      setUploadProgress(100);
      setUploadPhase("completed");

      console.log("Image created successfully:", result);

      toast.success("تم حفظ الصورة كمسودة بنجاح");
      router.push("/images");
    } catch (saveError: unknown) {
      setUploadPhase("idle");
      setUploadProgress(0);

      const message = getErrorMessage(
        saveError,
        "حدث خطأ أثناء حفظ الصورة."
      );

      setError(message);
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  // Continue creating the image after the user confirms the duplicate warning.
  const handleSaveAnyway = () => {
    setShowDuplicateModal(false);
    void handleSave(true);
  };

  // ==================================================
  // RETURN
  // ==================================================

  return {
    // Refs
    imageInputRef,
    dateInputRef,

    // Authentication
    user,
    isAdmin,
    authLoading,
    isAuthenticated,

    // Image
    imageSource,
    setImageSource,
    imageFile,
    imageUrl,
    isImageDragging,
    handleImageSelect,
    handleImageDragOver,
    handleImageDragLeave,
    handleImageDrop,
    processImageFile,
    handleRemoveImage,

    // Server images
    showServerBrowser,
    setShowServerBrowser,
    serverImages,
    serverSearch,
    setServerSearch,
    serverPage,
    setServerPage,
    serverTotalPages,
    serverTotal,
    serverImagesError,
    isLoadingServerImages,
    loadServerImages,
    openServerBrowser,
    chooseServerImage,
    chooseDeviceSource,
    selectedServerImage,

    // Basic information
    title,
    setTitle,
    date,
    setDate,
    openDatePicker,


    // Content
    content5,
    setContent5,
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
    contentTypes,
    contentTypesIsLoading,

    // Add mutations
    addProductEntityOne,
    addProductEntityTwo,
    addSector,
    addItemType,
    addEventType,
    addProdLine,
    addItem,
    addItemSer,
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
    isSavingUploadImage,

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
