// /* eslint-disable @typescript-eslint/no-explicit-any */

// import { createApi } from "@reduxjs/toolkit/query/react";
// import { baseQueryWithAuthHandling } from "./baseQuery";

// /* =========================================================
//    TYPES
// ========================================================= */

// export type ImageSortColumn =
//   | "Code"
//   | "TDate"
//   | "ItemName"
//   | "DisplayedName"
//   | "FileName"
//   | "RecordStatus"
//   | "EventStatus"
//   | "Remarks"
//   | "Content5"
//   | "Emp_Code"
//   | "Company_Code"
//   | "Item_Code"
//   | "ProdEntity1_Code"
//   | "ProdEntity2_Code"
//   | "Sec_Code"
//   | "ItemType_Code"
//   | "EventType_Code"
//   | "ItemSer_Code"
//   | "ProdLine_Code"
//   | "ContentType_Code"
//   | "Event_Code"
//   | "Item"
//   | "ItemType"
//   | "EventType"
//   | "Sector"
//   | "ProdEntity1"
//   | "ProdEntity2"
//   | "Event"
//   | "ItemSerialization"
//   | "ProdLine"
//   | "ContentType"
//   | "Employee";

// interface UpdateImageWithProgressArg {
//   code: number;
//   formData: FormData;
//   uploadId: string;
// }

// interface CreateImageWithProgressArg {
//   formData: FormData;
//   uploadId: string;
// }

// interface XhrUploadConfig {
//   url: string;
//   method: "POST" | "PATCH";
// }

// export interface ImageListParams {
//   page?: number;
//   limit?: number;
//   search?: string;
//   recordStatus?: string;
//   imageSearch?: string;
//   productionSearch?: string;
//   dateFrom?: string;
//   dateTo?: string;
//   sortBy?: ImageSortColumn;
//   sortOrder?: "asc" | "desc";

//   // Column-specific server-side search
//   productNameSearch?: string;
//   displayedNameSearch?: string;
//   itemSearch?: string;
//   itemTypeSearch?: string;
//   sectorSearch?: string;
//   eventSearch?: string;
//   eventTypeSearch?: string;
//   production1Search?: string;
//   production2Search?: string;
//   productionLineSearch?: string;
//   contentTypeSearch?: string;
//   remarksSearch?: string;
//   itemSerialSearch?: string;
//   employeeSearch?: string;
//   dateSearch?: string;
//   content5Search?: string;

//   // Optional filters supported by the controller
//   empCode?: number;
//   itemCode?: number;
//   production1Code?: number;
//   production2Code?: number;
//   sectorCode?: number;
//   productTypeCode?: number;
//   eventTypeCode?: number;
//   productionLineCode?: number;
//   contentTypeCode?: number;
//   eventCode?: number;
//   itemSerialCode?: number;
// }

// export interface ServerImageFile {
//   name: string;
//   relativePath: string;
//   size: number;
//   modifiedAt: string;
// }

// export interface ServerImagesParams {
//   folder?: string;
//   page?: number;
//   limit?: number;
//   search?: string;
// }

// export interface ServerImagesResponse {
//   success: boolean;
//   data: {
//     currentFolder: string;
//     folders: Array<{
//       name: string;
//       path: string;
//     }>;
//     images: ServerImageFile[];
//     pagination: {
//       page: number;
//       limit: number;
//       total: number;
//       totalPages: number;
//     };
//   };
// }

// export interface CreateServerImageDraftPayload {
//   serverRelativePath?: string;
//   serverFileName?: string;
//   [key: string]: string | undefined;
// }

// export interface CheckImageDuplicatesPayload {
//   productName: string;
//   eventCode?: number | string | null;
//   imageCode?: number;
// }

// export interface CheckImageDuplicatesResponse {
//   success: boolean;
//   data: any;
//   message?: string;
// }

// export interface ImageUploadProgressHandlers {
//   onProgress: (percentage: number) => void;
//   onUploadComplete: () => void;
// }

// type ImageUploadQueryResult =
//   | { data: unknown }
//   | {
//       error:
//         | { status: number; data: unknown }
//         | { status: "FETCH_ERROR"; error: string };
//     };

// /* =========================================================
//    UPLOAD PROGRESS LISTENERS
// ========================================================= */

// const uploadProgressListeners = new Map<string, ImageUploadProgressHandlers>();

// export function registerImageUploadProgress(
//   uploadId: string,
//   handlers: ImageUploadProgressHandlers
// ): void {
//   uploadProgressListeners.set(uploadId, handlers);
// }

// export function unregisterImageUploadProgress(uploadId: string): void {
//   uploadProgressListeners.delete(uploadId);
// }

// /* =========================================================
//    XHR IMAGE UPLOAD
// ========================================================= */

// function xhrUploadImage(
//   formData: FormData,
//   uploadId: string,
//   config: XhrUploadConfig
// ): Promise<ImageUploadQueryResult> {
//   return new Promise((resolve) => {
//     const xhr = new XMLHttpRequest();
//     const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

//     if (!baseUrl) {
//       resolve({
//         error: {
//           status: "FETCH_ERROR",
//           error: "NEXT_PUBLIC_API_URL is not configured",
//         },
//       });
//       return;
//     }

