
"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  AlertTriangle,
  ChevronLeft,
  Home,
  List,
  MessageSquareQuote,
  RefreshCw,
  Save,
  X,
} from "lucide-react";

import { useSavedTheme } from "@/app/components/Layout/navbar";

import MotivationalPhraseForm from "@/app/components/motivational-phrases/MotivationalPhraseForm";

import {
  MotivationalPhrase,
  MotivationalPhraseInput,
  MotivationalPhraseRole,
  useGetMotivationalPhraseByIdQuery,
  useUpdateMotivationalPhraseMutation,
} from "@/app/services/motivationalPhrases-api";

// --------------------------------------------------
// Loading Skeleton
// --------------------------------------------------

function EditPhraseSkeleton({ darkMode }: { darkMode: boolean }) {
  const skeletonClass = darkMode
    ? "animate-pulse bg-[#494239]"
    : "animate-pulse bg-[#EAE4D8]";

  const pageClass = darkMode
    ? "dark bg-[#1F1D1A] text-[#FAF6EC]"
    : "bg-[#FFFDF8] text-[#4A4A4A]";

  return (
    <main
      dir="rtl"
      aria-label="جاري تحميل بيانات العبارة"
      className={`w-auto max-w-none px-4 py-7 mb-8 transition-colors duration-200 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8 ${pageClass}`}
    >
      <div className="mb-6 flex items-center justify-between gap-5 max-[900px]:flex-col max-[900px]:items-start">
        <div className="flex flex-wrap items-center gap-3">
          <div className={`h-4 w-20 rounded ${skeletonClass}`} />
          <div className={`h-3 w-3 rounded-full ${skeletonClass}`} />
          <div className={`h-4 w-32 rounded ${skeletonClass}`} />
          <div className={`h-3 w-3 rounded-full ${skeletonClass}`} />
          <div className={`h-4 w-24 rounded ${skeletonClass}`} />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 max-[600px]:w-full">
          <div className={`h-10 w-32 rounded-[9px] ${skeletonClass}`} />
          <div className={`h-10 w-36 rounded-[9px] ${skeletonClass}`} />
          <div className={`h-10 w-32 rounded-[9px] ${skeletonClass}`} />
        </div>
      </div>

      <section
        className={`rounded-2xl border p-5 sm:p-6 ${
          darkMode
            ? "border-[#4A443B] bg-[#2E2A25]"
            : "border-[#E6DCC6] bg-white"
        }`}
      >
        <div className="mb-6 flex items-start gap-3">
          <div className={`h-11 w-11 shrink-0 rounded-xl ${skeletonClass}`} />

          <div className="flex-1 space-y-2 pt-1">
            <div className={`h-5 w-48 max-w-full rounded ${skeletonClass}`} />
            <div className={`h-3 w-64 max-w-full rounded ${skeletonClass}`} />
          </div>
        </div>

        <div className="mb-5">
          <div className={`mb-3 h-4 w-24 rounded ${skeletonClass}`} />
          <div className={`h-36 w-full rounded-xl ${skeletonClass}`} />
        </div>

        <div>
          <div className={`mb-3 h-4 w-28 rounded ${skeletonClass}`} />
          <div className={`h-11 w-full rounded-xl ${skeletonClass}`} />
        </div>
      </section>
    </main>
  );
}

// --------------------------------------------------
// Error Component
// --------------------------------------------------

interface EditPhraseErrorProps {
  darkMode: boolean;
  invalidId?: boolean;
  onRetry: () => void;
  onBack: () => void;
}

