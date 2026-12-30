/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  useParams,
  useRouter,
} from "next/navigation";

import { toast } from "sonner";

import { useAuth } from "../context/AuthContext";

import {
  useGetBtsByCodeQuery,
  useUpdateBtsDraftMutation,
  useUploadBtsVideosMutation,
  useDeleteBtsVideoMutation,
  useSubmitBtsMutation,
  useDeleteBtsMutation,
  type BtsVideoFile,
  type BtsCameraSlot,
  type UpdateBtsDraftPayload,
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

  // Existing database camera slot ID.
  Code?: number;

  slotNumber: number;
  cameraId: string;

  // Existing videos from the server.
  existingVideos: BtsVideoFile[];

  // New local files waiting for upload.
  files: File[];
};

type OriginalSnapshot = {
  date: string;
  itemTypeCode: string;
  itemNameCode: string;
  itemCoverageCode: string;
  remarks: string;

  cameraSlots: {
    Code?: number;
    slotNumber: number;
    cameraId: string;
  }[];

  deletedVideoCodes: number[];
};

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function getErrorMessage(
  error: unknown,
  fallback: string
): string {
  if (typeof error === "object" && error !== null) {
    const value = error as {
      data?: {
        message?: string;
      };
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

function formatDate(value?: string | Date | null): string {
  if (!value) return "";

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  const localDate = new Date(
    date.getTime() - date.getTimezoneOffset() * 60000
  );

  return localDate.toISOString().slice(0, 10);
}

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

function createSnapshot(
  values: Omit<OriginalSnapshot, "deletedVideoCodes">,
  deletedVideoCodes: number[]
): OriginalSnapshot {
  return {
    ...values,

    cameraSlots: values.cameraSlots.map((slot) => ({
      Code: slot.Code,
      slotNumber: slot.slotNumber,
      cameraId: slot.cameraId,
    })),

    deletedVideoCodes: [...deletedVideoCodes].sort(
      (a, b) => a - b
    ),
  };
}

// --------------------------------------------------
// MAIN HOOK
// --------------------------------------------------

export function useEditBts() {
  const router = useRouter();

  const params = useParams<{ code: string }>();

  const code = Number(params?.code);

  const validCode =
    Number.isSafeInteger(code) && code > 0;

  // --------------------------------------------------
  // REFS
  // --------------------------------------------------

  const dateInputRef = useRef<HTMLInputElement>(null);

  const nextInputRef = useRef<HTMLSelectElement>(null);

  const allowNavigationRef = useRef(false);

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

  const currentUserId =
    user?.id != null &&
    Number.isFinite(Number(user.id))
      ? Number(user.id)
      : null;

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace("/sign-in");
    }
  }, [authLoading, isAuthenticated, router]);

  // --------------------------------------------------
  // FETCH BTS
  // --------------------------------------------------

  const {
    data: btsResponse,
    isLoading: isBtsLoading,
    isFetching: isBtsFetching,
    isError: isBtsError,
    error: btsError,
    refetch: refetchBts,
  } = useGetBtsByCodeQuery(code, {
    skip:
      !validCode ||
      authLoading ||
      !isAuthenticated,
  });

  const bts = btsResponse?.data;

  // --------------------------------------------------
  // LOOKUPS
  // --------------------------------------------------

  const {
    data: itemTypes = [],
    isLoading: itemTypesLoading,
    refetch: refetchItemTypes,
  } = useGetItemTypesQuery();

  const {
    data: videosResponse,
    isLoading: itemsLoading,
    refetch: refetchItems,
  } = useGetViewerVideosQuery({
    page: 1,
    limit: 1000,
    search: "",
    sortBy: "ItemName",
    sortOrder: "desc",
  });

  const {
    data: itemCoverages = [],
    isLoading: itemCoveragesLoading,
    refetch: refetchItemCoverages,
  } = useGetItemCoveragesQuery();

  const {
    data: cameras = [],
    isLoading: camerasLoading,
    refetch: refetchCameras,
  } = useGetCamerasQuery();

  const items = extractVideoRows(videosResponse);

  // --------------------------------------------------
  // RECORD PERMISSIONS
  // --------------------------------------------------

  const isSubmitted =
    String(bts?.RecordStatus ?? "").toUpperCase() ===
    "SUBMITTED";

  const isOwner =
    currentUserId !== null &&
    Number(bts?.Employee?.Code ?? (bts as any)?.Emp_Code) ===
      currentUserId;

  const canEdit =
    Boolean(bts) &&
    !isSubmitted &&
    (isAdmin || isOwner);

  const isLocked = !canEdit;

  // --------------------------------------------------
  // BASIC INFORMATION
  // --------------------------------------------------

  const [date, setDate] = useState("");

  const [itemTypeCode, setItemTypeCode] = useState("");

  const [itemNameCode, setItemNameCode] = useState("");

  const [itemCoverageCode, setItemCoverageCode] =
    useState("");

  const [remarks, setRemarks] = useState("");

  // --------------------------------------------------
  // CAMERA SLOTS
  // --------------------------------------------------

  const [cameraSlots, setCameraSlots] = useState<
    CameraSlotState[]
  >([]);

  const [deletedVideoCodes, setDeletedVideoCodes] =
    useState<number[]>([]);

  const [initializedBtsCode, setInitializedBtsCode] =
    useState<number | null>(null);

  const [originalSnapshot, setOriginalSnapshot] =
    useState<OriginalSnapshot | null>(null);

  // --------------------------------------------------
  // INITIALIZE FORM
  // --------------------------------------------------
  // React supports guarded render-phase state adjustment when
  // a component receives a new record. This avoids synchronously
  // setting form state inside an effect and prevents the form from
  // briefly rendering with empty values after the query completes.

  if (bts && initializedBtsCode !== bts.Code) {
    const initialDate = formatDate(bts.TDate);

    const initialSlots: CameraSlotState[] = (
      bts.cameras ?? []
    )
      .slice()
      .sort((a, b) => a.slotNumber - b.slotNumber)
      .map((slot) => ({
        localId: `existing-slot-${slot.Code}`,
        Code: slot.Code,
        slotNumber: slot.slotNumber,
        cameraId:
          slot.cameraId != null
            ? String(slot.cameraId)
            : "",
        existingVideos: slot.videos ?? [],
        files: [],
      }));

    const initialItemTypeCode =
      bts.ItemType_Code != null
        ? String(bts.ItemType_Code)
        : "";

    const initialItemNameCode =
      bts.ItemName_Code != null
        ? String(bts.ItemName_Code)
        : "";

    const initialItemCoverageCode =
      bts.ItemCoverage_Code != null
        ? String(bts.ItemCoverage_Code)
        : "";

    const initialRemarks = bts.Remarks ?? "";

    setDate(initialDate);
    setItemTypeCode(initialItemTypeCode);
    setItemNameCode(initialItemNameCode);
    setItemCoverageCode(initialItemCoverageCode);
    setRemarks(initialRemarks);
    setCameraSlots(initialSlots);
    setDeletedVideoCodes([]);

    setOriginalSnapshot({
      date: initialDate,
      itemTypeCode: initialItemTypeCode,
      itemNameCode: initialItemNameCode,
      itemCoverageCode: initialItemCoverageCode,
      remarks: initialRemarks,
      cameraSlots: initialSlots.map((slot) => ({
        Code: slot.Code,
        slotNumber: slot.slotNumber,
        cameraId: slot.cameraId,
      })),
      deletedVideoCodes: [],
    });

    setInitializedBtsCode(bts.Code);
  }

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
  // CAMERA SLOT OPERATIONS
  // --------------------------------------------------

  const addCameraSlot = () => {
    if (isLocked || isSaving) return;

    if (cameraSlots.length >= 6) {
      toast.warning("الحد الأقصى المسموح به هو 6 كاميرات.");
      return;
    }

    setCameraSlots((previous) => {
      if (previous.length >= 6) return previous;

      const nextNumber = previous.length + 1;

      return [
        ...previous,
        {
          localId: `new-slot-${Date.now()}-${nextNumber}`,
          slotNumber: nextNumber,
          cameraId: "",
          existingVideos: [],
          files: [],
        },
      ];
    });
  };

  const updateCameraSlot = (
    localId: string,
    cameraId: string
  ) => {
    if (isLocked || isSaving) return;

    setCameraSlots((previous) =>
      previous.map((slot) =>
        slot.localId === localId
          ? {
              ...slot,
              cameraId,
            }
          : slot
      )
    );
  };

  // --------------------------------------------------
  // REMOVE CAMERA SLOT
  // --------------------------------------------------

  const removeCameraSlot = (localId: string) => {
    if (isLocked || isSaving) return;

    const targetSlot = cameraSlots.find(
      (slot) => slot.localId === localId
    );

    if (!targetSlot) return;

    if (cameraSlots.length <= 1) {
      toast.error(
        "يجب الاحتفاظ بفتحة كاميرا واحدة على الأقل."
      );

      return;
    }

    // Existing videos must be deleted through the API
    // before their camera slot can be removed.
    const videosToDelete =
      targetSlot.existingVideos.map(
        (video) => video.Code
      );

    setDeletedVideoCodes((previous) =>
      Array.from(
        new Set([...previous, ...videosToDelete])
      )
    );

    setCameraSlots((previous) =>
      previous
        .filter((slot) => slot.localId !== localId)
        .map((slot, index) => ({
          ...slot,
          slotNumber: index + 1,
        }))
    );
  };

  // --------------------------------------------------
  // ADD FILES
  // --------------------------------------------------

  const addFilesToSlot = (
    localId: string,
    selectedFiles: FileList | File[]
  ) => {
    if (isLocked || isSaving) return;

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

  // --------------------------------------------------
  // REMOVE NEW FILE
  // --------------------------------------------------

  const removeFileFromSlot = (
    localId: string,
    fileIndex: number
  ) => {
    if (isLocked || isSaving) return;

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
  // DELETE EXISTING VIDEO
  // --------------------------------------------------

  const removeExistingVideo = (
    localId: string,
    videoCode: number
  ) => {
    if (isLocked || isSaving) return;

    setDeletedVideoCodes((previous) =>
      previous.includes(videoCode)
        ? previous
        : [...previous, videoCode]
    );
  };

  const isVideoMarkedForDeletion = (
    videoCode: number
  ) => deletedVideoCodes.includes(videoCode);

  // --------------------------------------------------
  // FORM LAYOUT
  // --------------------------------------------------

  const [formLayout, setFormLayout] =
    useState<FormLayout>(() => {
      if (typeof window === "undefined") {
        return "full";
      }

      const saved =
        window.localStorage.getItem("bts-form-layout");

      return saved === "grid3" ||
        saved === "grid2" ||
        saved === "full"
        ? saved
        : "full";
    });

  useEffect(() => {
    window.localStorage.setItem(
      "bts-form-layout",
      formLayout
    );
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

  const [isAddingLookup, setIsAddingLookup] =
    useState(false);

  const isAddModalOpen = addModalType !== null;

  const openAddModal = (
    type: AddableLookupType
  ) => {
    if (isLocked) return;

    setNewValue("");
    setAddModalType(type);
  };

  const closeAddModal = () => {
    if (isAddingLookup) return;

    setAddModalType(null);
    setNewValue("");
  };

  const getAddModalTitle = () => "إضافة نوع منتج";

  const [addItemType] = useAddItemTypeMutation();

  const handleAddItem = async () => {
    const value = newValue.trim();

    if (
      !addModalType ||
      !value ||
      isAddingLookup ||
      isLocked
    ) {
      return;
    }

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
    updateBtsDraft,
    { isLoading: isUpdatingDraft },
  ] = useUpdateBtsDraftMutation();

  const [
    uploadBtsVideos,
    { isLoading: isUploadingVideos },
  ] = useUploadBtsVideosMutation();

  const [
    deleteBtsVideo,
    { isLoading: isDeletingVideo },
  ] = useDeleteBtsVideoMutation();

  const [submitBts, { isLoading: isArchiving }] =
    useSubmitBtsMutation();

  const [deleteBts, { isLoading: isDeletingBts }] =
    useDeleteBtsMutation();

  // --------------------------------------------------
  // SAVE STATE
  // --------------------------------------------------

  type UploadPhase =
    | "idle"
    | "deleting"
    | "updating"
    | "uploading"
    | "completed";

  const [uploadPhase, setUploadPhase] =
    useState<UploadPhase>("idle");

  const [uploadProgress, setUploadProgress] =
    useState(0);

  const [error, setError] = useState("");

  const isSaving =
    isUpdatingDraft ||
    isUploadingVideos ||
    isDeletingVideo;

  const totalFiles = useMemo(
    () =>
      cameraSlots.reduce(
        (total, slot) => total + slot.files.length,
        0
      ),
    [cameraSlots]
  );

  const totalExistingVideos = useMemo(
    () =>
      cameraSlots.reduce(
        (total, slot) =>
          total +
          slot.existingVideos.filter(
            (video) =>
              !deletedVideoCodes.includes(video.Code)
          ).length,
        0
      ),
    [cameraSlots, deletedVideoCodes]
  );

  // --------------------------------------------------
  // UNSAVED CHANGES
  // --------------------------------------------------

  const currentSnapshot = useMemo(() => {
    return createSnapshot(
      {
        date,
        itemTypeCode,
        itemNameCode,
        itemCoverageCode,
        remarks,

        cameraSlots: cameraSlots.map((slot) => ({
          Code: slot.Code,
          slotNumber: slot.slotNumber,
          cameraId: slot.cameraId,
        })),
      },
      deletedVideoCodes
    );
  }, [
    date,
    itemTypeCode,
    itemNameCode,
    itemCoverageCode,
    remarks,
    cameraSlots,
    deletedVideoCodes,
  ]);

  const hasUnsavedChanges = useMemo(() => {
    if (
      !originalSnapshot ||
      initializedBtsCode !== code
    ) {
      return false;
    }

    const original = createSnapshot(
      originalSnapshot,
      originalSnapshot.deletedVideoCodes
    );

    const current = createSnapshot(
      currentSnapshot,
      currentSnapshot.deletedVideoCodes
    );

    const formChanged =
      JSON.stringify(original) !==
      JSON.stringify(current);

    const hasNewFiles = cameraSlots.some(
      (slot) => slot.files.length > 0
    );

    return formChanged || hasNewFiles;
  }, [
    originalSnapshot,
    initializedBtsCode,
    code,
    currentSnapshot,
    cameraSlots,
  ]);

  // --------------------------------------------------
  // BEFORE UNLOAD
  // --------------------------------------------------

  useEffect(() => {
    const handleBeforeUnload = (
      event: BeforeUnloadEvent
    ) => {
      if (!hasUnsavedChanges || allowNavigationRef.current) {
        return;
      }

      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener(
      "beforeunload",
      handleBeforeUnload
    );

    return () => {
      window.removeEventListener(
        "beforeunload",
        handleBeforeUnload
      );
    };
  }, [hasUnsavedChanges]);

  // --------------------------------------------------
  // UNSAVED NAVIGATION MODAL
  // --------------------------------------------------

  const [showUnsavedModal, setShowUnsavedModal] =
    useState(false);

  const [pendingNavigation, setPendingNavigation] =
    useState<string | null>(null);

  const confirmNavigation = () => {
    allowNavigationRef.current = true;

    setShowUnsavedModal(false);

    if (pendingNavigation) {
      router.push(pendingNavigation);
    }
  };

  const cancelNavigation = () => {
    setShowUnsavedModal(false);
    setPendingNavigation(null);
  };

  const requestNavigation = (path: string) => {
    if (isSaving) return;

    if (hasUnsavedChanges) {
      setPendingNavigation(path);
      setShowUnsavedModal(true);
      return;
    }

    allowNavigationRef.current = true;
    router.push(path);
  };

  const handleBack = () => {
    requestNavigation("/bts");
  };

  // --------------------------------------------------
  // REFRESH FORM
  // --------------------------------------------------

  const handleRefresh = () => {
    if (isSaving || !bts) return;

    const initialDate = formatDate(bts.TDate);

    const initialSlots: CameraSlotState[] = (
      bts.cameras ?? []
    )
      .slice()
      .sort((a, b) => a.slotNumber - b.slotNumber)
      .map((slot) => ({
        localId: `existing-slot-${slot.Code}`,
        Code: slot.Code,
        slotNumber: slot.slotNumber,
        cameraId:
          slot.cameraId != null
            ? String(slot.cameraId)
            : "",
        existingVideos: slot.videos ?? [],
        files: [],
      }));

    setDate(initialDate);

    setItemTypeCode(
      bts.ItemType_Code != null
        ? String(bts.ItemType_Code)
        : ""
    );

    setItemNameCode(
      bts.ItemName_Code != null
        ? String(bts.ItemName_Code)
        : ""
    );

    setItemCoverageCode(
      bts.ItemCoverage_Code != null
        ? String(bts.ItemCoverage_Code)
        : ""
    );

    setRemarks(bts.Remarks ?? "");

    setCameraSlots(initialSlots);

    setDeletedVideoCodes([]);

    setError("");
    setUploadProgress(0);
    setUploadPhase("idle");

    toast.info("تم استعادة البيانات الأصلية.");
  };

  // --------------------------------------------------
  // VALIDATION
  // --------------------------------------------------

  const validateForm = (): boolean => {
    if (!date) {
      setError("من فضلك اختر التاريخ.");
      return false;
    }

    const coverageCode = Number(itemCoverageCode);

    if (
      !itemCoverageCode ||
      !Number.isInteger(coverageCode) ||
      coverageCode <= 0
    ) {
      setError("من فضلك اختر نوع التغطية.");
      return false;
    }

    if (!cameraSlots.length) {
      setError("يجب إضافة كاميرا واحدة على الأقل.");
      return false;
    }

    const invalidSlot = cameraSlots.find(
      (slot) =>
        !slot.cameraId ||
        !Number.isInteger(Number(slot.cameraId)) ||
        Number(slot.cameraId) <= 0
    );

    if (invalidSlot) {
      setError(
        `من فضلك اختر الكاميرا الخاصة بالفتحة رقم ${invalidSlot.slotNumber}.`
      );

      return false;
    }

    const duplicateCodes = cameraSlots
      .map((slot) => Number(slot.cameraId))
      .filter(
        (cameraId, index, array) =>
          array.indexOf(cameraId) !== index
      );

    if (duplicateCodes.length > 0) {
      setError("لا يمكن اختيار نفس الكاميرا لأكثر من فتحة.");
      return false;
    }

    return true;
  };

  // --------------------------------------------------
  // SAVE BTS
  // --------------------------------------------------

  const handleSave = async () => {
    setError("");

    if (isSaving || isLocked || !validCode) {
      return;
    }

    if (!validateForm()) {
      return;
    }

    try {
      setUploadProgress(0);

      // ----------------------------------------------
      // STEP 1: DELETE MARKED VIDEOS
      // ----------------------------------------------

      if (deletedVideoCodes.length > 0) {
        setUploadPhase("deleting");

        let deletedCount = 0;

        for (const videoCode of deletedVideoCodes) {
          await deleteBtsVideo(videoCode).unwrap();

          deletedCount += 1;

          setUploadProgress(
            Math.round(
              (deletedCount / deletedVideoCodes.length) * 25
            )
          );
        }
      }

      // ----------------------------------------------
      // STEP 2: UPDATE BTS + CAMERA SLOTS
      // ----------------------------------------------

      setUploadPhase("updating");

      const payload: UpdateBtsDraftPayload = {
        TDate: date,

        ItemType_Code: itemTypeCode
          ? Number(itemTypeCode)
          : null,

        ItemName_Code: itemNameCode
          ? Number(itemNameCode)
          : null,

        ItemCoverage_Code: Number(itemCoverageCode),

        Remarks: remarks.trim() || null,

        cameraSlots: cameraSlots.map((slot) => ({
          ...(slot.Code != null
            ? { Code: slot.Code }
            : {}),

          slotNumber: slot.slotNumber,

          cameraId: Number(slot.cameraId),
        })),
      };

      const updateResponse = await updateBtsDraft({
        code,
        body: payload,
      }).unwrap();

      const updatedBts = updateResponse.data;

      if (!updatedBts?.Code) {
        throw new Error(
          "لم يتم استلام بيانات BTS المحدثة من السيرفر."
        );
      }

      // ----------------------------------------------
      // STEP 3: UPLOAD NEW FILES
      // ----------------------------------------------

      const slotsWithFiles = cameraSlots.filter(
        (slot) => slot.files.length > 0
      );

      if (slotsWithFiles.length > 0) {
        setUploadPhase("uploading");

        let completedSlots = 0;

        for (const slot of slotsWithFiles) {
          const updatedSlot = updatedBts.cameras?.find(
            (entry: BtsCameraSlot) =>
              slot.Code != null
                ? entry.Code === slot.Code
                : entry.slotNumber === slot.slotNumber
          );

          if (!updatedSlot?.Code) {
            throw new Error(
              `تعذر تحديد فتحة الكاميرا رقم ${slot.slotNumber}.`
            );
          }

          await uploadBtsVideos({
            submissionCameraId: updatedSlot.Code,
            files: slot.files,
          }).unwrap();

          completedSlots += 1;

          setUploadProgress(
            25 +
              Math.round(
                (completedSlots / slotsWithFiles.length) * 75
              )
          );
        }
      }

      // ----------------------------------------------
      // STEP 4: COMPLETE
      // ----------------------------------------------

      setUploadPhase("completed");
      setUploadProgress(100);

      toast.success("تم تحديث بيانات BTS بنجاح.");

      allowNavigationRef.current = true;

      router.push("/bts");
    } catch (saveError) {
      const message = getErrorMessage(
        saveError,
        "حدث خطأ أثناء تحديث بيانات BTS."
      );

      setError(message);

      toast.error(message);

      setUploadPhase("idle");

      // Important:
      // If some videos were deleted before a later
      // operation failed, refetch to synchronize the UI.
      try {
        await refetchBts();
      } catch {
        // Preserve the original save error.
      }
    }
  };

  // --------------------------------------------------
  // ARCHIVE / SUBMIT BTS
  // --------------------------------------------------

  const handleArchive = async () => {
    if (!canEdit || isSaving || isArchiving || !validCode) {
      return;
    }

    if (hasUnsavedChanges) {
      toast.error("احفظ التعديلات أولاً قبل أرشفة السجل.");
      return;
    }

    setError("");

    try {
      await submitBts(code).unwrap();
      toast.success("تمت أرشفة سجل BTS بنجاح.");
      allowNavigationRef.current = true;
      router.push("/bts");
    } catch (submitError) {
      const message = getErrorMessage(
        submitError,
        "حدث خطأ أثناء أرشفة سجل BTS."
      );
      setError(message);
      toast.error(message);
    }
  };


  // --------------------------------------------------
  // DELETE BTS RECORD
  // --------------------------------------------------

  const handleDelete = async () => {
    if (!canEdit || isSaving || isArchiving || isDeletingBts || !validCode) {
      return;
    }

    setError("");

    try {
      await deleteBts(code).unwrap();

      toast.success("تم حذف سجل BTS وجميع الفيديوهات المرتبطة به بنجاح.");

      allowNavigationRef.current = true;
      router.replace("/bts");
    } catch (deleteError) {
      const message = getErrorMessage(
        deleteError,
        "حدث خطأ أثناء حذف سجل BTS."
      );

      setError(message);
      toast.error(message);
    }
  };

  // --------------------------------------------------
  // REFRESH LOOKUPS
  // --------------------------------------------------

  const handleRefreshLookups = async () => {
    await Promise.all([
      refetchItemTypes(),
      refetchItemCoverages(),
      refetchCameras(),
      refetchItems(),
    ]);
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

    // Record
    code,
    bts,
    isBtsLoading,
    isBtsFetching,
    isBtsError,
    btsError,
    refetchBts,

    // Permissions
    isSubmitted,
    canEdit,
    isLocked,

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

    itemCoverages,
    itemCoveragesLoading,
    refetchItemCoverages,

    items,
    itemsLoading,
    refetchItems,

    handleRefreshLookups,

    // Camera slots
    cameraSlots,
    addCameraSlot,
    removeCameraSlot,
    updateCameraSlot,

    // New files
    addFilesToSlot,
    removeFileFromSlot,

    // Existing videos
    deletedVideoCodes,
    removeExistingVideo,
    isVideoMarkedForDeletion,
    totalExistingVideos,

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

    // Unsaved changes
    hasUnsavedChanges,
    showUnsavedModal,
    pendingNavigation,
    confirmNavigation,
    cancelNavigation,
    requestNavigation,
    handleBack,

    // Upload
    totalFiles,
    uploadProgress,
    uploadPhase,
    isSaving,
    isArchiving,
    isDeletingBts,
    error,

    // Actions
    handleRefresh,
    handleSave,
    handleArchive,
    handleDelete,
  };
}