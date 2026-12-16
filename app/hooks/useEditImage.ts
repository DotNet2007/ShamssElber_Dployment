// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import type { ChangeEvent, DragEvent } from "react";
// import { toast } from "sonner";

// import { useAuth } from "@/app/context/AuthContext";
// import { getCurrentDateTime } from "@/app/helpers/getCurentDate";
// import {
//   getApiErrorMessage,
//   getErrorMessage,
//   toDateTimeLocal,
// } from "@/app/helpers/edit-video/editVideo.helpers";
// import { useLazyGetRandomMotivationalPhraseQuery } from "@/app/services/motivationalPhrases-api";
// import {
//   useGetContentTypesQuery,
//   useGetEventsQuery,
//   useGetEventTypesQuery,
//   useGetItemsQuery,
//   useGetItemsSerQuery,
//   useGetItemTypesQuery,
//   useGetProdLinesQuery,
//   useGetProductEntityOneQuery,
//   useGetProductEntityTwoQuery,
//   useGetSectorsQuery,
//   useAddProductEntityOneMutation,
//   useAddProductEntityTwoMutation,
//   useAddSectorMutation,
//   useAddItemTypeMutation,
//   useAddEventTypeMutation,
//   useAddProdLineMutation,
//   useAddItemMutation,
//   useAddItemSerMutation,
//   useAddEventMutation,
// } from "@/app/services/sectors-api";
// import {
//   fetchImageDownload,
//   fetchServerImagePreview,
//   registerImageUploadProgress,
//   unregisterImageUploadProgress,
//   useGetImageByCodeQuery,
//   useSubmitImageMutation,
//   useDeleteImageMutation,
//   useUpdateImageWithProgressMutation,
//   useAdminUpdateImageWithProgressMutation,
//   useLazyGetServerImageFilesQuery,
//   useCheckImageDuplicatesMutation,
//   type ServerImageFile,
// } from "@/app/services/images-api";

// /* =========================================================
//    TYPES
// ========================================================= */

// type ImageSource = "existing" | "device" | "server";
// type UploadPhase = "idle" | "uploading" | "processing" | "completed";
// type AddableLookupType =
//   | "item"
//   | "production1"
//   | "production2"
//   | "sector"
//   | "productType"
//   | "eventType"
//   | "productionLine"
//   | "productSerial";

// type DuplicateMatch = {
//   imageCode?: number;
//   videoCode?: number;
//   productName: string;
//   eventName: string;
//   date: string;
// };

// type ImageRecord = {
//   Code: number;
//   TDate?: string | Date | null;
//   Item_Code?: number | null;
//   ProdEntity1_Code?: number | null;
//   ProdEntity2_Code?: number | null;
//   Sec_Code?: number | null;
//   ItemType_Code?: number | null;
//   EventType_Code?: number | null;
//   ItemSer_Code?: number | null;
//   ProdLine_Code?: number | null;
//   ContentType_Code?: number | null;
//   ItemName?: string | null;
//   Event_Code?: number | null;
//   EventStatus?: string | null;
//   Remarks?: string | null;
//   FileName?: string | null;
//   DisplayedName?: string | null;
//   Content5?: string | null;
//   Emp_Code?: number | null;
//   RecordStatus?: string | null;
//   Event?: { DescA?: string | null; IsRepeated?: boolean | number | string | null } | null;
//   [key: string]: any;
// };

// const isValidImageFile = (file: File): boolean => {
//   const extensions = [
//     "jpg", "jpeg", "png", "gif", "webp", "bmp", "tif", "tiff", "svg", "avif",
//   ];
//   const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
//   return file.type.startsWith("image/") || extensions.includes(extension);
// };

// const toBoolean = (value: unknown): boolean =>
//   value === true ||
//   value === 1 ||
//   value === "1" ||
//   String(value ?? "").trim().toUpperCase() === "Y" ||
//   String(value ?? "").trim().toLowerCase() === "true";

// export function useEditImage() {
//   const router = useRouter();
//   const params = useParams<{ code: string }>();
//   const code = Number(params?.code);

//   // ==================================================
//   // REFS
//   // ==================================================

//   const imageInputRef = useRef<HTMLInputElement>(null);
//   const dateInputRef = useRef<HTMLInputElement>(null);
//   const replacementObjectUrlRef = useRef<string>("");
//   const initializedImageCodeRef = useRef<number | null>(null);

//   // ==================================================
//   // AUTHENTICATION
//   // ==================================================

//   const { user, isLoading: authLoading, isAuthenticated } = useAuth();
//   const isAdmin = user?.isAdmin === true;
//   const currentUserId =
//     user?.id != null && Number.isFinite(Number(user.id))
//       ? Number(user.id)
//       : null;

//   useEffect(() => {
//     if (!authLoading && !isAuthenticated) router.replace("/sign-in");
//   }, [authLoading, isAuthenticated, router]);

//   // ==================================================
//   // MOTIVATIONAL PHRASE
//   // ==================================================

//   const [getRandomPhrase, { data: phraseResponse, isFetching: isPhraseLoading, error: phraseError }] =
//     useLazyGetRandomMotivationalPhraseQuery();

//   useEffect(() => {
//     if (!authLoading && isAuthenticated) void getRandomPhrase();
//   }, [authLoading, isAuthenticated, getRandomPhrase]);

//   const motivationalPhrase = phraseResponse?.data?.Phrase;

//   // ==================================================
//   // IMAGE API / PERMISSIONS
//   // ==================================================

//   const {
//     data: imageResponse,
//     isLoading: isImageLoading,
//     isFetching: isImageFetching,
//     isError: isImageError,
//     error: imageError,
//     refetch: refetchImage,
//   } = useGetImageByCodeQuery(code, {
//     skip: !Number.isInteger(code) || code <= 0 || authLoading || !isAuthenticated,
//   });

//   const image = useMemo<ImageRecord | undefined>(() => {
//     const response = imageResponse as any;
//     return response?.data?.data ?? response?.data ?? response?.image ?? response;
//   }, [imageResponse]);

//   const isSubmitted = String(image?.RecordStatus ?? "").toUpperCase() === "SUBMITTED";
//   const isOwner = currentUserId !== null && Number(image?.Emp_Code) === currentUserId;
//   const canEdit = isAdmin || (!isSubmitted && isOwner);
//   const canDelete = isAdmin || (!isSubmitted && isOwner);
//   const isLocked = !canEdit;

//   const [submitImage, { isLoading: isSubmitting }] = useSubmitImageMutation();
//   const [deleteImage, { isLoading: isDeleting }] = useDeleteImageMutation();
//   const [updateImageWithProgress, { isLoading: isRegularSavingUpdate }] =
//     useUpdateImageWithProgressMutation();
//   const [adminUpdateImageWithProgress, { isLoading: isAdminSavingUpdate }] =
//     useAdminUpdateImageWithProgressMutation();
//   const [checkImageDuplicates, { isLoading: isCheckingDuplicates }] =
//     useCheckImageDuplicatesMutation();

//   const isSavingUpdate = isRegularSavingUpdate || isAdminSavingUpdate;

//   // ==================================================
//   // IMAGE SOURCE / PREVIEW
//   // ==================================================

//   const [imageSource, setImageSource] = useState<ImageSource>("existing");
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [imageUrl, setImageUrl] = useState("");
//   const [isImageDragging, setIsImageDragging] = useState(false);
//   const [selectedServerImage, setSelectedServerImage] = useState<ServerImageFile | null>(null);
//   const [existingImageFileName, setExistingImageFileName] = useState("");
//   const [existingImageDisplayedName, setExistingImageDisplayedName] = useState("");
//   const [previewReload, setPreviewReload] = useState(0);

//   const revokeReplacementPreview = useCallback(() => {
//     if (replacementObjectUrlRef.current) {
//       URL.revokeObjectURL(replacementObjectUrlRef.current);
//       replacementObjectUrlRef.current = "";
//     }
//   }, []);

//   useEffect(() => {
//     return () => revokeReplacementPreview();
//   }, [revokeReplacementPreview]);

//   // ==================================================
//   // SERVER IMAGE BROWSER
//   // ==================================================

//   const [showServerBrowser, setShowServerBrowser] = useState(false);
//   const [serverImages, setServerImages] = useState<ServerImageFile[]>([]);
//   const [serverSearch, setServerSearch] = useState("");
//   const [serverPage, setServerPage] = useState(1);
//   const [serverTotalPages, setServerTotalPages] = useState(1);
//   const [serverTotal, setServerTotal] = useState(0);
//   const [serverImagesError, setServerImagesError] = useState("");
//   const [getServerImageFiles, { isFetching: isLoadingServerImages }] =
//     useLazyGetServerImageFilesQuery();