function EditPhraseError({
  darkMode,
  invalidId = false,
  onRetry,
  onBack,
}: EditPhraseErrorProps) {
  const pageClass = darkMode
    ? "dark bg-[#1F1D1A] text-[#FAF6EC]"
    : "bg-[#FFFDF8] text-[#4A4A4A]";

  const secondaryButton = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] hover:bg-[#26231F]"
    : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0]";

  return (
    <main
      dir="rtl"
      className={`min-h-screen px-4 py-7 sm:px-6 lg:px-5 ${pageClass}`}
    >
      <nav className="mb-7 flex flex-wrap items-center gap-2 text-sm">
        <Link
          href="/"
          className="flex items-center gap-1.5 opacity-70 hover:text-[#F7B83E]"
        >
          <Home size={15} strokeWidth={1.8} />
          الرئيسية
        </Link>

        <ChevronLeft size={15} className="opacity-50" />

        <Link
          href="/admin/motivational-phrases"
          className="opacity-70 hover:text-[#F7B83E]"
        >
          العبارات التحفيزية
        </Link>
      </nav>

      <div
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
            <MessageSquareQuote size={23} />
          </span>
        </div>

        <p className="mb-5 text-sm font-medium">
          {invalidId
            ? "رقم العبارة غير صحيح"
            : "تعذر تحميل بيانات العبارة"}
        </p>

        <div className="flex flex-wrap justify-center gap-2">
          {!invalidId && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F]"
            >
              <RefreshCw size={15} />
              إعادة المحاولة
            </button>
          )}

          <button
            type="button"
            onClick={onBack}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition ${secondaryButton}`}
          >
            <List size={15} />
            العودة للقائمة
          </button>
        </div>
      </div>
    </main>
  );
}

// --------------------------------------------------
// Unsaved Changes Modal
// --------------------------------------------------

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
        if (event.target === event.currentTarget) {
          onCancel();
        }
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
              <h2
                id="unsaved-modal-title"
                className="text-base font-bold"
              >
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

// --------------------------------------------------
// Edit Content
// --------------------------------------------------

interface EditPhraseContentProps {
  initialData: MotivationalPhrase;
  darkMode: boolean;
  onUpdate: (payload: MotivationalPhraseInput) => Promise<void>;
  isSaving: boolean;
}

function EditPhraseContent({
  initialData,
  darkMode,
  onUpdate,
  isSaving,
}: EditPhraseContentProps) {
  const router = useRouter();

  // Form values
  const [isActive, setIsActive] = useState(initialData.IsActive);

  const [draftPhrase, setDraftPhrase] = useState(
    initialData.Phrase
  );

  const [draftTargetRole, setDraftTargetRole] =
    useState<MotivationalPhraseRole>(initialData.TargetRole);

  // Modal state
  const [showUnsavedModal, setShowUnsavedModal] = useState(false);

  const [pendingNavigation, setPendingNavigation] =
    useState<string | null>(null);

  // --------------------------------------------------
  // Detect Unsaved Changes
  // --------------------------------------------------

  const hasUnsavedChanges =
    draftPhrase.trim() !== initialData.Phrase.trim() ||
    draftTargetRole !== initialData.TargetRole ||
    isActive !== initialData.IsActive;

  // --------------------------------------------------
  // Navigation Protection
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

  // Browser refresh / close tab warning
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
  // Submit
  // --------------------------------------------------

  const handleSubmit = async (payload: MotivationalPhraseInput) => {
    await onUpdate({
      ...payload,
      Phrase: payload.Phrase.trim(),
      TargetRole: draftTargetRole,
      IsActive: isActive,
    });
  };

  // --------------------------------------------------
  // Styling
  // --------------------------------------------------

  const secondaryButton = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] hover:bg-[#26231F] hover:text-[#F7B83E]"
    : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0] hover:text-[#C77A00]";

  const pageClass = darkMode
    ? "dark bg-[#1F1D1A] text-[#FAF6EC]"
    : "bg-[#FFFDF8] text-[#4A4A4A]";

  const saveButtonClass = hasUnsavedChanges
    ? "bg-[#F7B83E] text-[#2B2B2B] hover:bg-[#F0A81F]"
    : darkMode
      ? "bg-[#494239] text-[#8F887A]"
      : "bg-[#EAE4D8] text-[#9A9285]";

  return (
    <main
      dir="rtl"
      className={`w-auto max-w-none px-4 py-7 mb-8 transition-colors duration-200 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8 ${pageClass}`}
    >
      {/* Breadcrumb + Toolbar */}
      <div className="mb-6 flex items-center justify-between gap-5 max-[900px]:flex-col max-[900px]:items-start">
        {/* Breadcrumb */}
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
            <Home size={15} strokeWidth={1.8} />
            <span>الرئيسية</span>
          </Link>

          <ChevronLeft
            size={15}
            className={darkMode ? "text-[#8F887A]" : "text-slate-400"}
          />

          <Link
            href="/admin/motivational-phrases"
            onClick={(event) => {
              event.preventDefault();
              requestNavigation("/admin/motivational-phrases");
            }}
            className={`flex items-center gap-1.5 transition-colors ${
              darkMode
                ? "text-[#B8B0A0] hover:text-[#F7B83E]"
                : "text-slate-500 hover:text-[#F7B83E]"
            }`}
          >
            <MessageSquareQuote size={15} strokeWidth={1.8} />
            <span>العبارات التحفيزية</span>
          </Link>

          <ChevronLeft
            size={15}
            className={darkMode ? "text-[#8F887A]" : "text-slate-400"}
          />

          <span
            aria-current="page"
            className={`flex items-center gap-1.5 font-semibold ${
              darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]"
            }`}
          >
            <MessageSquareQuote size={15} strokeWidth={1.8} />
            تعديل العبارة
          </span>
        </nav>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-2.5 max-[600px]:w-full">
          {/* Save */}
          <button
            type="submit"
            form="motivational-phrase-form"
            disabled={isSaving || !hasUnsavedChanges}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${saveButtonClass} max-[600px]:flex-1`}
          >
            <Save size={16} />
            {isSaving ? "جاري الحفظ..." : "حفظ التعديلات"}
          </button>

          {/* Active Toggle */}
          <label
            className={`inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition ${
              darkMode
                ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
                : "border-[#E6DCC6] bg-white text-[#5E5A52]"
            } max-[600px]:flex-1`}
          >
            <input
              type="checkbox"
              checked={isActive}
              onChange={(event) => setIsActive(event.target.checked)}
              disabled={isSaving}
              className="peer sr-only"
            />

            <span>
              {isActive ? "العبارة مفعلة" : "العبارة غير مفعلة"}
            </span>

            <span
              className={`relative h-5 w-9 rounded-full transition ${
                isActive
                  ? "bg-[#D99A20]"
                  : darkMode
                    ? "bg-[#5A5349]"
                    : "bg-[#D8D0C2]"
              }`}
            >
              <span
                className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
                  isActive ? "right-4.5" : "right-0.5"
                }`}
              />
            </span>
          </label>

          {/* Back to List */}
          <button
            type="button"
            onClick={() =>
              requestNavigation("/admin/motivational-phrases")
            }
            disabled={isSaving}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${secondaryButton} max-[600px]:flex-1`}
          >
            <List size={16} />
            قائمة العبارات
          </button>
        </div>
      </div>

      {/* Form */}
      <MotivationalPhraseForm
        key={initialData.Id}
        mode="edit"
        initialData={initialData}
        onSubmit={handleSubmit}
        isSaving={isSaving}
        isActive={isActive}
        onValuesChange={({ Phrase, TargetRole }) => {
          setDraftPhrase(Phrase);
          setDraftTargetRole(TargetRole);
        }}
      />

      {/* Unsaved Changes Confirmation Modal */}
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

