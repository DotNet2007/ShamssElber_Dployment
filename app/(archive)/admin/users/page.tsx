"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  Plus,
  Search,
  X,
  Home,
  ChevronLeft,
  Users,
  UserRound,
  ShieldCheck,
  Eye,
  Mail,
  Phone,
  Power,
  UserCheck,
  UserX,
  ArrowUpDown,
  ChevronUp,
  ChevronDown,
  Pencil,
} from "lucide-react";

import { toast } from "sonner";

import { useSavedTheme } from "@/app/components/Layout/navbar";
import {
  CreatedUser,
  UserRoleFilter,
  UserSortBy,
  UserSortOrder,
  useGetUsersQuery,
  useUpdateUserStatusMutation,
  useDeleteUserMutation,
} from "@/app/services/users-api";

// =====================================================
// HELPERS
// =====================================================

function getApiErrorMessage(error: unknown) {
  if (typeof error === "object" && error !== null) {
    const value = error as {
      data?: { message?: string };
      error?: string;
    };

    return (
      value.data?.message ||
      value.error ||
      "حدث خطأ غير متوقع"
    );
  }

  return "حدث خطأ غير متوقع";
}

function getUserRole(user: CreatedUser) {
  if (user.IsAdmin === true) return "ADMIN";
  if (user.IsViewer === true) return "VIEWER";
  return "EMPLOYEE";
}

function getRoleLabel(user: CreatedUser) {
  switch (getUserRole(user)) {
    case "ADMIN":
      return "Admin";
    case "VIEWER":
      return "Viewer";
    default:
      return "Data Entry";
  }
}

function getRoleStyle(user: CreatedUser, darkMode: boolean) {
  const role = getUserRole(user);

  if (role === "ADMIN") {
    return darkMode
      ? "bg-purple-500/15 text-purple-300"
      : "bg-purple-50 text-purple-700";
  }

  if (role === "VIEWER") {
    return darkMode
      ? "bg-blue-500/15 text-blue-300"
      : "bg-blue-50 text-blue-700";
  }

  return darkMode
    ? "bg-[#F7B83E]/15 text-[#F7D75A]"
    : "bg-[#FFF0C7] text-[#9A5B00]";
}

// =====================================================
// SORTABLE TABLE HEADER
// Keep this component outside UsersListPage to preserve
// component identity between renders.
// =====================================================

interface SortableHeaderProps {
  label: string;
  column: UserSortBy;
  sortBy: UserSortBy;
  sortOrder: UserSortOrder;
  onSort: (column: UserSortBy) => void;
}

