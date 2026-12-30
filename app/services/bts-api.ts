// /* eslint-disable @typescript-eslint/no-explicit-any */

// import { createApi } from "@reduxjs/toolkit/query/react";
// import { baseQueryWithAuthHandling } from "./baseQuery";

// export interface BtsCamera {
//   Code: number;
//   DescA: string;
//   IsActive: boolean;
// }

// export interface BtsCameraSlotInput {
//   slotNumber: number;
//   cameraId: number | null;
// }

// export interface CreateBtsDraftPayload {
//   TDate: string;
//   ItemType_Code: number | null;
//   ItemName_Code: number | null;
//   ItemCoverage_Code: number | null;
//   Remarks: string | null;
//   cameraSlots: BtsCameraSlotInput[];
// }

// export interface BtsVideoFile {
//   Code: number;
//   fileName: string;
//   originalFileName: string;
//   fileSize: string | number | null;
//   durationSeconds: number | null;
//   mimeType: string | null;
//   displayOrder: number;
// }

// export interface BtsCameraSlot {
//   Code: number;
//   submissionId: number;
//   cameraId: number | null;
//   slotNumber: number;
//   camera: BtsCamera | null;
//   videos: BtsVideoFile[];
// }

// export interface BtsRecord {
//   Code: number;
//   TDate: string;
//   ItemType_Code: number | null;
//   ItemName_Code: number | null;
//   ItemCoverage: string;
//   Remarks: string | null;
//   RecordStatus: string;
//   cameras: BtsCameraSlot[];
// }

// interface ApiResponse<T> {
//   success: boolean;
//   data: T;
//   message?: string;
// }

// interface UploadBtsVideosPayload {
//   submissionCameraId: number;
//   files: File[];
// }

// export const btsApi = createApi({
//   reducerPath: "btsApi",
//   baseQuery: baseQueryWithAuthHandling,
//   tagTypes: ["BTS"],
//   endpoints: (builder) => ({


//     // --------------------------------------------------
//     // CREATE DRAFT
//     // POST /api/bts/draft
//     // --------------------------------------------------

//     createBtsDraft: builder.mutation<
//       ApiResponse<BtsRecord>,
//       CreateBtsDraftPayload
//     >({
//       query: (body) => ({
//         url: "/api/bts/draft",
//         method: "POST",
//         body,
//       }),
//       invalidatesTags: ["BTS"],
//     }),

//     // --------------------------------------------------
//     // UPLOAD MULTIPLE VIDEOS TO CAMERA SLOT
//     // POST /api/bts/camera-slots/:id/videos
//     // --------------------------------------------------

//     uploadBtsVideos: builder.mutation<
//       ApiResponse<{
//         submissionCameraId: number;
//         uploadedCount: number;
//         videos: BtsVideoFile[];
//       }>,
//       UploadBtsVideosPayload
//     >({
//       query: ({ submissionCameraId, files }) => {
//         const formData = new FormData();

//         files.forEach((file) => {
//           formData.append("videos", file, file.name);
//         });

//         return {
//           url: `/api/bts/camera-slots/${submissionCameraId}/videos`,
//           method: "POST",
//           body: formData,
//         };
//       },
//       invalidatesTags: ["BTS"],
//     }),

//     // --------------------------------------------------
//     // GET BTS DETAILS
//     // GET /api/bts/:code
//     // --------------------------------------------------

//     getBtsByCode: builder.query<ApiResponse<BtsRecord>, number>({
//       query: (code) => ({
//         url: `/api/bts/${code}`,
//         method: "GET",
//       }),
//       providesTags: (_result, _error, code) => [
//         { type: "BTS", id: code },
//       ],
//     }),

//     // --------------------------------------------------
//     // SUBMIT BTS
//     // PATCH /api/bts/:code/submit
//     // --------------------------------------------------

//     submitBts: builder.mutation<any, number>({
//       query: (code) => ({
//         url: `/api/bts/${code}/submit`,
//         method: "PATCH",
//       }),
//       invalidatesTags: ["BTS"],
//     }),

//     // --------------------------------------------------
//     // DELETE VIDEO
//     // DELETE /api/bts/videos/:videoCode
//     // --------------------------------------------------