//     xhr.open(config.method, `${baseUrl}${config.url}`);

//     const token =
//       typeof window !== "undefined" ? localStorage.getItem("userToken") : null;

//     if (token) {
//       xhr.setRequestHeader("Authorization", `Bearer ${token}`);
//     }

//     xhr.upload.onprogress = (event) => {
//       if (!event.lengthComputable) return;

//       const percentage = Math.min(
//         100,
//         Math.round((event.loaded / event.total) * 100)
//       );

//       uploadProgressListeners.get(uploadId)?.onProgress(percentage);
//     };

//     xhr.upload.onload = () => {
//       uploadProgressListeners.get(uploadId)?.onProgress(100);
//       uploadProgressListeners.get(uploadId)?.onUploadComplete();
//     };

//     xhr.onload = () => {
//       let response: unknown;

//       try {
//         response = JSON.parse(xhr.responseText);
//       } catch {
//         response = xhr.responseText;
//       }

//       if (xhr.status >= 200 && xhr.status < 300) {
//         resolve({ data: response });
//       } else {
//         resolve({
//           error: {
//             status: xhr.status,
//             data: response,
//           },
//         });
//       }
//     };

//     xhr.onerror = () => {
//       resolve({
//         error: {
//           status: "FETCH_ERROR",
//           error: "Network error during image upload",
//         },
//       });
//     };

//     xhr.onabort = () => {
//       resolve({
//         error: {
//           status: "FETCH_ERROR",
//           error: "Image upload was cancelled",
//         },
//       });
//     };

//     xhr.send(formData);
//   });
// }

// /* =========================================================
//    NON-REDUX IMAGE BLOB HELPERS
//    Blob values must stay outside Redux / RTK Query cache.
// ========================================================= */

// function getImageAuthHeaders(): HeadersInit {
//   const token =
//     typeof window !== "undefined" ? localStorage.getItem("userToken") : null;

//   return {
//     ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     // Required when the API is exposed through an ngrok tunnel.
//     "ngrok-skip-browser-warning": "true",
//   };
// }

// function getImagesApiBaseUrl(): string {
//   const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

//   if (!baseUrl) {
//     throw new Error("NEXT_PUBLIC_API_URL is not configured");
//   }

//   return baseUrl;
// }

// /** Fetches a server-folder image without putting its Blob in Redux. */
// export async function fetchServerImagePreview(
//   relativePath: string,
//   signal?: AbortSignal
// ): Promise<Blob> {
//   const params = new URLSearchParams({ path: relativePath });
//   const response = await fetch(
//     `${getImagesApiBaseUrl()}/api/images/server-files/stream?${params.toString()}`,
//     { headers: getImageAuthHeaders(), signal }
//   );

//   if (!response.ok) {
//     const responseText = await response.text().catch(() => "");
//     throw new Error(
//       `Failed to load server image preview (${response.status}): ${responseText.slice(0, 250)}`
//     );
//   }

//   const contentType = response.headers.get("content-type") || "";
//   if (!contentType.startsWith("image/")) {
//     const responseText = await response.text().catch(() => "");
//     throw new Error(
//       `Server preview did not return an image. Content-Type: ${contentType || "unknown"}. ${responseText.slice(0, 250)}`
//     );
//   }

//   return response.blob();
// }

// /** Fetches a saved image without putting its Blob in Redux. */
// export async function fetchImageDownload(
//   code: number,
//   signal?: AbortSignal
// ): Promise<Blob> {
//   const response = await fetch(
//     `${getImagesApiBaseUrl()}/api/images/${code}/download`,
//     { headers: getImageAuthHeaders(), signal }
//   );

//   if (!response.ok) {
//     const responseText = await response.text().catch(() => "");
//     throw new Error(
//       `Failed to download image (${response.status}): ${responseText.slice(0, 250)}`
//     );
//   }

//   const contentType = response.headers.get("content-type") || "";
//   if (!contentType.startsWith("image/")) {
//     const responseText = await response.text().catch(() => "");
//     throw new Error(
//       `Image endpoint did not return an image. Content-Type: ${contentType || "unknown"}. ${responseText.slice(0, 250)}`
//     );
//   }

//   return response.blob();
// }

// /* =========================================================
//    IMAGES API
// ========================================================= */

// export const imagesApi = createApi({
//   reducerPath: "imagesApi",
//   baseQuery: baseQueryWithAuthHandling,
//   tagTypes: ["Images"],

//   endpoints: (builder) => ({
//     /* =====================================================
//        CHECK IMAGE DUPLICATES
//     ===================================================== */

//     checkImageDuplicates: builder.mutation<
//       CheckImageDuplicatesResponse,
//       CheckImageDuplicatesPayload
//     >({
//       query: (body) => ({
//         url: "/api/images/check-duplicates",
//         method: "POST",
//         body,
//       }),
//     }),

//     /* =====================================================
//        CREATE IMAGE
//     ===================================================== */

//     createImage: builder.mutation<any, FormData>({
//       query: (formData) => ({
//         url: "/api/images/draft",
//         method: "POST",
//         body: formData,
//       }),
//       invalidatesTags: ["Images"],
//     }),

