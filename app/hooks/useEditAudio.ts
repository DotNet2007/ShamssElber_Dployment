"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter, usePathname } from "next/navigation";
import type { ChangeEvent, DragEvent } from "react";
import { getCurrentDateTime } from "@/app/helpers/getCurentDate";
import { toast } from "sonner";
import { useAuth } from "@/app/context/AuthContext";

import { useGetChannelsQuery, useGetContentTypesQuery, useGetEventsQuery, useGetEventTypesQuery, useGetItemsQuery, useGetItemsSerQuery, useGetItemTypesQuery, useGetProdLinesQuery, useGetProductEntityOneQuery, useGetProductEntityTwoQuery, useGetSectorsQuery, useGetSpeakersQuery, useAddEventMutation, useUpdateEventMutation, useAddProductEntityOneMutation, useAddProductEntityTwoMutation, useAddSectorMutation, useAddItemTypeMutation, useAddEventTypeMutation, useAddProdLineMutation, useAddSpeakerMutation, useAddItemMutation, useAddItemSerMutation, useAddChannelMutation, useGetSermonsQuery, useAddSermonMutation, } from "@/app/services/sectors-api";
import { useGetAudioByCodeQuery, useUpdateAudioMutation, useSubmitAudioMutation, useDeleteAudioMutation, useAdminUpdateAudioMutation, useLazyGetServerAudioFilesQuery, useUpdateAudioWithProgressMutation, useAdminUpdateAudioWithProgressMutation, unregisterAudioUploadProgress, registerAudioUploadProgress, useCheckAudioDuplicatesMutation, } from "@/app/services/audios-api";

import type { ServerAudioFile } from "@/app/services/audios-api";
import { toDateTimeLocal, getErrorMessage, getApiErrorMessage, } from "../helpers/edit-video/editVideo.helpers";
import { useLazyGetRandomMotivationalPhraseQuery } from "../services/motivationalPhrases-api";


const normalizeSpeakerCodes = (value: unknown): number[] => {
  if (value == null || value === "") return [];
  const values = Array.isArray(value) ? value : [value];
  return values
    .flatMap((item) => String(item).split(","))
    .map((item) => Number(item.trim()))
    .filter((speakerCode) => Number.isInteger(speakerCode) && speakerCode > 0);
};


const isValidAudioFile = (file: File) => {
  const allowedExtensions = [
    "mp3", "wav", "m4a", "aac", "ogg", "oga",
    "flac", "wma", "aiff", "aif",
  ];
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  return file.type.startsWith("audio/") || allowedExtensions.includes(extension);
};

