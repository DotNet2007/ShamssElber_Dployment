/* eslint-disable @typescript-eslint/no-explicit-any */

import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithAuthHandling } from "@/app/services/baseQuery";

// =====================================================
// TYPES
// =====================================================

export interface StorageShare {
  Id: number;
  StorageId: number;
  Name: string;
  IsActive: boolean;
  Storage?: StorageServer;
  Groups?: StorageGroupShare[];
}

export interface StorageServer {
  Id: number;
  Name: string;
  Host: string;
  Provider: string;
  IsActive: boolean;
  Status: "ONLINE" | "OFFLINE" | "UNKNOWN";
  LastChecked?: string | null;
  Shares?: StorageShare[];
}

export interface StorageGroupShare {
  Id: number;
  GroupId: number;
  ShareId: number;
  RelativePath: string;
  Priority: number;
  IsActive: boolean;
  Share: StorageShare;
}

export interface StorageGroup {
  Id: number;
  Name: string;
  Description?: string | null;
  IsActive: boolean;
  Shares: StorageGroupShare[];
}

export interface StorageEntry {
  name: string;
  relativePath: string;
  isDirectory: boolean;
  size: number;
  modifiedAt: string;
  extension?: string;
}

export interface BrowseResponse {
  group?: {
    id: number;
    name: string;
  };
  share?: {
    id: number;
    name: string;
  };
  currentPath: string;
  data: StorageEntry[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasMore: boolean;
  };
}

interface CreateServerPayload {
  name: string;
  host: string;
}

interface CreateSharePayload {
  storageId: number;
  name: string;
}

interface CreateGroupPayload {
  name: string;
  description?: string;
}

interface AddShareToGroupPayload {
  groupId: number;
  shareId: number;
  relativePath: string;
  priority: number;
}

interface BrowsePayload {
  id: number;
  path?: string;
  search?: string;
  page?: number;
  limit?: number;
}

// =====================================================
// API
// =====================================================

export const storageApi = createApi({
  reducerPath: "storageApi",
  baseQuery: baseQueryWithAuthHandling,
  tagTypes: ["Storage"],

  endpoints: (builder) => ({
    // -------------------------------------------------
    // SERVERS
    // -------------------------------------------------

    getStorageServers: builder.query<
      { data: StorageServer[] },
      void
    >({
      query: () => "/api/storage/servers",
      providesTags: ["Storage"],
    }),

    createStorageServer: builder.mutation<
      any,
      CreateServerPayload
    >({
      query: (body) => ({
        url: "/api/storage/servers",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Storage"],
    }),

    testStorageServer: builder.mutation<
      any,
      number
    >({
      query: (id) => ({
        url: `/api/storage/servers/${id}/test`,
        method: "POST",
      }),
      invalidatesTags: ["Storage"],
    }),

    // -------------------------------------------------
    // SHARES
    // -------------------------------------------------

    getStorageShares: builder.query<
      { data: StorageShare[] },
      number | void
    >({
      query: (storageId) => ({
        url: "/api/storage/shares",
        params: storageId ? { storageId } : undefined,
      }),
      providesTags: ["Storage"],
    }),

    createStorageShare: builder.mutation<
      any,
      CreateSharePayload
    >({
      query: (body) => ({
        url: "/api/storage/shares",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Storage"],
    }),

    // -------------------------------------------------
    // GROUPS
    // -------------------------------------------------

    getStorageGroups: builder.query<
      { data: StorageGroup[] },
      void
    >({
      query: () => "/api/storage/groups",
      providesTags: ["Storage"],
    }),

    createStorageGroup: builder.mutation<
      any,
      CreateGroupPayload
    >({
      query: (body) => ({
        url: "/api/storage/groups",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Storage"],
    }),

    addShareToGroup: builder.mutation<
      any,
      AddShareToGroupPayload
    >({
      query: ({ groupId, ...body }) => ({
        url: `/api/storage/groups/${groupId}/shares`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Storage"],
    }),

    // -------------------------------------------------
    // BROWSE SHARE
    // For existing folders such as Archive_Data
    // -------------------------------------------------

    browseStorageShare: builder.query<
      BrowseResponse,
      BrowsePayload
    >({
      query: ({ id, ...params }) => ({
        url: `/api/storage/shares/${id}/browse`,
        params,
      }),
    }),

    // -------------------------------------------------
    // BROWSE GROUP
    // For ArchiveStorage/Videos, Audios, etc.
    // -------------------------------------------------

    browseStorageGroup: builder.query<
      BrowseResponse,
      BrowsePayload
    >({
      query: ({ id, ...params }) => ({
        url: `/api/storage/groups/${id}/browse`,
        params,
      }),
    }),
  }),
});

export const {
  useGetStorageServersQuery,
  useCreateStorageServerMutation,
  useTestStorageServerMutation,

  useGetStorageSharesQuery,
  useCreateStorageShareMutation,

  useGetStorageGroupsQuery,
  useCreateStorageGroupMutation,
  useAddShareToGroupMutation,

  useBrowseStorageShareQuery,
  useBrowseStorageGroupQuery,
} = storageApi;
