// import {
//   createApi,
//   fetchBaseQuery,
// } from "@reduxjs/toolkit/query/react";

// // =====================================================
// // TYPES
// // =====================================================

// export type UserRole = "ADMIN" | "EMPLOYEE" | "VIEWER";

// export type UserRoleFilter = "ALL" | UserRole;

// export type UserSortBy =
//   | "Code"
//   | "DescA"
//   | "UserName"
//   | "Email1"
//   | "MTel"
//   | "Title"
//   | "IsActive"
//   | "Role";

// export type UserSortOrder = "asc" | "desc";

// export interface CreateUserRequest {
//   DescA: string;
//   DescL?: string;
//   UserName: string;
//   Password: string;
//   Email1?: string;
//   MTel?: string;
//   Title?: string;
//   role: UserRole;
// }

// export interface CreatedUser {
//   Code: number;
//   Company_Code: number;
//   DescA: string | null;
//   DescL: string | null;
//   UserName: string | null;
//   Email1: string | null;
//   MTel: string | null;
//   Title: string | null;
//   IsAdmin: boolean | null;
//   IsViewer: boolean | null;
//   IsActive: boolean | null;
// }

// // =====================================================
// // GET USERS PARAMETERS
// // =====================================================

// export interface GetUsersParams {
//   search?: string;
//   role?: UserRoleFilter;
//   sortBy?: UserSortBy;
//   sortOrder?: UserSortOrder;
//   page?: number;
//   limit?: number;
// }

// // =====================================================
// // RESPONSES
// // =====================================================

// export interface UsersResponse {
//   success: boolean;
//   message: string;
//   data: CreatedUser[];
//   meta: {
//     totalCount: number;
//     activeCount: number;
//     inactiveCount: number;
//     currentPage: number;
//     pageSize: number;
//     totalPages: number;
//   };
// }

// export interface UserResponse {
//   success: boolean;
//   message: string;
//   data: CreatedUser;
// }

// export interface CreateUserResponse {
//   success: boolean;
//   message: string;
//   data: CreatedUser;
// }

// export interface DeleteUserResponse {
//   success: boolean;
//   message: string;
//   data: {
//     Code: number;
//     deleted: boolean;
//     IsActive: boolean;
//   };
// }

// export interface UpdateUserStatusRequest {
//   code: number;
//   isActive: boolean;
// }

// // =====================================================
// // API
// // =====================================================

// export const usersApi = createApi({
//   reducerPath: "usersApi",

//   baseQuery: fetchBaseQuery({
//     baseUrl: process.env.NEXT_PUBLIC_API_URL,

//     prepareHeaders: (headers) => {
//       if (typeof window !== "undefined") {
//         const token = localStorage.getItem("userToken");

//         if (token) {
//           headers.set("Authorization", `Bearer ${token}`);
//         }
//       }

//       headers.set("ngrok-skip-browser-warning", "true");

//       return headers;
//     },
//   }),

//   tagTypes: ["Users"],

//   endpoints: (builder) => ({
//     // ================================================
//     // CREATE USER
//     // ================================================

//     createUser: builder.mutation<
//       CreateUserResponse,
//       CreateUserRequest
//     >({
//       query: (body) => ({
//         url: "/api/users",
//         method: "POST",
//         body,
//       }),

//       invalidatesTags: [
//         { type: "Users", id: "LIST" },
//       ],
//     }),

//     // ================================================
//     // GET USERS
//     // SEARCH / FILTER / SORT / PAGINATION
//     // ================================================

//     getUsers: builder.query<
//       UsersResponse,
//       GetUsersParams
//     >({
//       query: ({
//         search = "",
//         role = "ALL",
//         sortBy = "Code",
//         sortOrder = "desc",
//         page = 1,
//         limit = 10,
//       } = {}) => ({
//         url: "/api/users",
//         method: "GET",
//         params: {
//           search: search || undefined,
//           role,
//           sortBy,
//           sortOrder,
//           page,
//           limit,
//         },
//       }),

//       providesTags: (result) =>
//         result
//           ? [
//               ...result.data.map((user) => ({
//                 type: "Users" as const,
//                 id: user.Code,
//               })),
//               { type: "Users" as const, id: "LIST" },
//             ]
//           : [
//               { type: "Users" as const, id: "LIST" },
//             ],
//     }),

//     // ================================================
//     // ACTIVATE / DEACTIVATE USER
//     // ================================================

//     updateUserStatus: builder.mutation<
//       UserResponse,
//       UpdateUserStatusRequest
//     >({
//       query: ({ code, isActive }) => ({
//         url: `/api/users/${code}/status`,
//         method: "PATCH",
//         body: { isActive },
//       }),

//       invalidatesTags: (_result, _error, { code }) => [
//         { type: "Users", id: code },
//         { type: "Users", id: "LIST" },
//       ],
//     }),

//     // ================================================
//     // DEACTIVATE USER (SOFT DELETE)
//     // ================================================

//     deleteUser: builder.mutation<
//       DeleteUserResponse,
//       number
//     >({
//       query: (code) => ({
//         url: `/api/users/${code}`,
//         method: "DELETE",
//       }),

//       invalidatesTags: (_result, _error, code) => [
//         { type: "Users", id: code },
//         { type: "Users", id: "LIST" },
//       ],
//     }),
//   }),
// });

// // =====================================================
// // HOOKS
// // =====================================================

// export const {
//   useCreateUserMutation,
//   useGetUsersQuery,
//   useUpdateUserStatusMutation,
//   useDeleteUserMutation,
// } = usersApi;





