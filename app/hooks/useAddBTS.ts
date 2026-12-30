
// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";
// import { useRouter } from "next/navigation";
// import { toast } from "sonner";

// import { useAuth } from "../context/AuthContext";

// import {
//   useCreateBtsDraftMutation,
//   useUploadBtsVideosMutation,
//   type BtsCameraSlotInput,
// } from "../services/bts-api";

// import {
//   useGetItemTypesQuery,
//   useAddItemTypeMutation,
//   useGetItemCoveragesQuery,
//   useGetCamerasQuery,
// } from "../services/sectors-api";

// import { useGetViewerVideosQuery } from "../services/videos-api";

// // --------------------------------------------------
// // TYPES
// // --------------------------------------------------

// type FormLayout = "grid3" | "grid2" | "full";

// type AddableLookupType = "productType";

// type CameraSlotState = {
//   localId: string;
//   slotNumber: number;
//   cameraId: string;
//   files: File[];
// };

// // --------------------------------------------------
// // HELPERS
// // --------------------------------------------------

// function getErrorMessage(error: unknown, fallback: string): string {
//   if (typeof error === "object" && error !== null) {
//     const value = error as {
//       data?: { message?: string };
//       error?: string;
//       message?: string;
//     };

//     return (
//       value.data?.message ||
//       value.message ||
//       value.error ||
//       fallback
//     );
//   }

//   return fallback;
// }

// function getToday(): string {
//   const now = new Date();

//   const local = new Date(
//     now.getTime() - now.getTimezoneOffset() * 60000
//   );

//   return local.toISOString().slice(0, 10);
// }

// // Supports either a direct array or a paginated API response.
// function extractVideoRows(response: any): any[] {
//   if (Array.isArray(response?.data)) {
//     return response.data;
//   }

//   if (Array.isArray(response?.data?.data)) {
//     return response.data.data;
//   }

//   if (Array.isArray(response?.data?.items)) {
//     return response.data.items;
//   }

//   if (Array.isArray(response?.items)) {
//     return response.items;
//   }

//   return [];
// }

// // --------------------------------------------------
// // MAIN HOOK
// // --------------------------------------------------

// export function useAddBts() {
//   const router = useRouter();

//   // --------------------------------------------------
//   // REFS
//   // --------------------------------------------------

//   const dateInputRef = useRef<HTMLInputElement>(null);
//   const nextInputRef = useRef<HTMLSelectElement>(null);

//   // --------------------------------------------------
//   // AUTH
//   // --------------------------------------------------

//   const {
//     user,
//     isLoading: authLoading,
//     isAuthenticated,
//   } = useAuth();

//   const isAdmin = user?.isAdmin === true;

//   useEffect(() => {
//     if (!authLoading && !isAuthenticated) {
//       router.replace("/sign-in");
//     }
//   }, [authLoading, isAuthenticated, router]);

//   // --------------------------------------------------
//   // LOOKUPS
//   // --------------------------------------------------

//   const { data: itemTypes = [], isLoading: itemTypesLoading, refetch: refetchItemTypes } = useGetItemTypesQuery();
//   // Submitted AR_Video records only.
//   const { data: videosResponse, isLoading: itemsLoading, refetch: refetchItems, } = useGetViewerVideosQuery({ page: 1, limit: 1000, search: "", sortBy: "ItemName", sortOrder: "desc", });
//   const { data: itemCoverages = [], isLoading: itemCoveragesLoading, refetch: refetchItemCoverages } = useGetItemCoveragesQuery();
//   const { data: camerasResponse, isLoading: camerasLoading, refetch: refetchCameras } = useGetCamerasQuery();


//   const cameras = (camerasResponse as any)?.data ?? [];
//   const items = extractVideoRows(videosResponse);
//   const itemCoveragesList = Array.isArray(itemCoverages)
//     ? itemCoverages
//     : (itemCoverages as any)?.data ?? [];

//   // --------------------------------------------------
//   // BASIC INFORMATION
//   // --------------------------------------------------

//   const [date, setDate] = useState(getToday());
//   const [itemTypeCode, setItemTypeCode] = useState("");
//   const [itemNameCode, setItemNameCode] = useState("");
//   const [itemCoverageCode, setItemCoverageCode] = useState("");
//   const [remarks, setRemarks] = useState("");

//   // --------------------------------------------------
//   // CAMERA SLOTS
//   // --------------------------------------------------

