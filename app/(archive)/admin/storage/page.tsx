/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Activity,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Database,
  File,
  FileImage,
  FileText,
  Folder,
  FolderOpen,
  HardDrive,
  Headphones,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Server,
  Settings2,
  ShieldCheck,
  Video,
  Wifi,
} from "lucide-react";

import { toast } from "sonner";

import { useAuth } from "@/app/context/AuthContext";
import { useSavedTheme } from "@/app/components/Layout/navbar";

import {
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
  type StorageEntry,
  type StorageGroup,
  type StorageServer,
} from "@/app/services/storage-api";

// =====================================================
// CONSTANTS
// =====================================================

type TabType = "overview" | "servers" | "groups" | "browser";
type BrowseMode = "share" | "group";

const tabs: {
  id: TabType;
  label: string;
  icon: React.ElementType;
}[] = [
  { id: "overview", label: "نظرة عامة", icon: Activity },
  { id: "servers", label: "السيرفرات والمشاركات", icon: Server },
  { id: "groups", label: "مجموعات التخزين", icon: Database },
  { id: "browser", label: "تصفح الملفات", icon: FolderOpen },
];

const groupOptions = [
  { name: "VIDEOS", label: "الفيديوهات", icon: Video, path: "ArchiveStorage/Videos" },
  { name: "AUDIOS", label: "الصوتيات", icon: Headphones, path: "ArchiveStorage/Audios" },
  { name: "IMAGES", label: "الصور", icon: FileImage, path: "ArchiveStorage/Images" },
  { name: "DOCUMENTS", label: "المستندات", icon: FileText, path: "ArchiveStorage/Documents" },
];

// =====================================================
// HELPERS
// =====================================================

function formatBytes(bytes: number) {
  if (!bytes) return "0 Bytes";

  const units = ["Bytes", "KB", "MB", "GB", "TB"];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));

  return `${(bytes / Math.pow(1024, index)).toFixed(2)} ${units[index]}`;
}