//     /* =====================================================
//        CREATE IMAGE WITH UPLOAD PROGRESS
//     ===================================================== */

//     createImageWithProgress: builder.mutation<
//       any,
//       CreateImageWithProgressArg
//     >({
//       queryFn: async ({ formData, uploadId }) =>
//         xhrUploadImage(formData, uploadId, {
//           url: "/api/images/draft",
//           method: "POST",
//         }),
//       invalidatesTags: ["Images"],
//     }),

//     /* =====================================================
//        UPDATE IMAGE WITH UPLOAD PROGRESS
//     ===================================================== */

//     updateImageWithProgress: builder.mutation<
//       any,
//       UpdateImageWithProgressArg
//     >({
//       queryFn: async ({ code, formData, uploadId }) =>
//         xhrUploadImage(formData, uploadId, {
//           url: `/api/images/${code}/draft`,
//           method: "PATCH",
//         }),
//       invalidatesTags: (_result, _error, { code }) => [
//         "Images",
//         { type: "Images", id: code },
//       ],
//     }),

//     /* =====================================================
//        ADMIN UPDATE IMAGE WITH UPLOAD PROGRESS
//     ===================================================== */

//     adminUpdateImageWithProgress: builder.mutation<
//       any,
//       UpdateImageWithProgressArg
//     >({
//       queryFn: async ({ code, formData, uploadId }) =>
//         xhrUploadImage(formData, uploadId, {
//           url: `/api/images/${code}/admin`,
//           method: "PATCH",
//         }),
//       invalidatesTags: (_result, _error, { code }) => [
//         "Images",
//         { type: "Images", id: code },
//       ],
//     }),

//     /* =====================================================
//        GET SERVER IMAGE FILES
//     ===================================================== */

//     getServerImageFiles: builder.query<
//       ServerImagesResponse,
//       ServerImagesParams
//     >({
//       query: ({ folder = "", page = 1, limit = 30, search = "" }) => ({
//         url: "/api/images/server-files",
//         method: "GET",
//         params: { folder, page, limit, search },
//       }),
//     }),

//     /* =====================================================
//        LAZY GET SERVER IMAGE FILES
//        Generated automatically by RTK Query
//     ===================================================== */

//     /* =====================================================
//        CREATE SERVER IMAGE DRAFT
//     ===================================================== */

//     createServerImageDraft: builder.mutation<
//       any,
//       CreateServerImageDraftPayload
//     >({
//       query: (body) => ({
//         url: "/api/images/server-draft",
//         method: "POST",
//         body,
//       }),
//       invalidatesTags: ["Images"],
//     }),

//     /* =====================================================
//        GET ALL IMAGES (DRAFTS)
//     ===================================================== */

//     getAllImages: builder.query<any, ImageListParams>({
//       query: ({
//         page = 1,
//         limit = 20,
//         search = "",
//         recordStatus,
//         imageSearch = "",
//         productionSearch = "",
//         dateFrom = "",
//         dateTo = "",
//         sortBy = "Code",
//         sortOrder = "desc",
//         productNameSearch = "",
//         displayedNameSearch = "",
//         itemSearch = "",
//         itemTypeSearch = "",
//         sectorSearch = "",
//         eventSearch = "",
//         eventTypeSearch = "",
//         production1Search = "",
//         production2Search = "",
//         productionLineSearch = "",
//         contentTypeSearch = "",
//         remarksSearch = "",
//         itemSerialSearch = "",
//         employeeSearch = "",
//         dateSearch = "",
//         content5Search = "",
//         empCode,
//         itemCode,
//         production1Code,
//         production2Code,
//         sectorCode,
//         productTypeCode,
//         eventTypeCode,
//         productionLineCode,
//         contentTypeCode,
//         eventCode,
//         itemSerialCode,
//       }) => ({
//         url: "/api/images",
//         method: "GET",
//         params: {
//           page,
//           limit,
//           search,
//           recordStatus,
//           imageSearch,
//           productionSearch,
//           dateFrom,
//           dateTo,
//           sortBy,
//           sortOrder,
//           productNameSearch,
//           displayedNameSearch,
//           itemSearch,
//           itemTypeSearch,
//           sectorSearch,
//           eventSearch,
//           eventTypeSearch,
//           production1Search,
//           production2Search,
//           productionLineSearch,
//           contentTypeSearch,
//           remarksSearch,
//           itemSerialSearch,
//           employeeSearch,
//           dateSearch,
//           content5Search,
//           empCode,
//           itemCode,
//           production1Code,
//           production2Code,
//           sectorCode,
//           productTypeCode,
//           eventTypeCode,
//           productionLineCode,
//           contentTypeCode,
//           eventCode,
//           itemSerialCode,
//         },
//       }),
//       providesTags: ["Images"],
//     }),

//     /* =====================================================
//        GET MY IMAGES
//     ===================================================== */