const formatAudioDuration = (seconds: number) => {
  if (!Number.isFinite(seconds)) return "";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return [hours, minutes, remainingSeconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
};


export function useEditAudio() {
  const audioInputRef = useRef<HTMLInputElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  const params = useParams<{ code: string }>();
  const router = useRouter();
  const pathname = usePathname();

  const code = Number(params?.code);
  const [initializedAudioCode, setInitializedAudioCode] = useState<number | null>(null);
  

  // ==================================================
  // AUDIO
  // ==================================================

  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState("");
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [previewReload, setPreviewReload] = useState(0);
  const [audioDuration, setAudioDuration] = useState("");

  const [isAudioDragging, setIsAudioDragging] = useState(false);

  const [existingAudioFileName, setExistingAudioFileName] = useState("");
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [existingAudioDisplayedName, setExistingAudioDisplayedName] = useState("");
  

  // Selected server audio filename.
  // Backend currently accepts filename only, not relativePath.
  const [serverFileName, setServerFileName] = useState("");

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

  const [ getServerAudioFiles, { isFetching: isLoadingServerAudios } ] = useLazyGetServerAudioFilesQuery();

  const loadServerAudios = async ( page = serverPage, search = serverSearch ) => {
    try {
      setServerAudiosError("");

      const response = await getServerAudioFiles({
        page,
        limit: 30,
        search: search.trim(),
      }).unwrap();

      const data = response.data;

      setServerAudios(data.audios ?? []);
      setServerPage(data.pagination?.page ?? page);
      setServerTotalPages(data.pagination?.totalPages ?? 1);
      setServerTotal(data.pagination?.total ?? 0);
    } catch (requestError: unknown) {
      setServerAudiosError(
        getErrorMessage(
          requestError,
          "تعذر تحميل الملفات الصوتية من السيرفر."
        )
      );

      setServerAudios([]);
    }
  };

  const openServerBrowser = () => {
    if (isLocked) return;

    setShowServerBrowser(true);
    setServerPage(1);

    void loadServerAudios(1, serverSearch);
  };

  const closeServerBrowser = () => {
    setShowServerBrowser(false);
  };

  const handleServerSearch = (value: string) => {
    setServerSearch(value);
    setServerPage(1);

    void loadServerAudios(1, value);
  };

  const handleServerPageChange = (page: number) => {
    if (
      page < 1 ||
      page > serverTotalPages ||
      isLoadingServerAudios
    ) {
      return;
    }

    void loadServerAudios(page, serverSearch);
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
  const [contentWriter, setContentWriter] = useState("");
  const [contentType, setContentType] = useState("");

  // ==================================================
  // AUDIO INFORMATION
  // ==================================================

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(getCurrentDateTime());

  const openDatePicker = () => {
    dateInputRef.current?.showPicker();
  };

  // ==================================================
  // PRODUCTION
  // ==================================================

  const [production1, setProduction1] = useState("");
  const [production2, setProduction2] = useState("");
  const [productionLine, setProductionLine] = useState("");

  // ==================================================
  // SECTOR
  // ==================================================

  const [sector, setSector] = useState("");

  // ==================================================
  // AUTHENTICATION
  // ==================================================

  const { user, isLoading: authLoading, isAuthenticated } = useAuth();

  const isAdmin = user?.isAdmin === true;
  // const isViewer = user?.isViewer === true;

  const currentUserId = user?.id != null && Number.isFinite(Number(user.id)) ? Number(user.id) : null;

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
  // PRODUCT / LOOKUP DATA
  // ==================================================

  const { data: itemsType = [], isLoading: itemsTypeIsLoading, refetch: refetchItemsType } = useGetItemTypesQuery();
  const { data: eventTypes = [], isLoading: eventTypesIsLoading, refetch: refetchEventTypes } = useGetEventTypesQuery();
  const { data: productionLines = [], isLoading: productionLinesIsLoading, refetch: refetchProductionLines } = useGetProdLinesQuery();
  
  const { data: sectors = [], isLoading: sectorsIsLoading, refetch: refetchSectors } = useGetSectorsQuery();
  const { data: productEntitiesOne = [], isLoading: productEntitiesOneIsLoading, refetch: refetchProductEntitiesOne } = useGetProductEntityOneQuery();
  const { data: productEntitiesTwo = [], isLoading: productEntitiesTwoIsLoading, refetch: refetchProductEntitiesTwo } = useGetProductEntityTwoQuery();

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


  const { data: sermons = [], isLoading: sermonsIsLoading, refetch: refetchSermons } = useGetSermonsQuery();
  const { data: speakers = [], isLoading: speakersIsLoading, refetch: refetchSpeakers } = useGetSpeakersQuery();
  const { data: events = [], isLoading: eventsIsLoading, isFetching: eventsIsFetching, refetch: refetchEvents } = useGetEventsQuery();
  const { data: items = [], isLoading: itemsIsLoading, refetch: refetchItems } = useGetItemsQuery();
  const { data: itemsSer = [], isLoading: itemsSerIsLoading, refetch: refetchItemsSer } = useGetItemsSerQuery();
  const { data: channels = [], isLoading: channelsIsLoading, refetch: refetchChannels } = useGetChannelsQuery();
  const { data: contentTypes = [], isLoading: contentTypesIsLoading } = useGetContentTypesQuery(undefined, { skip: !isAdmin });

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


  // ==================================================
  // AUDIO API
  // ==================================================

  const { data: audioResponse, isLoading: isAudioLoading, isError: isAudioError, error: audioError } = useGetAudioByCodeQuery(code, { skip: !Number.isFinite(code) || authLoading || !isAuthenticated, });
  const [updateAudio, { isLoading: isSaving }] = useUpdateAudioMutation();
  const [adminUpdateAudio] = useAdminUpdateAudioMutation();
  const [submitAudio, { isLoading: isSubmitting }] = useSubmitAudioMutation();
  const [deleteAudio, { isLoading: isDeleting }] = useDeleteAudioMutation();

  const [addEvent, { isLoading: isAddingEvent }] = useAddEventMutation();
  const [updateEvent, { isLoading: isUpdatingEvent }] = useUpdateEventMutation();

  const audio = audioResponse?.data;


  type UploadPhase = | "idle" | "uploading" | "processing" | "completed";
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadPhase, setUploadPhase] = useState<UploadPhase>("idle");

  const [updateAudioWithProgress, { isLoading: isRegularSavingUpdate }] = useUpdateAudioWithProgressMutation();
  const [adminUpdateAudioWithProgress, { isLoading: isAdminSavingUpdate }] = useAdminUpdateAudioWithProgressMutation();

  const [checkVideoDuplicates, { isLoading: isCheckingDuplicates }] = useCheckAudioDuplicatesMutation();

  // Keep the save state accurate for both admin and regular update requests.
  const isSavingUpdate = isRegularSavingUpdate || isAdminSavingUpdate;

  // ==================================================
  // PERMISSIONS / LOCK STATE
  // ==================================================

  const isSubmitted = String(audio?.RecordStatus ?? "").toUpperCase() === "SUBMITTED";
  const isOwner = currentUserId !== null && Number(audio?.Emp_Code) === currentUserId;

  const canEdit = isAdmin || (!isSubmitted && isOwner);
  const canDelete = isAdmin || (!isSubmitted && isOwner);
  const isLocked = !canEdit;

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
  // EVENT
  // ==================================================

  const [eventType, setEventType] = useState("");
  const [eventName, setEventName] = useState("");
  const [eventNameText, setEventNameText] = useState("");
  const [originalEventNameText, setOriginalEventNameText] = useState("");
  const [ eventTextInitializedForCode, setEventTextInitializedForCode ] = useState<number | null>(null);
  const [showEventSuggestions, setShowEventSuggestions] = useState(false);

  const [isRepeated, setIsRepeated] = useState(false);

  const filteredEvents = events.filter((event) =>
    String(event.DescA ?? "")
      .toLowerCase()
      .includes(eventNameText.trim().toLowerCase())
  );

  // ==================================================
  // SPEAKER / CHANNEL
  // ==================================================
  const [selectedSpeakerCode, setSelectedSpeakerCode] = useState<number[]>([]);
  const [remarks, setRemarks] = useState("");
  const [sermonName, setSermonName] = useState("");
  const [channelName, setChannelName] = useState("");

  // ==================================================
  // REPEATED
  // ==================================================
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
  // ERROR
  // ==================================================

  const [error, setError] = useState("");

  // ==================================================
  // FORM LAYOUT
  // ==================================================

  const [formLayout, setFormLayout] = useState<
    "grid3" | "grid2" | "full"
  >(() => {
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
  // UNSAVED CHANGES
  // ==================================================
  const hasUnsavedChanges = useMemo(() => {
    if (!audio  || initializedAudioCode !== Number(audio.Code)) return false;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const original = audio as unknown as Record<string, any>;

    // Original date
    const originalDate = audio.TDate
      ? toDateTimeLocal(audio.TDate)
      : "";

    
    const originalSpeakerRelation = Array.isArray(original.AudioSpeaker)
      ? original.AudioSpeaker
      : Array.isArray(original.AudioSpeakers)
        ? original.AudioSpeakers
        : [];

    const originalSpeakerCodes = normalizeSpeakerCodes(
      originalSpeakerRelation.map(
        (entry: {
          Speaker_Code?: number;
          Speaker?: { Code?: number };
        }) => entry.Speaker_Code ?? entry.Speaker?.Code
      )
    );


    const currentSpeakerCodes = normalizeSpeakerCodes(selectedSpeakerCode);


    // IsRepeated belongs to the related Event in some API responses,
    // and to the audio root in older responses.
    const originalEvent = original.Event as
      | { IsRepeated?: boolean | number | string | null; isRepeated?: boolean | number | null }
      | null
      | undefined;
    const originalIsRepeated = Boolean(
      originalEvent?.IsRepeated ??
        originalEvent?.isRepeated ??
        original.IsRepeated ??
        original.isRepeated ??
        false
    );

    return (
      date !== originalDate ||
      title !== (audio.ItemName ?? "") ||
      item !== String(audio.Item_Code ?? "") ||
      production1 !== String(audio.ProdEntity1_Code ?? "") ||
      production2 !== String(audio.ProdEntity2_Code ?? "") ||
      sector !== String(audio.Sec_Code ?? "") ||
      productType !== String(audio.ItemType_Code ?? "") ||
      productName !== (audio.ItemName ?? "") ||
      productSerial !== String(audio.ItemSer_Code ?? "") ||
      eventType !== String(audio.EventType_Code ?? "") ||
      eventName !== String(audio.Event_Code ?? "") ||
      eventNameText.trim() !== originalEventNameText.trim() ||
      productionLine !== String(audio.ProdLine_Code ?? "") ||
      sermonName !== String(audio.Sermon_Code ?? "") ||
      JSON.stringify([...currentSpeakerCodes].sort((a, b) => a - b)) !== JSON.stringify([...originalSpeakerCodes].sort((a, b) => a - b)) ||
      channelName !== (audio.ChannelName ?? (audio.Channel_Code != null ? String(audio.Channel_Code) : "")) ||
      contentType !== String(audio.ContentType_Code ?? "") ||
      content1 !== String(original.Content1 ?? original.content1 ?? "") ||
      content2 !== String(original.Content2 ?? original.content2 ?? "") ||
      content3 !== String(original.Content3 ?? original.content3 ?? "") ||
      content4 !== String(original.Content4 ?? original.content4 ?? "") ||
      content5 !== String(original.Content5 ?? original.content5 ?? "") ||
      contentWriter !== String(original.ContentWriter ?? original.contentWriter ?? "") ||
      isRepeated !== originalIsRepeated ||
      repeatType !== String(original.RepeatType ?? original.repeatType ?? "") ||
      youtubeLink !== (audio.YouTubeLink ?? "") ||
      facebookLink !== (audio.FaceBookLink ?? "") ||
      instagramLink !== (audio.InstagramLink ?? "") ||
      soundcloudLink !== (audio.SoundCloudLink ?? "") ||
      remarks !== (audio.Remarks ?? "") ||
      Boolean(audioFile) || ( serverFileName !== "" && serverFileName !== (audio.FileName ?? "") )
    );
  }, [audio, initializedAudioCode, date, title, item, production1, production2, sector, productType, productName, productSerial, eventType, eventName, eventNameText, originalEventNameText, productionLine, sermonName, channelName, contentType, content1, content2, content3, content4, content5, contentWriter, isRepeated, repeatType, youtubeLink, facebookLink, instagramLink, soundcloudLink, audioFile, serverFileName, selectedSpeakerCode, remarks]);


  // ==================================================
  // BEFORE UNLOAD
  // ==================================================

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!hasUnsavedChanges) return;

      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasUnsavedChanges]);

  // ==================================================
  // UNSAVED NAVIGATION MODAL
  // ==================================================

  const [showUnsavedModal, setShowUnsavedModal] = useState(false);
  const [pendingNavigation, setPendingNavigation] =
    useState<string | null>(null);

  const allowNavigationRef = useRef(false);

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

  // ==================================================
  // CLEANUP AUDIO URL
  // ==================================================

  useEffect(() => {
    return () => {
      if (audioUrl.startsWith("blob:")) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  // ==================================================
  // LOAD AUDIO DATA
  // ==================================================

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!audio) return;

    const audioExtra = audio as unknown as Record<string, unknown>;

    setTitle(audio.ItemName ?? "");
    setItem(audio.Item_Code != null ? String(audio.Item_Code) : "");

    if (audio.TDate) {
      const parsedDate = new Date(audio.TDate);

      if (!Number.isNaN(parsedDate.getTime())) {
        setDate(toDateTimeLocal(audio.TDate));
      }
    }

    setProduction1(audio.ProdEntity1_Code != null ? String(audio.ProdEntity1_Code) : "");
    setProduction2(audio.ProdEntity2_Code != null ? String(audio.ProdEntity2_Code) : "");
    setSector(audio.Sec_Code != null ? String(audio.Sec_Code) : "");
    setProductType(audio.ItemType_Code != null ? String(audio.ItemType_Code) : "");
    setProductName(audio.ItemName ?? "");
    setProductSerial(audio.ItemSer_Code != null ? String(audio.ItemSer_Code) : "");
    setEventType(audio.EventType_Code != null ? String(audio.EventType_Code) : "");
    setEventName(audio.Event_Code != null ? String(audio.Event_Code) : "");
    setProductionLine(audio.ProdLine_Code != null ? String(audio.ProdLine_Code) : "");

    setSermonName(audio.Sermon_Code != null ? String(audio.Sermon_Code) : "");

    const audioSpeakers = Array.isArray(audioExtra.AudioSpeaker)
      ? (audioExtra.AudioSpeaker as Array<{
          Speaker_Code?: number;
          Speaker?: { Code?: number } | null;
        }>)
      : Array.isArray(audioExtra.AudioSpeakers)
        ? (audioExtra.AudioSpeakers as Array<{
            Speaker_Code?: number;
            Speaker?: { Code?: number } | null;
          }>)
        : [];

    const loadedSpeakerCodes = normalizeSpeakerCodes(
      audioSpeakers.map(
        (entry) => entry.Speaker_Code ?? entry.Speaker?.Code
      )
    );

    setSelectedSpeakerCode(loadedSpeakerCodes);

    setRemarks(String(audioExtra.Remarks ?? audioExtra.remarks ?? ""));


    const eventRelation = audioExtra.Event as
      | {
          IsRepeated?: boolean | null;
          isRepeated?: boolean | null;
        }
      | null
      | undefined;

    const repeatedValue =
      eventRelation?.IsRepeated ??
      eventRelation?.isRepeated ??
      audioExtra.IsRepeated ??
      audioExtra.isRepeated ??
      audioExtra.EventStatus;

    setIsRepeated(
      repeatedValue === true ||
      repeatedValue === 1 ||
      repeatedValue === "1" ||
      String(repeatedValue ?? "").trim().toUpperCase() === "Y" ||
      String(repeatedValue ?? "").trim().toLowerCase() === "true"
    );

    setRepeatType( audioExtra.RepeatType != null ? String(audioExtra.RepeatType) : audioExtra.repeatType != null ? String(audioExtra.repeatType) : "" );
    setContentType( audio.ContentType_Code != null ? String(audio.ContentType_Code) : "" );
    setChannelName( audio.ChannelName ?? (audio.Channel_Code != null ? String(audio.Channel_Code) : "") );

    setContent1( String(audioExtra.Content1 ?? audioExtra.content1 ?? "") );
    setContent2( String(audioExtra.Content2 ?? audioExtra.content2 ?? "") );
    setContent3( String(audioExtra.Content3 ?? audioExtra.content3 ?? "") );
    setContent4( String(audioExtra.Content4 ?? audioExtra.content4 ?? "") );
    setContent5( String(audioExtra.Content5 ?? audioExtra.content5 ?? "") );
    setContentWriter(String(audioExtra.ContentWriter ?? audioExtra.contentWriter ?? ""));

    const existingDuration = audioExtra.Duration ?? audioExtra.duration;

    if ( existingDuration != null && existingDuration !== "" ) {
      setAudioDuration(String(existingDuration));
    } else {
      setAudioDuration("");
    }

    setYoutubeLink(audio.YouTubeLink ?? "");
    setFacebookLink(audio.FaceBookLink ?? "");
    setInstagramLink(audio.InstagramLink ?? "");
    setSoundcloudLink(audio.SoundCloudLink ?? "");

    setExistingAudioFileName(audio.FileName ?? "");
    setExistingAudioDisplayedName(String(audioExtra.DisplayedName ?? audio.FileName ?? ""));

    // Reset replacement selections when loading an audio
    setAudioFile(null);
    setServerFileName("");

    // Existing audio preview is loaded by the authenticated preview effect.
    setAudioUrl("");

    setInitializedAudioCode(Number(audio.Code));

    // setIsFormInitialized(true);
  }, [audio]);

  // ==================================================
  // LOAD EXISTING AUDIO PREVIEW
  // ==================================================

  useEffect(() => {
    let cancelled = false;
    let objectUrl = "";

    const loadPreview = async () => {
      if (!audio?.FileName || !Number.isFinite(code)) {
        setAudioUrl("");
        return;
      }

      try {
        const token = localStorage.getItem("userToken");
        if (!token) return;

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/audios/${code}/download`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "ngrok-skip-browser-warning": "true",
            },
          }
        );

        if (!response.ok) {
          throw new Error(`Audio preview failed: ${response.status}`);
        }

        const blob = await response.blob();
        if (cancelled) return;

        objectUrl = URL.createObjectURL(blob);
        setAudioUrl(objectUrl);
      } catch (previewError) {
        console.error("Audio preview error:", previewError);
        if (!cancelled) setAudioUrl("");
      }
    };

    void loadPreview();

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [audio?.FileName, code, previewReload]);

  // ==================================================
  // EVENT DISPLAY NAME
  // ==================================================

  useEffect(() => {
    if (!audio) return;

    const audioCode = Number(audio.Code);

    if (eventTextInitializedForCode === audioCode) {
      return;
    }

    const eventCode =
      audio.Event_Code != null
        ? String(audio.Event_Code)
        : "";

    if (!eventCode) {
      setEventNameText("");
      setOriginalEventNameText("");
      setEventTextInitializedForCode(audioCode);
      return;
    }

    const selectedEvent = events.find(
      (event) => String(event.Code) === eventCode
    );

    if (!selectedEvent) {
      if (eventsIsLoading || eventsIsFetching) return;

      setEventNameText("");
      setOriginalEventNameText("");
      setEventTextInitializedForCode(audioCode);
      return;
    }

     const selectedEventIsRepeated = (
      selectedEvent as typeof selectedEvent & {
        IsRepeated?: boolean | number | string | null;
        isRepeated?: boolean | number | string | null;
      }
    ).IsRepeated ?? (
      selectedEvent as typeof selectedEvent & {
        isRepeated?: boolean | number | string | null;
      }
    ).isRepeated;

    if (selectedEventIsRepeated != null) {
      setIsRepeated(
        selectedEventIsRepeated === true ||
        selectedEventIsRepeated === 1 ||
        selectedEventIsRepeated === "1"
      );
    }

    const name = String(selectedEvent.DescA ?? "");

    setEventNameText(name);
    setOriginalEventNameText(name);
    setEventTextInitializedForCode(audioCode);
  }, [
    audio,
    events,
    eventsIsLoading,
    eventsIsFetching,
    eventTextInitializedForCode,
  ]);

  // ==================================================
  // AUDIO SELECT FROM DEVICE
  // ==================================================

  const handleAudioSelect = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (isLocked) {
      event.target.value = "";
      return;
    }

    setError("");

    if (!isValidAudioFile(file)) {
      setError("من فضلك اختر ملف صوتي صالح.");
      event.target.value = "";
      return;
    }

    // Revoke previous local preview
    if (audioUrl.startsWith("blob:")) {
      URL.revokeObjectURL(audioUrl);
    }

    const url = URL.createObjectURL(file);

    // Device source replaces server selection
    setAudioFile(file);
    setServerFileName("");
    setAudioUrl(url);
    setAudioDuration("");

    const audioElement = document.createElement("audio");

    audioElement.preload = "metadata";

    audioElement.onloadedmetadata = () => {
      if (Number.isFinite(audioElement.duration)) {
        setAudioDuration(
          formatAudioDuration(audioElement.duration)
        );
      }
    };

    audioElement.src = url;

    setShowServerBrowser(false);
  };

  // ==================================================
  // AUDIO SELECT FROM SERVER
  // ==================================================

  const handleServerAudioSelect = (
    fileName: string,
    fileUrl?: string
  ) => {
    if (isLocked) return;

    const selectedFileName = fileName.trim();

    if (!selectedFileName) {
      setError("اسم ملف الصوت غير صالح.");
      return;
    }

    // Revoke previous local preview only
    if (audioUrl.startsWith("blob:")) {
      URL.revokeObjectURL(audioUrl);
    }

    setError("");

    // Clear device upload selection
    setAudioFile(null);

    if (audioInputRef.current) {
      audioInputRef.current.value = "";
    }

    // Store server filename for update API
    setServerFileName(selectedFileName);

    // Server audio is not uploaded again
    setAudioUrl(
      fileUrl || ""
    );

    setAudioDuration("");
    setShowServerBrowser(false);
  };

  // ==================================================
  // AUDIO DRAG AND DROP
  // ==================================================

  const handleAudioDrop = (
    event: DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsAudioDragging(false);

    if (isLocked) return;

    const file = event.dataTransfer.files?.[0];

    if (!file) return;

    const input = audioInputRef.current;

    if (!input) return;

    const transfer = new DataTransfer();

    transfer.items.add(file);
    input.files = transfer.files;

    handleAudioSelect({
      target: input,
    } as ChangeEvent<HTMLInputElement>);
  };

  // ==================================================
  // REMOVE / CANCEL AUDIO SELECTION
  // ==================================================

  const handleRemoveAudio = () => {
    if (isLocked) return;

    if (audioUrl.startsWith("blob:")) {
      URL.revokeObjectURL(audioUrl);
    }

    setAudioFile(null);
    setServerFileName("");
    setAudioDuration("");

    if (audioInputRef.current) {
      audioInputRef.current.value = "";
    }

    // Restore the original saved audio.
    // The current backend does not support clearing FileName.
    if (audio?.FileName) {
      setExistingAudioFileName(audio.FileName);
      setAudioUrl("");
      // setPreviewReload((value) => value + 1);
    } else {
      setAudioUrl("");
      setExistingAudioFileName("");
    }
  };


  // ==================================================
  // SAVE AUDIO
  // ==================================================

  const handleSave = async (skipDuplicateCheck = false) => {
    if (!canEdit) {
      setError("ليس لديك صلاحية لتعديل هذا الصوت.");
      return;
    }

    if (!Number.isFinite(code)) {
      setError("كود الملف الصوتي غير صالح.");
      return;
    }

    setError("");

    // ==================================================
    // VALIDATION
    // ==================================================

    if (!date) {
      setError("من فضلك أدخل التاريخ.");
      return;
    }

    if (!productName.trim()) {
      setError("من فضلك أدخل اسم المنتج.");
      return;
    }

    if (
      !audioFile &&
      !serverFileName &&
      !existingAudioFileName
    ) {
      setError(
        "لا يوجد ملف صوتي حالي، من فضلك اختر ملف الصوت."
      );
      return;
    }

    if (isLiturgiesServices && !production2) {
      setError("يجب اختيار جهة الإنتاج");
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
    // CHECK DUPLICATES BEFORE UPDATING THE AUDIO
    // Event is optional. Send an empty eventName if none is selected.
    // Exclude the current audio because this is the edit screen.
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

        const duplicateResponse = await checkVideoDuplicates({
          productName: productName.trim(),
          eventName: selectedEventCode,
          isRepeated,
        }).unwrap();

        const productMatches = (
          duplicateResponse?.data?.productMatches ?? []
        ).filter((match) => Number(match.audioCode ?? match.videoCode) !== code);
        const eventMatches = (
          duplicateResponse?.data?.eventMatches ?? []
        ).filter((match) => Number(match.audioCode ?? match.videoCode) !== code);

        if (productMatches.length > 0 || eventMatches.length > 0) {
          setDuplicateMatches({ productMatches, eventMatches });
          setShowDuplicateModal(true);
          return;
        }
      } catch (duplicateError: unknown) {
        const message = getApiErrorMessage(
          duplicateError,
          "تعذر فحص تكرار اسم المنتج أو الحدث."
        );

        setError(message);
        toast.error(message);
        return;
      }
    }

    // ==================================================
    // FORM DATA
    // ==================================================

    const formData = new FormData();

    formData.append("date", date);
    // formData.append("title", title);
    formData.append("item", item);
    if (production1) formData.append("production1", production1);
    if (production2) formData.append("production2", production2);
    if (sector) formData.append("sector", sector);
    if (productType) formData.append("productType", productType);
    if (productName.trim()) { formData.append("productName", productName.trim()); }
    if (productSerial.trim()) { formData.append("productSerial", productSerial); }
    if (eventType) formData.append("eventType", eventType);
    if (eventName) formData.append("eventName", eventName);
    if (productionLine) { formData.append("productionLine", productionLine); }

    if (sermonName) formData.append("sermonName", sermonName);

    formData.append("speakerCodes", JSON.stringify(selectedSpeakerCode));
    formData.append("isRepeated", String(isRepeated));
    if (repeatType) formData.append("repeatType", repeatType);
    if (youtubeLink.trim()) { formData.append("youtubeLink", youtubeLink.trim()); }
    if (facebookLink.trim()) { formData.append("facebookLink", facebookLink.trim()); }
    if (instagramLink.trim()) { formData.append("instagramLink", instagramLink.trim()); }
    formData.append("soundCloudLink", soundcloudLink.trim());

    formData.append("channelName", channelName);
    formData.append("contentType", contentType);
    formData.append("content1", content1);
    formData.append("content2", content2);
    formData.append("content3", content3);
    formData.append("content4", content4);
    formData.append("content5", content5);
    formData.append("contentWriter", contentWriter.trim());
    formData.append("duration", audioDuration);
    formData.append("remarks", remarks);

    // ==================================================
    // AUDIO SOURCE
    // ==================================================

    if (audioFile) {
      formData.append("audioFile", audioFile);
    } else if (
      serverFileName &&
      serverFileName !== (audio?.FileName ?? "")
    ) {
      formData.append("serverFileName", serverFileName);
    }

  // ==================================================
  // UPLOAD PROGRESS SETUP
    // ==================================================

    const uploadId = `${code}-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}`;

    setUploadProgress(0);
    setUploadPhase(audioFile ? "uploading" : "processing");

    registerAudioUploadProgress(uploadId, {
      onProgress: (percentage) => {
        setUploadProgress(percentage);
      },

      onUploadComplete: () => {
        setUploadProgress(100);
        setUploadPhase("processing");
      },
    });

    // ==================================================
    // SEND UPDATE
    // ==================================================

    try {
      // Update existing event name if changed
      if (
        eventName &&
        eventNameText.trim() &&
        eventNameText.trim() !== originalEventNameText.trim()
      ) {
        await updateEvent({
          code: Number(eventName),
          DescA: eventNameText.trim(),
        }).unwrap();

        setOriginalEventNameText(eventNameText.trim());
      }

      // Admin update / regular update
      if (isAdmin) {
        await adminUpdateAudioWithProgress({
          code,
          formData,
          uploadId,
        }).unwrap();
      } else {
        await updateAudioWithProgress({
          code,
          formData,
          uploadId,
        }).unwrap();
      }

      setUploadProgress(100);
      setUploadPhase("completed");

      toast.success("تم تحديث الصوت بنجاح.");

      router.push("/audios");
    } catch (requestError: unknown) {
      console.error("Update audio error:", requestError);

      const message = getApiErrorMessage(
        requestError,
        "حدث خطأ أثناء تحديث الصوت."
      );

      toast.error(message);
    } finally {
      unregisterAudioUploadProgress(uploadId);
    }
  };

  // Continue saving after the user confirms the duplicate warning.
  // All other validation and update steps still run.
  const handleSaveAnyway = () => {
    setShowDuplicateModal(false);
    void handleSave(true);
  };


  // ==================================================
  // SUBMIT AUDIO
  // ==================================================

  const handleSubmit = async () => {
    if (!canEdit) {
      setError("ليس لديك صلاحية لأرشفة هذا الصوت.");
      return;
    }

    setError("");

    try {
      await submitAudio(code).unwrap();

      toast.success("تم أرشفة الصوت بنجاح.");

      router.push("/audios");
    } catch (requestError: unknown) {
      const message = getApiErrorMessage(
        requestError,
        "حدث خطأ أثناء أرشفة الصوت."
      );

      toast.error(message);
    }
  };

  // ==================================================
  // DELETE AUDIO
  // ==================================================

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeletingAudio, setIsDeletingAudio] = useState(false);

  const handleDelete = async () => {
    if (!canDelete) {
      setError("ليس لديك صلاحية لحذف هذا الصوت.");
      return;
    }

    setError("");
    setIsDeletingAudio(true);

    try {
      await deleteAudio(code).unwrap();

      toast.success("تم حذف الصوت بنجاح.");

      setShowDeleteModal(false);
      router.push("/audios");
    } catch (requestError: unknown) {
      const message = getApiErrorMessage(
        requestError,
        "حدث خطأ أثناء حذف الصوت."
      );

      toast.error(message);
    } finally {
      setIsDeletingAudio(false);
    }
  };

  // ==================================================
  // DOWNLOAD AUDIO
  // ==================================================
  const handleDownloadAudio = async () => {
    if (!code || !Number.isFinite(code)) return;

    try {
      const token = localStorage.getItem("userToken");

      if (!token) {
        toast.error("يرجى تسجيل الدخول أولاً");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/audios/${code}/download`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "true",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Download failed: ${response.status}`);
      }

      const blob = await response.blob();

      const fileName =
        existingAudioFileName ||
        serverFileName ||
        `audio-${code}`;

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      toast.success("تم تحميل الصوت بنجاح");
    } catch (error) {
      console.error("Audio download error:", error);
      toast.error("خطأ في تحميل الملف");
    }
  };


    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newValue, setNewValue] = useState("");
    const [addType, setAddType] = useState<"item" | "production1" | "production2" | "sector" | "productType" | "eventType" | "productionLine" | "productSerial" | "speaker" | "sermon" | "channel" | null>(null);
  
  
    const handleAddItem = async () => {
      if (!newValue.trim() || !addType) return;
  
      try {
        switch (addType) {
          case "item":
            await addItem({ DescA: newValue.trim() }).unwrap();
            await refetchItems();
            break;
  
          case "production1":
            await addProductEntityOne({ DescA: newValue.trim() }).unwrap();
            await refetchProductEntitiesOne();
            break;
  
          case "production2":
            await addProductEntityTwo({ DescA: newValue.trim() }).unwrap();
            await refetchProductEntitiesTwo();
            break;
  
          case "sector":
            await addSector({ DescA: newValue.trim() }).unwrap();
            await refetchSectors();
            break;

          case "productType":
            await addItemType({ DescA: newValue.trim() }).unwrap();
            await refetchItemsType();
            break;
  
          case "eventType":
            await addEventType({ DescA: newValue.trim() }).unwrap();
            await refetchEventTypes();
            break;
  
          case "productionLine":
            await addProdLine({ DescA: newValue.trim() }).unwrap();
            await refetchProductionLines();
            break;
  
          case "productSerial":
            await addItemSer({ DescA: newValue.trim() }).unwrap();
            await refetchItemsSer();
          break;
  
          case "speaker": {
            const result = await addSpeaker({ DescA: newValue.trim() }).unwrap();

            await refetchSpeakers();

            const newCode = result?.Code ?? result?.data?.Code;

            if (newCode != null) {
              const code = Number(newCode);

              if (Number.isInteger(code) && code > 0) {
                setSelectedSpeakerCode((prev) =>
                  prev.includes(code)
                    ? prev
                    : prev.length < 2
                      ? [...prev, code]
                      : prev
                );
              }
            }

            break;
          }

          case "sermon":
            await addSermon({ DescA: newValue.trim() }).unwrap();
            await refetchSermons();
          break;
  
          case "channel":
            await addChannel({ DescA: newValue.trim() }).unwrap();
            await refetchChannels();
            break;
        }
  
        toast.success("تمت الإضافة بنجاح");
        closeAddModal();
  
      } catch (error: unknown) {
        toast.error(getErrorMessage(error, "حدث خطأ أثناء الإضافة"));
      }
    };
  
  
    const openAddModal = (type: NonNullable<typeof addType>) => {
      setAddType(type);
      setNewValue("");
      setIsAddModalOpen(true);
    };
  
    const closeAddModal = () => {
      setIsAddModalOpen(false);
      setNewValue("");
      setAddType(null);
    };
  
    const getAddModalTitle = () => {
      switch (addType) {
        case "item": return "إضافة صنف";
        case "production1": return "إضافة جهة إنتاج 1";
        case "production2": return "إضافة جهة إنتاج 2";
        case "sector": return "إضافة قطاع";
        case "productType": return "إضافة نوع منتج";
        case "eventType": return "إضافة نوع حدث";
        case "productionLine": return "إضافة خط إنتاج";
        case "productSerial": return "إضافة تسلسل منتج";
        case "speaker": return "إضافة متكلم";
        case "sermon": return "إضافة غظه";
        case "channel": return "إضافة قناة";
        default: return "إضافة عنصر";
      }
    };

  return {
    // Refs
    audioInputRef,
    dateInputRef,

    // Router
    router,
    code,
    pathname,

    // Audio
    audioFile,
    setAudioFile,
    audioUrl,
    setAudioUrl,
    audioDuration,
    setAudioDuration,
    isAudioDragging,
    setIsAudioDragging,
    existingAudioFileName,
    setExistingAudioFileName,
    handleDownloadAudio,
    // isDownloading,

    // Server audio browser
    serverFileName,
    setServerFileName,
    serverAudios,
    serverSearch,
    setServerSearch,
    serverPage,
    serverTotalPages,
    serverTotal,
    serverAudiosError,
    isLoadingServerAudios,
    showServerBrowser,
    setShowServerBrowser,
    loadServerAudios,
    openServerBrowser,
    closeServerBrowser,
    handleServerSearch,
    handleServerPageChange,
    handleServerAudioSelect,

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

    // Audio information
    title,
    setTitle,
    date,
    setDate,

    // Production
    production1,
    setProduction1,
    production2,
    setProduction2,
    productionLine,
    setProductionLine,
    isLiturgiesServices,
    isRadio,

    // Sector / Translation
    sector,
    setSector,

    // Authentication
    user,
    authLoading,
    isAuthenticated,
    isAdmin,
    // isViewer,
    currentUserId,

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
    speakers,
    speakersIsLoading,
    events,
    eventsIsLoading,
    eventsIsFetching,
    refetchEvents,
    items,
    itemsIsLoading,
    itemsSer,
    itemsSerIsLoading,
    channels,
    channelsIsLoading,
    contentTypes,
    contentTypesIsLoading,
    sermons,
    sermonsIsLoading,

    // Audio API
    audioResponse,
    audio,
    AudioLines: audio,
    isAudioLoading,
    isAudioError,
    audioError,
    updateAudio,
    isSaving: isSaving || isSavingUpdate,
    adminUpdateAudio,
    submitAudio,
    isSubmitting,
    deleteAudio,
    isDeleting,
    addEvent,
    isAddingEvent,
    updateEvent,
    isUpdatingEvent,

    // Permissions
    isSubmitted,
    isOwner,
    canEdit,
    canDelete,
    isLocked,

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

    // Event
    eventType,
    setEventType,
    eventName,
    setEventName,
    eventNameText,
    setEventNameText,
    originalEventNameText,
    setOriginalEventNameText,
    eventTextInitializedForCode,
    setEventTextInitializedForCode,
    showEventSuggestions,
    setShowEventSuggestions,
    filteredEvents,

    // Sermon / Speaker / Channel
    sermonName,
    setSermonName,
    // speakerName,
    // setSpeakerName,

    selectedSpeakerCode,
    setSelectedSpeakerCode,
    remarks,
    setRemarks,

    channelName,
    setChannelName,

    // Repeated
    isRepeated,
    setIsRepeated,
    repeatType,
    setRepeatType,

    // Duplicate check
    showDuplicateModal,
    duplicateMatches,
    isCheckingDuplicates,
    closeDuplicateModal,
    handleSaveAnyway,

    // Error
    error,
    setError,

    // Layout
    formLayout,
    setFormLayout,
    changeFormLayout,

    // Unsaved changes
    hasUnsavedChanges,
    showUnsavedModal,
    setShowUnsavedModal,
    pendingNavigation,
    setPendingNavigation,
    confirmNavigation,
    cancelNavigation,

    // Handlers
    openDatePicker,
    handleAudioSelect,
    handleAudioDrop,
    handleRemoveAudio,
    handleSave,
    handleSubmit,

    // Delete modal
    showDeleteModal,
    setShowDeleteModal,
    isDeletingAudio,
    handleDelete,

    uploadProgress,
    uploadPhase,
    isSavingUpdate,

    openAddModal,
    isAddModalOpen,
    handleAddItem,
    getAddModalTitle,
    newValue,
    setNewValue,
    closeAddModal,

    motivationalPhrase,
    isPhraseLoading,
    phraseError,

  };
}