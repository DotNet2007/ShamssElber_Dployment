
// import { createApi } from "@reduxjs/toolkit/query/react";
// import { baseQueryWithAuthHandling } from "./baseQuery";

// // =========================================================
// // Types
// // =========================================================

// export interface MotivationalPhrase {
//   Id: number;
//   Phrase: string;
// }

// export interface RandomMotivationalPhraseResponse {
//   success: boolean;
//   message: string;
//   data: MotivationalPhrase | null;
// }

// // =========================================================
// // Motivational Phrases API
// // =========================================================

// export const motivationalPhrasesApi = createApi({
//   reducerPath: "motivationalPhrasesApi",
//   baseQuery: baseQueryWithAuthHandling,
//   tagTypes: ["MotivationalPhrases"],

//   endpoints: (builder) => ({

//     // =====================================================
//     // Get One Random Motivational Phrase
//     // GET /api/motivational-phrases/random
//     // =====================================================

//     getRandomMotivationalPhrase: builder.query< RandomMotivationalPhraseResponse, void >({
//       query: () => ({
//         url: "/api/motivational-phrases/random",
//         method: "GET",
//       }),
//       providesTags: ["MotivationalPhrases"],
//     }),

//   }),
// });

// // =========================================================
// // Hooks
// // =========================================================

// export const {
//   useGetRandomMotivationalPhraseQuery,
//   useLazyGetRandomMotivationalPhraseQuery,
// } = motivationalPhrasesApi;




import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthHandling } from "./baseQuery";

export type MotivationalPhraseRole = "admin" | "employee" | "viewer";

export interface MotivationalPhrase {
  Id: number;
  Phrase: string;
  TargetRole: MotivationalPhraseRole;
  IsActive: boolean;
  CreatedAt: string;
  UpdatedAt: string;
}

export interface MotivationalPhraseInput {
  Phrase: string;
  TargetRole: MotivationalPhraseRole;
  IsActive: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface RandomMotivationalPhraseResponse {
  success: boolean;
  message: string;
  data: Pick<MotivationalPhrase, "Id" | "Phrase"> | null;
}

export type MotivationalPhraseSortBy = "date" | "phrase";
export type MotivationalPhraseSortOrder = "asc" | "desc";

export interface GetMotivationalPhrasesParams {
  page?: number;
  pageSize?: number;
  targetRole?: MotivationalPhraseRole | "all";
  search?: string;
  sortBy?: MotivationalPhraseSortBy;
  sortOrder?: MotivationalPhraseSortOrder;
}

export interface MotivationalPhrasesPagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface GetMotivationalPhrasesResponse {
  success: boolean;
  data: MotivationalPhrase[];
  pagination: MotivationalPhrasesPagination;
}

export const motivationalPhrasesApi = createApi({
  reducerPath: "motivationalPhrasesApi",
  baseQuery: baseQueryWithAuthHandling,
  tagTypes: ["MotivationalPhrases"],

  endpoints: (builder) => ({
    getRandomMotivationalPhrase: builder.query<
      RandomMotivationalPhraseResponse,
      void
    >({
      query: () => ({
        url: "/api/motivational-phrases/random",
        method: "GET",
      }),
      providesTags: ["MotivationalPhrases"],
    }),

    getMotivationalPhrasesForAdmin: builder.query<
      GetMotivationalPhrasesResponse,
      GetMotivationalPhrasesParams
    >({
      query: ({
        page = 1,
        pageSize = 20,
        targetRole = "all",
        search = "",
        sortBy = "date",
        sortOrder = "desc",
      }) => ({
        url: "/api/motivational-phrases/admin",
        method: "GET",
        params: {
          page,
          pageSize,
          targetRole,
          search,
          sortBy,
          sortOrder,
        },
      }),
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ Id }) => ({
                type: "MotivationalPhrases" as const,
                id: Id,
              })),
              { type: "MotivationalPhrases" as const, id: "LIST" },
            ]
          : [{ type: "MotivationalPhrases" as const, id: "LIST" }],
    }),

    getMotivationalPhraseById: builder.query<
      ApiResponse<MotivationalPhrase>,
      number
    >({
      query: (id) => ({
        url: `/api/motivational-phrases/admin/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [
        { type: "MotivationalPhrases", id },
      ],
    }),

    createMotivationalPhrase: builder.mutation<
      ApiResponse<MotivationalPhrase>,
      MotivationalPhraseInput
    >({
      query: (data) => ({
        url: "/api/motivational-phrases",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [
        { type: "MotivationalPhrases", id: "LIST" },
      ],
    }),

    updateMotivationalPhrase: builder.mutation<
      ApiResponse<MotivationalPhrase>,
      { id: number; data: MotivationalPhraseInput }
    >({
      query: ({ id, data }) => ({
        url: `/api/motivational-phrases/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "MotivationalPhrases", id },
        { type: "MotivationalPhrases", id: "LIST" },
      ],
    }),

    deleteMotivationalPhrase: builder.mutation<
      { success: boolean; message: string },
      number
    >({
      query: (id) => ({
        url: `/api/motivational-phrases/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "MotivationalPhrases", id },
        { type: "MotivationalPhrases", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetRandomMotivationalPhraseQuery,
  useLazyGetRandomMotivationalPhraseQuery,
  useGetMotivationalPhrasesForAdminQuery,
  useGetMotivationalPhraseByIdQuery,
  useCreateMotivationalPhraseMutation,
  useUpdateMotivationalPhraseMutation,
  useDeleteMotivationalPhraseMutation,
} = motivationalPhrasesApi;
