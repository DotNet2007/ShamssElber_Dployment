
"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ChevronLeft,
  Home,
  List,
  UserRound,
  RefreshCw,
  Save,
  X,
  LockKeyhole,
  UserCog,
} from "lucide-react";
import { toast } from "sonner";

import { useSavedTheme } from "@/app/components/Layout/navbar";

import {
  CreatedUser,
  UserRole,
  useGetUsersQuery,
  useUpdateUserMutation,
} from "@/app/services/users-api";

// =====================================================
// TYPES
// =====================================================

interface UserFormData {
  DescA: string;
  DescL: string;
  UserName: string;
  Password: string;
  Email1: string;
  MTel: string;
  Title: string;
  role: UserRole;
}

const getUserRole = (user: CreatedUser): UserRole => {
  if (user.IsAdmin) return "ADMIN";
  if (user.IsViewer) return "VIEWER";
  return "EMPLOYEE";
};

const getInitialFormData = (user: CreatedUser): UserFormData => ({
  DescA: user.DescA || "",
  DescL: user.DescL || "",
  UserName: user.UserName || "",
  Password: "",
  Email1: user.Email1 || "",
  MTel: user.MTel || "",
  Title: user.Title || "",
  role: getUserRole(user),
});

// =====================================================
// LOADING SKELETON
// =====================================================

function EditUserSkeleton({ darkMode }: { darkMode: boolean }) {
  const skeletonClass = darkMode
    ? "animate-pulse bg-[#494239]"
    : "animate-pulse bg-[#EAE4D8]";

  const pageClass = darkMode
    ? "bg-[#1F1D1A] text-[#FAF6EC]"
    : "bg-[#FFFDF8] text-[#4A4A4A]";

  return (
    <main
      dir="rtl"
      aria-label="جاري تحميل بيانات المستخدم"
      className={`min-h-screen px-4 py-7 sm:px-6 lg:px-5 ${pageClass}`}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`h-4 w-20 rounded ${skeletonClass}`} />
          <div className={`h-3 w-3 rounded-full ${skeletonClass}`} />
          <div className={`h-4 w-28 rounded ${skeletonClass}`} />
        </div>

        <div className="flex gap-2">
          <div className={`h-10 w-32 rounded-lg ${skeletonClass}`} />
          <div className={`h-10 w-32 rounded-lg ${skeletonClass}`} />
        </div>
      </div>

      <section
        className={`rounded-2xl border p-5 sm:p-6 ${
          darkMode
            ? "border-[#4A443B] bg-[#2E2A25]"
            : "border-[#E6DCC6] bg-white"
        }`}
      >
        <div className="mb-7 flex items-center gap-3">
          <div className={`h-12 w-12 rounded-xl ${skeletonClass}`} />
          <div className="flex-1 space-y-2">
            <div className={`h-5 w-44 rounded ${skeletonClass}`} />
            <div className={`h-3 w-64 max-w-full rounded ${skeletonClass}`} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index}>
              <div className={`mb-3 h-4 w-28 rounded ${skeletonClass}`} />
              <div className={`h-11 w-full rounded-xl ${skeletonClass}`} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

// =====================================================
// ERROR COMPONENT
// =====================================================

interface EditUserErrorProps {
  darkMode: boolean;
  invalidId?: boolean;
  onRetry: () => void;
  onBack: () => void;
}