//   const [cameraSlots, setCameraSlots] = useState<CameraSlotState[]>([
//     {
//       localId: "slot-1",
//       slotNumber: 1,
//       cameraId: "",
//       files: [],
//     },
//   ]);

//   const addCameraSlot = () => {
//     setCameraSlots((previous) => {
//       const nextNumber =
//         Math.max(0, ...previous.map((slot) => slot.slotNumber)) + 1;

//       return [
//         ...previous,
//         {
//           localId: `slot-${Date.now()}-${nextNumber}`,
//           slotNumber: nextNumber,
//           cameraId: "",
//           files: [],
//         },
//       ];
//     });
//   };

//   const removeCameraSlot = (localId: string) => {
//     setCameraSlots((previous) =>
//       previous
//         .filter((slot) => slot.localId !== localId)
//         .map((slot, index) => ({
//           ...slot,
//           slotNumber: index + 1,
//         }))
//     );
//   };

//   const updateCameraSlot = (
//     localId: string,
//     cameraId: string
//   ) => {
//     setCameraSlots((previous) =>
//       previous.map((slot) =>
//         slot.localId === localId
//           ? { ...slot, cameraId }
//           : slot
//       )
//     );
//   };

//   const addFilesToSlot = (
//     localId: string,
//     selectedFiles: FileList | File[]
//   ) => {
//     const files = Array.from(selectedFiles);

//     const allowedExtensions = [
//       "mp4",
//       "mov",
//       "avi",
//       "mkv",
//       "webm",
//       "m4v",
//       "mpeg",
//       "mpg",
//     ];

//     const validFiles = files.filter((file) => {
//       const extension = file.name
//         .split(".")
//         .pop()
//         ?.toLowerCase();

//       return (
//         file.type.startsWith("video/") ||
//         allowedExtensions.includes(extension ?? "")
//       );
//     });

//     if (validFiles.length !== files.length) {
//       toast.error(
//         "تم تجاهل بعض الملفات لأنها ليست ملفات فيديو صالحة."
//       );
//     }

//     if (!validFiles.length) return;

//     setCameraSlots((previous) =>
//       previous.map((slot) => {
//         if (slot.localId !== localId) return slot;

//         const existingFiles = new Set(
//           slot.files.map(
//             (file) =>
//               `${file.name}-${file.size}-${file.lastModified}`
//           )
//         );

//         const newFiles = validFiles.filter(
//           (file) =>
//             !existingFiles.has(
//               `${file.name}-${file.size}-${file.lastModified}`
//             )
//         );

//         return {
//           ...slot,
//           files: [...slot.files, ...newFiles],
//         };
//       })
//     );
//   };

//   const removeFileFromSlot = (
//     localId: string,
//     fileIndex: number
//   ) => {
//     setCameraSlots((previous) =>
//       previous.map((slot) =>
//         slot.localId === localId
//           ? {
//               ...slot,
//               files: slot.files.filter(
//                 (_, index) => index !== fileIndex
//               ),
//             }
//           : slot
//       )
//     );
//   };

//   // --------------------------------------------------
//   // DATE PICKER
//   // --------------------------------------------------

//   const openDatePicker = () => {
//     const input = dateInputRef.current;

//     if (!input) return;

//     if (typeof input.showPicker === "function") {
//       input.showPicker();
//     } else {
//       input.focus();
//       input.click();
//     }
//   };

//   const focusNextInput = () => {
//     requestAnimationFrame(() => {
//       nextInputRef.current?.focus();
//       nextInputRef.current?.click();
//     });
//   };

//   // --------------------------------------------------
//   // FORM LAYOUT
//   // --------------------------------------------------

//   const [formLayout, setFormLayout] = useState<FormLayout>(() => {
//     if (typeof window === "undefined") return "full";

//     const saved = window.localStorage.getItem("bts-form-layout");

//     return saved === "grid3" ||
//       saved === "grid2" ||
//       saved === "full"
//       ? saved
//       : "full";
//   });

//   useEffect(() => {
//     window.localStorage.setItem("bts-form-layout", formLayout);
//   }, [formLayout]);

//   const changeFormLayout = (layout: FormLayout) => {
//     setFormLayout(layout);
//   };

//   // --------------------------------------------------
//   // ADD PRODUCT TYPE MODAL
//   // --------------------------------------------------

//   const [addModalType, setAddModalType] =
//     useState<AddableLookupType | null>(null);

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