//     getMyImages: builder.query<any, ImageListParams>({
//       query: ({
//         page = 1,
//         limit = 20,
//         search = "",
//         recordStatus,
//         imageSearch = "",
//         productionSearch = "",
//         dateFrom = "",
//         dateTo = "",
//         sortBy = "Code",
//         sortOrder = "desc",
//         productNameSearch = "",
//         displayedNameSearch = "",
//         itemSearch = "",
//         itemTypeSearch = "",
//         sectorSearch = "",
//         eventSearch = "",
//         eventTypeSearch = "",
//         production1Search = "",
//         production2Search = "",
//         productionLineSearch = "",
//         contentTypeSearch = "",
//         remarksSearch = "",
//         itemSerialSearch = "",
//         employeeSearch = "",
//         dateSearch = "",
//         content5Search = "",
//         empCode,
//         itemCode,
//         production1Code,
//         production2Code,
//         sectorCode,
//         productTypeCode,
//         eventTypeCode,
//         productionLineCode,
//         contentTypeCode,
//         eventCode,
//         itemSerialCode,
//       }) => ({
//         url: "/api/images/my",
//         method: "GET",
//         params: {
//           page,
//           limit,
//           search,
//           recordStatus,
//           imageSearch,
//           productionSearch,
//           dateFrom,
//           dateTo,
//           sortBy,
//           sortOrder,
//           productNameSearch,
//           displayedNameSearch,
//           itemSearch,
//           itemTypeSearch,
//           sectorSearch,
//           eventSearch,
//           eventTypeSearch,
//           production1Search,
//           production2Search,
//           productionLineSearch,
//           contentTypeSearch,
//           remarksSearch,
//           itemSerialSearch,
//           employeeSearch,
//           dateSearch,
//           content5Search,
//           empCode,
//           itemCode,
//           production1Code,
//           production2Code,
//           sectorCode,
//           productTypeCode,
//           eventTypeCode,
//           productionLineCode,
//           contentTypeCode,
//           eventCode,
//           itemSerialCode,
//         },
//       }),
//       providesTags: ["Images"],
//     }),

//     /* =====================================================
//        GET VIEWER / SUBMITTED IMAGES
//     ===================================================== */

//     getViewerImages: builder.query<any, ImageListParams>({
//       query: ({
//         page = 1,
//         limit = 20,
//         search = "",
//         recordStatus,
//         imageSearch = "",
//         productionSearch = "",
//         dateFrom = "",
//         dateTo = "",
//         sortBy = "Code",
//         sortOrder = "desc",
//         productNameSearch = "",
//         displayedNameSearch = "",
//         itemSearch = "",
//         itemTypeSearch = "",
//         sectorSearch = "",
//         eventSearch = "",
//         eventTypeSearch = "",
//         production1Search = "",
//         production2Search = "",
//         productionLineSearch = "",
//         contentTypeSearch = "",
//         remarksSearch = "",
//         itemSerialSearch = "",
//         employeeSearch = "",
//         dateSearch = "",
//         content5Search = "",
//         empCode,
//         itemCode,
//         production1Code,
//         production2Code,
//         sectorCode,
//         productTypeCode,
//         eventTypeCode,
//         productionLineCode,
//         contentTypeCode,
//         eventCode,
//         itemSerialCode,
//       }) => ({
//         url: "/api/images/submitted",
//         method: "GET",
//         params: {
//           page,
//           limit,
//           search,
//           recordStatus,
//           imageSearch,
//           productionSearch,
//           dateFrom,
//           dateTo,
//           sortBy,
//           sortOrder,
//           productNameSearch,
//           displayedNameSearch,
//           itemSearch,
//           itemTypeSearch,
//           sectorSearch,
//           eventSearch,
//           eventTypeSearch,
//           production1Search,
//           production2Search,
//           productionLineSearch,
//           contentTypeSearch,
//           remarksSearch,
//           itemSerialSearch,
//           employeeSearch,
//           dateSearch,
//           content5Search,
//           empCode,
//           itemCode,
//           production1Code,
//           production2Code,
//           sectorCode,
//           productTypeCode,
//           eventTypeCode,
//           productionLineCode,
//           contentTypeCode,
//           eventCode,
//           itemSerialCode,
//         },
//       }),
//       providesTags: ["Images"],
//     }),

//     /* =====================================================
//        GET IMAGE BY CODE
//     ===================================================== */

//     getImageByCode: builder.query<any, number>({
//       query: (code) => ({
//         url: `/api/images/${code}`,
//         method: "GET",
//       }),
//       providesTags: (_result, _error, code) => [
//         { type: "Images", id: code },
//       ],
//     }),

//     /* =====================================================
//        UPDATE IMAGE
//     ===================================================== */

//     updateImage: builder.mutation<any, { code: number; formData: FormData }>({
//       query: ({ code, formData }) => ({
//         url: `/api/images/${code}/draft`,
//         method: "PATCH",
//         body: formData,
//       }),
//       invalidatesTags: (_result, _error, { code }) => [
//         "Images",
//         { type: "Images", id: code },
//       ],
//     }),

//     /* =====================================================
//        SUBMIT IMAGE
//     ===================================================== */

//     submitImage: builder.mutation<any, number>({
//       query: (code) => ({
//         url: `/api/images/${code}/submit`,
//         method: "PATCH",
//       }),
//       invalidatesTags: (_result, _error, code) => [
//         "Images",
//         { type: "Images", id: code },
//       ],
//     }),

