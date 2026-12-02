/* eslint-disable @typescript-eslint/no-explicit-any */

import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthHandling } from "./baseQuery";

/* =========================================================
   TYPES
========================================================= */

interface UpdateAudioWithProgressArg {
  code: number;
  formData: FormData;
  uploadId: string;
}

interface CreateAudioWithProgressArg {
  formData: FormData;
  uploadId: string;
}

interface XhrUploadConfig {
  url: string;
  method: "POST" | "PATCH";
}

export interface AudioListParams {
  page?: number;
  limit?: number;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?:
    | "Code"
    | "ItemName"
    | "TDate"
    | "Item"
    | "Sector"
    | "ProdEntity1"
    | "RecordStatus";
  sortOrder?: "asc" | "desc";
  audioSearch?: string;
  itemSearch?: string;
  sectorSearch?: string;
  productionSearch?: string;
}

export interface ServerAudioFile {
  name: string;
  relativePath: string;
  size: number;
  modifiedAt: string;
}

export interface ServerAudiosParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface ServerAudiosResponse {
  success: boolean;
  data: {
    currentFolder: string;
    folders: Array<{
      name: string;
      relativePath: string;
    }>;
    audios: ServerAudioFile[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

export interface CreateServerAudioDraftPayload {
  serverRelativePath: string;
  [key: string]: string;
}

export interface AudioUploadProgressHandlers {
  onProgress: (percentage: number) => void;
  onUploadComplete: () => void;
}

type AudioUploadQueryResult =
  | { data: unknown }
  | {
      error:
        | { status: number; data: unknown }
        | { status: "FETCH_ERROR"; error: string };
    };

/* =========================================================
   UPLOAD PROGRESS LISTENERS
========================================================= */

const uploadProgressListeners = new Map<
  string,
  AudioUploadProgressHandlers
>();

export function registerAudioUploadProgress(
  uploadId: string,
  handlers: AudioUploadProgressHandlers
): void {
  uploadProgressListeners.set(uploadId, handlers);
}

export function unregisterAudioUploadProgress(
  uploadId: string
): void {
  uploadProgressListeners.delete(uploadId);
}

/* =========================================================
   XHR AUDIO UPLOAD
========================================================= */

function xhrUploadAudio(
  formData: FormData,
  uploadId: string,
  config: XhrUploadConfig
): Promise<AudioUploadQueryResult> {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();

    const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

    if (!baseUrl) {
      resolve({
        error: {
          status: "FETCH_ERROR",
          error: "NEXT_PUBLIC_API_URL is not configured",
        },
      });

      return;
    }

    xhr.open(config.method, `${baseUrl}${config.url}`);

    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("userToken")
        : null;

    if (token) {
      xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    }

    // UPLOAD PROGRESS
    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable) return;

      const percentage = Math.min(
        100,
        Math.round((event.loaded / event.total) * 100)
      );

      uploadProgressListeners
        .get(uploadId)
        ?.onProgress(percentage);
    };

    // UPLOAD COMPLETED
    xhr.upload.onload = () => {
      uploadProgressListeners
        .get(uploadId)
        ?.onProgress(100);

      uploadProgressListeners
        .get(uploadId)
        ?.onUploadComplete();
    };

    // SERVER RESPONSE
    xhr.onload = () => {
      let response: unknown;

      try {
        response = JSON.parse(xhr.responseText);
      } catch {
        response = xhr.responseText;
      }

      if (xhr.status >= 200 && xhr.status < 300) {
        resolve({ data: response });
      } else {
        resolve({
          error: {
            status: xhr.status,
            data: response,
          },
        });
      }
    };

    // NETWORK ERROR
    xhr.onerror = () => {
      resolve({
        error: {
          status: "FETCH_ERROR",
          error: "Network error during audio upload",
        },
      });
    };

    // UPLOAD CANCELLED
    xhr.onabort = () => {
      resolve({
        error: {
          status: "FETCH_ERROR",
          error: "Audio upload was cancelled",
        },
      });
    };

    xhr.send(formData);
  });
}

/* =========================================================
   AUDIOS API
========================================================= */