//   const getAddModalTitle = () => {
//     return "إضافة نوع منتج";
//   };

//   const [addItemType] = useAddItemTypeMutation();

//   const handleAddItem = async () => {
//     const value = newValue.trim();

//     if (!addModalType || !value || isAddingLookup) return;

//     setIsAddingLookup(true);

//     try {
//       const result = await addItemType({
//         DescA: value,
//       }).unwrap();

//       await refetchItemTypes();

//       const createdCode =
//         (result as any)?.Code ??
//         (result as any)?.data?.Code;

//       if (createdCode != null) {
//         setItemTypeCode(String(createdCode));
//       }

//       toast.success("تمت إضافة نوع المنتج بنجاح.");

//       setAddModalType(null);
//       setNewValue("");
//     } catch (error) {
//       toast.error(
//         getErrorMessage(
//           error,
//           "حدث خطأ أثناء إضافة نوع المنتج."
//         )
//       );
//     } finally {
//       setIsAddingLookup(false);
//     }
//   };

//   // --------------------------------------------------
//   // MUTATIONS
//   // --------------------------------------------------

//   const [
//     createBtsDraft,
//     { isLoading: isCreatingDraft },
//   ] = useCreateBtsDraftMutation();

//   const [
//     uploadBtsVideos,
//     { isLoading: isUploadingVideos },
//   ] = useUploadBtsVideosMutation();

//   const [error, setError] = useState("");
//   const [uploadProgress, setUploadProgress] = useState(0);

//   const [uploadPhase, setUploadPhase] = useState<
//     "idle" | "creating" | "uploading" | "completed"
//   >("idle");

//   const isSaving = isCreatingDraft || isUploadingVideos;

//   const totalFiles = useMemo(
//     () =>
//       cameraSlots.reduce(
//         (total, slot) => total + slot.files.length,
//         0
//       ),
//     [cameraSlots]
//   );

//   // --------------------------------------------------
//   // RESET
//   // --------------------------------------------------

//   const handleRefresh = () => {
//     if (isSaving) return;

//     setDate(getToday());
//     setItemTypeCode("");
//     setItemNameCode("");
//     setItemCoverageCode("");
//     setRemarks("");

//     setCameraSlots([
//       {
//         localId: "slot-1",
//         slotNumber: 1,
//         cameraId: "",
//         files: [],
//       },
//     ]);

//     setError("");
//     setUploadProgress(0);
//     setUploadPhase("idle");
//   };

//   // --------------------------------------------------
//   // SAVE BTS
//   // --------------------------------------------------

//   const handleSave = async () => {
//     setError("");

//     if (isSaving) return;

//     if (!date) {
//       setError("من فضلك اختر التاريخ.");
//       return;
//     }

//     const coverageCode = Number(itemCoverageCode);

//     if (!itemCoverageCode || !Number.isInteger(coverageCode) || coverageCode <= 0) {
//       setError("من فضلك اختر نوع التغطية.");
//       return;
//     }

//     if (!cameraSlots.length) {
//       setError("من فضلك أضف كاميرا واحدة على الأقل.");
//       return;
//     }

//     const invalidSlot = cameraSlots.find(
//       (slot) => !slot.cameraId
//     );

//     if (invalidSlot) {
//       setError(
//         `من فضلك اختر الكاميرا الخاصة بالفتحة رقم ${invalidSlot.slotNumber}.`
//       );
//       return;
//     }

//     try {
//       setUploadPhase("creating");
//       setUploadProgress(0);

//       // Step 1: Create BTS draft and camera slots.
//       const payload = {
//         TDate: date,
//         ItemType_Code: itemTypeCode
//           ? Number(itemTypeCode)
//           : null,
//         ItemName_Code: itemNameCode
//           ? Number(itemNameCode)
//           : null,
//         ItemCoverage_Code: coverageCode,
//         Remarks: remarks.trim() || null,
//         cameraSlots: cameraSlots.map(
//           (slot): BtsCameraSlotInput => ({
//             slotNumber: slot.slotNumber,
//             cameraId: Number(slot.cameraId),
//           })
//         ),
//       };

//       const draftResponse = await createBtsDraft(
//         payload
//       ).unwrap();

//       const draft = draftResponse.data;

//       if (!draft?.Code) {
//         throw new Error(
//           "لم يتم استلام رقم المسودة من السيرفر."
//         );
//       }