import {
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";

// =====================================================
// TYPES
// =====================================================

export type UserRole = "ADMIN" | "EMPLOYEE" | "VIEWER";

export type UserRoleFilter = "ALL" | UserRole;

export type UserSortBy =
  | "Code"
  | "DescA"
  | "UserName"
  | "Email1"
  | "MTel"
  | "Title"
  | "IsActive"
  | "Role";

export type UserSortOrder = "asc" | "desc";

// =====================================================
// CREATE USER REQUEST
// =====================================================

export interface CreateUserRequest {
  DescA: string;
  DescL?: string;
  UserName: string;
  Password: string;
  Email1?: string;
  MTel?: string;
  Title?: string;
  role: UserRole;
}

// =====================================================
// UPDATE USER REQUEST
// =====================================================

export interface UpdateUserRequest {
  code: number;
  DescA?: string;
  DescL?: string;
  UserName?: string;
  Password?: string;
  Email1?: string;
  MTel?: string;
  Title?: string;
  role?: UserRole;
}

// =====================================================
// USER
// =====================================================

export interface CreatedUser {
  Code: number;
  Company_Code: number;
  DescA: string | null;
  DescL: string | null;
  UserName: string | null;
  Email1: string | null;
  MTel: string | null;
  Title: string | null;
  IsAdmin: boolean | null;
  IsViewer: boolean | null;
  IsActive: boolean | null;
}

// =====================================================
// GET USERS PARAMETERS
// =====================================================

export interface GetUsersParams {
  search?: string;
  role?: UserRoleFilter;
  sortBy?: UserSortBy;
  sortOrder?: UserSortOrder;
  page?: number;
  limit?: number;
}

// =====================================================
// RESPONSES
// =====================================================

export interface UsersResponse {
  success: boolean;
  message: string;
  data: CreatedUser[];
  meta: {
    totalCount: number;
    activeCount: number;
    inactiveCount: number;
    currentPage: number;
    pageSize: number;
    totalPages: number;
  };
}

export interface UserResponse {
  success: boolean;
  message: string;
  data: CreatedUser;
}

export interface CreateUserResponse {
  success: boolean;
  message: string;
  data: CreatedUser;
}

export interface DeleteUserResponse {
  success: boolean;
  message: string;
  data: {
    Code: number;
    deleted: boolean;
    IsActive: boolean;
  };
}

// =====================================================
// STATUS REQUEST
// =====================================================

export interface UpdateUserStatusRequest {
  code: number;
  isActive: boolean;
}

// =====================================================
// API
// =====================================================

export const usersApi = createApi({
  reducerPath: "usersApi",

  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL,

    prepareHeaders: (headers) => {
      if (typeof window !== "undefined") {
        const token = localStorage.getItem("userToken");

        if (token) {
          headers.set("Authorization", `Bearer ${token}`);
        }
      }

      headers.set("ngrok-skip-browser-warning", "true");

      return headers;
    },
  }),

  tagTypes: ["Users"],

  endpoints: (builder) => ({

    // ================================================
    // CREATE USER
    // ================================================

    createUser: builder.mutation<
      CreateUserResponse,
      CreateUserRequest
    >({
      query: (body) => ({
        url: "/api/users",
        method: "POST",
        body,
      }),

      invalidatesTags: [
        { type: "Users", id: "LIST" },
      ],
    }),

    // ================================================
    // UPDATE USER
    // ================================================

    updateUser: builder.mutation<
      UserResponse,
      UpdateUserRequest
    >({
      query: ({ code, ...body }) => ({
        url: `/api/users/${code}`,
        method: "PUT",
        body,
      }),

      invalidatesTags: (_result, _error, { code }) => [
        { type: "Users", id: code },
        { type: "Users", id: "LIST" },
      ],
    }),

    // ================================================
    // GET USERS
    // SEARCH / FILTER / SORT / PAGINATION
    // ================================================

    getUsers: builder.query<
      UsersResponse,
      GetUsersParams
    >({
      query: ({
        search = "",
        role = "ALL",
        sortBy = "Code",
        sortOrder = "desc",
        page = 1,
        limit = 10,
      } = {}) => ({
        url: "/api/users",
        method: "GET",
        params: {
          search: search || undefined,
          role,
          sortBy,
          sortOrder,
          page,
          limit,
        },
      }),

      providesTags: (result) =>
        result
          ? [
              ...result.data.map((user) => ({
                type: "Users" as const,
                id: user.Code,
              })),
              { type: "Users" as const, id: "LIST" },
            ]
          : [
              { type: "Users" as const, id: "LIST" },
            ],
    }),

    // ================================================
    // ACTIVATE / DEACTIVATE USER
    // ================================================

    updateUserStatus: builder.mutation<
      UserResponse,
      UpdateUserStatusRequest
    >({
      query: ({ code, isActive }) => ({
        url: `/api/users/${code}/status`,
        method: "PATCH",
        body: { isActive },
      }),

      invalidatesTags: (_result, _error, { code }) => [
        { type: "Users", id: code },
        { type: "Users", id: "LIST" },
      ],
    }),

    // ================================================
    // DEACTIVATE USER (SOFT DELETE)
    // ================================================

    deleteUser: builder.mutation<
      DeleteUserResponse,
      number
    >({
      query: (code) => ({
        url: `/api/users/${code}`,
        method: "DELETE",
      }),

      invalidatesTags: (_result, _error, code) => [
        { type: "Users", id: code },
        { type: "Users", id: "LIST" },
      ],
    }),
  }),
});

// =====================================================
// HOOKS
// =====================================================

export const {
  useCreateUserMutation,
  useUpdateUserMutation,
  useGetUsersQuery,
  useUpdateUserStatusMutation,
  useDeleteUserMutation,
} = usersApi;