//   const loadServerImages = async (page = serverPage, search = serverSearch) => {
//     setServerImagesError("");
//     try {
//       const response = await getServerImageFiles({
//         page,
//         limit: 30,
//         search: search.trim(),
//       }).unwrap();
//       const data = response.data;
//       setServerImages(data.images ?? []);
//       setServerPage(data.pagination?.page ?? page);
//       setServerTotalPages(data.pagination?.totalPages ?? 1);
//       setServerTotal(data.pagination?.total ?? 0);
//     } catch (requestError: unknown) {
//       setServerImagesError(getErrorMessage(requestError, "تعذر تحميل الصور من السيرفر."));
//       setServerImages([]);
//     }
//   };

//   const openServerBrowser = () => {
//     if (isLocked) return;
//     setImageSource("server");
//     setShowServerBrowser(true);
//     setServerPage(1);
//     void loadServerImages(1, serverSearch);
//   };

//   const closeServerBrowser = () => setShowServerBrowser(false);

//   const handleServerSearch = (value: string) => {
//     setServerSearch(value);
//     setServerPage(1);
//     void loadServerImages(1, value);
//   };

//   const handleServerPageChange = (page: number) => {
//     if (page < 1 || page > serverTotalPages || isLoadingServerImages) return;
//     void loadServerImages(page, serverSearch);
//   };

//   const chooseServerImage = async (file: ServerImageFile) => {
//     if (isLocked) return;
//     revokeReplacementPreview();
//     setSelectedServerImage(file);
//     setImageFile(null);
//     setImageSource("server");
//     setShowServerBrowser(false);
//     if (imageInputRef.current) imageInputRef.current.value = "";

//     try {
//       const blob = await fetchServerImagePreview(file.relativePath);
//       const url = URL.createObjectURL(blob);
//       replacementObjectUrlRef.current = url;
//       setImageUrl(url);
//     } catch (previewError) {
//       console.error("Server image preview error:", previewError);
//       toast.error(getErrorMessage(previewError, "تعذر تحميل معاينة الصورة المختارة."));
//     }
//   };

//   const chooseDeviceSource = () => {
//     if (isLocked) return;
//     setImageSource("device");
//     setSelectedServerImage(null);
//     setShowServerBrowser(false);
//   };

//   // ==================================================
//   // IMAGE INFORMATION / FIELDS (same names as useAddImage)
//   // ==================================================

//   const [title, setTitle] = useState("");
//   const [date, setDate] = useState(getCurrentDateTime());
//   const [content5, setContent5] = useState("");
//   const [contentType, setContentType] = useState("");
//   const [remarks, setRemarks] = useState("");

//   const [productType, setProductType] = useState("");
//   const [item, setItem] = useState("");
//   const [productName, setProductName] = useState("");
//   const [productSerial, setProductSerial] = useState("");

//   const [production1, setProduction1] = useState("");
//   const [production2, setProduction2] = useState("");
//   const [productionLine, setProductionLine] = useState("");
//   const [sector, setSector] = useState("");

//   const [eventType, setEventType] = useState("");
//   const [eventName, setEventName] = useState("");
//   const [eventNameText, setEventNameText] = useState("");
//   const [showEventSuggestions, setShowEventSuggestions] = useState(false);
//   const [isRepeated, setIsRepeated] = useState(false);
//   const [repeatType, setRepeatType] = useState("");

//   // ==================================================
//   // LOOKUP DATA (same sources as useAddImage)
//   // ==================================================

//   const { data: itemsType = [], isLoading: itemsTypeIsLoading, refetch: refetchItemsType } = useGetItemTypesQuery();
//   const { data: eventTypes = [], isLoading: eventTypesIsLoading, refetch: refetchEventTypes } = useGetEventTypesQuery();
//   const { data: productionLines = [], isLoading: productionLinesIsLoading, refetch: refetchProductionLines } = useGetProdLinesQuery();
//   const { data: sectors = [], isLoading: sectorsIsLoading, refetch: refetchSectors } = useGetSectorsQuery();
//   const { data: productEntitiesOne = [], isLoading: productEntitiesOneIsLoading, refetch: refetchProductEntitiesOne } = useGetProductEntityOneQuery();
//   const { data: productEntitiesTwo = [], isLoading: productEntitiesTwoIsLoading, refetch: refetchProductEntitiesTwo } = useGetProductEntityTwoQuery();
//   const { data: events = [], isLoading: eventsIsLoading, isFetching: eventsIsFetching, refetch: refetchEvents } = useGetEventsQuery();
//   const { data: items = [], isLoading: itemsIsLoading, refetch: refetchItems } = useGetItemsQuery();
//   const { data: itemsSer = [], isLoading: itemsSerIsLoading, refetch: refetchItemsSer } = useGetItemsSerQuery();
//   const { data: contentTypes = [], isLoading: contentTypesIsLoading } =
//     useGetContentTypesQuery(undefined, { skip: !isAdmin });

//   const [addProductEntityOne] = useAddProductEntityOneMutation();
//   const [addProductEntityTwo] = useAddProductEntityTwoMutation();
//   const [addSector] = useAddSectorMutation();
//   const [addItemType] = useAddItemTypeMutation();
//   const [addEventType] = useAddEventTypeMutation();
//   const [addProdLine] = useAddProdLineMutation();
//   const [addItem] = useAddItemMutation();
//   const [addItemSer] = useAddItemSerMutation();
//   const [addEvent, { isLoading: isAddingEvent }] = useAddEventMutation();

//   const isLiturgiesServices = productEntitiesOne.some(
//     (entry: any) => String(entry.Code) === String(production1) && entry.DescA?.trim() === "ليتورجيات وخدمات"
//   );

//   const filteredEvents = events.filter((event: any) =>
//     String(event.DescA ?? "").toLowerCase().includes(eventNameText.trim().toLowerCase())
//   );

//   // ==================================================
//   // ADD LOOKUP MODAL (same options and field setters as useAddImage)
//   // ==================================================

//   const [addModalType, setAddModalType] = useState<AddableLookupType | null>(null);
//   const [newValue, setNewValue] = useState("");
//   const [isAddingLookup, setIsAddingLookup] = useState(false);
//   const isAddModalOpen = addModalType !== null;

//   const openAddModal = (type: AddableLookupType) => {
//     if (isLocked) return;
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

//   const getAddModalTitle = () => (addModalType ? modalTitles[addModalType] : "");

//   const handleAddItem = async () => {
//     const value = newValue.trim();
//     if (!addModalType || !value || isAddingLookup || isLocked) return;
//     setIsAddingLookup(true);

//     try {
//       let result: any;
//       switch (addModalType) {
//         case "item":
//           result = await addItem({ DescA: value }).unwrap();
//           await refetchItems();
//           if (result?.Code ?? result?.data?.Code) setItem(String(result?.Code ?? result?.data?.Code));
//           break;
//         case "production1":
//           result = await addProductEntityOne({ DescA: value }).unwrap();
//           await refetchProductEntitiesOne();
//           if (result?.Code ?? result?.data?.Code) setProduction1(String(result?.Code ?? result?.data?.Code));
//           break;
//         case "production2":
//           result = await addProductEntityTwo({ DescA: value }).unwrap();
//           await refetchProductEntitiesTwo();
//           if (result?.Code ?? result?.data?.Code) setProduction2(String(result?.Code ?? result?.data?.Code));
//           break;
//         case "sector":
//           result = await addSector({ DescA: value }).unwrap();
//           await refetchSectors();
//           if (result?.Code ?? result?.data?.Code) setSector(String(result?.Code ?? result?.data?.Code));
//           break;
//         case "productType":
//           result = await addItemType({ DescA: value }).unwrap();
//           await refetchItemsType();
//           if (result?.Code ?? result?.data?.Code) setProductType(String(result?.Code ?? result?.data?.Code));
//           break;
//         case "eventType":
//           result = await addEventType({ DescA: value }).unwrap();
//           await refetchEventTypes();
//           if (result?.Code ?? result?.data?.Code) setEventType(String(result?.Code ?? result?.data?.Code));
//           break;
//         case "productionLine":
//           result = await addProdLine({ DescA: value }).unwrap();
//           await refetchProductionLines();
//           if (result?.Code ?? result?.data?.Code) setProductionLine(String(result?.Code ?? result?.data?.Code));
//           break;
//         case "productSerial":
//           result = await addItemSer({ DescA: value }).unwrap();
//           await refetchItemsSer();
//           if (result?.Code ?? result?.data?.Code) setProductSerial(String(result?.Code ?? result?.data?.Code));
//           break;
//       }
//       toast.success("تمت إضافة العنصر بنجاح");
//       setAddModalType(null);
//       setNewValue("");
//     } catch (addError: unknown) {
//       toast.error(getErrorMessage(addError, "حدث خطأ أثناء إضافة العنصر."));
//     } finally {
//       setIsAddingLookup(false);
//     }
//   };