export const audiosApi = createApi({
  reducerPath: "audiosApi",

  baseQuery: baseQueryWithAuthHandling,

  tagTypes: ["Audios"],

  endpoints: (builder) => ({

    /* =====================================================
       CREATE AUDIO
    ===================================================== */

    createAudio: builder.mutation<any, FormData>({
      query: (formData) => ({
        url: "/api/audios/draft",
        method: "POST",
        body: formData,
      }),

      invalidatesTags: ["Audios"],
    }),

    /* =====================================================
       CREATE AUDIO WITH UPLOAD PROGRESS
    ===================================================== */

    createAudioWithProgress: builder.mutation<
      any,
      CreateAudioWithProgressArg
    >({
      queryFn: async ({ formData, uploadId }) =>
        xhrUploadAudio(formData, uploadId, {
          url: "/api/audios/draft",
          method: "POST",
        }),

      invalidatesTags: ["Audios"],
    }),

    /* =====================================================
       UPDATE AUDIO WITH UPLOAD PROGRESS
    ===================================================== */

    updateAudioWithProgress: builder.mutation<
      any,
      UpdateAudioWithProgressArg
    >({
      queryFn: async ({ code, formData, uploadId }) =>
        xhrUploadAudio(formData, uploadId, {
          url: `/api/audios/${code}/draft`,
          method: "PATCH",
        }),

      invalidatesTags: (_result, _error, { code }) => [
        "Audios",
        { type: "Audios", id: code },
      ],
    }),

    /* =====================================================
       ADMIN UPDATE AUDIO WITH UPLOAD PROGRESS
    ===================================================== */

    adminUpdateAudioWithProgress: builder.mutation<
      any,
      UpdateAudioWithProgressArg
    >({
      queryFn: async ({ code, formData, uploadId }) =>
        xhrUploadAudio(formData, uploadId, {
          url: `/api/audios/${code}/admin`,
          method: "PATCH",
        }),

      invalidatesTags: (_result, _error, { code }) => [
        "Audios",
        { type: "Audios", id: code },
      ],
    }),

    /* =====================================================
       GET SERVER AUDIO FILES
    ===================================================== */

    getServerAudioFiles: builder.query<
      ServerAudiosResponse,
      ServerAudiosParams
    >({
      query: ({
        page = 1,
        limit = 30,
        search = "",
      }) => ({
        url: "/api/audios/server-files",
        method: "GET",
        params: {
          page,
          limit,
          search,
        },
      }),
    }),

    /* =====================================================
       LAZY GET SERVER AUDIO FILES
       Available automatically through generated hook
    ===================================================== */

    /* =====================================================
       CREATE SERVER AUDIO DRAFT
    ===================================================== */

    createServerAudioDraft: builder.mutation<
      any,
      CreateServerAudioDraftPayload
    >({
      query: (body) => ({
        url: "/api/audios/server-draft",
        method: "POST",
        body,
      }),

      invalidatesTags: ["Audios"],
    }),

    /* =====================================================
       GET ALL AUDIOS
    ===================================================== */

    getAllAudios: builder.query<any, AudioListParams>({
      query: ({
        page = 1,
        limit = 20,
        search = "",
        dateFrom = "",
        dateTo = "",
        sortBy = "ItemName",
        sortOrder = "asc",
        audioSearch = "",
        itemSearch = "",
        sectorSearch = "",
        productionSearch = "",
      }) => ({
        url: "/api/audios",
        method: "GET",
        params: {
          page,
          limit,
          search,
          dateFrom,
          dateTo,
          sortBy,
          sortOrder,
          audioSearch,
          itemSearch,
          sectorSearch,
          productionSearch,
        },
      }),

      providesTags: ["Audios"],
    }),

    /* =====================================================
       GET MY AUDIOS
    ===================================================== */

    getMyAudios: builder.query<any, AudioListParams>({
      query: ({
        page = 1,
        limit = 20,
        search = "",
        dateFrom = "",
        dateTo = "",
        sortBy = "ItemName",
        sortOrder = "asc",
        audioSearch = "",
        itemSearch = "",
        sectorSearch = "",
        productionSearch = "",
      }) => ({
        url: "/api/audios/my",
        method: "GET",
        params: {
          page,
          limit,
          search,
          dateFrom,
          dateTo,
          sortBy,
          sortOrder,
          audioSearch,
          itemSearch,
          sectorSearch,
          productionSearch,
        },
      }),

      providesTags: ["Audios"],
    }),

    /* =====================================================
       GET AUDIO BY CODE
    ===================================================== */

    getAudioByCode: builder.query<any, number>({
      query: (code) => ({
        url: `/api/audios/${code}`,
        method: "GET",
      }),

      providesTags: (_result, _error, code) => [
        { type: "Audios", id: code },
      ],
    }),

    /* =====================================================
       UPDATE AUDIO
    ===================================================== */

    updateAudio: builder.mutation<
      any,
      { code: number; formData: FormData }
    >({
      query: ({ code, formData }) => ({
        url: `/api/audios/${code}/draft`,
        method: "PATCH",
        body: formData,
      }),

      invalidatesTags: (_result, _error, { code }) => [
        "Audios",
        { type: "Audios", id: code },
      ],
    }),

    /* =====================================================
       SUBMIT AUDIO
    ===================================================== */

    submitAudio: builder.mutation<any, number>({
      query: (code) => ({
        url: `/api/audios/${code}/submit`,
        method: "POST",
      }),

      invalidatesTags: (_result, _error, code) => [
        "Audios",
        { type: "Audios", id: code },
      ],
    }),

    /* =====================================================
       DELETE AUDIO
    ===================================================== */

    deleteAudio: builder.mutation<any, number>({
      query: (code) => ({
        url: `/api/audios/${code}`,
        method: "DELETE",
      }),

      invalidatesTags: (_result, _error, code) => [
        "Audios",
        { type: "Audios", id: code },
      ],
    }),

    /* =====================================================
       ADMIN UPDATE AUDIO
    ===================================================== */

    adminUpdateAudio: builder.mutation<
      any,
      { code: number; formData: FormData }
    >({
      query: ({ code, formData }) => ({
        url: `/api/audios/${code}/admin`,
        method: "PATCH",
        body: formData,
      }),

      invalidatesTags: (_result, _error, { code }) => [
        "Audios",
        { type: "Audios", id: code },
      ],
    }),

    /* =====================================================
       DOWNLOAD AUDIO
    ===================================================== */

    downloadAudio: builder.mutation<Blob, number>({
      query: (code) => ({
        url: `/api/audios/${code}/download`,
        method: "GET",
        responseHandler: (response) => response.blob(),
      }),
    }),

  }),
});

/* =========================================================
   EXPORT HOOKS
========================================================= */

export const {
  useCreateAudioMutation,
  useCreateAudioWithProgressMutation,

  useUpdateAudioWithProgressMutation,
  useAdminUpdateAudioWithProgressMutation,

  useGetServerAudioFilesQuery,
  useLazyGetServerAudioFilesQuery,
  useCreateServerAudioDraftMutation,

  useGetAllAudiosQuery,
  useGetMyAudiosQuery,
  useGetAudioByCodeQuery,

  useUpdateAudioMutation,
  useSubmitAudioMutation,
  useDeleteAudioMutation,
  useAdminUpdateAudioMutation,
  useDownloadAudioMutation,

} = audiosApi;