//     /* =====================================================
//        DELETE IMAGE
//     ===================================================== */

//     deleteImage: builder.mutation<any, number>({
//       query: (code) => ({
//         url: `/api/images/${code}`,
//         method: "DELETE",
//       }),
//       invalidatesTags: (_result, _error, code) => [
//         "Images",
//         { type: "Images", id: code },
//       ],
//     }),

//     /* =====================================================
//        ADMIN UPDATE IMAGE
//     ===================================================== */

//     adminUpdateImage: builder.mutation<any, { code: number; formData: FormData }>({
//       query: ({ code, formData }) => ({
//         url: `/api/images/${code}/admin`,
//         method: "PATCH",
//         body: formData,
//       }),
//       invalidatesTags: (_result, _error, { code }) => [
//         "Images",
//         { type: "Images", id: code },
//       ],
//     }),

//   }),
// });

// /* =========================================================
//    EXPORT HOOKS
// ========================================================= */

// export const {
//   useCheckImageDuplicatesMutation,

//   useCreateImageMutation,
//   useCreateImageWithProgressMutation,
//   useUpdateImageWithProgressMutation,
//   useAdminUpdateImageWithProgressMutation,

//   useGetServerImageFilesQuery,
//   useLazyGetServerImageFilesQuery,
//   useCreateServerImageDraftMutation,

//   useGetAllImagesQuery,
//   useGetMyImagesQuery,
//   useGetViewerImagesQuery,
//   useGetImageByCodeQuery,

//   useUpdateImageMutation,
//   useSubmitImageMutation,
//   useDeleteImageMutation,
//   useAdminUpdateImageMutation,
// } = imagesApi;




/* eslint-disable @typescript-eslint/no-explicit-any */

import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthHandling } from "./baseQuery";

/* =========================================================
   TYPES
========================================================= */

export type ImageSortColumn =
  | "Code"
  | "TDate"
  | "ItemName"
  | "DisplayedName"
  | "FileName"
  | "RecordStatus"
  | "EventStatus"
  | "Remarks"
  | "Content5"
  | "Emp_Code"
  | "Company_Code"
  | "Item_Code"
  | "ProdEntity1_Code"
  | "ProdEntity2_Code"
  | "Sec_Code"
  | "ItemType_Code"
  | "EventType_Code"
  | "ItemSer_Code"
  | "ProdLine_Code"
  | "ContentType_Code"
  | "Event_Code"
  | "Item"
  | "ItemType"
  | "EventType"
  | "Sector"
  | "ProdEntity1"
  | "ProdEntity2"
  | "Event"
  | "ItemSerialization"
  | "ProdLine"
  | "ContentType"
  | "Employee";

interface UpdateImageWithProgressArg {
  code: number;
  formData: FormData;
  uploadId: string;
}

interface CreateImageWithProgressArg {
  formData: FormData;
  uploadId: string;
}

interface XhrUploadConfig {
  url: string;
  method: "POST" | "PATCH";
}

export interface ImageListParams {
  page?: number;
  limit?: number;
  search?: string;
  recordStatus?: string;
  imageSearch?: string;
  productionSearch?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: ImageSortColumn;
  sortOrder?: "asc" | "desc";

  // Column-specific server-side search
  productNameSearch?: string;
  displayedNameSearch?: string;
  itemSearch?: string;
  itemTypeSearch?: string;
  sectorSearch?: string;
  eventSearch?: string;
  eventTypeSearch?: string;
  production1Search?: string;
  production2Search?: string;
  productionLineSearch?: string;
  contentTypeSearch?: string;
  remarksSearch?: string;
  itemSerialSearch?: string;
  employeeSearch?: string;
  dateSearch?: string;
  content5Search?: string;

  // Optional filters supported by the controller
  empCode?: number;
  itemCode?: number;
  production1Code?: number;
  production2Code?: number;
  sectorCode?: number;
  productTypeCode?: number;
  eventTypeCode?: number;
  productionLineCode?: number;
  contentTypeCode?: number;
  eventCode?: number;
  itemSerialCode?: number;
}

export interface ServerImageFile {
  name: string;
  relativePath: string;
  shareId: number;
  shareName: string;
  size: number;
  modifiedAt: string;
}

export interface ServerImagesParams {
  shareId?: number;
  folder?: string;
  page?: number;
  limit?: number;
  search?: string;
}