function EditUserError({
  darkMode,
  invalidId = false,
  onRetry,
  onBack,
}: EditUserErrorProps) {
  return (
    <main
      dir="rtl"
      className={`min-h-screen px-4 py-7 sm:px-6 lg:px-5 ${
        darkMode
          ? "bg-[#1F1D1A] text-[#FAF6EC]"
          : "bg-[#FFFDF8] text-[#4A4A4A]"
      }`}
    >
      <nav className="mb-7 flex items-center gap-2 text-sm">
        <Link href="/" className="opacity-70 hover:text-[#F7B83E]">
          الرئيسية
        </Link>
        <ChevronLeft size={15} className="opacity-50" />
        <Link
          href="/admin/users"
          className="opacity-70 hover:text-[#F7B83E]"
        >
          المستخدمون
        </Link>
      </nav>

      <section
        className={`rounded-2xl border p-8 text-center ${
          darkMode
            ? "border-[#4A443B] bg-[#2E2A25]"
            : "border-[#E6DCC6] bg-white"
        }`}
      >
        <div className="mb-4 flex justify-center">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              darkMode
                ? "bg-[#494239] text-[#F7B83E]"
                : "bg-[#FFF2D6] text-[#B86E00]"
            }`}
          >
            <UserRound size={23} />
          </span>
        </div>

        <p className="mb-5 text-sm font-medium">
          {invalidId
            ? "رقم المستخدم غير صحيح"
            : "تعذر تحميل بيانات المستخدم"}
        </p>

        <div className="flex flex-wrap justify-center gap-2">
          {!invalidId && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex h-10 items-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F]"
            >
              <RefreshCw size={15} />
              إعادة المحاولة
            </button>
          )}

          <button
            type="button"
            onClick={onBack}
            className={`inline-flex h-10 items-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition ${
              darkMode
                ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] hover:bg-[#26231F]"
                : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0]"
            }`}
          >
            <List size={15} />
            العودة للمستخدمين
          </button>
        </div>
      </section>
    </main>
  );
}

// =====================================================
// UNSAVED CHANGES MODAL
// =====================================================

interface UnsavedChangesModalProps {
  darkMode: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

function UnsavedChangesModal({
  darkMode,
  onConfirm,
  onCancel,
}: UnsavedChangesModalProps) {
  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="unsaved-modal-title"
        className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
          darkMode
            ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
            : "border-[#E6DCC6] bg-white text-[#4A4A4A]"
        }`}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7B83E]/15 text-[#D99A20]">
              <AlertTriangle size={22} />
            </div>

            <div>
              <h2 id="unsaved-modal-title" className="text-base font-bold">
                تغييرات غير محفوظة
              </h2>
              <p className="mt-1 text-xs opacity-65">
                لديك تعديلات لم يتم حفظها بعد.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="إغلاق"
            className="rounded-lg p-1 opacity-60 transition hover:opacity-100"
          >
            <X size={19} />
          </button>
        </div>

        <p className="mb-6 text-sm leading-7 opacity-80">
          هل تريد مغادرة الصفحة؟ سيتم فقدان جميع التغييرات التي أجريتها
          ولن يتم حفظها.
        </p>

        <div className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className={`h-10 rounded-[9px] border px-4 text-xs font-semibold transition ${
              darkMode
                ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#494239]"
                : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0]"
            }`}
          >
            متابعة التعديل
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="h-10 rounded-[9px] bg-[#D99A20] px-4 text-xs font-semibold text-white transition hover:bg-[#C18413]"
          >
            الخروج بدون حفظ
          </button>
        </div>
      </div>
    </div>
  );
}

// =====================================================
// FORM FIELD
// =====================================================

interface FormFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  darkMode: boolean;
  placeholder?: string;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  dir?: "rtl" | "ltr";
}

function FormField({
  label,
  value,
  onChange,
  darkMode,
  placeholder,
  type = "text",
  required = false,
  disabled = false,
  dir = "rtl",
}: FormFieldProps) {
  const inputClass = darkMode
    ? "border-[#4A443B] bg-[#26231F] text-[#F5F0E6] placeholder:text-[#8F887A] focus:border-[#D99A20]"
    : "border-[#E6DCC6] bg-[#FFFDF8] text-[#363636] placeholder:text-[#A49B8D] focus:border-[#D99A20]";

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold">
        {label}
        {required && <span className="mr-1 text-red-500">*</span>}
      </label>

      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        dir={dir}
        className={`h-11 w-full rounded-xl border px-3.5 text-sm outline-none transition focus:ring-2 focus:ring-[#F7B83E]/15 disabled:cursor-not-allowed disabled:opacity-60 ${inputClass}`}
      />
    </div>
  );
}

// =====================================================
// EDIT USER CONTENT
// =====================================================

interface EditUserContentProps {
  initialData: CreatedUser;
  code: number;
  darkMode: boolean;
  isSaving: boolean;
  onUpdate: (payload: UserFormData) => Promise<void>;
}