function formatDate(date?: string) {
  if (!date) return "لم يتم الفحص بعد";

  return new Intl.DateTimeFormat("ar-EG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}

function getStatusText(status: string) {
  switch (status) {
    case "ONLINE":
      return "متصل";
    case "OFFLINE":
      return "غير متصل";
    default:
      return "غير معروف";
  }
}

function getFileIcon(entry: StorageEntry) {
  if (entry.isDirectory) return Folder;

  switch (entry.extension?.toLowerCase()) {
    case ".mp4":
    case ".mov":
    case ".avi":
    case ".mkv":
      return Video;

    case ".mp3":
    case ".wav":
    case ".m4a":
      return Headphones;

    case ".jpg":
    case ".jpeg":
    case ".png":
    case ".webp":
      return FileImage;

    case ".pdf":
      return FileText;

    default:
      return File;
  }
}

function getApiErrorMessage(error: unknown) {
  if (typeof error === "object" && error !== null) {
    const value = error as {
      data?: { message?: string };
      error?: string;
    };

    return value.data?.message || value.error || "حدث خطأ غير متوقع";
  }

  return "حدث خطأ غير متوقع";
}

// =====================================================
// REUSABLE COMPONENTS
// =====================================================

function SectionTitle({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]">
        <Icon size={21} />
      </div>

      <div>
        <h2 className="text-base font-extrabold text-[#363636] dark:text-[#FAF6EC]">
          {title}
        </h2>
        <p className="mt-1 text-xs text-[#766F63] dark:text-[#B8B0A0]">
          {description}
        </p>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
}: {
  title: string;
  value: number | string;
  description: string;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-[#4A443B] dark:bg-[#2E2A25]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-[#766F63] dark:text-[#B8B0A0]">
            {title}
          </p>
          <p className="mt-2 text-3xl font-extrabold text-[#363636] dark:text-[#FAF6EC]">
            {value}
          </p>
          <p className="mt-1 text-[11px] text-[#8F887A]">
            {description}
          </p>
        </div>

        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]">
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const online = status === "ONLINE";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
        online
          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
          : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          online ? "bg-emerald-500" : "bg-amber-500"
        }`}
      />
      {getStatusText(status)}
    </span>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold text-[#5E5A52] dark:text-[#B8B0A0]">
        {label}
      </span>

      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] px-3 text-sm text-[#363636] outline-none transition placeholder:text-[#A69E91] focus:border-[#E8890C] focus:ring-2 focus:ring-[#F7B83E]/20 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC] dark:placeholder:text-[#8F887A]"
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold text-[#5E5A52] dark:text-[#B8B0A0]">
        {label}
      </span>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] px-3 text-sm text-[#363636] outline-none focus:border-[#E8890C] dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC]"
      >
        {children}
      </select>
    </label>
  );
}

function PrimaryButton({
  children,
  onClick,
  disabled,
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#F7B83E] px-5 text-xs font-extrabold text-[#2B2B2B] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#F0A81F] disabled:cursor-not-allowed disabled:opacity-50"
    >
      {children}
    </button>
  );
}

// =====================================================
// MAIN PAGE
// =====================================================

export default function StorageAdminPage() {
  const { isLoading: authLoading, isAuthenticated } = useAuth();
  const router = useRouter();
  const darkMode = useSavedTheme();

  const [activeTab, setActiveTab] = useState<TabType>("overview");

  // Forms
  const [serverName, setServerName] = useState("");
  const [serverHost, setServerHost] = useState("");

  const [shareServerId, setShareServerId] = useState("");
  const [shareName, setShareName] = useState("");

  const [groupName, setGroupName] = useState("VIDEOS");
  const [groupDescription, setGroupDescription] = useState("");

  const [linkGroupId, setLinkGroupId] = useState("");
  const [linkShareId, setLinkShareId] = useState("");
  const [linkPath, setLinkPath] = useState("ArchiveStorage/Videos");
  const [linkPriority, setLinkPriority] = useState("1");

  // Browser
  const [browseMode, setBrowseMode] = useState<BrowseMode>("share");
  const [selectedShareId, setSelectedShareId] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [currentPath, setCurrentPath] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // ===================================================
  // AUTH / THEME
  // ===================================================

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace("/sign-in");
    }
  }, [authLoading, isAuthenticated, router]);

  // ===================================================
  // QUERIES
  // ===================================================

  const {
    data: serversResponse,
    isLoading: serversLoading,
    refetch: refetchServers,
  } = useGetStorageServersQuery();

  const {
    data: sharesResponse,
    isLoading: sharesLoading,
    refetch: refetchShares,
  } = useGetStorageSharesQuery();

  const {
    data: groupsResponse,
    isLoading: groupsLoading,
    refetch: refetchGroups,
  } = useGetStorageGroupsQuery();

  const servers = serversResponse?.data ?? [];
  const shares = sharesResponse?.data ?? [];
  const groups = groupsResponse?.data ?? [];

  const selectedShare = shares.find(
    (share) => String(share.Id) === selectedShareId
  );

  const selectedGroup = groups.find(
    (group) => String(group.Id) === selectedGroupId
  );

  const shareBrowse = useBrowseStorageShareQuery(
    {
      id: Number(selectedShareId),
      path: currentPath,
      search,
      page,
      limit: 50,
    },
    {
      skip:
        activeTab !== "browser" ||
        browseMode !== "share" ||
        !selectedShareId,
    }
  );

  const groupBrowse = useBrowseStorageGroupQuery(
    {
      id: Number(selectedGroupId),
      path: currentPath,
      search,
      page,
      limit: 50,
    },
    {
      skip:
        activeTab !== "browser" ||
        browseMode !== "group" ||
        !selectedGroupId,
    }
  );

  const browseResponse =
    browseMode === "share"
      ? shareBrowse.data
      : groupBrowse.data;

  const browseLoading =
    browseMode === "share"
      ? shareBrowse.isFetching
      : groupBrowse.isFetching;

  const browseError =
    browseMode === "share"
      ? shareBrowse.error
      : groupBrowse.error;

  // ===================================================
  // MUTATIONS
  // ===================================================

  const [createServer, createServerState] =
    useCreateStorageServerMutation();

  const [testServer, testServerState] =
    useTestStorageServerMutation();

  const [createShare, createShareState] =
    useCreateStorageShareMutation();

  const [createGroup, createGroupState] =
    useCreateStorageGroupMutation();

  const [addShareToGroup, addShareState] =
    useAddShareToGroupMutation();

  // ===================================================
  // DERIVED DATA
  // ===================================================

  const onlineServers = useMemo(
    () => servers.filter((server) => server.Status === "ONLINE").length,
    [servers]
  );

  const activeShares = useMemo(
    () => shares.filter((share) => share.IsActive).length,
    [shares]
  );

  const activeGroups = useMemo(
    () => groups.filter((group) => group.IsActive).length,
    [groups]
  );

  const totalConfiguredShares = useMemo(
    () => groups.reduce((total, group) => total + (group.Shares?.length ?? 0), 0),
    [groups]
  );

  // ===================================================
  // HANDLERS
  // ===================================================

  async function handleCreateServer(event: React.FormEvent) {
    event.preventDefault();

    if (!serverName.trim() || !serverHost.trim()) {
      toast.error("أدخل اسم السيرفر واسم الجهاز");
      return;
    }

    try {
      await createServer({
        name: serverName.trim(),
        host: serverHost.trim(),
      }).unwrap();

      toast.success("تم إضافة Storage Server بنجاح");

      setServerName("");
      setServerHost("");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  async function handleCreateShare(event: React.FormEvent) {
    event.preventDefault();

    if (!shareServerId || !shareName.trim()) {
      toast.error("اختر السيرفر وأدخل اسم المشاركة");
      return;
    }

    try {
      await createShare({
        storageId: Number(shareServerId),
        name: shareName.trim(),
      }).unwrap();

      toast.success("تم تسجيل Shared Folder بنجاح");

      setShareName("");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  async function handleCreateGroup(event: React.FormEvent) {
    event.preventDefault();

    if (!groupName.trim()) {
      toast.error("أدخل اسم المجموعة");
      return;
    }

    try {
      await createGroup({
        name: groupName.trim().toUpperCase(),
        description: groupDescription.trim(),
      }).unwrap();

      toast.success("تم إنشاء Storage Group بنجاح");

      setGroupDescription("");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  async function handleLinkShare(event: React.FormEvent) {
    event.preventDefault();

    if (!linkGroupId || !linkShareId || !linkPath.trim()) {
      toast.error("أكمل بيانات ربط المشاركة");
      return;
    }

    try {
      await addShareToGroup({
        groupId: Number(linkGroupId),
        shareId: Number(linkShareId),
        relativePath: linkPath.trim(),
        priority: Number(linkPriority),
      }).unwrap();

      toast.success("تم ربط المشاركة بالمجموعة بنجاح");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  async function handleTestServer(server: StorageServer) {
    try {
      const result = await testServer(server.Id).unwrap();

      if (result.status === "ONLINE") {
        toast.success("السيرفر متصل بنجاح");
      } else {
        toast.warning("السيرفر غير متصل");
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  function changeBrowseMode(mode: BrowseMode) {
    setBrowseMode(mode);
    setCurrentPath("");
    setSearch("");
    setPage(1);
  }

  function openFolder(entry: StorageEntry) {
    if (!entry.isDirectory) return;

    setCurrentPath((previous) =>
      previous
        ? `${previous}/${entry.name}`
        : entry.name
    );

    setPage(1);
  }

  function goToParentFolder() {
    if (!currentPath) return;

    const parts = currentPath.split("/").filter(Boolean);
    parts.pop();

    setCurrentPath(parts.join("/"));
    setPage(1);
  }

  function refreshBrowser() {
    if (browseMode === "share") {
      void shareBrowse.refetch();
    } else {
      void groupBrowse.refetch();
    }
  }

  function selectShareForBrowser(value: string) {
    setSelectedShareId(value);
    setCurrentPath("");
    setPage(1);
  }

  function selectGroupForBrowser(value: string) {
    setSelectedGroupId(value);
    setCurrentPath("");
    setPage(1);
  }

  function getBrowseErrorMessage() {
    return getApiErrorMessage(browseError);
  }

  // ===================================================
  // LOADING / AUTH
  // ===================================================

  if (authLoading) {
    return (
      <main
        dir="rtl"
        className="flex min-h-[calc(100vh-74px)] items-center justify-center bg-[#FFFDF8] dark:bg-[#1F1D1A]"
      >
        <Loader2 className="animate-spin text-[#C77A00] dark:text-[#F7B83E]" size={32} />
      </main>
    );
  }

  if (!isAuthenticated) return null;

  // ===================================================
  // PAGE
  // ===================================================

  return (
    <main
      dir="rtl"
      className="min-h-screen w-full bg-[#FFFDF8] px-4 py-6 text-[#363636] transition-colors duration-300 sm:px-6 lg:px-8 dark:bg-[#1F1D1A] dark:text-[#FAF6EC]"
    >
      <div className="mx-auto w-full">

        {/* =========================================
            HEADER
        ========================================= */}

        <section className={`relative mb-6 overflow-hidden rounded-3xl border px-5 py-7 shadow-[0_18px_45px_rgba(154,91,0,0.07)] sm:px-7 lg:px-9 ${
          darkMode
            ? "border-[#4A443B] bg-[linear-gradient(120deg,#1F1D1A_0%,#302B24_55%,#59401F_130%)]"
            : "border-[#F0E2C3] bg-[linear-gradient(120deg,#FFFDF8_0%,#FFF3D8_55%,#F7E5BB_130%)]"
        }`}>
          <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-[#F7B83E]/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-bold text-[#C77A00] dark:text-[#F7D75A]">
                <ShieldCheck size={16} />
                ADMINISTRATION / IT CONTROL
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                إدارة التخزين
                <span className="mt-2 block text-lg font-bold text-[#A96B08] dark:text-[#F7B83E] sm:text-xl">
                  Storage Management
                </span>
              </h1>

              <p className="mt-3 max-w-2xl text-xs leading-7 text-[#5E5A52] dark:text-[#B8B0A0] sm:text-sm">
                إدارة سيرفرات التخزين والمجلدات المشتركة ومجموعات الملفات،
                وتصفح محتويات الشبكة من مكان واحد.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#E6DCC6] bg-white/70 px-4 py-2.5 text-xs font-bold text-[#5E5A52] dark:border-[#66502D] dark:bg-[#2E2A25]/70 dark:text-[#E6E0D3]">
                <Wifi size={15} className="text-[#C77A00] dark:text-[#F7B83E]" />
                Network Storage
              </span>

              <button
                onClick={() => {
                  void refetchServers();
                  void refetchShares();
                  void refetchGroups();
                }}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#F7B83E] px-4 text-xs font-extrabold text-[#2B2B2B] transition hover:bg-[#F0A81F]"
              >
                <RefreshCw size={15} />
                تحديث البيانات
              </button>
            </div>
          </div>
        </section>

        {/* =========================================
            NAVIGATION
        ========================================= */}

        <div className="mb-6 flex gap-2 overflow-x-auto rounded-2xl border border-[#E6DCC6] bg-white p-2 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25]">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-w-fit items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition ${
                  active
                    ? "bg-[#F7B83E] text-[#2B2B2B] shadow-sm"
                    : "text-[#766F63] hover:bg-[#FFF6E0] hover:text-[#C77A00] dark:text-[#B8B0A0] dark:hover:bg-[#26231F] dark:hover:text-[#F7B83E]"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* =========================================
            OVERVIEW
        ========================================= */}

        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Storage Servers"
                value={serversLoading ? "..." : servers.length}
                description="إجمالي السيرفرات المسجلة"
                icon={Server}
              />

              <StatCard
                title="Online Servers"
                value={serversLoading ? "..." : onlineServers}
                description="السيرفرات المتصلة"
                icon={Wifi}
              />

              <StatCard
                title="Shared Folders"
                value={sharesLoading ? "..." : activeShares}
                description="المشاركات النشطة"
                icon={HardDrive}
              />

              <StatCard
                title="Storage Groups"
                value={groupsLoading ? "..." : activeGroups}
                description={`${totalConfiguredShares} ربط بين المجموعات والمشاركات`}
                icon={Database}
              />
            </div>

            <section className="rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25] sm:p-6">
              <SectionTitle
                title="Storage Servers"
                description="حالة السيرفرات المسجلة في النظام"
                icon={Server}
              />

              {serversLoading ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="animate-spin text-[#C77A00] dark:text-[#F7B83E]" />
                </div>
              ) : servers.length === 0 ? (
                <EmptyState message="لا توجد Storage Servers مسجلة حتى الآن" />
              ) : (
                <div className="grid gap-4 lg:grid-cols-2">
                  {servers.map((server) => (
                    <ServerCard
                      key={server.Id}
                      server={server}
                      onTest={() => handleTestServer(server)}
                      testing={testServerState.isLoading}
                    />
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25] sm:p-6">
              <SectionTitle
                title="Storage Groups"
                description="المجموعات ومسارات التخزين المرتبطة بها"
                icon={Database}
              />

              {groupsLoading ? (
                <div className="flex justify-center py-10">
                  <Loader2 className="animate-spin text-[#C77A00] dark:text-[#F7B83E]" />
                </div>
              ) : groups.length === 0 ? (
                <EmptyState message="لا توجد Storage Groups" />
              ) : (
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {groups.map((group) => (
                    <GroupCard key={group.Id} group={group} />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* =========================================
            SERVERS & SHARES
        ========================================= */}

        {activeTab === "servers" && (
          <div className="grid items-start gap-5 xl:grid-cols-2">

            <section className="rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25] sm:p-6">
              <SectionTitle
                title="إضافة Storage Server"
                description="تسجيل جهاز جديد يحتوي على Network Shared Folders"
                icon={Server}
              />

              <form onSubmit={handleCreateServer} className="space-y-4">
                <Field
                  label="Server Name"
                  value={serverName}
                  onChange={setServerName}
                  placeholder="Main Storage Server"
                />

                <Field
                  label="Host / Computer Name"
                  value={serverHost}
                  onChange={setServerHost}
                  placeholder="DESKTOP-S4TIA9N"
                />

                <div className="rounded-xl bg-[#FFF6E0] p-3 text-xs leading-6 text-[#76501A] dark:bg-[#F7B83E]/10 dark:text-[#E6D0A0]">
                  أدخل اسم الجهاز أو عنوان IP فقط، وليس مسار المشاركة الكامل.
                  مثال: DESKTOP-S4TIA9N
                </div>

                <PrimaryButton
                  type="submit"
                  disabled={createServerState.isLoading}
                >
                  {createServerState.isLoading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Plus size={16} />
                  )}
                  إضافة السيرفر
                </PrimaryButton>
              </form>
            </section>

            <section className="rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25] sm:p-6">
              <SectionTitle
                title="إضافة Shared Folder"
                description="تسجيل مجلد مشترك موجود على أحد السيرفرات"
                icon={HardDrive}
              />

              <form onSubmit={handleCreateShare} className="space-y-4">
                <SelectField
                  label="Storage Server"
                  value={shareServerId}
                  onChange={setShareServerId}
                >
                  <option value="">اختر السيرفر</option>
                  {servers.map((server) => (
                    <option key={server.Id} value={server.Id}>
                      {server.Name} — {server.Host}
                    </option>
                  ))}
                </SelectField>

                <Field
                  label="Share Name"
                  value={shareName}
                  onChange={setShareName}
                  placeholder="Shared"
                />

                <div className="rounded-xl bg-[#FFF6E0] p-3 text-xs leading-6 text-[#76501A] dark:bg-[#F7B83E]/10 dark:text-[#E6D0A0]">
                  مثال: لو Host هو DESKTOP-S4TIA9N واسم المشاركة Shared،
                  سيصبح المسار \\DESKTOP-S4TIA9N\Shared.
                </div>

                <PrimaryButton
                  type="submit"
                  disabled={createShareState.isLoading}
                >
                  {createShareState.isLoading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Plus size={16} />
                  )}
                  إضافة المشاركة
                </PrimaryButton>
              </form>
            </section>

            <section className="xl:col-span-2 rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25] sm:p-6">
              <SectionTitle
                title="Registered Servers"
                description="السيرفرات المسجلة وإمكانية اختبار الاتصال"
                icon={Activity}
              />

              {serversLoading ? (
                <LoadingState />
              ) : (
                <div className="space-y-3">
                  {servers.map((server) => (
                    <ServerCard
                      key={server.Id}
                      server={server}
                      onTest={() => handleTestServer(server)}
                      testing={testServerState.isLoading}
                    />
                  ))}
                </div>
              )}
            </section>

            <section className="xl:col-span-2 rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25] sm:p-6">
              <SectionTitle
                title="Registered Shares"
                description="المجلدات المشتركة المسجلة في النظام"
                icon={Folder}
              />

              {sharesLoading ? (
                <LoadingState />
              ) : shares.length === 0 ? (
                <EmptyState message="لا توجد Shared Folders" />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-162.5 text-right text-xs">
                    <thead>
                      <tr className="border-b border-[#E6DCC6] text-[#766F63] dark:border-[#4A443B] dark:text-[#B8B0A0]">
                        <th className="px-3 py-3">Share Name</th>
                        <th className="px-3 py-3">Storage Server</th>
                        <th className="px-3 py-3">Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {shares.map((share) => (
                        <tr
                          key={share.Id}
                          className="border-b border-[#F0E9DC] last:border-0 dark:border-[#4A443B]/60"
                        >
                          <td className="px-3 py-4 font-bold">
                            {share.Name}
                          </td>
                          <td className="px-3 py-4 text-[#766F63] dark:text-[#B8B0A0]">
                            {share.Storage?.Name || `Server #${share.StorageId}`}
                          </td>
                          <td className="px-3 py-4">
                            <StatusBadge status={share.IsActive ? "ONLINE" : "OFFLINE"} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}

        {/* =========================================
            GROUPS
        ========================================= */}

        {activeTab === "groups" && (
          <div className="grid items-start gap-5 xl:grid-cols-2">

            <section className="rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25] sm:p-6">
              <SectionTitle
                title="إنشاء Storage Group"
                description="إنشاء مجموعة جديدة حسب نوع الملفات"
                icon={Database}
              />

              <form onSubmit={handleCreateGroup} className="space-y-4">
                <SelectField
                  label="Group Name"
                  value={groupName}
                  onChange={setGroupName}
                >
                  {groupOptions.map((option) => (
                    <option key={option.name} value={option.name}>
                      {option.name}
                    </option>
                  ))}
                </SelectField>

                <Field
                  label="Description"
                  value={groupDescription}
                  onChange={setGroupDescription}
                  placeholder="Video storage"
                />

                <PrimaryButton
                  type="submit"
                  disabled={createGroupState.isLoading}
                >
                  {createGroupState.isLoading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Plus size={16} />
                  )}
                  إنشاء المجموعة
                </PrimaryButton>
              </form>
            </section>

            <section className="rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25] sm:p-6">
              <SectionTitle
                title="ربط Share بمجموعة"
                description="تحديد المجلد الفعلي الذي ستستخدمه المجموعة"
                icon={Settings2}
              />

              <form onSubmit={handleLinkShare} className="space-y-4">
                <SelectField
                  label="Storage Group"
                  value={linkGroupId}
                  onChange={(value) => {
                    setLinkGroupId(value);

                    const group = groups.find(
                      (item) => String(item.Id) === value
                    );

                    const option = groupOptions.find(
                      (item) => item.name === group?.Name
                    );

                    if (option) setLinkPath(option.path);
                  }}
                >
                  <option value="">اختر المجموعة</option>
                  {groups.map((group) => (
                    <option key={group.Id} value={group.Id}>
                      {group.Name}
                    </option>
                  ))}
                </SelectField>

                <SelectField
                  label="Storage Share"
                  value={linkShareId}
                  onChange={setLinkShareId}
                >
                  <option value="">اختر المشاركة</option>
                  {shares.map((share) => (
                    <option key={share.Id} value={share.Id}>
                      {share.Name}
                    </option>
                  ))}
                </SelectField>

                <Field
                  label="Relative Path"
                  value={linkPath}
                  onChange={setLinkPath}
                  placeholder="ArchiveStorage/Videos"
                />

                <Field
                  label="Priority"
                  type="number"
                  value={linkPriority}
                  onChange={setLinkPriority}
                  placeholder="1"
                />

                <PrimaryButton
                  type="submit"
                  disabled={addShareState.isLoading}
                >
                  {addShareState.isLoading ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Plus size={16} />
                  )}
                  ربط المشاركة
                </PrimaryButton>
              </form>
            </section>

            <section className="xl:col-span-2 rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25] sm:p-6">
              <SectionTitle
                title="Configured Groups"
                description="المجموعات ومسارات التخزين الخاصة بها"
                icon={Database}
              />

              {groupsLoading ? (
                <LoadingState />
              ) : groups.length === 0 ? (
                <EmptyState message="لا توجد مجموعات تخزين" />
              ) : (
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {groups.map((group) => (
                    <GroupCard key={group.Id} group={group} />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* =========================================
            STORAGE BROWSER
        ========================================= */}

        {activeTab === "browser" && (
          <section className="overflow-hidden rounded-2xl border border-[#E6DCC6] bg-white shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25]">

            <div className="border-b border-[#E6DCC6] p-5 dark:border-[#4A443B] sm:p-6">
              <SectionTitle
                title="Storage Browser"
                description="تصفح المجلدات والملفات الموجودة فعليًا على Network Storage"
                icon={FolderOpen}
              />

              <div className="grid gap-4 md:grid-cols-2">
                <SelectField
                  label="Browse Type"
                  value={browseMode}
                  onChange={(value) => changeBrowseMode(value as BrowseMode)}
                >
                  <option value="share">Browse Shared Folder</option>
                  <option value="group">Browse Storage Group</option>
                </SelectField>

                {browseMode === "share" ? (
                  <SelectField
                    label="Shared Folder"
                    value={selectedShareId}
                    onChange={selectShareForBrowser}
                  >
                    <option value="">اختر Shared Folder</option>
                    {shares.map((share) => (
                      <option key={share.Id} value={share.Id}>
                        {share.Name}
                      </option>
                    ))}
                  </SelectField>
                ) : (
                  <SelectField
                    label="Storage Group"
                    value={selectedGroupId}
                    onChange={selectGroupForBrowser}
                  >
                    <option value="">اختر Storage Group</option>
                    {groups.map((group) => (
                      <option key={group.Id} value={group.Id}>
                        {group.Name}
                      </option>
                    ))}
                  </SelectField>
                )}
              </div>
            </div>

            <div className="space-y-4 p-5 sm:p-6">

              {/* BREADCRUMB */}

              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex min-w-0 items-center gap-2 overflow-x-auto text-xs">
                  <button
                    onClick={() => {
                      setCurrentPath("");
                      setPage(1);
                    }}
                    className="shrink-0 font-bold text-[#C77A00] hover:text-[#A96B08] dark:text-[#F7B83E]"
                  >
                    {browseMode === "share"
                      ? selectedShare?.Name || "Shared"
                      : selectedGroup?.Name || "Group"}
                  </button>

                  {currentPath.split("/").filter(Boolean).map((part, index, all) => (
                    <div key={`${part}-${index}`} className="flex shrink-0 items-center gap-2">
                      <ChevronLeft size={13} className="text-[#A69E91]" />
                      <button
                        onClick={() => {
                          setCurrentPath(all.slice(0, index + 1).join("/"));
                          setPage(1);
                        }}
                        className={`font-semibold ${
                          index === all.length - 1
                            ? "text-[#363636] dark:text-[#FAF6EC]"
                            : "text-[#8F887A] hover:text-[#C77A00]"
                        }`}
                      >
                        {part}
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative min-w-45 flex-1">
                    <Search
                      size={15}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8F887A]"
                    />
                    <input
                      value={search}
                      onChange={(event) => {
                        setSearch(event.target.value);
                        setPage(1);
                      }}
                      placeholder="بحث في الملفات..."
                      className="h-10 w-full rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] pr-9 pl-3 text-xs outline-none focus:border-[#E8890C] dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC]"
                    />
                  </div>

                  <button
                    onClick={goToParentFolder}
                    disabled={!currentPath}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-[#E6DCC6] text-[#766F63] transition hover:bg-[#FFF6E0] hover:text-[#C77A00] disabled:opacity-40 dark:border-[#4A443B] dark:text-[#B8B0A0] dark:hover:bg-[#26231F]"
                    title="المجلد السابق"
                  >
                    <ArrowUp size={16} />
                  </button>

                  <button
                    onClick={refreshBrowser}
                    disabled={browseLoading}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-[#E6DCC6] text-[#766F63] transition hover:bg-[#FFF6E0] hover:text-[#C77A00] dark:border-[#4A443B] dark:text-[#B8B0A0] dark:hover:bg-[#26231F]"
                    title="تحديث"
                  >
                    <RefreshCw
                      size={16}
                      className={browseLoading ? "animate-spin" : ""}
                    />
                  </button>
                </div>
              </div>

              {/* CURRENT LOCATION */}

              {browseMode === "share" && selectedShare && (
                <div className="flex items-center gap-2 rounded-xl bg-[#FFF6E0] px-4 py-3 text-xs text-[#76501A] dark:bg-[#F7B83E]/10 dark:text-[#E6D0A0]">
                  <HardDrive size={16} />
                  <span className="font-bold">Share:</span>
                  {selectedShare.Name}
                  <span className="mr-auto text-[10px] opacity-75">
                    ID: {selectedShare.Id}
                  </span>
                </div>
              )}

              {/* CONTENT */}

              {!selectedShareId && browseMode === "share" ? (
                <EmptyState message="اختر Shared Folder لبدء التصفح" />
              ) : !selectedGroupId && browseMode === "group" ? (
                <EmptyState message="اختر Storage Group لبدء التصفح" />
              ) : browseLoading && !browseResponse ? (
                <LoadingState />
              ) : browseError ? (
                <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
                  {getBrowseErrorMessage()}
                </div>
              ) : browseResponse?.data?.length ? (
                <>
                  <div className="overflow-x-auto rounded-xl border border-[#E6DCC6] dark:border-[#4A443B]">
                    <table className="w-full min-w-162.5 text-right text-xs">
                      <thead className="bg-[#FFF9EA] dark:bg-[#26231F]">
                        <tr className="text-[#766F63] dark:text-[#B8B0A0]">
                          <th className="px-4 py-3">الاسم</th>
                          <th className="px-4 py-3">النوع</th>
                          <th className="px-4 py-3">الحجم</th>
                          <th className="px-4 py-3">آخر تعديل</th>
                          <th className="px-4 py-3">الإجراء</th>
                        </tr>
                      </thead>

                      <tbody>
                        {browseResponse.data.map((entry, index) => {
                          const Icon = getFileIcon(entry);

                          return (
                            <tr
                              key={`${entry.relativePath}-${index}`}
                              className="border-t border-[#F0E9DC] transition hover:bg-[#FFFDF8] dark:border-[#4A443B]/60 dark:hover:bg-[#26231F]"
                            >
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-3">
                                  <span className={`grid h-9 w-9 place-items-center rounded-lg ${
                                    entry.isDirectory
                                      ? "bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]"
                                      : "bg-[#F5F1E8] text-[#766F63] dark:bg-[#35312B] dark:text-[#B8B0A0]"
                                  }`}>
                                    <Icon size={17} />
                                  </span>

                                  <div className="min-w-0">
                                    <p className="max-w-65 truncate font-bold text-[#363636] dark:text-[#FAF6EC]">
                                      {entry.name}
                                    </p>
                                    <p className="mt-1 max-w-65 truncate text-[10px] text-[#8F887A]" dir="ltr">
                                      {entry.relativePath}
                                    </p>
                                  </div>
                                </div>
                              </td>

                              <td className="px-4 py-3 text-[#766F63] dark:text-[#B8B0A0]">
                                {entry.isDirectory ? "مجلد" : entry.extension || "ملف"}
                              </td>

                              <td className="px-4 py-3 tabular-nums text-[#766F63] dark:text-[#B8B0A0]">
                                {entry.isDirectory ? "—" : formatBytes(entry.size)}
                              </td>

                              <td className="px-4 py-3 text-[#766F63] dark:text-[#B8B0A0]">
                                {formatDate(entry.modifiedAt)}
                              </td>

                              <td className="px-4 py-3">
                                {entry.isDirectory ? (
                                  <button
                                    onClick={() => openFolder(entry)}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFF6E0] px-3 py-2 text-[10px] font-bold text-[#C77A00] transition hover:bg-[#F7B83E] hover:text-[#2B2B2B] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E] dark:hover:bg-[#F7B83E] dark:hover:text-[#2B2B2B]"
                                  >
                                    فتح
                                    <ChevronLeft size={13} />
                                  </button>
                                ) : (
                                  <span className="text-[10px] text-[#8F887A]">
                                    ملف
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#766F63] dark:text-[#B8B0A0]">
                      إجمالي العناصر:{" "}
                      <strong className="text-[#363636] dark:text-[#FAF6EC]">
                        {browseResponse.pagination.total}
                      </strong>
                    </p>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setPage((value) => Math.max(1, value - 1))}
                        disabled={page <= 1}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-[#E6DCC6] disabled:opacity-40 dark:border-[#4A443B]"
                      >
                        <ChevronRight size={16} />
                      </button>

                      <span className="text-xs font-bold tabular-nums">
                        {page}
                      </span>

                      <button
                        onClick={() => setPage((value) => value + 1)}
                        disabled={!browseResponse.pagination.hasMore}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-[#E6DCC6] disabled:opacity-40 dark:border-[#4A443B]"
                      >
                        <ChevronLeft size={16} />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <EmptyState
                  message={
                    search
                      ? "لا توجد نتائج مطابقة للبحث"
                      : "هذا المجلد فارغ"
                  }
                />
              )}
            </div>
          </section>
        )}

        {/* FOOTER */}

        <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-[#8F887A]">
          <ShieldCheck size={13} className="text-[#C77A00] dark:text-[#F7B83E]" />
          Storage Management · Admin Control Panel
        </div>
      </div>
    </main>
  );
}

// =====================================================
// SUB COMPONENTS
// =====================================================

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex min-h-36 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#E6DCC6] bg-[#FFFDF8] px-4 py-8 text-center dark:border-[#4A443B] dark:bg-[#26231F]">
      <FolderOpen size={30} className="text-[#C77A00]/60 dark:text-[#F7B83E]/60" />
      <p className="text-xs text-[#766F63] dark:text-[#B8B0A0]">
        {message}
      </p>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex justify-center py-10">
      <Loader2 size={25} className="animate-spin text-[#C77A00] dark:text-[#F7B83E]" />
    </div>
  );
}

function ServerCard({
  server,
  onTest,
  testing,
}: {
  server: StorageServer;
  onTest: () => void;
  testing: boolean;
}) {
  return (
    <div className="rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] p-4 dark:border-[#4A443B] dark:bg-[#26231F]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]">
            <Server size={21} />
          </div>

          <div>
            <h3 className="text-sm font-extrabold">
              {server.Name}
            </h3>
            <p className="mt-1 text-xs text-[#766F63] dark:text-[#B8B0A0]" dir="ltr">
              {server.Host}
            </p>
          </div>
        </div>

        <StatusBadge status={server.Status} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DCC6] pt-3 dark:border-[#4A443B]">
        <p className="text-[10px] text-[#8F887A]">
          آخر فحص: {formatDate(server.LastChecked || undefined)}
        </p>

        <button
          onClick={onTest}
          disabled={testing}
          className="inline-flex items-center gap-2 rounded-lg bg-[#FFF6E0] px-3 py-2 text-[10px] font-bold text-[#C77A00] transition hover:bg-[#F7B83E] hover:text-[#2B2B2B] disabled:opacity-50 dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]"
        >
          {testing ? (
            <Loader2 size={13} className="animate-spin" />
          ) : (
            <RefreshCw size={13} />
          )}
          اختبار الاتصال
        </button>
      </div>
    </div>
  );
}

function GroupCard({ group }: { group: StorageGroup }) {
  const option = groupOptions.find(
    (item) => item.name === group.Name
  );

  const Icon = option?.icon || Database;

  return (
    <div className="rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] p-4 transition hover:border-[#E8890C]/60 dark:border-[#4A443B] dark:bg-[#26231F]">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]">
          <Icon size={21} />
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-extrabold">
            {group.Name}
          </h3>
          <p className="mt-1 text-[10px] text-[#8F887A]">
            {group.Description || "بدون وصف"}
          </p>
        </div>
      </div>

      <div className="mt-4 border-t border-[#E6DCC6] pt-3 dark:border-[#4A443B]">
        <p className="mb-2 text-[10px] font-bold text-[#766F63] dark:text-[#B8B0A0]">
          Storage Locations
        </p>

        {group.Shares?.length ? (
          <div className="space-y-2">
            {group.Shares.map((relation) => (
              <div
                key={relation.Id}
                className="rounded-lg bg-white px-3 py-2 dark:bg-[#2E2A25]"
              >
                <p className="text-[10px] font-bold">
                  {relation.Share?.Name || `Share #${relation.ShareId}`}
                </p>
                <p className="mt-1 break-all text-[10px] text-[#8F887A]" dir="ltr">
                  {relation.RelativePath || "No relative path"}
                </p>
                <p className="mt-1 text-[9px] text-[#8F887A]">
                  Priority: {relation.Priority}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[10px] text-amber-700 dark:text-amber-400">
            لم يتم ربط أي Share بهذه المجموعة
          </p>
        )}
      </div>
    </div>
  );
}