export interface ServerImagesResponse {
  success: boolean;
  data: {
    currentFolder: string;
    shares: Array<{
      id: number;
      name: string;
      serverName: string;
    }>;
    folders: Array<{
      name: string;
      path: string;
      shareId: number;
      shareName: string;
    }>;
    images: ServerImageFile[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

export interface CreateServerImageDraftPayload {
  shareId: number;
  serverFileName: string;
  serverRelativePath?: string;
  [key: string]: string | number | undefined;
}

export interface CheckImageDuplicatesPayload {
  productName: string;
  eventCode?: number | string | null;
  imageCode?: number;
}

export interface CheckImageDuplicatesResponse {
  success: boolean;
  data: any;
  message?: string;
}

export interface ImageUploadProgressHandlers {
  onProgress: (percentage: number) => void;
  onUploadComplete: () => void;
}

type ImageUploadQueryResult =
  | { data: unknown }
  | {
      error:
        | { status: number; data: unknown }
        | { status: "FETCH_ERROR"; error: string };
    };

/* =========================================================
   UPLOAD PROGRESS LISTENERS
========================================================= */

const uploadProgressListeners = new Map<string, ImageUploadProgressHandlers>();

export function registerImageUploadProgress(
  uploadId: string,
  handlers: ImageUploadProgressHandlers
): void {
  uploadProgressListeners.set(uploadId, handlers);
}

export function unregisterImageUploadProgress(uploadId: string): void {
  uploadProgressListeners.delete(uploadId);
}

/* =========================================================
   XHR IMAGE UPLOAD
========================================================= */

function xhrUploadImage(
  formData: FormData,
  uploadId: string,
  config: XhrUploadConfig
): Promise<ImageUploadQueryResult> {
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
      typeof window !== "undefined" ? localStorage.getItem("userToken") : null;

    if (token) {
      xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    }

    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable) return;

      const percentage = Math.min(
        100,
        Math.round((event.loaded / event.total) * 100)
      );

      uploadProgressListeners.get(uploadId)?.onProgress(percentage);
    };

    xhr.upload.onload = () => {
      uploadProgressListeners.get(uploadId)?.onProgress(100);
      uploadProgressListeners.get(uploadId)?.onUploadComplete();
    };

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

    xhr.onerror = () => {
      resolve({
        error: {
          status: "FETCH_ERROR",
          error: "Network error during image upload",
        },
      });
    };

    xhr.onabort = () => {
      resolve({
        error: {
          status: "FETCH_ERROR",
          error: "Image upload was cancelled",
        },
      });
    };

    xhr.send(formData);
  });
}

/* =========================================================
   NON-REDUX IMAGE BLOB HELPERS
   Blob values must stay outside Redux / RTK Query cache.
========================================================= */

function getImageAuthHeaders(): HeadersInit {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("userToken") : null;

  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    // Required when the API is exposed through an ngrok tunnel.
    "ngrok-skip-browser-warning": "true",
  };
}

function getImagesApiBaseUrl(): string {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  return baseUrl;
}

/** Fetches a server-folder image without putting its Blob in Redux. */
export async function fetchServerImagePreview(
  relativePath: string,
  shareId: number,
  signal?: AbortSignal
): Promise<Blob> {
  if (!Number.isSafeInteger(shareId) || shareId <= 0) {
    throw new Error("Storage Share ID is required to preview this image.");
  }

  const params = new URLSearchParams({
    path: relativePath,
    shareId: String(shareId),
  });
  const response = await fetch(
    `${getImagesApiBaseUrl()}/api/images/server-files/stream?${params.toString()}`,
    { headers: getImageAuthHeaders(), signal }
  );

  if (!response.ok) {
    const responseText = await response.text().catch(() => "");
    throw new Error(
      `Failed to load server image preview (${response.status}): ${responseText.slice(0, 250)}`
    );
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.startsWith("image/")) {
    const responseText = await response.text().catch(() => "");
    throw new Error(
      `Server preview did not return an image. Content-Type: ${contentType || "unknown"}. ${responseText.slice(0, 250)}`
    );
  }

  return response.blob();
}

/** Fetches a saved image without putting its Blob in Redux. */
export async function fetchImageDownload(
  code: number,
  signal?: AbortSignal
): Promise<Blob> {
  const response = await fetch(
    `${getImagesApiBaseUrl()}/api/images/${code}/download`,
    { headers: getImageAuthHeaders(), signal }
  );

  if (!response.ok) {
    const responseText = await response.text().catch(() => "");
    throw new Error(
      `Failed to download image (${response.status}): ${responseText.slice(0, 250)}`
    );
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.startsWith("image/")) {
    const responseText = await response.text().catch(() => "");
    throw new Error(
      `Image endpoint did not return an image. Content-Type: ${contentType || "unknown"}. ${responseText.slice(0, 250)}`
    );
  }

  return response.blob();
}

/* =========================================================
   IMAGES API
========================================================= */