function EditUserContent({
  initialData,
  code,
  darkMode,
  isSaving,
  onUpdate,
}: EditUserContentProps) {
  const router = useRouter();

  const [formData, setFormData] = useState<UserFormData>(
    () => getInitialFormData(initialData)
  );

  const [showUnsavedModal, setShowUnsavedModal] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(
    null
  );

  const originalData = getInitialFormData(initialData);

  const hasUnsavedChanges =
    formData.DescA.trim() !== originalData.DescA.trim() ||
    formData.DescL !== originalData.DescL ||
    formData.UserName.trim() !== originalData.UserName.trim() ||
    formData.Password !== "" ||
    formData.Email1 !== originalData.Email1 ||
    formData.MTel !== originalData.MTel ||
    formData.Title !== originalData.Title ||
    formData.role !== originalData.role;

  const updateField = <K extends keyof UserFormData>(
    field: K,
    value: UserFormData[K]
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // --------------------------------------------------
  // NAVIGATION PROTECTION
  // --------------------------------------------------

  const requestNavigation = (path: string) => {
    if (isSaving) return;

    if (hasUnsavedChanges) {
      setPendingNavigation(path);
      setShowUnsavedModal(true);
      return;
    }

    router.push(path);
  };

  const confirmDiscardChanges = () => {
    if (!pendingNavigation) return;

    const destination = pendingNavigation;

    setShowUnsavedModal(false);
    setPendingNavigation(null);

    router.push(destination);
  };

  const cancelNavigation = () => {
    setShowUnsavedModal(false);
    setPendingNavigation(null);
  };

  useEffect(() => {
    if (!hasUnsavedChanges) return;

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasUnsavedChanges]);

  // --------------------------------------------------
  // SUBMIT
  // --------------------------------------------------

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.DescA.trim()) {
      toast.error("من فضلك أدخل اسم المستخدم");
      return;
    }

    if (!formData.UserName.trim()) {
      toast.error("من فضلك أدخل اسم الدخول");
      return;
    }

    if (formData.Password && formData.Password.length < 6) {
      toast.error("كلمة المرور يجب ألا تقل عن 6 أحرف");
      return;
    }

    try {
      await onUpdate({
        ...formData,
        DescA: formData.DescA.trim(),
        UserName: formData.UserName.trim(),
        Password: formData.Password,
      });
    } catch {
      // Error toast is handled by the page component.
    }
  };

  // --------------------------------------------------
  // STYLING
  // --------------------------------------------------

  const pageClass = darkMode
    ? "bg-[#1F1D1A] text-[#FAF6EC]"
    : "bg-[#FFFDF8] text-[#4A4A4A]";

  const secondaryButton = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] hover:bg-[#26231F] hover:text-[#F7B83E]"
    : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0] hover:text-[#C77A00]";

  const saveButtonClass = hasUnsavedChanges
    ? "bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]"
    : darkMode
      ? "bg-[#494239] text-[#8F887A]"
      : "bg-[#EAE4D8] text-[#9A9285]";

  const cardClass = darkMode
    ? "border-[#4A443B] bg-[#2E2A25]"
    : "border-[#E6DCC6] bg-white";

  return (
    <main
      dir="rtl"
      className={`min-h-screen px-4 py-7 transition-colors duration-200 sm:px-6 sm:py-9 lg:px-5 ${pageClass}`}
    >
      {/* BREADCRUMB + TOOLBAR */}
      <div className="mb-6 flex items-center justify-between gap-5 max-[900px]:flex-col max-[900px]:items-start">
        <nav
          aria-label="مسار التنقل"
          className="flex flex-wrap items-center gap-2 text-sm"
        >
          <Link
            href="/"
            onClick={(event) => {
              event.preventDefault();
              requestNavigation("/");
            }}
            className={`flex items-center gap-1.5 transition-colors ${
              darkMode
                ? "text-[#B8B0A0] hover:text-[#F7B83E]"
                : "text-slate-500 hover:text-[#F7B83E]"
            }`}
          >
            <Home size={15} />
            <span>الرئيسية</span>
          </Link>

          <ChevronLeft
            size={15}
            className={darkMode ? "text-[#8F887A]" : "text-slate-400"}
          />

          <Link
            href="/admin/users"
            onClick={(event) => {
              event.preventDefault();
              requestNavigation("/admin/users");
            }}
            className={`flex items-center gap-1.5 transition-colors ${
              darkMode
                ? "text-[#B8B0A0] hover:text-[#F7B83E]"
                : "text-slate-500 hover:text-[#F7B83E]"
            }`}
          >
            <UserRound size={15} />
            <span>إدارة المستخدمين</span>
          </Link>

          <ChevronLeft
            size={15}
            className={darkMode ? "text-[#8F887A]" : "text-slate-400"}
          />

          <span
            aria-current="page"
            className={`flex items-center gap-1.5 font-semibold ${
              darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"
            }`}
          >

            <UserCog size={15} />
            تعديل المستخدم
          </span>
        </nav>

        <div className="flex flex-wrap items-center gap-2.5 max-[600px]:w-full">
          <button
            type="submit"
            form="edit-user-form"
            disabled={isSaving || !hasUnsavedChanges}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${saveButtonClass} max-[600px]:flex-1`}
          >
            <Save size={16} />
            {isSaving ? "جاري الحفظ..." : "حفظ التعديلات"}
          </button>

          <button
            type="button"
            onClick={() => requestNavigation("/admin/users")}
            disabled={isSaving}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${secondaryButton} max-[600px]:flex-1`}
          >
            <List size={16} />
            قائمة المستخدمين
          </button>
        </div>
      </div>

      {/* FORM CARD */}
      <section className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
        {/* HEADER */}
        <div className="mb-7 flex items-start gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
              darkMode
                ? "bg-[#494239] text-[#F7B83E]"
                : "bg-[#FFF2D6] text-[#B86E00]"
            }`}
          >
            <UserCog size={23} />
          </div>

          <div>
            <h1 className="text-lg font-bold">
              تعديل بيانات المستخدم
            </h1>
            <p
              className={`mt-1 text-xs ${
                darkMode ? "text-[#A9A091]" : "text-[#847B6D]"
              }`}
            >
              تعديل بيانات وصلاحيات المستخدم رقم {code}
            </p>
          </div>
        </div>

        <form
          id="edit-user-form"
          onSubmit={handleSubmit}
          className="space-y-7"
        >
          {/* PERSONAL INFORMATION */}
          <div>
            <div className="mb-5 flex items-center gap-2">
              <UserRound
                size={18}
                className="text-[#D99A20]"
              />
              <h2 className="text-sm font-bold">
                البيانات الأساسية
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <FormField
                label="اسم المستخدم"
                value={formData.DescA}
                onChange={(value) => updateField("DescA", value)}
                darkMode={darkMode}
                placeholder="أدخل اسم المستخدم"
                required
                disabled={isSaving}
              />

              <FormField
                label="الاسم باللغة الإنجليزية"
                value={formData.DescL}
                onChange={(value) => updateField("DescL", value)}
                darkMode={darkMode}
                placeholder="Enter English name"
                dir="ltr"
                disabled={isSaving}
              />

              <FormField
                label="اسم الدخول"
                value={formData.UserName}
                onChange={(value) => updateField("UserName", value)}
                darkMode={darkMode}
                placeholder="أدخل اسم الدخول"
                dir="ltr"
                required
                disabled={isSaving}
              />

              <FormField
                label="البريد الإلكتروني"
                value={formData.Email1}
                onChange={(value) => updateField("Email1", value)}
                darkMode={darkMode}
                placeholder="example@company.com"
                type="email"
                dir="ltr"
                disabled={isSaving}
              />

              <FormField
                label="رقم الهاتف"
                value={formData.MTel}
                onChange={(value) => updateField("MTel", value)}
                darkMode={darkMode}
                placeholder="01xxxxxxxxx"
                dir="ltr"
                disabled={isSaving}
              />

              <FormField
                label="المسمى الوظيفي"
                value={formData.Title}
                onChange={(value) => updateField("Title", value)}
                darkMode={darkMode}
                placeholder="أدخل المسمى الوظيفي"
                disabled={isSaving}
              />
            </div>
          </div>

          <div
            className={`h-px ${
              darkMode ? "bg-[#4A443B]" : "bg-[#E6DCC6]"
            }`}
          />

          {/* ACCOUNT ROLE */}
          <div>
            <div className="mb-5 flex items-center gap-2">
              <UserCog
                size={18}
                className="text-[#D99A20]"
              />
              <h2 className="text-sm font-bold">
                صلاحيات الحساب
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {(
                [
                  {
                    value: "ADMIN",
                    label: "مدير النظام",
                    description: "صلاحيات الإدارة الكاملة",
                  },
                  {
                    value: "EMPLOYEE",
                    label: "مدخل بيانات",
                    description: "صلاحيات حفظ وتعديل",
                  },
                  {
                    value: "VIEWER",
                    label: "مشاهد",
                    description: "صلاحيات العرض فقط",
                  },
                ] as const
              ).map((role) => {
                const selected = formData.role === role.value;

                return (
                  <label
                    key={role.value}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                      selected
                        ? "border-[#D99A20] bg-[#F7B83E]/10"
                        : darkMode
                          ? "border-[#4A443B] hover:bg-[#26231F]"
                          : "border-[#E6DCC6] hover:bg-[#FFF9ED]"
                    } ${isSaving ? "cursor-not-allowed opacity-60" : ""}`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      checked={selected}
                      onChange={() =>
                        updateField("role", role.value)
                      }
                      disabled={isSaving}
                      className="mt-1 accent-[#D99A20]"
                    />

                    <span>
                      <span className="block text-sm font-semibold">
                        {role.label}
                      </span>
                      <span
                        className={`mt-1 block text-xs ${
                          darkMode ? "text-[#A9A091]" : "text-[#847B6D]"
                        }`}
                      >
                        {role.description}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div
            className={`h-px ${
              darkMode ? "bg-[#4A443B]" : "bg-[#E6DCC6]"
            }`}
          />

          {/* PASSWORD */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <LockKeyhole
                size={18}
                className="text-[#D99A20]"
              />
              <h2 className="text-sm font-bold">
                تغيير كلمة المرور
              </h2>
            </div>

            <p
              className={`mb-4 text-xs ${
                darkMode ? "text-[#A9A091]" : "text-[#847B6D]"
              }`}
            >
              اترك الحقل فارغًا إذا كنت لا تريد تغيير كلمة المرور الحالية.
            </p>

            <div className="max-w-xl">
              <FormField
                label="كلمة المرور الجديدة"
                value={formData.Password}
                onChange={(value) => updateField("Password", value)}
                darkMode={darkMode}
                placeholder="أدخل كلمة المرور الجديدة"
                type="password"
                dir="rtl"
                disabled={isSaving}
              />
            </div>
          </div>

          
        </form>
      </section>

      {/* UNSAVED CHANGES MODAL */}
      {showUnsavedModal && (
        <UnsavedChangesModal
          darkMode={darkMode}
          onConfirm={confirmDiscardChanges}
          onCancel={cancelNavigation}
        />
      )}
    </main>
  );
}

