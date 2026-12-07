
// import { createApi } from "@reduxjs/toolkit/query/react";
// import { baseQueryWithAuthHandling } from "./baseQuery";

// // =========================================================
// // Types
// // =========================================================

// export interface CenterVisionObjective {
//   Id: number;
//   CenterVisionId: number;
//   Title: string;
//   Description: string | null;
//   SortOrder: number;
//   CreatedAt: string;
//   UpdatedAt: string;
// }

// export interface CenterVisionValue {
//   Id: number;
//   CenterVisionId: number;
//   Title: string;
//   Description: string | null;
//   SortOrder: number;
//   CreatedAt: string;
//   UpdatedAt: string;
// }

// export interface CenterVision {
//   Id: number;
//   Vision: string | null;
//   Mission: string | null;
//   IsPublished: boolean;
//   CreatedAt: string;
//   UpdatedAt: string;
//   Objectives: CenterVisionObjective[];
//   Values: CenterVisionValue[];
// }

// // =========================================================
// // Request Types
// // =========================================================

// export interface CenterVisionObjectiveInput {
//   title: string;
//   description?: string | null;
//   sortOrder?: number;
// }

// export interface CenterVisionValueInput {
//   title: string;
//   description?: string | null;
//   sortOrder?: number;
// }

// export interface SaveCenterVisionRequest {
//   vision?: string | null;
//   mission?: string | null;
//   isPublished?: boolean;
//   objectives?: CenterVisionObjectiveInput[];
//   values?: CenterVisionValueInput[];
// }

// // =========================================================
// // Response Types
// // =========================================================

// export interface CenterVisionResponse {
//   success: boolean;
//   data: CenterVision | null;
// }

// export interface SaveCenterVisionResponse {
//   success: boolean;
//   message: string;
//   data: CenterVision;
// }

// // =========================================================
// // API
// // =========================================================

// export const centerVisionApi = createApi({
//   reducerPath: "centerVisionApi",

//   baseQuery: baseQueryWithAuthHandling,

//   tagTypes: ["CenterVision"],

//   endpoints: (builder) => ({
//     // -----------------------------------------------------
//     // Get published Center Vision
//     // Admin / Employee / Viewer
//     // -----------------------------------------------------
//     getCenterVision: builder.query<
//       CenterVisionResponse,
//       void
//     >({
//       query: () => ({
//         url: "/api/center-vision",
//         method: "GET",
//       }),

//       providesTags: ["CenterVision"],
//     }),

//     // -----------------------------------------------------
//     // Get Center Vision for Admin
//     // Includes unpublished content
//     // -----------------------------------------------------
//     getCenterVisionForAdmin: builder.query<
//       CenterVisionResponse,
//       void
//     >({
//       query: () => ({
//         url: "/api/center-vision/admin",
//         method: "GET",
//       }),

//       providesTags: ["CenterVision"],
//     }),

//     // -----------------------------------------------------
//     // Create / Update Center Vision
//     // Admin only
//     // -----------------------------------------------------
//     saveCenterVision: builder.mutation<
//       SaveCenterVisionResponse,
//       SaveCenterVisionRequest
//     >({
//       query: (data) => ({
//         url: "/api/center-vision",
//         method: "PUT",
//         body: data,
//       }),

//       invalidatesTags: ["CenterVision"],
//     }),
//   }),
// });

// // =========================================================
// // Export Hooks
// // =========================================================

// export const {
//   useGetCenterVisionQuery,
//   useGetCenterVisionForAdminQuery,
//   useSaveCenterVisionMutation,
//   useLazyGetCenterVisionQuery,
//   useLazyGetCenterVisionForAdminQuery,
// } = centerVisionApi;




import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthHandling } from "./baseQuery";

export interface CenterVisionObjective {
  Id: number;
  CenterVisionId: number;
  Title: string;
  Description: string | null;
  SortOrder: number;
  CreatedAt: string;
  UpdatedAt: string;
}

export interface CenterVisionValue {
  Id: number;
  CenterVisionId: number;
  Title: string;
  Description: string | null;
  SortOrder: number;
  CreatedAt: string;
  UpdatedAt: string;
}

export interface CenterVision {
  Id: number;
  Vision: string | null;
  Mission: string | null;
  IsPublished: boolean;
  CreatedAt: string;
  UpdatedAt: string;
  Objectives: CenterVisionObjective[];
  Values: CenterVisionValue[];
}

export interface CenterVisionObjectiveInput {
  title: string;
  description?: string | null;
  sortOrder?: number;
}

export interface CenterVisionValueInput {
  title: string;
  description?: string | null;
  sortOrder?: number;
}

export interface SaveCenterVisionRequest {
  vision?: string | null;
  mission?: string | null;
  isPublished?: boolean;
  objectives?: CenterVisionObjectiveInput[];
  values?: CenterVisionValueInput[];
}

export interface CenterVisionResponse {
  success: boolean;
  data: CenterVision | null;
}

export interface CenterVisionListResponse {
  success: boolean;
  data: CenterVision[];
}

export interface SaveCenterVisionResponse {
  success: boolean;
  message: string;
  data: CenterVision;
}

export const centerVisionApi = createApi({
  reducerPath: "centerVisionApi",
  baseQuery: baseQueryWithAuthHandling,
  tagTypes: ["CenterVision"],

  endpoints: (builder) => ({
    // Public: latest published record
    getCenterVision: builder.query<CenterVisionResponse, void>({
      query: () => ({
        url: "/api/center-vision",
        method: "GET",
      }),
      providesTags: ["CenterVision"],
    }),

    // Admin: all records
    getCenterVisionForAdmin: builder.query<
      CenterVisionListResponse,
      void
    >({
      query: () => ({
        url: "/api/center-vision/admin",
        method: "GET",
      }),
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ Id }) => ({
                type: "CenterVision" as const,
                id: Id,
              })),
              { type: "CenterVision" as const, id: "LIST" },
            ]
          : [{ type: "CenterVision", id: "LIST" }],
    }),

    // Admin: one record
    getCenterVisionById: builder.query<
      CenterVisionResponse,
      number
    >({
      query: (id) => ({
        url: `/api/center-vision/admin/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [
        { type: "CenterVision", id },
      ],
    }),

    // Admin: create
    createCenterVision: builder.mutation<
      SaveCenterVisionResponse,
      SaveCenterVisionRequest
    >({
      query: (data) => ({
        url: "/api/center-vision",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [
        { type: "CenterVision", id: "LIST" },
        "CenterVision",
      ],
    }),

    // Admin: update by ID
    updateCenterVision: builder.mutation< SaveCenterVisionResponse, { id: number; data: SaveCenterVisionRequest } >({
      query: ({ id, data }) => ({
        url: `/api/center-vision/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "CenterVision", id },
        { type: "CenterVision", id: "LIST" },
        "CenterVision",
      ],
    }),

    // Admin: delete by ID
    deleteCenterVision: builder.mutation<
      { success: boolean; message: string },
      number
    >({
      query: (id) => ({
        url: `/api/center-vision/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "CenterVision", id },
        { type: "CenterVision", id: "LIST" },
        "CenterVision",
      ],
    }),
  }),
});

export const {
  useGetCenterVisionQuery,
  useGetCenterVisionForAdminQuery,
  useGetCenterVisionByIdQuery,
  useCreateCenterVisionMutation,
  useUpdateCenterVisionMutation,
  useLazyGetCenterVisionQuery,
  useLazyGetCenterVisionForAdminQuery,
  useDeleteCenterVisionMutation
} = centerVisionApi;