//   // ==================================================
//   // LOAD IMAGE FIELDS
//   // ==================================================

//   const [initializedImageCode, setInitializedImageCode] = useState<number | null>(null);

//   useEffect(() => {
//     if (!image || initializedImageCodeRef.current === Number(image.Code)) return;

//     const imageDate = image.TDate ? toDateTimeLocal(image.TDate) : getCurrentDateTime();
//     setTitle(String(image.ItemName ?? ""));
//     setDate(imageDate);
//     setItem(image.Item_Code != null ? String(image.Item_Code) : "");
//     setProduction1(image.ProdEntity1_Code != null ? String(image.ProdEntity1_Code) : "");
//     setProduction2(image.ProdEntity2_Code != null ? String(image.ProdEntity2_Code) : "");
//     setSector(image.Sec_Code != null ? String(image.Sec_Code) : "");
//     setProductType(image.ItemType_Code != null ? String(image.ItemType_Code) : "");
//     setProductName(String(image.ItemName ?? ""));
//     setProductSerial(image.ItemSer_Code != null ? String(image.ItemSer_Code) : "");
//     setEventType(image.EventType_Code != null ? String(image.EventType_Code) : "");
//     setEventName(image.Event_Code != null ? String(image.Event_Code) : "");
//     setEventNameText(String(image.Event?.DescA ?? ""));
//     setProductionLine(image.ProdLine_Code != null ? String(image.ProdLine_Code) : "");
//     setContentType(image.ContentType_Code != null ? String(image.ContentType_Code) : "");
//     setContent5(String(image.Content5 ?? ""));
//     setRemarks(String(image.Remarks ?? ""));
//     setIsRepeated(toBoolean(image.EventStatus));
//     setRepeatType(String(image.RepeatType ?? ""));

//     setExistingImageFileName(String(image.FileName ?? ""));
//     setExistingImageDisplayedName(String(image.DisplayedName ?? image.FileName ?? ""));
//     setImageFile(null);
//     setSelectedServerImage(null);
//     setImageSource("existing");
//     setShowServerBrowser(false);
//     setImageUrl("");

//     initializedImageCodeRef.current = Number(image.Code);
//     setInitializedImageCode(Number(image.Code));
//   }, [image]);

//   // ==================================================
//   // LOAD EXISTING IMAGE PREVIEW (Blob stays outside Redux)
//   // ==================================================

//   useEffect(() => {
//     let cancelled = false;
//     let objectUrl = "";

//     const loadPreview = async () => {
//       if (!image?.FileName || !Number.isInteger(code) || code <= 0) {
//         setImageUrl("");
//         return;
//       }

//       try {
//         const blob = await fetchImageDownload(code);
//         if (cancelled) return;
//         objectUrl = URL.createObjectURL(blob);
//         setImageUrl(objectUrl);
//       } catch (previewError) {
//         console.error("Image preview error:", previewError);
//         if (!cancelled) setImageUrl("");
//       }
//     };

//     void loadPreview();
//     return () => {
//       cancelled = true;
//       if (objectUrl) URL.revokeObjectURL(objectUrl);
//     };
//   }, [image?.FileName, code, previewReload]);

//   // ==================================================
//   // IMAGE SELECT / DROP / REMOVE
//   // ==================================================

//   const processImageFile = (file?: File) => {
//     if (!file || isLocked) return;
//     setError("");

//     if (!isValidImageFile(file)) {
//       toast.error("من فضلك اختر صورة صالحة (JPG, JPEG, PNG, GIF, WEBP, BMP, TIFF, SVG, AVIF).");
//       if (imageInputRef.current) imageInputRef.current.value = "";
//       return;
//     }

//     revokeReplacementPreview();
//     const url = URL.createObjectURL(file);
//     replacementObjectUrlRef.current = url;
//     setImageFile(file);
//     setSelectedServerImage(null);
//     setImageSource("device");
//     setImageUrl(url);
//     setShowServerBrowser(false);
//   };

//   const handleImageSelect = (event: ChangeEvent<HTMLInputElement>) => {
//     processImageFile(event.target.files?.[0]);
//   };

//   const handleImageDragOver = (event: DragEvent<HTMLDivElement>) => {
//     event.preventDefault();
//     if (isLocked) return;
//     event.dataTransfer.dropEffect = "copy";
//     setIsImageDragging(true);
//   };

//   const handleImageDragLeave = (event: DragEvent<HTMLDivElement>) => {
//     if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
//       setIsImageDragging(false);
//     }
//   };

//   const handleImageDrop = (event: DragEvent<HTMLDivElement>) => {
//     event.preventDefault();
//     setIsImageDragging(false);
//     if (isLocked) return;
//     processImageFile(event.dataTransfer.files?.[0]);
//   };

//   const handleRemoveImage = () => {
//     if (isLocked) return;
//     revokeReplacementPreview();
//     setImageFile(null);
//     setSelectedServerImage(null);
//     setImageSource("existing");
//     setShowServerBrowser(false);
//     if (imageInputRef.current) imageInputRef.current.value = "";
//     setPreviewReload((value) => value + 1);
//   };

//   // ==================================================
//   // DATE / FORM LAYOUT
//   // ==================================================

//   const openDatePicker = () => dateInputRef.current?.showPicker();
//   const [formLayout, setFormLayout] = useState<"grid3" | "grid2" | "full">(() => {
//     if (typeof window === "undefined") return "grid2";
//     const saved = localStorage.getItem("image-form-layout");
//     return saved === "grid3" || saved === "grid2" || saved === "full" ? saved : "grid2";
//   });

//   const changeFormLayout = (layout: "grid3" | "grid2" | "full") => {
//     setFormLayout(layout);
//     localStorage.setItem("image-form-layout", layout);
//   };

//   // ==================================================
//   // DUPLICATE CHECK / ERROR / UPLOAD PROGRESS
//   // ==================================================

//   const [showDuplicateModal, setShowDuplicateModal] = useState(false);
//   const [duplicateMatches, setDuplicateMatches] = useState<{
//     productMatches: DuplicateMatch[];
//     eventMatches: DuplicateMatch[];
//   }>({ productMatches: [], eventMatches: [] });
//   const closeDuplicateModal = () => setShowDuplicateModal(false);

//   const [error, setError] = useState("");
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [uploadPhase, setUploadPhase] = useState<UploadPhase>("idle");
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [isDeletingImage, setIsDeletingImage] = useState(false);

//   // ==================================================
//   // UNSAVED CHANGES
//   // ==================================================

//   const hasUnsavedChanges = useMemo(() => {
//     if (!image || initializedImageCode !== Number(image.Code)) return false;
//     return (
//       date !== (image.TDate ? toDateTimeLocal(image.TDate) : "") ||
//       title !== String(image.ItemName ?? "") ||
//       item !== String(image.Item_Code ?? "") ||
//       production1 !== String(image.ProdEntity1_Code ?? "") ||
//       production2 !== String(image.ProdEntity2_Code ?? "") ||
//       sector !== String(image.Sec_Code ?? "") ||
//       productType !== String(image.ItemType_Code ?? "") ||
//       productName !== String(image.ItemName ?? "") ||
//       productSerial !== String(image.ItemSer_Code ?? "") ||
//       eventType !== String(image.EventType_Code ?? "") ||
//       eventName !== String(image.Event_Code ?? "") ||
//       productionLine !== String(image.ProdLine_Code ?? "") ||
//       contentType !== String(image.ContentType_Code ?? "") ||
//       content5 !== String(image.Content5 ?? "") ||
//       remarks !== String(image.Remarks ?? "") ||
//       isRepeated !== toBoolean(image.EventStatus) ||
//       repeatType !== String(image.RepeatType ?? "") ||
//       Boolean(imageFile) ||
//       Boolean(selectedServerImage)
//     );
//   }, [
//     image, initializedImageCode, date, title, item, production1, production2,
//     sector, productType, productName, productSerial, eventType, eventName,
//     productionLine, contentType, content5, remarks, isRepeated, repeatType,
//     imageFile, selectedServerImage,
//   ]);