// =====================================================
// EDIT USER PAGE
// =====================================================

export default function EditUserPage() {
  const router = useRouter();
  const params = useParams<{ code: string }>();

  const code = Number(params.code);
  const validId = Number.isSafeInteger(code) && code > 0;

  const darkMode = useSavedTheme();

  // Search by code using the existing server-side search API.
  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetUsersQuery(
    {
      search: String(code),
      page: 1,
      limit: 100,
      sortBy: "Code",
      sortOrder: "desc",
    },
    {
      skip: !validId,
    }
  );

  const [updateUser, { isLoading: isSaving }] =
    useUpdateUserMutation();

  const user = data?.data?.find((item) => item.Code === code);

  const handleUpdate = async (payload: UserFormData) => {
    try {
      await updateUser({
        code,
        DescA: payload.DescA,
        DescL: payload.DescL,
        UserName: payload.UserName,
        Email1: payload.Email1,
        MTel: payload.MTel,
        Title: payload.Title,
        role: payload.role,
        ...(payload.Password
          ? { Password: payload.Password }
          : {}),
      }).unwrap();

      toast.success("تم تحديث بيانات المستخدم بنجاح");
      router.push("/admin/users");
    } catch (error: unknown) {
      const apiError = error as {
        data?: { message?: string };
      };

      toast.error(
        apiError?.data?.message ||
          "حدث خطأ أثناء تحديث بيانات المستخدم"
      );

      throw error;
    }
  };

  if (!validId) {
    return (
      <EditUserError
        darkMode={darkMode}
        invalidId
        onRetry={() => {}}
        onBack={() => router.push("/admin/users")}
      />
    );
  }

  if (isLoading || (isFetching && !data)) {
    return <EditUserSkeleton darkMode={darkMode} />;
  }

  if (isError) {
    return (
      <EditUserError
        darkMode={darkMode}
        onRetry={() => refetch()}
        onBack={() => router.push("/admin/users")}
      />
    );
  }

  if (!user) {
    return (
      <EditUserError
        darkMode={darkMode}
        invalidId
        onRetry={() => refetch()}
        onBack={() => router.push("/admin/users")}
      />
    );
  }

  return (
    <EditUserContent
      key={user.Code}
      initialData={user}
      code={code}
      darkMode={darkMode}
      onUpdate={handleUpdate}
      isSaving={isSaving}
    />
  );
}