//       // Step 2: Upload videos for each camera slot.
//       const slotsWithFiles = cameraSlots.filter(
//         (slot) => slot.files.length > 0
//       );

//       setUploadPhase("uploading");

//       let completedSlots = 0;

//       for (const slot of slotsWithFiles) {
//         const createdSlot = draft.cameras?.find(
//           (entry: any) =>
//             entry.slotNumber === slot.slotNumber
//         );

//         if (!createdSlot?.Code) {
//           throw new Error(
//             `تعذر تحديد فتحة الكاميرا رقم ${slot.slotNumber}.`
//           );
//         }

//         await uploadBtsVideos({
//           submissionCameraId: createdSlot.Code,
//           files: slot.files,
//         }).unwrap();

//         completedSlots += 1;

//         setUploadProgress(
//           slotsWithFiles.length
//             ? Math.round(
//                 (completedSlots / slotsWithFiles.length) * 100
//               )
//             : 100
//         );
//       }

//       setUploadPhase("completed");
//       setUploadProgress(100);

//       toast.success(
//         "تم حفظ مسودة BTS ورفع الفيديوهات بنجاح."
//       );

//       router.push("/bts");
//     } catch (saveError) {
//       const message = getErrorMessage(
//         saveError,
//         "حدث خطأ أثناء حفظ بيانات BTS."
//       );

//       setError(message);
//       toast.error(message);
//       setUploadPhase("idle");
//     }
//   };

//   // --------------------------------------------------
//   // RETURN
//   // --------------------------------------------------

//   return {
//     // Auth
//     user,
//     isAdmin,
//     authLoading,
//     isAuthenticated,

//     // Date
//     date,
//     setDate,
//     dateInputRef,
//     openDatePicker,
//     nextInputRef,
//     focusNextInput,

//     // Basic information
//     itemTypeCode,
//     setItemTypeCode,
//     itemNameCode,
//     setItemNameCode,
//     itemCoverageCode,
//     setItemCoverageCode,
//     remarks,
//     setRemarks,

//     // Lookups
//     cameras,
//     camerasLoading,
//     refetchCameras,

//     itemTypes,
//     itemTypesLoading,
//     refetchItemTypes,

//     itemCoverages: itemCoveragesList,
//     itemCoveragesLoading,
//     refetchItemCoverages,

//     // Submitted AR_Video records
//     items,
//     itemsLoading,
//     refetchItems,

//     // Camera slots
//     cameraSlots,
//     addCameraSlot,
//     removeCameraSlot,
//     updateCameraSlot,
//     addFilesToSlot,
//     removeFileFromSlot,

//     // Layout
//     formLayout,
//     changeFormLayout,

//     // Add product type modal
//     isAddModalOpen,
//     addModalType,
//     newValue,
//     setNewValue,
//     isAddingLookup,
//     openAddModal,
//     closeAddModal,
//     getAddModalTitle,
//     handleAddItem,

//     // Upload
//     totalFiles,
//     uploadProgress,
//     uploadPhase,
//     isSaving,
//     error,

//     // Actions
//     handleRefresh,
//     handleSave,
//   };
// }





/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useAuth } from "../context/AuthContext";

import {
  useCreateBtsDraftMutation,
  useUploadBtsVideosMutation,
  type BtsCameraSlotInput,
} from "../services/bts-api";

import {
  useGetItemTypesQuery,
  useAddItemTypeMutation,
  useGetItemCoveragesQuery,
  useGetCamerasQuery,
} from "../services/sectors-api";

import { useGetViewerVideosQuery } from "../services/videos-api";
import { useLazyGetRandomMotivationalPhraseQuery } from "../services/motivationalPhrases-api";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type FormLayout = "grid3" | "grid2" | "full";

type AddableLookupType = "productType";

type CameraSlotState = {
  localId: string;
  slotNumber: number;
  cameraId: string;
  files: File[];
};

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function getErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === "object" && error !== null) {
    const value = error as {
      data?: { message?: string };
      error?: string;
      message?: string;
    };

    return (
      value.data?.message ||
      value.message ||
      value.error ||
      fallback
    );
  }

  return fallback;
}

function getToday(): string {
  const now = new Date();

  const local = new Date(
    now.getTime() - now.getTimezoneOffset() * 60000
  );

  return local.toISOString().slice(0, 10);
}