function SortableHeader({
  label,
  column,
  sortBy,
  sortOrder,
  onSort,
}: SortableHeaderProps) {
  const isActive = sortBy === column;

  return (
    <button
      type="button"
      onClick={() => onSort(column)}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
        isActive ? "text-[#C77A00]" : "hover:text-[#C77A00]"
      }`}
      title={`ترتيب حسب ${label}`}
      aria-label={`ترتيب حسب ${label}`}
    >
      {label}
      {isActive ? (
        sortOrder === "asc" ? (
          <ChevronUp size={14} />
        ) : (
          <ChevronDown size={14} />
        )
      ) : (
        <ArrowUpDown size={13} className="opacity-50" />
      )}
    </button>
  );
}

// =====================================================
// MAIN PAGE
// =====================================================

export default function UsersListPage() {
  const router = useRouter();
  const darkMode = useSavedTheme();

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRoleFilter>("ALL");
  const [sortBy, setSortBy] = useState<UserSortBy>("Code");
  const [sortOrder, setSortOrder] = useState<UserSortOrder>("desc");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  // Debounce the search input so each keystroke does not trigger an API request.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);

    return () => window.clearTimeout(timer);
  }, [search]);

  // Search, role, sort and pagination are handled by the backend.
  const {
    data,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useGetUsersQuery({
    search: debouncedSearch,
    role: roleFilter,
    sortBy,
    sortOrder,
    page,
    limit,
  });

  const [updateUserStatus, { isLoading: isUpdatingStatus }] =
    useUpdateUserStatusMutation();

  const [deleteUser, { isLoading: isDeleting }] =
    useDeleteUserMutation();

  const records = data?.data ?? [];
  const activeCount = data?.meta.activeCount ?? 0;
  const inactiveCount = data?.meta.inactiveCount ?? 0;
  const totalCount = data?.meta.totalCount ?? 0;
  const totalPages = data?.meta.totalPages ?? 0;
  const currentPage = data?.meta.currentPage ?? page;
  const pageSize = data?.meta.pageSize ?? limit;

  const handleRoleChange = (value: UserRoleFilter) => {
    setRoleFilter(value);
    setPage(1);
  };

  const handleSort = (column: UserSortBy) => {
    if (sortBy === column) {
      setSortOrder((current) => current === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
    setPage(1);
  };

  const cardClass = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
    : "border-[#E6DCC6] bg-white text-[#4A4A4A]";

  const headingClass = darkMode
    ? "text-[#FAF6EC]"
    : "text-[#363636]";

  const mutedClass = darkMode
    ? "text-[#B8B0A0]"
    : "text-[#766F63]";

  // ================================================
  // NAVIGATION
  // ================================================

  const addUser = () => {
    router.push("/admin/users/add");
  };

  const editUser = (code: number) => {
    router.push(`/admin/users/edit/${code}`);
  };

  // ================================================
  // ACTIVATE / DEACTIVATE
  // ================================================

  const handleToggleStatus = async (user: CreatedUser) => {
    const nextStatus = user.IsActive !== true;

    try {
      await updateUserStatus({
        code: user.Code,
        isActive: nextStatus,
      }).unwrap();

      toast.success(
        nextStatus
          ? "تم تفعيل المستخدم بنجاح"
          : "تم إيقاف المستخدم بنجاح"
      );
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  };

  // ================================================
  // DELETE USER
  // ================================================

//   const handleDelete = async (user: CreatedUser) => {
//     const confirmed = window.confirm(
//       `هل تريد إيقاف المستخدم "${user.DescA || user.UserName}"؟ سيظل سجله محفوظًا ولن يتمكن من تسجيل الدخول.`
//     );

//     if (!confirmed) return;

//     try {
//       await deleteUser(user.Code).unwrap();

//       toast.success("تم إيقاف المستخدم بنجاح");
//     } catch (error) {
//       toast.error(getApiErrorMessage(error));
//     }
//   };

  // ================================================
  // USER STATUS
  // ================================================

  const StatusBadge = ({ user }: { user: CreatedUser }) => {
    const isActive = user.IsActive === true;

    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold ${
          isActive
            ? darkMode
              ? "bg-emerald-500/15 text-emerald-300"
              : "bg-emerald-50 text-emerald-700"
            : darkMode
              ? "bg-red-500/15 text-red-300"
              : "bg-red-50 text-red-700"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isActive ? "bg-emerald-500" : "bg-red-500"
          }`}
        />
        {isActive ? "نشط" : "غير نشط"}
      </span>
    );
  };

  // ================================================
  // USER ACTIONS
  // ================================================

  const UserActions = ({ user }: { user: CreatedUser }) => {
    const isActive = user.IsActive === true;

    return (
      <div className="flex items-center gap-2">

        <button
          type="button"
          onClick={() => editUser(user.Code)}
          disabled={isUpdatingStatus || isDeleting}
          title="إيقاف المستخدم"
          className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 font-semibold transition ${
            darkMode
            ? "border-[#66583D] bg-[#3D3320] text-[#F7D75A] hover:bg-[#514329]"
            : "border-[#F0D9A6] bg-[#FFF6E0] text-[#9A5B00] hover:bg-[#FFF0C7]"
            }`}
        >
          <Pencil size={14} />
          تعديل
        </button>
        
        
        <button
          type="button"
          onClick={() => handleToggleStatus(user)}
          disabled={isUpdatingStatus || isDeleting}
          title={isActive ? "إيقاف المستخدم" : "تفعيل المستخدم"}
          className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border px-3 text-[11px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
            isActive
              ? "inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-500/20 px-3 font-semibold text-red-500 transition hover:bg-red-500/10 disabled:opacity-50"
              : darkMode
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
          }`}
        >
          <Power size={14} />
          {isActive ? "إيقاف" : "تفعيل"}
        </button>


      </div>
    );
  };

  // ================================================
  // RENDER
  // ================================================

  return (
    <main
      dir="rtl"
      className={`h-fit min-h-screen w-full px-4 pb-8 pt-7 transition-colors duration-200 sm:px-6 lg:px-5 ${
        darkMode
          ? "bg-[#1F1D1A] text-[#E6E0D3]"
          : "bg-[#FFFDF8] text-[#4A4A4A]"
      }`}
    >
      {/* BREADCRUMB */}

      <nav
        aria-label="مسار التنقل"
        className={`mb-6 flex flex-wrap items-center gap-2 text-sm ${
          darkMode ? "text-[#B8B0A0]" : "text-slate-500"
        }`}
      >
        <Link
          href="/"
          className={`inline-flex items-center gap-1.5 transition-colors ${
            darkMode
              ? "text-[#B8B0A0] hover:text-[#F7B83E]"
              : "text-slate-500 hover:text-[#F7B83E]"
          }`}
        >
          <Home size={15} strokeWidth={1.8} />
          <span>الرئيسية</span>
        </Link>

        <ChevronLeft
          size={15}
          className={darkMode ? "text-[#8F887A]" : "text-slate-400"}
        />

        <span
          aria-current="page"
          className={`font-semibold ${
            darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"
          }`}
        >
          إدارة المستخدمون
        </span>
      </nav>

      {/* MAIN CONTAINER */}

      <section
        className={`overflow-hidden rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] ${cardClass}`}
      >


        {/* TOOLBAR */}
        <div
        dir="rtl"
        className={`flex w-full flex-col gap-4 border-b px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between ${
            darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
        }`}
        >
        {/* TITLE */}
        <div className="flex shrink-0 items-center gap-2">
            <Users
            size={19}
            className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}
            />

            <h2 className={`whitespace-nowrap text-base font-bold ${headingClass}`}>
            كل المستخدمين
            </h2>

            <span
            className={`flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-xs font-bold ${
                darkMode
                ? "bg-[#3D3320] text-[#F7D75A]"
                : "bg-[#FFF0C7] text-[#9A5B00]"
            }`}
            >
            {totalCount}
            </span>
        </div>

        {/* ACTIONS */}
        <div className="flex min-w-0 w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:w-auto lg:flex-none lg:flex-nowrap">

            {/* SEARCH */}
            <div className="relative min-w-0 w-full sm:flex-1 lg:w-90 lg:flex-none">
            <Search
                size={16}
                className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${mutedClass}`}
            />

            <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="بحث بالاسم أو اسم المستخدم أو البريد..."
                className={`h-10 w-full rounded-lg border py-2 pl-9 pr-9 text-xs outline-none transition focus:ring-2 ${
                darkMode
                    ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7B83E] focus:ring-[#F7B83E]/20"
                    : "border-[#E6DCC6] bg-white text-[#4A4A4A] placeholder:text-[#9A9285] focus:border-[#B86E00] focus:ring-[#B86E00]/15"
                }`}
            />

            {search && (
                <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="مسح البحث"
                title="مسح البحث"
                className={`absolute left-2 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-md transition ${
                    darkMode
                    ? "text-[#A9A092] hover:bg-[#403A32] hover:text-white"
                    : "text-[#8A8275] hover:bg-[#F3EDE2] hover:text-[#363636]"
                }`}
                >
                <X size={15} />
                </button>
            )}
            </div>

            {/* SERVER-SIDE ROLE FILTER */}
            <div className="relative">
            <select
                value={roleFilter}
                onChange={(event) =>
                handleRoleChange(event.target.value as UserRoleFilter)
                }
                aria-label="تصفية حسب الصلاحية"
                className={`h-10 w-full appearance-none rounded-lg border py-2 pl-9 pr-3 text-xs outline-none transition focus:ring-2 ${
                darkMode
                    ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] focus:border-[#F7B83E] focus:ring-[#F7B83E]/20"
                    : "border-[#E6DCC6] bg-white text-[#4A4A4A] focus:border-[#B86E00] focus:ring-[#B86E00]/15"
                }`}
            >
                <option value="ALL">All</option>
                <option value="ADMIN">Admin</option>
                <option value="EMPLOYEE">Data Entry</option>
                <option value="VIEWER">Viewer</option>
            </select>

            {/* CUSTOM SVG ARROW */}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${
                darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"
                }`}
                aria-hidden="true"
            >
                <path d="m6 9 6 6 6-6" />
            </svg>
            </div>

            {/* SUMMARY */}
            <div className="flex shrink-0 items-center gap-2">
            <span
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-[11px] font-semibold sm:px-3 ${
                darkMode
                    ? "bg-emerald-500/10 text-emerald-300"
                    : "bg-emerald-50 text-emerald-700"
                }`}
            >
                <UserCheck size={14} />
                نشط: {activeCount}
            </span>

            <span
                className={`inline-flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-[11px] font-semibold sm:px-3 ${
                darkMode
                    ? "bg-red-500/10 text-red-300"
                    : "bg-red-50 text-red-700"
                }`}
            >
                <UserX size={14} />
                غير نشط: {inactiveCount}
            </span>

            </div>

            {/* ADD USER */}
            <button
            type="button"
            onClick={addUser}
            className="inline-flex h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#F7B83E] px-4 text-xs font-medium text-[#2B2B2B] shadow-sm transition hover:bg-[#F0A81F] active:scale-[0.98] sm:w-auto"
            >
            <Plus size={16} />
            <span className="whitespace-nowrap">إضافة مستخدم</span>
            </button>
        </div>
        </div>



        
        {/* LOADING */}

        {isLoading ? (
          <div className="space-y-3 p-5">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className={`h-16 animate-pulse rounded-xl ${
                  darkMode ? "bg-[#38332D]" : "bg-[#F3EDE2]"
                }`}
              />
            ))}
          </div>
        ) : isError ? (
          /* ERROR */

          <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
            <p className="text-sm text-red-500">
              حدث خطأ أثناء تحميل المستخدمين
            </p>

            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-lg bg-[#F7B83E] px-4 py-2 text-xs font-bold text-[#2B2B2B]"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : records.length === 0 ? (
          /* EMPTY STATE */

          <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-6 text-center">
            <div
              className={`grid h-14 w-14 place-items-center rounded-2xl ${
                darkMode
                  ? "bg-[#3D3320] text-[#F7B83E]"
                  : "bg-[#FFF0C7] text-[#9A5B00]"
              }`}
            >
              <Users size={25} />
            </div>

            <p className={`text-sm font-bold ${headingClass}`}>
              {debouncedSearch || roleFilter !== "ALL"
                ? "لا توجد نتائج مطابقة للفلاتر المحددة"
                : "لا يوجد مستخدمون حتى الآن"}
            </p>

            <p className={`text-xs ${mutedClass}`}>
              {debouncedSearch || roleFilter !== "ALL"
                ? "جرّب تغيير كلمة البحث أو الصلاحية المحددة"
                : "ابدأ بإضافة أول مستخدم للنظام"}
            </p>

            {!debouncedSearch && roleFilter === "ALL" && (
              <button
                type="button"
                onClick={addUser}
                className="mt-1 inline-flex h-10 items-center gap-2 rounded-lg bg-[#F7B83E] px-4 text-xs font-bold text-[#2B2B2B]"
              >
                <Plus size={15} />
                إضافة أول مستخدم
              </button>
            )}
          </div>
        ) : (
          <>
            {/* DESKTOP TABLE */}

            <div className="hidden 2xl:block">
              <table className="w-full border-collapse text-right">
                <thead
                  className={darkMode ? "bg-[#26231F]" : "bg-[#FFF6E0]"}
                >
                  <tr
                    className={`border-b text-xs ${
                      darkMode
                        ? "border-[#4A443B] text-[#D9CFBC]"
                        : "border-[#E6DCC6] text-[#5E5A52]"
                    }`}
                  >
                    <th className="px-5 py-4"><SortableHeader label="#" column="Code" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} /></th>
                    <th className="px-5 py-4"><SortableHeader label="اسم الموظف" column="DescA" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} /></th>
                    <th className="px-5 py-4"><SortableHeader label="اسم المستخدم" column="UserName" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} /></th>
                    <th className="px-5 py-4"><SortableHeader label="البريد الإلكتروني" column="Email1" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} /></th>
                    <th className="px-5 py-4"><SortableHeader label="رقم الهاتف" column="MTel" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} /></th>
                    <th className="px-5 py-4"><SortableHeader label="الصلاحية" column="Role" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} /></th>
                    <th className="px-5 py-4"><SortableHeader label="الحالة" column="IsActive" sortBy={sortBy} sortOrder={sortOrder} onSort={handleSort} /></th>
                    <th className="px-5 py-4">الإجراءات</th>
                  </tr>
                </thead>

                <tbody>
                  {records.map((user) => (
                    <tr
                      key={user.Code}
                      className={`border-b text-xs transition ${
                        darkMode
                          ? "border-[#4A443B] hover:bg-[#38332D]/60"
                          : "border-[#EEE5D4] hover:bg-[#FFFDF8]"
                      }`}
                    >
                      <td className={`px-5 py-4 font-bold ${headingClass}`}>
                        {user.Code}
                      </td>

                      <td className="max-w-48 px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                              darkMode
                                ? "bg-[#3D3320] text-[#F7B83E]"
                                : "bg-[#FFF0C7] text-[#9A5B00]"
                            }`}
                          >
                            <UserRound size={16} />
                          </div>

                          <div className="min-w-0">
                            <p className={`truncate font-bold ${headingClass}`}>
                              {user.DescA || "بدون اسم"}
                            </p>

                            {user.DescL && (
                              <p className={`mt-1 truncate text-[10px] ${mutedClass}`}>
                                {user.DescL}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className={`px-5 py-4 ${mutedClass}`} dir="ltr">
                        <span className="inline-block text-left">
                          {user.UserName || "—"}
                        </span>
                      </td>

                      <td className={`max-w-52 px-5 py-4 ${mutedClass}`}>
                        <span className="inline-flex items-center gap-1.5">
                          <Mail size={13} />
                          <span className="truncate" dir="ltr">
                            {user.Email1 || "—"}
                          </span>
                        </span>
                      </td>

                      <td className={`whitespace-nowrap px-5 py-4 ${mutedClass}`} dir="ltr">
                        <span className="inline-flex items-center gap-1.5">
                          <Phone size={13} />
                          {user.MTel || "—"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold ${getRoleStyle(
                            user,
                            darkMode
                          )}`}
                        >
                          {getUserRole(user) === "ADMIN" ? (
                            <ShieldCheck size={13} />
                          ) : getUserRole(user) === "VIEWER" ? (
                            <Eye size={13} />
                          ) : (
                            <UserRound size={13} />
                          )}

                          {getRoleLabel(user)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <StatusBadge user={user} />
                      </td>

                      <td className="px-5 py-4">
                        <UserActions user={user} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE CARDS */}

            <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 2xl:hidden">
              {records.map((user) => (
                <article
                  key={user.Code}
                  className={`rounded-xl border p-4 ${
                    darkMode
                      ? "border-[#4A443B] bg-[#26231F]"
                      : "border-[#EEE5D4] bg-[#FFFDF8]"
                  }`}
                >
                  {/* CARD HEADER */}

                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <div
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
                          darkMode
                            ? "bg-[#3D3320] text-[#F7B83E]"
                            : "bg-[#FFF0C7] text-[#9A5B00]"
                        }`}
                      >
                        <UserRound size={18} />
                      </div>

                      <div className="min-w-0">
                        <p className={`truncate text-sm font-bold ${headingClass}`}>
                          {user.DescA || "بدون اسم"}
                        </p>

                        <p className={`mt-1 text-[10px] ${mutedClass}`}>
                          #{user.Code} · {user.UserName || "بدون اسم مستخدم"}
                        </p>
                      </div>
                    </div>

                    <StatusBadge user={user} />
                  </div>

                  {/* USER DETAILS */}

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className={`text-[11px] ${mutedClass}`}>
                        الصلاحية
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold ${getRoleStyle(
                          user,
                          darkMode
                        )}`}
                      >
                        {getUserRole(user) === "ADMIN" ? (
                          <ShieldCheck size={12} />
                        ) : getUserRole(user) === "VIEWER" ? (
                          <Eye size={12} />
                        ) : (
                          <UserRound size={12} />
                        )}

                        {getRoleLabel(user)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className={`inline-flex items-center gap-1.5 text-[11px] ${mutedClass}`}>
                        <Mail size={13} />
                        البريد الإلكتروني
                      </span>

                      <span
                        className={`max-w-[65%] truncate text-xs ${headingClass}`}
                        dir="ltr"
                      >
                        {user.Email1 || "—"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className={`inline-flex items-center gap-1.5 text-[11px] ${mutedClass}`}>
                        <Phone size={13} />
                        رقم الهاتف
                      </span>

                      <span
                        className={`text-xs ${headingClass}`}
                        dir="ltr"
                      >
                        {user.MTel || "—"}
                      </span>
                    </div>

                    {user.Title && (
                      <div className="flex items-center justify-between gap-3">
                        <span className={`text-[11px] ${mutedClass}`}>
                          المسمى الوظيفي
                        </span>

                        <span className={`text-xs ${headingClass}`}>
                          {user.Title}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* CARD ACTIONS */}

                  <div
                    className={`mt-4 border-t pt-3 ${
                      darkMode
                        ? "border-[#4A443B]"
                        : "border-[#EEE5D4]"
                    }`}
                  >
                    <div className="flex flex-wrap gap-2">
                        
                        {/* EDIT USER */}
                        <button
                            type="button"
                            onClick={() => editUser(user.Code)}
                            disabled={isUpdatingStatus || isDeleting}
                            className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-lg bg-[#F7B83E] text-xs font-bold text-[#2B2B2B]"
                        >
                            <Pencil size={14} />
                            تعديل المستخدم
                        </button>

                        {/* ACTIVATE / DEACTIVATE */}
                        <button
                            type="button"
                            onClick={() => handleToggleStatus(user)}
                            disabled={isUpdatingStatus || isDeleting}
                            title={user.IsActive === true ? "إيقاف المستخدم" : "تفعيل المستخدم"}
                            aria-label={user.IsActive === true ? "إيقاف المستخدم" : "تفعيل المستخدم"}
                            className={`grid h-9 w-10 shrink-0 place-items-center rounded-lg border transition disabled:cursor-not-allowed disabled:opacity-50 ${
                            user.IsActive === true
                                ? "grid h-9 w-10 shrink-0 place-items-center rounded-lg border border-red-500/20 text-red-500 transition hover:bg-red-500/10 disabled:opacity-50"
                                : darkMode
                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                                : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            }`}
                        >
                            <Power size={15} />
                        </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {/* SERVER-SIDE PAGINATION */}
        {!isLoading && !isError && totalCount > 0 && (
          <div className={`flex flex-col gap-3 border-t px-4 py-4 sm:flex-row sm:items-center sm:justify-between ${
            darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
          }`}>
            <div className={`flex flex-wrap items-center gap-2 text-xs ${mutedClass}`}>
              <span>
                عرض {(currentPage - 1) * pageSize + 1}–
                {Math.min(currentPage * pageSize, totalCount)} من {totalCount} مستخدمين
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={currentPage <= 1 || isFetching}
                className={`h-9 rounded-lg border px-3 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${
                  darkMode
                    ? "border-[#4A443B] hover:bg-[#403A32]"
                    : "border-[#E6DCC6] hover:bg-[#FFF6E0]"
                }`}
              >
                السابق
              </button>
              <span className={`min-w-20 text-center text-xs font-semibold ${headingClass}`}>
                صفحة {currentPage} من {Math.max(totalPages, 1)}
              </span>
              <button
                type="button"
                onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                disabled={currentPage >= totalPages || isFetching}
                className={`h-9 rounded-lg border px-3 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${
                  darkMode
                    ? "border-[#4A443B] hover:bg-[#403A32]"
                    : "border-[#E6DCC6] hover:bg-[#FFF6E0]"
                }`}
              >
                التالي
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