//     deleteBtsVideo: builder.mutation<any, number>({
//       query: (videoCode) => ({
//         url: `/api/bts/videos/${videoCode}`,
//         method: "DELETE",
//       }),
//       invalidatesTags: ["BTS"],
//     }),
//   }),
// });

// export const {
//   // useGetBtsCamerasQuery,
//   useCreateBtsDraftMutation,
//   useUploadBtsVideosMutation,
//   useGetBtsByCodeQuery,
//   useSubmitBtsMutation,
//   useDeleteBtsVideoMutation,
// } = btsApi;



/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthHandling } from "./baseQuery";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

export interface BtsCamera {
  Code: number;
  DescA: string;
  IsActive: boolean;
}

export interface BtsCameraSlotInput {
  slotNumber: number;
  cameraId: number | null;
}

export interface UpdateBtsCameraSlotInput {
  Code?: number;
  slotNumber: number;
  cameraId: number | null;
}

export interface CreateBtsDraftPayload {
  TDate: string;
  ItemType_Code: number | null;
  ItemName_Code: number | null;
  ItemCoverage_Code: number | null;
  Remarks: string | null;
  cameraSlots: BtsCameraSlotInput[];
}

export interface UpdateBtsDraftPayload {
  TDate: string;
  ItemType_Code: number | null;
  ItemName_Code: number | null;
  ItemCoverage_Code: number | null;
  Remarks: string | null;
  cameraSlots: UpdateBtsCameraSlotInput[];
}

export interface BtsVideoFile {
  Code: number;
  fileName: string;
  originalFileName: string;
  fileSize: string | number | null;
  durationSeconds: number | null;
  mimeType: string | null;
  displayOrder: number;
}

export interface BtsCameraSlot {
  Code: number;
  submissionId: number;
  cameraId: number | null;
  slotNumber: number;
  camera: BtsCamera | null;
  videos: BtsVideoFile[];
}

export interface BtsRecord {
  Code: number;
  TDate: string;
  ItemType_Code: number | null;
  ItemName_Code: number | null;
  ItemCoverage_Code: number | null;

  Item_Type?: {
    Code: number;
    DescA: string;
  } | null;

  Item_Name?: {
    Code: number;
    ItemName?: string;
    DescA?: string;
  } | null;

  ItemCoverage?: {
    Code: number;
    DescA: string;
  } | null;

  Remarks: string | null;
  RecordStatus: "DRAFT" | "SUBMITTED" | string;
  cameras: BtsCameraSlot[];

  Employee?: {
    Code: number;
    DescA?: string;
  } | null;
}