//   useEffect(() => {
//     const handleBeforeUnload = (event: BeforeUnloadEvent) => {
//       if (!hasUnsavedChanges) return;
//       event.preventDefault();
//       event.returnValue = "";
//     };
//     window.addEventListener("beforeunload", handleBeforeUnload);
//     return () => window.removeEventListener("beforeunload", handleBeforeUnload);
//   }, [hasUnsavedChanges]);

//   const [showUnsavedModal, setShowUnsavedModal] = useState(false);
//   const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);
//   const allowNavigationRef = useRef(false);

//   const confirmNavigation = () => {
//     allowNavigationRef.current = true;
//     setShowUnsavedModal(false);
//     if (pendingNavigation) router.push(pendingNavigation);
//   };

//   const cancelNavigation = () => {
//     setShowUnsavedModal(false);
//     setPendingNavigation(null);
//   };

//   // ==================================================
//   // SAVE IMAGE (same form field names as useAddImage)
//   // ==================================================

//   const handleSave = async (skipDuplicateCheck = false) => {
//     if (!canEdit) {
//       setError("ليس لديك صلاحية لتعديل هذه الصورة.");
//       return;
//     }
//     if (!Number.isInteger(code) || code <= 0) {
//       setError("كود الصورة غير صالح.");
//       return;
//     }
//     if (isSavingUpdate) return;
//     setError("");

//     if (!date) return setError("من فضلك أدخل التاريخ.");
//     if (!item) return setError("من فضلك اختر الصنف.");
//     if (!production1) return setError("من فضلك اختر جهة الإنتاج 1.");
//     if (!sector) return setError("من فضلك اختر القطاع.");
//     if (!productName.trim()) return setError("من فضلك أدخل اسم المنتج.");
//     if (isLiturgiesServices && !production2) return setError("يجب اختيار جهة الإنتاج.");
//     if (!image?.FileName && !imageFile && !selectedServerImage) {
//       return setError("لا توجد صورة حالية، من فضلك اختر صورة.");
//     }

//     if (!skipDuplicateCheck) {
//       try {
//         const selectedEventCode = eventName.trim() ? Number(eventName) : undefined;
//         if (selectedEventCode !== undefined && (!Number.isInteger(selectedEventCode) || selectedEventCode <= 0)) {
//           toast.error("كود المناسبة غير صحيح.");
//           return;
//         }

//         const duplicateResponse = await checkImageDuplicates({
//           productName: productName.trim(),
//           eventCode: selectedEventCode,
//           imageCode: code,
//         }).unwrap();
//         const duplicateData = duplicateResponse?.data ?? duplicateResponse;
//         const productMatches: DuplicateMatch[] = (duplicateData?.productMatches ?? []).filter(
//           (match: DuplicateMatch) => Number(match.imageCode ?? match.videoCode) !== code
//         );
//         const eventMatches: DuplicateMatch[] = (duplicateData?.eventMatches ?? []).filter(
//           (match: DuplicateMatch) => Number(match.imageCode ?? match.videoCode) !== code
//         );

//         if (productMatches.length || eventMatches.length) {
//           setDuplicateMatches({ productMatches, eventMatches });
//           setShowDuplicateModal(true);
//           return;
//         }
//       } catch (duplicateError: unknown) {
//         const message = getApiErrorMessage(duplicateError, "تعذر فحص تكرار اسم المنتج أو الحدث.");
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
//     if (isAdmin) formData.append("contentType", contentType || "");

//     if (imageFile) {
//       formData.append("imageFile", imageFile, imageFile.name);
//     } else if (selectedServerImage) {
//       // The server-side update endpoint receives the selected relative path in multipart form data.
//       formData.append("serverRelativePath", selectedServerImage.relativePath);
//     }

//     const uploadId = `${code}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
//     setUploadProgress(0);
//     setUploadPhase(imageFile ? "uploading" : "processing");
//     registerImageUploadProgress(uploadId, {
//       onProgress: (percentage) => setUploadProgress(percentage),
//       onUploadComplete: () => {
//         setUploadProgress(100);
//         setUploadPhase("processing");
//       },
//     });

//     try {
//       if (isAdmin) {
//         await adminUpdateImageWithProgress({ code, formData, uploadId }).unwrap();
//       } else {
//         await updateImageWithProgress({ code, formData, uploadId }).unwrap();
//       }

//       setUploadProgress(100);
//       setUploadPhase("completed");
//       toast.success("تم تحديث الصورة بنجاح.");
//       router.push("/images");
//     } catch (requestError: unknown) {
//       console.error("Update image error:", requestError);
//       setUploadPhase("idle");
//       const message = getApiErrorMessage(requestError, "حدث خطأ أثناء تحديث الصورة.");
//       setError(message);
//       toast.error(message);
//     } finally {
//       unregisterImageUploadProgress(uploadId);
//     }
//   };

//   const handleSaveAnyway = () => {
//     setShowDuplicateModal(false);
//     void handleSave(true);
//   };

//   // ==================================================
//   // SUBMIT / DELETE IMAGE
//   // ==================================================

//   const handleSubmit = async () => {
//     if (!canEdit) {
//       setError("ليس لديك صلاحية لأرشفة هذه الصورة.");
//       return;
//     }
//     try {
//       await submitImage(code).unwrap();
//       toast.success("تم أرشفة الصورة بنجاح.");
//       router.push("/images");
//     } catch (requestError: unknown) {
//       toast.error(getApiErrorMessage(requestError, "حدث خطأ أثناء أرشفة الصورة."));
//     }
//   };

//   const handleDelete = async () => {
//     if (!canDelete) {
//       setError("ليس لديك صلاحية لحذف هذه الصورة.");
//       return;
//     }
//     setError("");
//     setIsDeletingImage(true);
//     try {
//       await deleteImage(code).unwrap();
//       toast.success("تم حذف الصورة بنجاح.");
//       setShowDeleteModal(false);
//       router.push("/images");
//     } catch (requestError: unknown) {
//       const message = getApiErrorMessage(requestError, "حدث خطأ أثناء حذف الصورة.");
//       setError(message);
//       toast.error(message);
//     } finally {
//       setIsDeletingImage(false);
//     }
//   };

//   // ==================================================
//   // RESET FORM TO SERVER VALUES
//   // ==================================================

//   const handleRefresh = async () => {
//     revokeReplacementPreview();
//     setImageFile(null);
//     setSelectedServerImage(null);
//     setImageSource("existing");
//     if (imageInputRef.current) imageInputRef.current.value = "";
//     setShowDuplicateModal(false);
//     setDuplicateMatches({ productMatches: [], eventMatches: [] });
//     setError("");
//     setUploadProgress(0);
//     setUploadPhase("idle");
//     setInitializedImageCode(null);
//     initializedImageCodeRef.current = null;
//     await refetchImage();
//   };

//   return {
//     // Router / route
//     router,
//     code,

//     // Refs
//     imageInputRef,
//     dateInputRef,

//     // Authentication / permissions
//     user,
//     authLoading,
//     isAuthenticated,
//     isAdmin,
//     currentUserId,
//     isSubmitted,
//     isOwner,
//     canEdit,
//     canDelete,
//     isLocked,

//     // Image API
//     imageResponse,
//     image,
//     isImageLoading,
//     isImageFetching,
//     isImageError,
//     imageError,
//     refetchImage,
//     submitImage,
//     isSubmitting,
//     deleteImage,
//     isDeleting,

//     // Image source / preview
//     imageSource,
//     setImageSource,
//     imageFile,
//     setImageFile,
//     imageUrl,
//     setImageUrl,
//     isImageDragging,
//     setIsImageDragging,
//     existingImageFileName,
//     setExistingImageFileName,
//     existingImageDisplayedName,
//     setExistingImageDisplayedName,
//     selectedServerImage,
//     handleImageSelect,
//     handleImageDragOver,
//     handleImageDragLeave,
//     handleImageDrop,
//     processImageFile,
//     handleRemoveImage,
//     chooseDeviceSource,

//     // Server image browser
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
//     closeServerBrowser,
//     handleServerSearch,
//     handleServerPageChange,
//     chooseServerImage,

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

//     // Add lookup mutations / modal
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
//     productType,
//     setProductType,
//     item,
//     setItem,
//     productName,
//     setProductName,
//     productSerial,
//     setProductSerial,
//     production1,
//     setProduction1,
//     production2,
//     setProduction2,
//     productionLine,
//     setProductionLine,
//     sector,
//     setSector,
//     isLiturgiesServices,
//     eventType,
//     setEventType,
//     eventName,
//     setEventName,
//     eventNameText,
//     setEventNameText,
//     showEventSuggestions,
//     setShowEventSuggestions,
//     filteredEvents,
//     isRepeated,
//     setIsRepeated,
//     repeatType,
//     setRepeatType,
//     isAddModalOpen,
//     newValue,
//     setNewValue,
//     openAddModal,
//     closeAddModal,
//     getAddModalTitle,
//     handleAddItem,
//     isAddingLookup,