export const imagesApi = createApi({
  reducerPath: "imagesApi",
  baseQuery: baseQueryWithAuthHandling,
  tagTypes: ["Images"],

  endpoints: (builder) => ({
    /* =====================================================
       CHECK IMAGE DUPLICATES
    ===================================================== */

    checkImageDuplicates: builder.mutation<
      CheckImageDuplicatesResponse,
      CheckImageDuplicatesPayload
    >({
      query: (body) => ({
        url: "/api/images/check-duplicates",
        method: "POST",
        body,
      }),
    }),

    /* =====================================================
       CREATE IMAGE
    ===================================================== */

    createImage: builder.mutation<any, FormData>({
      query: (formData) => ({
        url: "/api/images/draft",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Images"],
    }),

    /* =====================================================
       CREATE IMAGE WITH UPLOAD PROGRESS
    ===================================================== */

    createImageWithProgress: builder.mutation<
      any,
      CreateImageWithProgressArg
    >({
      queryFn: async ({ formData, uploadId }) =>
        xhrUploadImage(formData, uploadId, {
          url: "/api/images/draft",
          method: "POST",
        }),
      invalidatesTags: ["Images"],
    }),

    /* =====================================================
       UPDATE IMAGE WITH UPLOAD PROGRESS
    ===================================================== */

    updateImageWithProgress: builder.mutation<
      any,
      UpdateImageWithProgressArg
    >({
      queryFn: async ({ code, formData, uploadId }) =>
        xhrUploadImage(formData, uploadId, {
          url: `/api/images/${code}/draft`,
          method: "PATCH",
        }),
      invalidatesTags: (_result, _error, { code }) => [
        "Images",
        { type: "Images", id: code },
      ],
    }),

    /* =====================================================
       ADMIN UPDATE IMAGE WITH UPLOAD PROGRESS
    ===================================================== */

    adminUpdateImageWithProgress: builder.mutation<
      any,
      UpdateImageWithProgressArg
    >({
      queryFn: async ({ code, formData, uploadId }) =>
        xhrUploadImage(formData, uploadId, {
          url: `/api/images/${code}/admin`,
          method: "PATCH",
        }),
      invalidatesTags: (_result, _error, { code }) => [
        "Images",
        { type: "Images", id: code },
      ],
    }),

    /* =====================================================
       GET SERVER IMAGE FILES
    ===================================================== */

    getServerImageFiles: builder.query<
      ServerImagesResponse,
      ServerImagesParams
    >({
      query: ({ shareId, folder = "", page = 1, limit = 30, search = "" }) => ({
        url: "/api/images/server-files",
        method: "GET",
        params: {
          ...(shareId ? { shareId } : {}),
          folder,
          page,
          limit,
          search,
        },
      }),
    }),

    /* =====================================================
       LAZY GET SERVER IMAGE FILES
       Generated automatically by RTK Query
    ===================================================== */

    /* =====================================================
       CREATE SERVER IMAGE DRAFT
    ===================================================== */

    createServerImageDraft: builder.mutation<
      any,
      CreateServerImageDraftPayload
    >({
      query: (body) => ({
        url: "/api/images/server-draft",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Images"],
    }),

    /* =====================================================
       GET ALL IMAGES (DRAFTS)
    ===================================================== */

    getAllImages: builder.query<any, ImageListParams>({
      query: ({
        page = 1,
        limit = 20,
        search = "",
        recordStatus,
        imageSearch = "",
        productionSearch = "",
        dateFrom = "",
        dateTo = "",
        sortBy = "Code",
        sortOrder = "desc",
        productNameSearch = "",
        displayedNameSearch = "",
        itemSearch = "",
        itemTypeSearch = "",
        sectorSearch = "",
        eventSearch = "",
        eventTypeSearch = "",
        production1Search = "",
        production2Search = "",
        productionLineSearch = "",
        contentTypeSearch = "",
        remarksSearch = "",
        itemSerialSearch = "",
        employeeSearch = "",
        dateSearch = "",
        content5Search = "",
        empCode,
        itemCode,
        production1Code,
        production2Code,
        sectorCode,
        productTypeCode,
        eventTypeCode,
        productionLineCode,
        contentTypeCode,
        eventCode,
        itemSerialCode,
      }) => ({
        url: "/api/images",
        method: "GET",
        params: {
          page,
          limit,
          search,
          recordStatus,
          imageSearch,
          productionSearch,
          dateFrom,
          dateTo,
          sortBy,
          sortOrder,
          productNameSearch,
          displayedNameSearch,
          itemSearch,
          itemTypeSearch,
          sectorSearch,
          eventSearch,
          eventTypeSearch,
          production1Search,
          production2Search,
          productionLineSearch,
          contentTypeSearch,
          remarksSearch,
          itemSerialSearch,
          employeeSearch,
          dateSearch,
          content5Search,
          empCode,
          itemCode,
          production1Code,
          production2Code,
          sectorCode,
          productTypeCode,
          eventTypeCode,
          productionLineCode,
          contentTypeCode,
          eventCode,
          itemSerialCode,
        },
      }),
      providesTags: ["Images"],
    }),

    /* =====================================================
       GET MY IMAGES
    ===================================================== */

    getMyImages: builder.query<any, ImageListParams>({
      query: ({
        page = 1,
        limit = 20,
        search = "",
        recordStatus,
        imageSearch = "",
        productionSearch = "",
        dateFrom = "",
        dateTo = "",
        sortBy = "Code",
        sortOrder = "desc",
        productNameSearch = "",
        displayedNameSearch = "",
        itemSearch = "",
        itemTypeSearch = "",
        sectorSearch = "",
        eventSearch = "",
        eventTypeSearch = "",
        production1Search = "",
        production2Search = "",
        productionLineSearch = "",
        contentTypeSearch = "",
        remarksSearch = "",
        itemSerialSearch = "",
        employeeSearch = "",
        dateSearch = "",
        content5Search = "",
        empCode,
        itemCode,
        production1Code,
        production2Code,
        sectorCode,
        productTypeCode,
        eventTypeCode,
        productionLineCode,
        contentTypeCode,
        eventCode,
        itemSerialCode,
      }) => ({
        url: "/api/images/my",
        method: "GET",
        params: {
          page,
          limit,
          search,
          recordStatus,
          imageSearch,
          productionSearch,
          dateFrom,
          dateTo,
          sortBy,
          sortOrder,
          productNameSearch,
          displayedNameSearch,
          itemSearch,
          itemTypeSearch,
          sectorSearch,
          eventSearch,
          eventTypeSearch,
          production1Search,
          production2Search,
          productionLineSearch,
          contentTypeSearch,
          remarksSearch,
          itemSerialSearch,
          employeeSearch,
          dateSearch,
          content5Search,
          empCode,
          itemCode,
          production1Code,
          production2Code,
          sectorCode,
          productTypeCode,
          eventTypeCode,
          productionLineCode,
          contentTypeCode,
          eventCode,
          itemSerialCode,
        },
      }),
      providesTags: ["Images"],
    }),

    /* =====================================================
       GET VIEWER / SUBMITTED IMAGES
    ===================================================== */

    getViewerImages: builder.query<any, ImageListParams>({
      query: ({
        page = 1,
        limit = 20,
        search = "",
        recordStatus,
        imageSearch = "",
        productionSearch = "",
        dateFrom = "",
        dateTo = "",
        sortBy = "Code",
        sortOrder = "desc",
        productNameSearch = "",
        displayedNameSearch = "",
        itemSearch = "",
        itemTypeSearch = "",
        sectorSearch = "",
        eventSearch = "",
        eventTypeSearch = "",
        production1Search = "",
        production2Search = "",
        productionLineSearch = "",
        contentTypeSearch = "",
        remarksSearch = "",
        itemSerialSearch = "",
        employeeSearch = "",
        dateSearch = "",
        content5Search = "",
        empCode,
        itemCode,
        production1Code,
        production2Code,
        sectorCode,
        productTypeCode,
        eventTypeCode,
        productionLineCode,
        contentTypeCode,
        eventCode,
        itemSerialCode,
      }) => ({
        url: "/api/images/submitted",
        method: "GET",
        params: {
          page,
          limit,
          search,
          recordStatus,
          imageSearch,
          productionSearch,
          dateFrom,
          dateTo,
          sortBy,
          sortOrder,
          productNameSearch,
          displayedNameSearch,
          itemSearch,
          itemTypeSearch,
          sectorSearch,
          eventSearch,
          eventTypeSearch,
          production1Search,
          production2Search,
          productionLineSearch,
          contentTypeSearch,
          remarksSearch,
          itemSerialSearch,
          employeeSearch,
          dateSearch,
          content5Search,
          empCode,
          itemCode,
          production1Code,
          production2Code,
          sectorCode,
          productTypeCode,
          eventTypeCode,
          productionLineCode,
          contentTypeCode,
          eventCode,
          itemSerialCode,
        },
      }),
      providesTags: ["Images"],
    }),

    /* =====================================================
       GET IMAGE BY CODE
    ===================================================== */

    getImageByCode: builder.query<any, number>({
      query: (code) => ({
        url: `/api/images/${code}`,
        method: "GET",
      }),
      providesTags: (_result, _error, code) => [
        { type: "Images", id: code },
      ],
    }),

    /* =====================================================
       UPDATE IMAGE
    ===================================================== */

    updateImage: builder.mutation<any, { code: number; formData: FormData }>({
      query: ({ code, formData }) => ({
        url: `/api/images/${code}/draft`,
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: (_result, _error, { code }) => [
        "Images",
        { type: "Images", id: code },
      ],
    }),

    /* =====================================================
       SUBMIT IMAGE
    ===================================================== */

    submitImage: builder.mutation<any, number>({
      query: (code) => ({
        url: `/api/images/${code}/submit`,
        method: "PATCH",
      }),
      invalidatesTags: (_result, _error, code) => [
        "Images",
        { type: "Images", id: code },
      ],
    }),

    /* =====================================================
       DELETE IMAGE
    ===================================================== */

    deleteImage: builder.mutation<any, number>({
      query: (code) => ({
        url: `/api/images/${code}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, code) => [
        "Images",
        { type: "Images", id: code },
      ],
    }),

    /* =====================================================
       ADMIN UPDATE IMAGE
    ===================================================== */

    adminUpdateImage: builder.mutation<any, { code: number; formData: FormData }>({
      query: ({ code, formData }) => ({
        url: `/api/images/${code}/admin`,
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: (_result, _error, { code }) => [
        "Images",
        { type: "Images", id: code },
      ],
    }),

  }),
});

/* =========================================================
   EXPORT HOOKS
========================================================= */

export const {
  useCheckImageDuplicatesMutation,

  useCreateImageMutation,
  useCreateImageWithProgressMutation,
  useUpdateImageWithProgressMutation,
  useAdminUpdateImageWithProgressMutation,

  useGetServerImageFilesQuery,
  useLazyGetServerImageFilesQuery,
  useCreateServerImageDraftMutation,

  useGetAllImagesQuery,
  useGetMyImagesQuery,
  useGetViewerImagesQuery,
  useGetImageByCodeQuery,

  useUpdateImageMutation,
  useSubmitImageMutation,
  useDeleteImageMutation,
  useAdminUpdateImageMutation,
} = imagesApi;