// Supports either a direct array or a paginated API response.
function extractVideoRows(response: any): any[] {
  if (Array.isArray(response?.data)) {
    return response.data;
  }

  if (Array.isArray(response?.data?.data)) {
    return response.data.data;
  }

  if (Array.isArray(response?.data?.items)) {
    return response.data.items;
  }

  if (Array.isArray(response?.items)) {
    return response.items;
  }

  return [];
}

// --------------------------------------------------
// MAIN HOOK
// --------------------------------------------------

export function useAddBts() {
  const router = useRouter();

  // --------------------------------------------------
  // REFS
  // --------------------------------------------------

  const dateInputRef = useRef<HTMLInputElement>(null);
  const nextInputRef = useRef<HTMLSelectElement>(null);

  // --------------------------------------------------
  // AUTH
  // --------------------------------------------------

  const {
    user,
    isLoading: authLoading,
    isAuthenticated,
  } = useAuth();

  const isAdmin = user?.isAdmin === true;

  // --------------------------------------------------
  // MOTIVATIONAL PHRASE
  // --------------------------------------------------

  const [getRandomPhrase, { data: phraseResponse,  isFetching: isPhraseLoading, }] =
    useLazyGetRandomMotivationalPhraseQuery();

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

  // --------------------------------------------------
  // LOOKUPS
  // --------------------------------------------------

  const { data: itemTypes = [], isLoading: itemTypesLoading, refetch: refetchItemTypes } = useGetItemTypesQuery();
  // Submitted AR_Video records only.
  const { data: videosResponse, isLoading: itemsLoading, refetch: refetchItems, } = useGetViewerVideosQuery({ page: 1, limit: 1000, search: "", sortBy: "ItemName", sortOrder: "desc", });
  const { data: itemCoverages = [], isLoading: itemCoveragesLoading, refetch: refetchItemCoverages } = useGetItemCoveragesQuery();
  const { data: cameras = [], isLoading: camerasLoading, refetch: refetchCameras } = useGetCamerasQuery();


  const items = extractVideoRows(videosResponse);
  const itemCoveragesList = itemCoverages;

  // --------------------------------------------------
  // BASIC INFORMATION
  // --------------------------------------------------

  const [date, setDate] = useState(getToday());
  const [itemTypeCode, setItemTypeCode] = useState("");
  const [itemNameCode, setItemNameCode] = useState("");
  const [itemCoverageCode, setItemCoverageCode] = useState("");
  const [remarks, setRemarks] = useState("");

  // --------------------------------------------------
  // CAMERA SLOTS
  // --------------------------------------------------

  const [cameraSlots, setCameraSlots] = useState<CameraSlotState[]>([
    {
      localId: "slot-1",
      slotNumber: 1,
      cameraId: "",
      files: [],
    },
  ]);

  const addCameraSlot = () => {
    setCameraSlots((previous) => {
      const nextNumber =
        Math.max(0, ...previous.map((slot) => slot.slotNumber)) + 1;

      return [
        ...previous,
        {
          localId: `slot-${Date.now()}-${nextNumber}`,
          slotNumber: nextNumber,
          cameraId: "",
          files: [],
        },
      ];
    });
  };

  const removeCameraSlot = (localId: string) => {
    setCameraSlots((previous) =>
      previous
        .filter((slot) => slot.localId !== localId)
        .map((slot, index) => ({
          ...slot,
          slotNumber: index + 1,
        }))
    );
  };

  const updateCameraSlot = (
    localId: string,
    cameraId: string
  ) => {
    setCameraSlots((previous) =>
      previous.map((slot) =>
        slot.localId === localId
          ? { ...slot, cameraId }
          : slot
      )
    );
  };

  const addFilesToSlot = (
    localId: string,
    selectedFiles: FileList | File[]
  ) => {
    const files = Array.from(selectedFiles);

    const allowedExtensions = [
      "mp4",
      "mov",
      "avi",
      "mkv",
      "webm",
      "m4v",
      "mpeg",
      "mpg",
    ];

    const validFiles = files.filter((file) => {
      const extension = file.name
        .split(".")
        .pop()
        ?.toLowerCase();

      return (
        file.type.startsWith("video/") ||
        allowedExtensions.includes(extension ?? "")
      );
    });

    if (validFiles.length !== files.length) {
      toast.error(
        "تم تجاهل بعض الملفات لأنها ليست ملفات فيديو صالحة."
      );
    }

    if (!validFiles.length) return;

    setCameraSlots((previous) =>
      previous.map((slot) => {
        if (slot.localId !== localId) return slot;

        const existingFiles = new Set(
          slot.files.map(
            (file) =>
              `${file.name}-${file.size}-${file.lastModified}`
          )
        );

        const newFiles = validFiles.filter(
          (file) =>
            !existingFiles.has(
              `${file.name}-${file.size}-${file.lastModified}`
            )
        );

        return {
          ...slot,
          files: [...slot.files, ...newFiles],
        };
      })
    );
  };

  const removeFileFromSlot = (
    localId: string,
    fileIndex: number
  ) => {
    setCameraSlots((previous) =>
      previous.map((slot) =>
        slot.localId === localId
          ? {
              ...slot,
              files: slot.files.filter(
                (_, index) => index !== fileIndex
              ),
            }
          : slot
      )
    );
  };

  // --------------------------------------------------
  // DATE PICKER
  // --------------------------------------------------

  const openDatePicker = () => {
    const input = dateInputRef.current;

    if (!input) return;

    if (typeof input.showPicker === "function") {
      input.showPicker();
    } else {
      input.focus();
      input.click();
    }
  };

  const focusNextInput = () => {
    requestAnimationFrame(() => {
      nextInputRef.current?.focus();
      nextInputRef.current?.click();
    });
  };

  // --------------------------------------------------
  // FORM LAYOUT
  // --------------------------------------------------

  const [formLayout, setFormLayout] = useState<FormLayout>(() => {
    if (typeof window === "undefined") return "full";

    const saved = window.localStorage.getItem("bts-form-layout");

    return saved === "grid3" ||
      saved === "grid2" ||
      saved === "full"
      ? saved
      : "full";
  });

  useEffect(() => {
    window.localStorage.setItem("bts-form-layout", formLayout);
  }, [formLayout]);

  const changeFormLayout = (layout: FormLayout) => {
    setFormLayout(layout);
  };

  // --------------------------------------------------
  // ADD PRODUCT TYPE MODAL
  // --------------------------------------------------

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

  const getAddModalTitle = () => {
    return "إضافة نوع منتج";
  };

  const [addItemType] = useAddItemTypeMutation();

  const handleAddItem = async () => {
    const value = newValue.trim();

    if (!addModalType || !value || isAddingLookup) return;

    setIsAddingLookup(true);

    try {
      const result = await addItemType({
        DescA: value,
      }).unwrap();

      await refetchItemTypes();

      const createdCode =
        (result as any)?.Code ??
        (result as any)?.data?.Code;

      if (createdCode != null) {
        setItemTypeCode(String(createdCode));
      }

      toast.success("تمت إضافة نوع المنتج بنجاح.");

      setAddModalType(null);
      setNewValue("");
    } catch (error) {
      toast.error(
        getErrorMessage(
          error,
          "حدث خطأ أثناء إضافة نوع المنتج."
        )
      );
    } finally {
      setIsAddingLookup(false);
    }
  };

  // --------------------------------------------------
  // MUTATIONS
  // --------------------------------------------------

  const [
    createBtsDraft,
    { isLoading: isCreatingDraft },
  ] = useCreateBtsDraftMutation();

  const [
    uploadBtsVideos,
    { isLoading: isUploadingVideos },
  ] = useUploadBtsVideosMutation();

  const [error, setError] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);

  const [uploadPhase, setUploadPhase] = useState<
    "idle" | "creating" | "uploading" | "completed"
  >("idle");

  const isSaving = isCreatingDraft || isUploadingVideos;

  const totalFiles = useMemo(
    () =>
      cameraSlots.reduce(
        (total, slot) => total + slot.files.length,
        0
      ),
    [cameraSlots]
  );

  // --------------------------------------------------
  // RESET
  // --------------------------------------------------

  const handleRefresh = () => {
    if (isSaving) return;

    setDate(getToday());
    setItemTypeCode("");
    setItemNameCode("");
    setItemCoverageCode("");
    setRemarks("");

    setCameraSlots([
      {
        localId: "slot-1",
        slotNumber: 1,
        cameraId: "",
        files: [],
      },
    ]);

    setError("");
    setUploadProgress(0);
    setUploadPhase("idle");
  };

  // --------------------------------------------------
  // SAVE BTS
  // --------------------------------------------------

  const handleSave = async () => {
    setError("");

    if (isSaving) return;

    if (!date) {
      setError("من فضلك اختر التاريخ.");
      return;
    }

    const coverageCode = Number(itemCoverageCode);

    if (!itemCoverageCode || !Number.isInteger(coverageCode) || coverageCode <= 0) {
      setError("من فضلك اختر نوع التغطية.");
      return;
    }

    if (!cameraSlots.length) {
      setError("من فضلك أضف كاميرا واحدة على الأقل.");
      return;
    }

    const invalidSlot = cameraSlots.find(
      (slot) => !slot.cameraId
    );

    if (invalidSlot) {
      setError(
        `من فضلك اختر الكاميرا الخاصة بالفتحة رقم ${invalidSlot.slotNumber}.`
      );
      return;
    }

    try {
      setUploadPhase("creating");
      setUploadProgress(0);

      // Step 1: Create BTS draft and camera slots.
      const payload = {
        TDate: date,
        ItemType_Code: itemTypeCode
          ? Number(itemTypeCode)
          : null,
        ItemName_Code: itemNameCode
          ? Number(itemNameCode)
          : null,
        ItemCoverage_Code: coverageCode,
        Remarks: remarks.trim() || null,
        cameraSlots: cameraSlots.map(
          (slot): BtsCameraSlotInput => ({
            slotNumber: slot.slotNumber,
            cameraId: Number(slot.cameraId),
          })
        ),
      };

      const draftResponse = await createBtsDraft(
        payload
      ).unwrap();

      const draft = draftResponse.data;

      if (!draft?.Code) {
        throw new Error(
          "لم يتم استلام رقم المسودة من السيرفر."
        );
      }

      // Step 2: Upload videos for each camera slot.
      const slotsWithFiles = cameraSlots.filter(
        (slot) => slot.files.length > 0
      );

      setUploadPhase("uploading");

      let completedSlots = 0;

      for (const slot of slotsWithFiles) {
        const createdSlot = draft.cameras?.find(
          (entry: any) =>
            entry.slotNumber === slot.slotNumber
        );

        if (!createdSlot?.Code) {
          throw new Error(
            `تعذر تحديد فتحة الكاميرا رقم ${slot.slotNumber}.`
          );
        }

        await uploadBtsVideos({
          submissionCameraId: createdSlot.Code,
          files: slot.files,
        }).unwrap();

        completedSlots += 1;

        setUploadProgress(
          slotsWithFiles.length
            ? Math.round(
                (completedSlots / slotsWithFiles.length) * 100
              )
            : 100
        );
      }

      setUploadPhase("completed");
      setUploadProgress(100);

      toast.success(
        "تم حفظ مسودة BTS ورفع الفيديوهات بنجاح."
      );

      router.push("/bts");
    } catch (saveError) {
      const message = getErrorMessage(
        saveError,
        "حدث خطأ أثناء حفظ بيانات BTS."
      );

      setError(message);
      toast.error(message);
      setUploadPhase("idle");
    }
  };

  // --------------------------------------------------
  // RETURN
  // --------------------------------------------------

  return {
    // Auth
    user,
    isAdmin,
    authLoading,
    isAuthenticated,

    // Motivational phrase
    motivationalPhrase,
    isPhraseLoading,

    // Date
    date,
    setDate,
    dateInputRef,
    openDatePicker,
    nextInputRef,
    focusNextInput,

    // Basic information
    itemTypeCode,
    setItemTypeCode,
    itemNameCode,
    setItemNameCode,
    itemCoverageCode,
    setItemCoverageCode,
    remarks,
    setRemarks,

    // Lookups
    cameras,
    camerasLoading,
    refetchCameras,

    itemTypes,
    itemTypesLoading,
    refetchItemTypes,

    itemCoverages: itemCoveragesList,
    itemCoveragesLoading,
    refetchItemCoverages,

    // Submitted AR_Video records
    items,
    itemsLoading,
    refetchItems,

    // Camera slots
    cameraSlots,
    addCameraSlot,
    removeCameraSlot,
    updateCameraSlot,
    addFilesToSlot,
    removeFileFromSlot,

    // Layout
    formLayout,
    changeFormLayout,

    // Add product type modal
    isAddModalOpen,
    addModalType,
    newValue,
    setNewValue,
    isAddingLookup,
    openAddModal,
    closeAddModal,
    getAddModalTitle,
    handleAddItem,

    // Upload
    totalFiles,
    uploadProgress,
    uploadPhase,
    isSaving,
    error,

    // Actions
    handleRefresh,
    handleSave,
  };
}