export interface BtsPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface BtsListResponse {
  success: boolean;
  data: BtsRecord[];
  pagination: BtsPagination;
  message?: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export type BtsSortColumn =
  | "Code"
  | "TDate"
  | "ItemType_Code"
  | "ItemCoverage_Code"
  | "RecordStatus";

export interface BtsListParams {
  page?: number;
  limit?: number;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: BtsSortColumn;
  sortOrder?: "asc" | "desc";
  recordStatus?: "DRAFT" | "SUBMITTED";
  empCode?: number;
}

interface UploadBtsVideosPayload {
  submissionCameraId: number;
  files: File[];
}

// --------------------------------------------------
// API
// --------------------------------------------------

export const btsApi = createApi({
  reducerPath: "btsApi",
  baseQuery: baseQueryWithAuthHandling,

  tagTypes: ["BTS"],

  endpoints: (builder) => ({
    // ----------------------------------------------
    // LIST
    // ----------------------------------------------

    getAllBts: builder.query<BtsListResponse, BtsListParams>({
      query: (params) => ({
        url: "/api/bts/",
        params,
      }),

      providesTags: (result) => [
        { type: "BTS", id: "LIST" },
        ...(result?.data ?? []).map(({ Code }) => ({
          type: "BTS" as const,
          id: Code,
        })),
      ],
    }),

    getMyBts: builder.query<BtsListResponse, BtsListParams>({
      query: (params) => ({
        url: "/api/bts/my",
        params,
      }),

      providesTags: (result) => [
        { type: "BTS", id: "MY_LIST" },
        ...(result?.data ?? []).map(({ Code }) => ({
          type: "BTS" as const,
          id: Code,
        })),
      ],
    }),

    getSubmittedBts: builder.query<BtsListResponse, BtsListParams>({
      query: (params) => ({
        url: "/api/bts/submitted",
        params,
      }),

      providesTags: (result) => [
        { type: "BTS", id: "SUBMITTED_LIST" },
        ...(result?.data ?? []).map(({ Code }) => ({
          type: "BTS" as const,
          id: Code,
        })),
      ],
    }),

    // ----------------------------------------------
    // DETAILS
    // ----------------------------------------------

    getBtsByCode: builder.query<ApiResponse<BtsRecord>, number>({
      query: (code) => ({
        url: `/api/bts/${code}`,
        method: "GET",
      }),

      providesTags: (_result, _error, code) => [
        { type: "BTS", id: code },
      ],
    }),

    // ----------------------------------------------
    // CREATE
    // ----------------------------------------------

    createBtsDraft: builder.mutation<
      ApiResponse<BtsRecord>,
      CreateBtsDraftPayload
    >({
      query: (body) => ({
        url: "/api/bts/draft",
        method: "POST",
        body,
      }),

      invalidatesTags: [
        { type: "BTS", id: "LIST" },
        { type: "BTS", id: "MY_LIST" },
      ],
    }),

    // ----------------------------------------------
    // UPDATE DRAFT + CAMERA SLOTS
    // ----------------------------------------------

    updateBtsDraft: builder.mutation<
      ApiResponse<BtsRecord>,
      {
        code: number;
        body: UpdateBtsDraftPayload;
      }
    >({
      query: ({ code, body }) => ({
        url: `/api/bts/${code}/draft`,
        method: "PATCH",
        body,
      }),

      invalidatesTags: (_result, _error, { code }) => [
        { type: "BTS", id: code },
        { type: "BTS", id: "LIST" },
        { type: "BTS", id: "MY_LIST" },
        { type: "BTS", id: "SUBMITTED_LIST" },
      ],
    }),

    // ----------------------------------------------
    // UPLOAD VIDEOS
    // ----------------------------------------------

    uploadBtsVideos: builder.mutation<
      ApiResponse<{
        submissionCameraId: number;
        uploadedCount: number;
        videos: BtsVideoFile[];
      }>,
      UploadBtsVideosPayload
    >({
      query: ({ submissionCameraId, files }) => {
        const formData = new FormData();

        files.forEach((file) => {
          formData.append("videos", file, file.name);
        });

        return {
          url: `/api/bts/camera-slots/${submissionCameraId}/videos`,
          method: "POST",
          body: formData,
        };
      },

      invalidatesTags: ["BTS"],
    }),

    // ----------------------------------------------
    // DELETE VIDEO
    // ----------------------------------------------

    deleteBtsVideo: builder.mutation<any, number>({
      query: (videoCode) => ({
        url: `/api/bts/videos/${videoCode}`,
        method: "DELETE",
      }),

      invalidatesTags: ["BTS"],
    }),

    // ----------------------------------------------
    // SUBMIT
    // ----------------------------------------------

    submitBts: builder.mutation<any, number>({
      query: (code) => ({
        url: `/api/bts/${code}/submit`,
        method: "PATCH",
      }),

      invalidatesTags: (_result, _error, code) => [
        { type: "BTS", id: code },
        { type: "BTS", id: "LIST" },
        { type: "BTS", id: "MY_LIST" },
        { type: "BTS", id: "SUBMITTED_LIST" },
      ],
    }),

    // ----------------------------------------------
    // DELETE BTS RECORD
    // ----------------------------------------------

    deleteBts: builder.mutation<ApiResponse<{code: number; deletedVideos: number; message: string; }>, number >({
      query: (code) => ({
        url: `/api/bts/${code}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, code) => [
        { type: "BTS", id: code },
        { type: "BTS", id: "LIST" },
        { type: "BTS", id: "MY_LIST" },
        { type: "BTS", id: "SUBMITTED_LIST" },
      ],
    }),

  }),
});

// --------------------------------------------------
// EXPORT HOOKS
// --------------------------------------------------

export const {
  useGetAllBtsQuery,
  useGetMyBtsQuery,
  useGetSubmittedBtsQuery,
  useGetBtsByCodeQuery,
  useCreateBtsDraftMutation,
  useUpdateBtsDraftMutation,
  useUploadBtsVideosMutation,
  useDeleteBtsVideoMutation,
  useSubmitBtsMutation,
  useDeleteBtsMutation,
  
} = btsApi;