//     // Duplicate check
//     showDuplicateModal,
//     duplicateMatches,
//     isCheckingDuplicates,
//     closeDuplicateModal,
//     handleSaveAnyway,

//     // Errors / layout / unsaved changes
//     error,
//     setError,
//     formLayout,
//     setFormLayout,
//     changeFormLayout,
//     hasUnsavedChanges,
//     showUnsavedModal,
//     setShowUnsavedModal,
//     pendingNavigation,
//     setPendingNavigation,
//     confirmNavigation,
//     cancelNavigation,

//     // Actions / progress
//     handleRefresh,
//     handleSave,
//     handleSubmit,
//     showDeleteModal,
//     setShowDeleteModal,
//     isDeletingImage,
//     handleDelete,
//     uploadProgress,
//     uploadPhase,
//     isSaving: isSavingUpdate,
//     isSavingUpdate,

//     // Motivational phrase
//     motivationalPhrase,
//     isPhraseLoading,
//     phraseError,
//   };
// }



/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import type { ChangeEvent, DragEvent } from "react";
import { toast } from "sonner";

import { useAuth } from "@/app/context/AuthContext";
import { getCurrentDateTime } from "@/app/helpers/getCurentDate";
import {
  getApiErrorMessage,
  getErrorMessage,
  toDateTimeLocal,
} from "@/app/helpers/edit-video/editVideo.helpers";
import { useLazyGetRandomMotivationalPhraseQuery } from "@/app/services/motivationalPhrases-api";
import {
  useGetContentTypesQuery,
  useGetEventsQuery,
  useGetEventTypesQuery,
  useGetItemsQuery,
  useGetItemsSerQuery,
  useGetItemTypesQuery,
  useGetProdLinesQuery,
  useGetProductEntityOneQuery,
  useGetProductEntityTwoQuery,
  useGetSectorsQuery,
  useAddProductEntityOneMutation,
  useAddProductEntityTwoMutation,
  useAddSectorMutation,
  useAddItemTypeMutation,
  useAddEventTypeMutation,
  useAddProdLineMutation,
  useAddItemMutation,
  useAddItemSerMutation,
  useAddEventMutation,
} from "@/app/services/sectors-api";
import {
  fetchImageDownload,
  fetchServerImagePreview,
  registerImageUploadProgress,
  unregisterImageUploadProgress,
  useGetImageByCodeQuery,
  useSubmitImageMutation,
  useDeleteImageMutation,
  useUpdateImageWithProgressMutation,
  useAdminUpdateImageWithProgressMutation,
  useLazyGetServerImageFilesQuery,
  useCheckImageDuplicatesMutation,
  type ServerImageFile,
} from "@/app/services/images-api";

/* =========================================================
   TYPES
========================================================= */

type ImageSource = "existing" | "device" | "server";
type UploadPhase = "idle" | "uploading" | "processing" | "completed";
type AddableLookupType =
  | "item"
  | "production1"
  | "production2"
  | "sector"
  | "productType"
  | "eventType"
  | "productionLine"
  | "productSerial";

type DuplicateMatch = {
  imageCode?: number;
  videoCode?: number;
  productName: string;
  eventName: string;
  date: string;
};

type ImageRecord = {
  Code: number;
  TDate?: string | Date | null;
  Item_Code?: number | null;
  ProdEntity1_Code?: number | null;
  ProdEntity2_Code?: number | null;
  Sec_Code?: number | null;
  ItemType_Code?: number | null;
  EventType_Code?: number | null;
  ItemSer_Code?: number | null;
  ProdLine_Code?: number | null;
  ContentType_Code?: number | null;
  ItemName?: string | null;
  Event_Code?: number | null;
  EventStatus?: string | null;
  Remarks?: string | null;
  FileName?: string | null;
  DisplayedName?: string | null;
  Content5?: string | null;
  Emp_Code?: number | null;
  RecordStatus?: string | null;
  Event?: { DescA?: string | null; IsRepeated?: boolean | number | string | null } | null;
  [key: string]: any;
};

const isValidImageFile = (file: File): boolean => {
  const extensions = [
    "jpg", "jpeg", "png", "gif", "webp", "bmp", "tif", "tiff", "svg", "avif",
  ];
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  return file.type.startsWith("image/") || extensions.includes(extension);
};

const toBoolean = (value: unknown): boolean =>
  value === true ||
  value === 1 ||
  value === "1" ||
  String(value ?? "").trim().toUpperCase() === "Y" ||
  String(value ?? "").trim().toLowerCase() === "true";