// --------------------------------------------------
// Edit Page
// --------------------------------------------------

export default function EditMotivationalPhrasePage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const id = Number(params.id);
  const darkMode = useSavedTheme();

  const validId = Number.isInteger(id) && id > 0;

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useGetMotivationalPhraseByIdQuery(id, {
    skip: !validId,
  });

  const [updatePhrase, { isLoading: isSaving }] =
    useUpdateMotivationalPhraseMutation();

  const handleUpdate = async (payload: MotivationalPhraseInput) => {
    await updatePhrase({
      id,
      data: payload,
    }).unwrap();
  };

  // Invalid ID
  if (!validId) {
    return (
      <EditPhraseError
        darkMode={darkMode}
        invalidId
        onRetry={() => {}}
        onBack={() => router.push("/admin/motivational-phrases")}
      />
    );
  }

  // Loading Skeleton
  if (isLoading) {
    return <EditPhraseSkeleton darkMode={darkMode} />;
  }

  // Error
  if (isError || !data?.data) {
    return (
      <EditPhraseError
        darkMode={darkMode}
        onRetry={() => refetch()}
        onBack={() => router.push("/admin/motivational-phrases")}
      />
    );
  }

  // Loaded Page
  return (
    <EditPhraseContent
      key={data.data.Id}
      initialData={data.data}
      darkMode={darkMode}
      onUpdate={handleUpdate}
      isSaving={isSaving}
    />
  );
}