export function useEditImage() {
  const router = useRouter();
  const params = useParams<{ code: string }>();
  const code = Number(params?.code);

  // ==================================================
  // REFS
  // ==================================================

  const imageInputRef = useRef<HTMLInputElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const replacementObjectUrlRef = useRef<string>("");
  const initializedImageCodeRef = useRef<number | null>(null);

  // ==================================================
  // AUTHENTICATION
  // ==================================================

  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const isAdmin = user?.isAdmin === true;
  const currentUserId =
    user?.id != null && Number.isFinite(Number(user.id))
      ? Number(user.id)
      : null;

  useEffect(() => {
    if (!authLoading && !isAuthenticated) router.replace("/sign-in");
  }, [authLoading, isAuthenticated, router]);

  // ==================================================
  // MOTIVATIONAL PHRASE
  // ==================================================

  const [getRandomPhrase, { data: phraseResponse, isFetching: isPhraseLoading, error: phraseError }] =
    useLazyGetRandomMotivationalPhraseQuery();

  useEffect(() => {
    if (!authLoading && isAuthenticated) void getRandomPhrase();
  }, [authLoading, isAuthenticated, getRandomPhrase]);

  const motivationalPhrase = phraseResponse?.data?.Phrase;

  // ==================================================
  // IMAGE API / PERMISSIONS
  // ==================================================

  const {
    data: imageResponse,
    isLoading: isImageLoading,
    isFetching: isImageFetching,
    isError: isImageError,
    error: imageError,
    refetch: refetchImage,
  } = useGetImageByCodeQuery(code, {
    skip: !Number.isInteger(code) || code <= 0 || authLoading || !isAuthenticated,
  });

  const image = useMemo<ImageRecord | undefined>(() => {
    const response = imageResponse as any;
    return response?.data?.data ?? response?.data ?? response?.image ?? response;
  }, [imageResponse]);

  const isSubmitted = String(image?.RecordStatus ?? "").toUpperCase() === "SUBMITTED";
  const isOwner = currentUserId !== null && Number(image?.Emp_Code) === currentUserId;
  const canEdit = isAdmin || (!isSubmitted && isOwner);
  const canDelete = isAdmin || (!isSubmitted && isOwner);
  const isLocked = !canEdit;

  const [submitImage, { isLoading: isSubmitting }] = useSubmitImageMutation();
  const [deleteImage, { isLoading: isDeleting }] = useDeleteImageMutation();
  const [updateImageWithProgress, { isLoading: isRegularSavingUpdate }] =
    useUpdateImageWithProgressMutation();
  const [adminUpdateImageWithProgress, { isLoading: isAdminSavingUpdate }] =
    useAdminUpdateImageWithProgressMutation();
  const [checkImageDuplicates, { isLoading: isCheckingDuplicates }] =
    useCheckImageDuplicatesMutation();

  const isSavingUpdate = isRegularSavingUpdate || isAdminSavingUpdate;

  // ==================================================
  // IMAGE SOURCE / PREVIEW
  // ==================================================

  const [imageSource, setImageSource] = useState<ImageSource>("existing");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [isImageDragging, setIsImageDragging] = useState(false);
  const [selectedServerImage, setSelectedServerImage] = useState<ServerImageFile | null>(null);
  const [existingImageFileName, setExistingImageFileName] = useState("");
  const [existingImageDisplayedName, setExistingImageDisplayedName] = useState("");
  const [previewReload, setPreviewReload] = useState(0);

  const revokeReplacementPreview = useCallback(() => {
    if (replacementObjectUrlRef.current) {
      URL.revokeObjectURL(replacementObjectUrlRef.current);
      replacementObjectUrlRef.current = "";
    }
  }, []);

  useEffect(() => {
    return () => revokeReplacementPreview();
  }, [revokeReplacementPreview]);

  // ==================================================
  // SERVER IMAGE BROWSER
  // ==================================================

  const [showServerBrowser, setShowServerBrowser] = useState(false);
  const [serverImages, setServerImages] = useState<ServerImageFile[]>([]);
  const [serverSearch, setServerSearch] = useState("");
  const [serverPage, setServerPage] = useState(1);
  const [serverTotalPages, setServerTotalPages] = useState(1);
  const [serverTotal, setServerTotal] = useState(0);
  const [serverImagesError, setServerImagesError] = useState("");
  const [getServerImageFiles, { isFetching: isLoadingServerImages }] =
    useLazyGetServerImageFilesQuery();

  const loadServerImages = async (page = serverPage, search = serverSearch) => {
    setServerImagesError("");
    try {
      const response = await getServerImageFiles({
        page,
        limit: 30,
        search: search.trim(),
      }).unwrap();
      const data = response.data;
      setServerImages(data.images ?? []);
      setServerPage(data.pagination?.page ?? page);
      setServerTotalPages(data.pagination?.totalPages ?? 1);
      setServerTotal(data.pagination?.total ?? 0);
    } catch (requestError: unknown) {
      setServerImagesError(getErrorMessage(requestError, "تعذر تحميل الصور من السيرفر."));
      setServerImages([]);
    }
  };

  const openServerBrowser = () => {
    if (isLocked) return;
    setImageSource("server");
    setShowServerBrowser(true);
    setServerPage(1);
    void loadServerImages(1, serverSearch);
  };

  const closeServerBrowser = () => setShowServerBrowser(false);

  const handleServerSearch = (value: string) => {
    setServerSearch(value);
    setServerPage(1);
    void loadServerImages(1, value);
  };

  const handleServerPageChange = (page: number) => {
    if (page < 1 || page > serverTotalPages || isLoadingServerImages) return;
    void loadServerImages(page, serverSearch);
  };

  const chooseServerImage = async (file: ServerImageFile) => {
    if (isLocked) return;
    revokeReplacementPreview();
    setSelectedServerImage(file);
    setImageFile(null);
    setImageSource("server");
    setShowServerBrowser(false);
    if (imageInputRef.current) imageInputRef.current.value = "";

    try {
      const blob = await fetchServerImagePreview(
        file.relativePath,
        file.shareId
      );
      const url = URL.createObjectURL(blob);
      replacementObjectUrlRef.current = url;
      setImageUrl(url);
    } catch (previewError) {
      console.error("Server image preview error:", previewError);
      toast.error(getErrorMessage(previewError, "تعذر تحميل معاينة الصورة المختارة."));
    }
  };

  const chooseDeviceSource = () => {
    if (isLocked) return;
    setImageSource("device");
    setSelectedServerImage(null);
    setShowServerBrowser(false);
  };

  // ==================================================
  // IMAGE INFORMATION / FIELDS (same names as useAddImage)
  // ==================================================

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(getCurrentDateTime());
  const [content5, setContent5] = useState("");
  const [contentType, setContentType] = useState("");
  const [remarks, setRemarks] = useState("");

  const [productType, setProductType] = useState("");
  const [item, setItem] = useState("");
  const [productName, setProductName] = useState("");
  const [productSerial, setProductSerial] = useState("");

  const [production1, setProduction1] = useState("");
  const [production2, setProduction2] = useState("");
  const [productionLine, setProductionLine] = useState("");
  const [sector, setSector] = useState("");

  const [eventType, setEventType] = useState("");
  const [eventName, setEventName] = useState("");
  const [eventNameText, setEventNameText] = useState("");
  const [showEventSuggestions, setShowEventSuggestions] = useState(false);
  const [isRepeated, setIsRepeated] = useState(false);
  const [repeatType, setRepeatType] = useState("");

  // ==================================================
  // LOOKUP DATA (same sources as useAddImage)
  // ==================================================

  const { data: itemsType = [], isLoading: itemsTypeIsLoading, refetch: refetchItemsType } = useGetItemTypesQuery();
  const { data: eventTypes = [], isLoading: eventTypesIsLoading, refetch: refetchEventTypes } = useGetEventTypesQuery();
  const { data: productionLines = [], isLoading: productionLinesIsLoading, refetch: refetchProductionLines } = useGetProdLinesQuery();
  const { data: sectors = [], isLoading: sectorsIsLoading, refetch: refetchSectors } = useGetSectorsQuery();
  const { data: productEntitiesOne = [], isLoading: productEntitiesOneIsLoading, refetch: refetchProductEntitiesOne } = useGetProductEntityOneQuery();
  const { data: productEntitiesTwo = [], isLoading: productEntitiesTwoIsLoading, refetch: refetchProductEntitiesTwo } = useGetProductEntityTwoQuery();
  const { data: events = [], isLoading: eventsIsLoading, isFetching: eventsIsFetching, refetch: refetchEvents } = useGetEventsQuery();
  const { data: items = [], isLoading: itemsIsLoading, refetch: refetchItems } = useGetItemsQuery();
  const { data: itemsSer = [], isLoading: itemsSerIsLoading, refetch: refetchItemsSer } = useGetItemsSerQuery();
  const { data: contentTypes = [], isLoading: contentTypesIsLoading } =
    useGetContentTypesQuery(undefined, { skip: !isAdmin });

  const [addProductEntityOne] = useAddProductEntityOneMutation();
  const [addProductEntityTwo] = useAddProductEntityTwoMutation();
  const [addSector] = useAddSectorMutation();
  const [addItemType] = useAddItemTypeMutation();
  const [addEventType] = useAddEventTypeMutation();
  const [addProdLine] = useAddProdLineMutation();
  const [addItem] = useAddItemMutation();
  const [addItemSer] = useAddItemSerMutation();
  const [addEvent, { isLoading: isAddingEvent }] = useAddEventMutation();

  const isLiturgiesServices = productEntitiesOne.some(
    (entry: any) => String(entry.Code) === String(production1) && entry.DescA?.trim() === "ليتورجيات وخدمات"
  );

  const filteredEvents = events.filter((event: any) =>
    String(event.DescA ?? "").toLowerCase().includes(eventNameText.trim().toLowerCase())
  );

  // ==================================================
  // ADD LOOKUP MODAL (same options and field setters as useAddImage)
  // ==================================================

  const [addModalType, setAddModalType] = useState<AddableLookupType | null>(null);
  const [newValue, setNewValue] = useState("");
  const [isAddingLookup, setIsAddingLookup] = useState(false);
  const isAddModalOpen = addModalType !== null;

  const openAddModal = (type: AddableLookupType) => {
    if (isLocked) return;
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

  const getAddModalTitle = () => (addModalType ? modalTitles[addModalType] : "");

  const handleAddItem = async () => {
    const value = newValue.trim();
    if (!addModalType || !value || isAddingLookup || isLocked) return;
    setIsAddingLookup(true);

    try {
      let result: any;
      switch (addModalType) {
        case "item":
          result = await addItem({ DescA: value }).unwrap();
          await refetchItems();
          if (result?.Code ?? result?.data?.Code) setItem(String(result?.Code ?? result?.data?.Code));
          break;
        case "production1":
          result = await addProductEntityOne({ DescA: value }).unwrap();
          await refetchProductEntitiesOne();
          if (result?.Code ?? result?.data?.Code) setProduction1(String(result?.Code ?? result?.data?.Code));
          break;
        case "production2":
          result = await addProductEntityTwo({ DescA: value }).unwrap();
          await refetchProductEntitiesTwo();
          if (result?.Code ?? result?.data?.Code) setProduction2(String(result?.Code ?? result?.data?.Code));
          break;
        case "sector":
          result = await addSector({ DescA: value }).unwrap();
          await refetchSectors();
          if (result?.Code ?? result?.data?.Code) setSector(String(result?.Code ?? result?.data?.Code));
          break;
        case "productType":
          result = await addItemType({ DescA: value }).unwrap();
          await refetchItemsType();
          if (result?.Code ?? result?.data?.Code) setProductType(String(result?.Code ?? result?.data?.Code));
          break;
        case "eventType":
          result = await addEventType({ DescA: value }).unwrap();
          await refetchEventTypes();
          if (result?.Code ?? result?.data?.Code) setEventType(String(result?.Code ?? result?.data?.Code));
          break;
        case "productionLine":
          result = await addProdLine({ DescA: value }).unwrap();
          await refetchProductionLines();
          if (result?.Code ?? result?.data?.Code) setProductionLine(String(result?.Code ?? result?.data?.Code));
          break;
        case "productSerial":
          result = await addItemSer({ DescA: value }).unwrap();
          await refetchItemsSer();
          if (result?.Code ?? result?.data?.Code) setProductSerial(String(result?.Code ?? result?.data?.Code));
          break;
      }
      toast.success("تمت إضافة العنصر بنجاح");
      setAddModalType(null);
      setNewValue("");
    } catch (addError: unknown) {
      toast.error(getErrorMessage(addError, "حدث خطأ أثناء إضافة العنصر."));
    } finally {
      setIsAddingLookup(false);
    }
  };

  // ==================================================
  // LOAD IMAGE FIELDS
  // ==================================================

  const [initializedImageCode, setInitializedImageCode] = useState<number | null>(null);

  useEffect(() => {
    if (!image || initializedImageCodeRef.current === Number(image.Code)) return;

    const imageDate = image.TDate ? toDateTimeLocal(image.TDate) : getCurrentDateTime();
    setTitle(String(image.ItemName ?? ""));
    setDate(imageDate);
    setItem(image.Item_Code != null ? String(image.Item_Code) : "");
    setProduction1(image.ProdEntity1_Code != null ? String(image.ProdEntity1_Code) : "");
    setProduction2(image.ProdEntity2_Code != null ? String(image.ProdEntity2_Code) : "");
    setSector(image.Sec_Code != null ? String(image.Sec_Code) : "");
    setProductType(image.ItemType_Code != null ? String(image.ItemType_Code) : "");
    setProductName(String(image.ItemName ?? ""));
    setProductSerial(image.ItemSer_Code != null ? String(image.ItemSer_Code) : "");
    setEventType(image.EventType_Code != null ? String(image.EventType_Code) : "");
    setEventName(image.Event_Code != null ? String(image.Event_Code) : "");
    setEventNameText(String(image.Event?.DescA ?? ""));
    setProductionLine(image.ProdLine_Code != null ? String(image.ProdLine_Code) : "");
    setContentType(image.ContentType_Code != null ? String(image.ContentType_Code) : "");
    setContent5(String(image.Content5 ?? ""));
    setRemarks(String(image.Remarks ?? ""));
    setIsRepeated(toBoolean(image.EventStatus));
    setRepeatType(String(image.RepeatType ?? ""));

    setExistingImageFileName(String(image.FileName ?? ""));
    setExistingImageDisplayedName(String(image.DisplayedName ?? image.FileName ?? ""));
    setImageFile(null);
    setSelectedServerImage(null);
    setImageSource("existing");
    setShowServerBrowser(false);
    setImageUrl("");

    initializedImageCodeRef.current = Number(image.Code);
    setInitializedImageCode(Number(image.Code));
  }, [image]);

  // ==================================================
  // LOAD EXISTING IMAGE PREVIEW (Blob stays outside Redux)
  // ==================================================

  useEffect(() => {
    let cancelled = false;
    let objectUrl = "";

    const loadPreview = async () => {
      if (!image?.FileName || !Number.isInteger(code) || code <= 0) {
        setImageUrl("");
        return;
      }

      try {
        const blob = await fetchImageDownload(code);
        if (cancelled) return;
        objectUrl = URL.createObjectURL(blob);
        setImageUrl(objectUrl);
      } catch (previewError) {
        console.error("Image preview error:", previewError);
        if (!cancelled) setImageUrl("");
      }
    };

    void loadPreview();
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [image?.FileName, code, previewReload]);

  // ==================================================
  // IMAGE SELECT / DROP / REMOVE
  // ==================================================

  const processImageFile = (file?: File) => {
    if (!file || isLocked) return;
    setError("");

    if (!isValidImageFile(file)) {
      toast.error("من فضلك اختر صورة صالحة (JPG, JPEG, PNG, GIF, WEBP, BMP, TIFF, SVG, AVIF).");
      if (imageInputRef.current) imageInputRef.current.value = "";
      return;
    }

    revokeReplacementPreview();
    const url = URL.createObjectURL(file);
    replacementObjectUrlRef.current = url;
    setImageFile(file);
    setSelectedServerImage(null);
    setImageSource("device");
    setImageUrl(url);
    setShowServerBrowser(false);
  };

  const handleImageSelect = (event: ChangeEvent<HTMLInputElement>) => {
    processImageFile(event.target.files?.[0]);
  };

  const handleImageDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (isLocked) return;
    event.dataTransfer.dropEffect = "copy";
    setIsImageDragging(true);
  };

  const handleImageDragLeave = (event: DragEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsImageDragging(false);
    }
  };

  const handleImageDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsImageDragging(false);
    if (isLocked) return;
    processImageFile(event.dataTransfer.files?.[0]);
  };

  const handleRemoveImage = () => {
    if (isLocked) return;
    revokeReplacementPreview();
    setImageFile(null);
    setSelectedServerImage(null);
    setImageSource("existing");
    setShowServerBrowser(false);
    if (imageInputRef.current) imageInputRef.current.value = "";
    setPreviewReload((value) => value + 1);
  };

  // ==================================================
  // DATE / FORM LAYOUT
  // ==================================================

  const openDatePicker = () => dateInputRef.current?.showPicker();
  const [formLayout, setFormLayout] = useState<"grid3" | "grid2" | "full">(() => {
    if (typeof window === "undefined") return "grid2";
    const saved = localStorage.getItem("image-form-layout");
    return saved === "grid3" || saved === "grid2" || saved === "full" ? saved : "grid2";
  });

  const changeFormLayout = (layout: "grid3" | "grid2" | "full") => {
    setFormLayout(layout);
    localStorage.setItem("image-form-layout", layout);
  };

  // ==================================================
  // DUPLICATE CHECK / ERROR / UPLOAD PROGRESS
  // ==================================================

  const [showDuplicateModal, setShowDuplicateModal] = useState(false);
  const [duplicateMatches, setDuplicateMatches] = useState<{
    productMatches: DuplicateMatch[];
    eventMatches: DuplicateMatch[];
  }>({ productMatches: [], eventMatches: [] });
  const closeDuplicateModal = () => setShowDuplicateModal(false);

  const [error, setError] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadPhase, setUploadPhase] = useState<UploadPhase>("idle");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeletingImage, setIsDeletingImage] = useState(false);

  // ==================================================
  // UNSAVED CHANGES
  // ==================================================

  const hasUnsavedChanges = useMemo(() => {
    if (!image || initializedImageCode !== Number(image.Code)) return false;
    return (
      date !== (image.TDate ? toDateTimeLocal(image.TDate) : "") ||
      title !== String(image.ItemName ?? "") ||
      item !== String(image.Item_Code ?? "") ||
      production1 !== String(image.ProdEntity1_Code ?? "") ||
      production2 !== String(image.ProdEntity2_Code ?? "") ||
      sector !== String(image.Sec_Code ?? "") ||
      productType !== String(image.ItemType_Code ?? "") ||
      productName !== String(image.ItemName ?? "") ||
      productSerial !== String(image.ItemSer_Code ?? "") ||
      eventType !== String(image.EventType_Code ?? "") ||
      eventName !== String(image.Event_Code ?? "") ||
      productionLine !== String(image.ProdLine_Code ?? "") ||
      contentType !== String(image.ContentType_Code ?? "") ||
      content5 !== String(image.Content5 ?? "") ||
      remarks !== String(image.Remarks ?? "") ||
      isRepeated !== toBoolean(image.EventStatus) ||
      repeatType !== String(image.RepeatType ?? "") ||
      Boolean(imageFile) ||
      Boolean(selectedServerImage)
    );
  }, [
    image, initializedImageCode, date, title, item, production1, production2,
    sector, productType, productName, productSerial, eventType, eventName,
    productionLine, contentType, content5, remarks, isRepeated, repeatType,
    imageFile, selectedServerImage,
  ]);

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!hasUnsavedChanges) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const [showUnsavedModal, setShowUnsavedModal] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null);
  const allowNavigationRef = useRef(false);

  const confirmNavigation = () => {
    allowNavigationRef.current = true;
    setShowUnsavedModal(false);
    if (pendingNavigation) router.push(pendingNavigation);
  };

  const cancelNavigation = () => {
    setShowUnsavedModal(false);
    setPendingNavigation(null);
  };

  // ==================================================
  // SAVE IMAGE (same form field names as useAddImage)
  // ==================================================

  const handleSave = async (skipDuplicateCheck = false) => {
    if (!canEdit) {
      setError("ليس لديك صلاحية لتعديل هذه الصورة.");
      return;
    }
    if (!Number.isInteger(code) || code <= 0) {
      setError("كود الصورة غير صالح.");
      return;
    }
    if (isSavingUpdate) return;
    setError("");

    if (!date) return setError("من فضلك أدخل التاريخ.");
    if (!item) return setError("من فضلك اختر الصنف.");
    if (!production1) return setError("من فضلك اختر جهة الإنتاج 1.");
    if (!sector) return setError("من فضلك اختر القطاع.");
    if (!productName.trim()) return setError("من فضلك أدخل اسم المنتج.");
    if (isLiturgiesServices && !production2) return setError("يجب اختيار جهة الإنتاج.");
    if (!image?.FileName && !imageFile && !selectedServerImage) {
      return setError("لا توجد صورة حالية، من فضلك اختر صورة.");
    }

    if (!skipDuplicateCheck) {
      try {
        const selectedEventCode = eventName.trim() ? Number(eventName) : undefined;
        if (selectedEventCode !== undefined && (!Number.isInteger(selectedEventCode) || selectedEventCode <= 0)) {
          toast.error("كود المناسبة غير صحيح.");
          return;
        }

        const duplicateResponse = await checkImageDuplicates({
          productName: productName.trim(),
          eventCode: selectedEventCode,
          imageCode: code,
        }).unwrap();
        const duplicateData = duplicateResponse?.data ?? duplicateResponse;
        const productMatches: DuplicateMatch[] = (duplicateData?.productMatches ?? []).filter(
          (match: DuplicateMatch) => Number(match.imageCode ?? match.videoCode) !== code
        );
        const eventMatches: DuplicateMatch[] = (duplicateData?.eventMatches ?? []).filter(
          (match: DuplicateMatch) => Number(match.imageCode ?? match.videoCode) !== code
        );

        if (productMatches.length || eventMatches.length) {
          setDuplicateMatches({ productMatches, eventMatches });
          setShowDuplicateModal(true);
          return;
        }
      } catch (duplicateError: unknown) {
        const message = getApiErrorMessage(duplicateError, "تعذر فحص تكرار اسم المنتج أو الحدث.");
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
    if (isAdmin) formData.append("contentType", contentType || "");

    if (imageFile) {
      formData.append("imageFile", imageFile, imageFile.name);
    } else if (selectedServerImage) {
      if (
        !Number.isSafeInteger(selectedServerImage.shareId) ||
        selectedServerImage.shareId <= 0
      ) {
        setError("Storage Share ID غير صالح للصورة المختارة.");
        toast.error("Storage Share ID غير صالح للصورة المختارة.");
        return;
      }

      formData.append("shareId", String(selectedServerImage.shareId));
      formData.append("serverFileName", selectedServerImage.relativePath);
      // Keep the legacy field until the backend update handler is migrated.
      formData.append("serverRelativePath", selectedServerImage.relativePath);
    }

    const uploadId = `${code}-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setUploadProgress(0);
    setUploadPhase(imageFile ? "uploading" : "processing");
    registerImageUploadProgress(uploadId, {
      onProgress: (percentage) => setUploadProgress(percentage),
      onUploadComplete: () => {
        setUploadProgress(100);
        setUploadPhase("processing");
      },
    });

    try {
      if (isAdmin) {
        await adminUpdateImageWithProgress({ code, formData, uploadId }).unwrap();
      } else {
        await updateImageWithProgress({ code, formData, uploadId }).unwrap();
      }

      setUploadProgress(100);
      setUploadPhase("completed");
      toast.success("تم تحديث الصورة بنجاح.");
      router.push("/images");
    } catch (requestError: unknown) {
      console.error("Update image error:", requestError);
      setUploadPhase("idle");
      const message = getApiErrorMessage(requestError, "حدث خطأ أثناء تحديث الصورة.");
      setError(message);
      toast.error(message);
    } finally {
      unregisterImageUploadProgress(uploadId);
    }
  };

  const handleSaveAnyway = () => {
    setShowDuplicateModal(false);
    void handleSave(true);
  };

  // ==================================================
  // SUBMIT / DELETE IMAGE
  // ==================================================

  const handleSubmit = async () => {
    if (!canEdit) {
      setError("ليس لديك صلاحية لأرشفة هذه الصورة.");
      return;
    }
    try {
      await submitImage(code).unwrap();
      toast.success("تم أرشفة الصورة بنجاح.");
      router.push("/images");
    } catch (requestError: unknown) {
      toast.error(getApiErrorMessage(requestError, "حدث خطأ أثناء أرشفة الصورة."));
    }
  };

  const handleDelete = async () => {
    if (!canDelete) {
      setError("ليس لديك صلاحية لحذف هذه الصورة.");
      return;
    }
    setError("");
    setIsDeletingImage(true);
    try {
      await deleteImage(code).unwrap();
      toast.success("تم حذف الصورة بنجاح.");
      setShowDeleteModal(false);
      router.push("/images");
    } catch (requestError: unknown) {
      const message = getApiErrorMessage(requestError, "حدث خطأ أثناء حذف الصورة.");
      setError(message);
      toast.error(message);
    } finally {
      setIsDeletingImage(false);
    }
  };

  // ==================================================
  // RESET FORM TO SERVER VALUES
  // ==================================================

  const handleRefresh = async () => {
    revokeReplacementPreview();
    setImageFile(null);
    setSelectedServerImage(null);
    setImageSource("existing");
    if (imageInputRef.current) imageInputRef.current.value = "";
    setShowDuplicateModal(false);
    setDuplicateMatches({ productMatches: [], eventMatches: [] });
    setError("");
    setUploadProgress(0);
    setUploadPhase("idle");
    setInitializedImageCode(null);
    initializedImageCodeRef.current = null;
    await refetchImage();
  };

  return {
    // Router / route
    router,
    code,

    // Refs
    imageInputRef,
    dateInputRef,

    // Authentication / permissions
    user,
    authLoading,
    isAuthenticated,
    isAdmin,
    currentUserId,
    isSubmitted,
    isOwner,
    canEdit,
    canDelete,
    isLocked,

    // Image API
    imageResponse,
    image,
    isImageLoading,
    isImageFetching,
    isImageError,
    imageError,
    refetchImage,
    submitImage,
    isSubmitting,
    deleteImage,
    isDeleting,

    // Image source / preview
    imageSource,
    setImageSource,
    imageFile,
    setImageFile,
    imageUrl,
    setImageUrl,
    isImageDragging,
    setIsImageDragging,
    existingImageFileName,
    setExistingImageFileName,
    existingImageDisplayedName,
    setExistingImageDisplayedName,
    selectedServerImage,
    handleImageSelect,
    handleImageDragOver,
    handleImageDragLeave,
    handleImageDrop,
    processImageFile,
    handleRemoveImage,
    chooseDeviceSource,

    // Server image browser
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
    closeServerBrowser,
    handleServerSearch,
    handleServerPageChange,
    chooseServerImage,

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

    // Add lookup mutations / modal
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
    productType,
    setProductType,
    item,
    setItem,
    productName,
    setProductName,
    productSerial,
    setProductSerial,
    production1,
    setProduction1,
    production2,
    setProduction2,
    productionLine,
    setProductionLine,
    sector,
    setSector,
    isLiturgiesServices,
    eventType,
    setEventType,
    eventName,
    setEventName,
    eventNameText,
    setEventNameText,
    showEventSuggestions,
    setShowEventSuggestions,
    filteredEvents,
    isRepeated,
    setIsRepeated,
    repeatType,
    setRepeatType,
    isAddModalOpen,
    newValue,
    setNewValue,
    openAddModal,
    closeAddModal,
    getAddModalTitle,
    handleAddItem,
    isAddingLookup,

    // Duplicate check
    showDuplicateModal,
    duplicateMatches,
    isCheckingDuplicates,
    closeDuplicateModal,
    handleSaveAnyway,

    // Errors / layout / unsaved changes
    error,
    setError,
    formLayout,
    setFormLayout,
    changeFormLayout,
    hasUnsavedChanges,
    showUnsavedModal,
    setShowUnsavedModal,
    pendingNavigation,
    setPendingNavigation,
    confirmNavigation,
    cancelNavigation,

    // Actions / progress
    handleRefresh,
    handleSave,
    handleSubmit,
    showDeleteModal,
    setShowDeleteModal,
    isDeletingImage,
    handleDelete,
    uploadProgress,
    uploadPhase,
    isSaving: isSavingUpdate,
    isSavingUpdate,

    // Motivational phrase
    motivationalPhrase,
    isPhraseLoading,
    phraseError,
  };
}
