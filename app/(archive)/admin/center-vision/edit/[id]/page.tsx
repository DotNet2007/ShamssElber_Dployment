// "use client";

// import Link from "next/link";
// import { useParams, useRouter } from "next/navigation";
// import { useState } from "react";
// import {
//   ChevronLeft,
//   Eye,
//   Home,
//   List,
//   Plus,
//   RefreshCw,
//   Save,
// } from "lucide-react";
// import { useSavedTheme } from "@/app/components/Layout/navbar";
// import {
//   useGetCenterVisionByIdQuery,
//   useUpdateCenterVisionMutation,
//   SaveCenterVisionRequest,
// } from "@/app/services/centerVision-api";
// import CenterVisionForm from "@/app/components/center-vision/CenterVisionForm";
// import { toast } from "sonner";

// type SkeletonProps = {
//   darkMode: boolean;
//   className?: string;
// };

// function Skeleton({ darkMode, className = "" }: SkeletonProps) {
//   return (
//     <div
//       aria-hidden="true"
//       className={`animate-pulse rounded-md ${
//         darkMode ? "bg-[#4A443B]" : "bg-[#EEE7D8]"
//       } ${className}`}
//     />
//   );
// }

// function SkeletonSection({
//   darkMode,
//   wide = false,
// }: {
//   darkMode: boolean;
//   wide?: boolean;
// }) {
//   return (
//     <section
//       className={`mb-5 overflow-hidden rounded-[14px] border shadow-[0_5px_20px_rgba(15,23,42,0.035)] ${
//         darkMode
//           ? "border-[#4A443B] bg-[#2E2A25]"
//           : "border-[#E6DCC6] bg-white"
//       }`}
//     >
//       <div
//         className={`flex items-center gap-3 border-b px-6 py-5 max-[600px]:px-4 ${
//           darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
//         }`}
//       >
//         <Skeleton darkMode={darkMode} className="h-10 w-10 shrink-0 rounded-[10px]" />
//         <div className="min-w-0 flex-1 space-y-2">
//           <Skeleton darkMode={darkMode} className="h-4 w-36 max-w-[55%]" />
//           <Skeleton
//             darkMode={darkMode}
//             className={`h-3 ${wide ? "w-64" : "w-48"} max-w-[75%]`}
//           />
//         </div>
//       </div>

//       <div className="space-y-4 p-6 max-[600px]:p-4">
//         <Skeleton
//           darkMode={darkMode}
//           className="h-3 w-20"
//         />
//         <Skeleton
//           darkMode={darkMode}
//           className="h-28 w-full rounded-[9px]"
//         />
//         <Skeleton
//           darkMode={darkMode}
//           className="h-3 w-20"
//         />
//         <Skeleton
//           darkMode={darkMode}
//           className="h-28 w-full rounded-[9px]"
//         />
//       </div>
//     </section>
//   );
// }

// function EditCenterVisionToolbar({
//   darkMode,
//   isSaving,
//   isPublished,
//   onPublishedChange,
//   onBack,
//   onNew,
// }: {
//   darkMode: boolean;
//   isSaving: boolean;
//   isPublished: boolean;
//   onPublishedChange: (value: boolean) => void;
//   onBack: () => void;
//   onNew: () => void;
// }) {
//   const secondaryButton = darkMode
//     ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] hover:bg-[#26231F] hover:text-[#F7B83E]"
//     : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0] hover:text-[#C77A00]";

//   return (
//     <div className="flex flex-wrap items-center gap-2.5 max-[600px]:w-full">
//       <button
//         type="button"
//         onClick={onNew}
//         className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition ${secondaryButton} max-[600px]:flex-1`}
//       >
//         <Plus size={16} />
//         جديد
//       </button>

//       <button
//         type="submit"
//         form="center-vision-form"
//         disabled={isSaving}
//         className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60 max-[600px]:flex-1"
//       >
//         <Save size={16} />
//         {isSaving ? "جاري الحفظ..." : "حفظ التعديلات"}
//       </button>

//       <label
//         className={`inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition ${
//           darkMode
//             ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
//             : "border-[#E6DCC6] bg-white text-[#5E5A52]"
//         } max-[600px]:flex-1`}
//       >
//         <input
//           type="checkbox"
//           checked={isPublished}
//           onChange={(event) => onPublishedChange(event.target.checked)}
//           disabled={isSaving}
//           className="peer sr-only"
//         />
//         <span>الرئيسية</span>
//         <span
//           className={`relative h-5 w-9 rounded-full transition ${
//             isPublished ? "bg-[#D99A20]" : darkMode ? "bg-[#5A5349]" : "bg-[#D8D0C2]"
//           }`}
//         >
//           <span
//             className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
//               isPublished ? "right-4.5" : "right-0.5"
//             }`}
//           />
//         </span>
//       </label>

//       <button
//         type="button"
//         onClick={onBack}
//         disabled={isSaving}
//         className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition disabled:opacity-60 ${secondaryButton} max-[600px]:flex-1`}
//       >
//         <List size={16} />
//         قائمة الرؤى
//       </button>
//     </div>
//   );
// }

// function EditCenterVisionContent({
//   darkMode,
//   record,
//   isSaving,
//   onSubmit,
//   onBack,
//   onNew,
// }: {
//   darkMode: boolean;
//   record: import("@/app/services/centerVision-api").CenterVision;
//   isSaving: boolean;
//   onSubmit: (payload: SaveCenterVisionRequest) => Promise<unknown>;
//   onBack: () => void;
//   onNew: () => void;
// }) {
//   const [isPublished, setIsPublished] = useState(record.IsPublished);

//   return (
//     <>
//       <div className="mb-6 flex items-center justify-between gap-5 max-[900px]:flex-col max-[900px]:items-start">
//         <nav
//           aria-label="مسار التنقل"
//           className="flex flex-wrap items-center gap-2 text-sm"
//         >
//           <Link
//             href="/"
//             className={`flex items-center gap-1.5 transition-colors ${
//               darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]"
//             }`}
//           >
//             <Home size={15} strokeWidth={1.8} />
//             <span>الرئيسية</span>
//           </Link>
//           <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />
//           <Link
//             href="/admin/center-vision"
//             className={`flex items-center gap-1.5 transition-colors ${
//               darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]"
//             }`}
//           >
//             <Eye size={15} strokeWidth={1.8} />
//             <span>رؤية ورسالة المركز</span>
//           </Link>
//           <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />
//           <span
//             aria-current="page"
//             className={`flex items-center gap-1.5 font-semibold ${
//               darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]"
//             }`}
//           >
//             <Eye size={15} strokeWidth={1.8} />
//             تعديل الرؤية
//           </span>
//         </nav>

//         <EditCenterVisionToolbar
//           darkMode={darkMode}
//           isSaving={isSaving}
//           isPublished={isPublished}
//           onPublishedChange={setIsPublished}
//           onBack={onBack}
//           onNew={onNew}
//         />
//       </div>

//       <CenterVisionForm
//         mode="edit"
//         initialData={record}
//         onSubmit={onSubmit}
//         isSaving={isSaving}
//         isPublished={isPublished}
//         onPublishedChange={setIsPublished}
//       />
//     </>
//   );
// }

// export default function EditCenterVisionPage() {
//   const router = useRouter();
//   const params = useParams<{ id: string }>();
//   const id = Number(params.id);
//   const darkMode = useSavedTheme();

//   const validId = Number.isInteger(id) && id > 0;

//   const {
//     data,
//     isLoading,
//     isError,
//     refetch,
//   } = useGetCenterVisionByIdQuery(id, { skip: !validId });

//   const [updateCenterVision, { isLoading: isSaving }] = useUpdateCenterVisionMutation();

//     //   const handleSubmit = async (payload: SaveCenterVisionRequest) => {
//     //     await updateCenterVision({ id, data: payload }).unwrap();
//     //   };

//   const handleSubmit = async (payload: SaveCenterVisionRequest) => {
//     try {
//         await updateCenterVision({ id, data: payload }).unwrap();

//         toast.success("تم تعديل بيانات الرؤية بنجاح");

//         router.push("/admin/center-vision");
//     // eslint-disable-next-line @typescript-eslint/no-unused-vars
//     } catch (error) {
//         toast.error("حدث خطأ أثناء تعديل الرؤية");
//     }
//     };

//   const pageClass = darkMode
//     ? "dark bg-[#1F1D1A] text-[#FAF6EC]"
//     : "bg-[#FFFDF8] text-[#4A4A4A]";

//   const mutedClass = darkMode ? "text-[#B8B0A0]" : "text-slate-500";
//   return (
//     <main
//       dir="rtl"
//       className={`w-auto max-w-none px-4 py-7 transition-colors duration-200 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8 ${pageClass}`}
//     >
//       {/* Keep the breadcrumb visible while the record is loading or unavailable. */}
//       {(!validId || isLoading || isError || !data?.data) && (
//       <div className="mb-6 flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
//         {/* BREADCRUMB */}
//         <nav
//           aria-label="مسار التنقل"
//           className="flex flex-wrap items-center gap-2 text-sm"
//         >
//           <Link
//             href="/"
//             className={`flex items-center gap-1.5 transition-colors ${
//               darkMode
//                 ? "text-[#B8B0A0] hover:text-[#F7B83E]"
//                 : "text-slate-500 hover:text-[#F7B83E]"
//             }`}
//           >
//             <Home size={15} strokeWidth={1.8} />
//             <span>الرئيسية</span>
//           </Link>

//           <ChevronLeft
//             size={15}
//             className={darkMode ? "text-[#8F887A]" : "text-slate-400"}
//           />

//           <Link
//             href="/admin/center-vision"
//             className={`flex items-center gap-1.5 transition-colors ${
//               darkMode
//                 ? "text-[#B8B0A0] hover:text-[#F7B83E]"
//                 : "text-slate-500 hover:text-[#F7B83E]"
//             }`}
//           >
//             <Eye size={15} strokeWidth={1.8} />
//             <span>رؤية ورسالة المركز</span>
//           </Link>

//           <ChevronLeft
//             size={15}
//             className={darkMode ? "text-[#8F887A]" : "text-slate-400"}
//           />

//           <span
//             aria-current="page"
//             className={`flex items-center gap-1.5 font-semibold ${
//               darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]"
//             }`}
//           >
//             <Eye size={15} strokeWidth={1.8} />
//             تعديل الرؤية
//           </span>
//         </nav>

//       </div>
//       )}

//       {/* INVALID ID */}
//       {!validId ? (
//         <div
//           className={`rounded-[14px] border p-8 text-center text-sm ${
//             darkMode
//               ? "border-red-500/30 bg-red-500/10 text-red-300"
//               : "border-red-200 bg-red-50 text-red-700"
//           }`}
//         >
//           رقم سجل الرؤية غير صحيح
//         </div>
//       ) : isLoading ? (
//         /* LOADING SKELETON — same section-card language as EditVideoPage */
//         <>
//           <SkeletonSection darkMode={darkMode} wide />
//           <SkeletonSection darkMode={darkMode} />
//           <SkeletonSection darkMode={darkMode} />
//           <div className="flex items-center justify-center gap-3 py-2">
//             <span
//               className={`h-4 w-4 animate-spin rounded-full border-2 border-t-transparent ${
//                 darkMode ? "border-[#F7B83E]" : "border-[#C77A00]"
//               }`}
//             />
//             <span className={`text-xs font-medium ${mutedClass}`}>
//               جاري تحميل بيانات الرؤية...
//             </span>
//           </div>
//         </>
//       ) : isError || !data?.data ? (
//         /* ERROR */
//         <div
//           className={`rounded-[14px] border p-8 text-center text-sm ${
//             darkMode
//               ? "border-red-500/30 bg-[#241010] text-red-300"
//               : "border-red-200 bg-red-50 text-red-700"
//           }`}
//         >
//           <p className="mb-4">تعذر تحميل سجل الرؤية</p>
//           <button
//             type="button"
//             onClick={() => refetch()}
//             className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F]"
//           >
//             <RefreshCw size={14} />
//             إعادة المحاولة
//           </button>
//         </div>
//       ) : (
//         <EditCenterVisionContent
//           key={data.data.Id}
//           darkMode={darkMode}
//           record={data.data}
//           isSaving={isSaving}
//           onSubmit={handleSubmit}
//           onBack={() => router.push("/admin/center-vision")}
//           onNew={() => router.push("/admin/center-vision/add")}
//         />
//       )}
//     </main>
//   );
// }


"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertTriangle,
  ChevronLeft,
  Eye,
  Home,
  Plus,
  RefreshCw,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import {
  useGetCenterVisionByIdQuery,
  useUpdateCenterVisionMutation,
  useDeleteCenterVisionMutation,
  SaveCenterVisionRequest,
} from "@/app/services/centerVision-api";
import CenterVisionForm from "@/app/components/center-vision/CenterVisionForm";
import { toast } from "sonner";

type SkeletonProps = {
  darkMode: boolean;
  className?: string;
};

function Skeleton({ darkMode, className = "" }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md ${
        darkMode ? "bg-[#4A443B]" : "bg-[#EEE7D8]"
      } ${className}`}
    />
  );
}

function SkeletonSection({
  darkMode,
  wide = false,
}: {
  darkMode: boolean;
  wide?: boolean;
}) {
  return (
    <section
      className={`mb-5 overflow-hidden rounded-[14px] border shadow-[0_5px_20px_rgba(15,23,42,0.035)] ${
        darkMode
          ? "border-[#4A443B] bg-[#2E2A25]"
          : "border-[#E6DCC6] bg-white"
      }`}
    >
      <div
        className={`flex items-center gap-3 border-b px-6 py-5 max-[600px]:px-4 ${
          darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
        }`}
      >
        <Skeleton darkMode={darkMode} className="h-10 w-10 shrink-0 rounded-[10px]" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton darkMode={darkMode} className="h-4 w-36 max-w-[55%]" />
          <Skeleton
            darkMode={darkMode}
            className={`h-3 ${wide ? "w-64" : "w-48"} max-w-[75%]`}
          />
        </div>
      </div>

      <div className="space-y-4 p-6 max-[600px]:p-4">
        <Skeleton
          darkMode={darkMode}
          className="h-3 w-20"
        />
        <Skeleton
          darkMode={darkMode}
          className="h-28 w-full rounded-[9px]"
        />
        <Skeleton
          darkMode={darkMode}
          className="h-3 w-20"
        />
        <Skeleton
          darkMode={darkMode}
          className="h-28 w-full rounded-[9px]"
        />
      </div>
    </section>
  );
}

function EditCenterVisionToolbar({
  darkMode,
  isSaving,
  isPublished,
  onPublishedChange,
  isDeleting,
  onDelete,
  onNew,
}: {
  darkMode: boolean;
  isSaving: boolean;
  isDeleting: boolean;
  isPublished: boolean;
  onPublishedChange: (value: boolean) => void;
  onDelete: () => void;
  onNew: () => void;
}) {
  const secondaryButton = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] hover:bg-[#26231F] hover:text-[#F7B83E]"
    : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0] hover:text-[#C77A00]";

  return (
    <div className="flex flex-wrap items-center gap-2.5 max-[600px]:w-full">
      <button
        type="button"
        onClick={onNew}
        className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition ${secondaryButton} max-[600px]:flex-1`}
      >
        <Plus size={16} />
        جديد
      </button>

      <button
        type="submit"
        form="center-vision-form"
        disabled={isSaving}
        className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F] dark:hover:bg-[#FFC95C] disabled:cursor-not-allowed disabled:opacity-60 max-[600px]:flex-1"
      >
        <Save size={16} />
        {isSaving ? "جاري الحفظ..." : "حفظ التعديلات"}
      </button>

      <label
        className={`inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition ${
          darkMode
            ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
            : "border-[#E6DCC6] bg-white text-[#5E5A52]"
        } max-[600px]:flex-1`}
      >
        <input
          type="checkbox"
          checked={isPublished}
          onChange={(event) => onPublishedChange(event.target.checked)}
          disabled={isSaving}
          className="peer sr-only"
        />
        <span>الرئيسية</span>
        <span
          className={`relative h-5 w-9 rounded-full transition ${
            isPublished ? "bg-[#D99A20]" : darkMode ? "bg-[#5A5349]" : "bg-[#D8D0C2]"
          }`}
        >
          <span
            className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
              isPublished ? "right-4.5" : "right-0.5"
            }`}
          />
        </span>
      </label>

      <button
        type="button"
        onClick={onDelete}
        disabled={isSaving || isDeleting}
        className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border border-red-200 bg-red-50 px-4 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/20 max-[600px]:flex-1"
      >
        <Trash2 size={16} />
        {isDeleting ? "جاري الحذف..." : "حذف الرؤية"}
      </button>
    </div>
  );
}

function EditCenterVisionContent({
  darkMode,
  record,
  isSaving,
  isDeleting,
  onSubmit,
  onDelete,
  onNew,
}: {
  darkMode: boolean;
  record: import("@/app/services/centerVision-api").CenterVision;
  isSaving: boolean;
  isDeleting: boolean;
  onSubmit: (payload: SaveCenterVisionRequest) => Promise<unknown>;
  onDelete: () => void;
  onNew: () => void;
}) {
  const [isPublished, setIsPublished] = useState(record.IsPublished);

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-5 max-[900px]:flex-col max-[900px]:items-start">
        <nav
          aria-label="مسار التنقل"
          className="flex flex-wrap items-center gap-2 text-sm"
        >
          <Link
            href="/"
            className={`flex items-center gap-1.5 transition-colors ${
              darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]"
            }`}
          >
            <Home size={15} strokeWidth={1.8} />
            <span>الرئيسية</span>
          </Link>
          <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />
          <Link
            href="/admin/center-vision"
            className={`flex items-center gap-1.5 transition-colors ${
              darkMode ? "text-[#B8B0A0] hover:text-[#F7B83E]" : "text-slate-500 hover:text-[#F7B83E]"
            }`}
          >
            <Eye size={15} strokeWidth={1.8} />
            <span>رؤية ورسالة المركز</span>
          </Link>
          <ChevronLeft size={15} className={darkMode ? "text-[#8F887A]" : "text-slate-400"} />
          <span
            aria-current="page"
            className={`flex items-center gap-1.5 font-semibold ${
              darkMode ? "text-[#F7D75A]" : "text-[#9A5B00]"
            }`}
          >
            <Eye size={15} strokeWidth={1.8} />
            تعديل الرؤية
          </span>
        </nav>

        <EditCenterVisionToolbar
          darkMode={darkMode}
          isSaving={isSaving}
          isDeleting={isDeleting}
          isPublished={isPublished}
          onPublishedChange={setIsPublished}
          onDelete={onDelete}
          onNew={onNew}
        />
      </div>

      <CenterVisionForm
        mode="edit"
        initialData={record}
        onSubmit={onSubmit}
        isSaving={isSaving}
        isPublished={isPublished}
        onPublishedChange={setIsPublished}
      />
    </>
  );
}

export default function EditCenterVisionPage() {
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
  } = useGetCenterVisionByIdQuery(id, { skip: !validId });

  const [updateCenterVision, { isLoading: isSaving }] = useUpdateCenterVisionMutation();
  const [deleteCenterVision, { isLoading: isDeleting }] =
    useDeleteCenterVisionMutation();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    //   const handleSubmit = async (payload: SaveCenterVisionRequest) => {
    //     await updateCenterVision({ id, data: payload }).unwrap();
    //   };

  // The form handles the success toast and redirect after onSubmit resolves.
  // Keep this handler responsible only for the single update API request.
  const handleSubmit = async (payload: SaveCenterVisionRequest) => {
    await updateCenterVision({ id, data: payload }).unwrap();
  };

  // Open the styled confirmation modal from the toolbar.
  const handleDelete = () => {
    if (!data?.data || isDeleting) return;
    setIsDeleteModalOpen(true);
  };

  // Execute deletion only after the user confirms in the modal.
  const handleConfirmDelete = async () => {
    const record = data?.data;

    if (!record || isDeleting) return;

    try {
      await deleteCenterVision(id).unwrap();

      toast.success(
        record.IsPublished
          ? "تم إلغاء نشر الرؤية وحذفها بنجاح"
          : "تم حذف الرؤية بنجاح"
      );

      setIsDeleteModalOpen(false);
      router.push("/admin/center-vision");
    } catch {
      toast.error("حدث خطأ أثناء حذف الرؤية");
    }
  };

  const pageClass = darkMode
    ? "dark bg-[#1F1D1A] text-[#FAF6EC]"
    : "bg-[#FFFDF8] text-[#4A4A4A]";

  const mutedClass = darkMode ? "text-[#B8B0A0]" : "text-slate-500";
  return (
    <main
      dir="rtl"
      className={`w-auto max-w-none px-4 py-7 transition-colors duration-200 sm:px-6 sm:py-9 lg:px-5 max-[768px]:px-3 max-[768px]:py-8 ${pageClass}`}
    >
      {/* Keep the breadcrumb visible while the record is loading or unavailable. */}
      {(!validId || isLoading || isError || !data?.data) && (
      <div className="mb-6 flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start">
        {/* BREADCRUMB */}
        <nav
          aria-label="مسار التنقل"
          className="flex flex-wrap items-center gap-2 text-sm"
        >
          <Link
            href="/"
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
            href="/admin/center-vision"
            className={`flex items-center gap-1.5 transition-colors ${
              darkMode
                ? "text-[#B8B0A0] hover:text-[#F7B83E]"
                : "text-slate-500 hover:text-[#F7B83E]"
            }`}
          >
            <Eye size={15} strokeWidth={1.8} />
            <span>رؤية ورسالة المركز</span>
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
            <Eye size={15} strokeWidth={1.8} />
            تعديل الرؤية
          </span>
        </nav>

      </div>
      )}

      {/* INVALID ID */}
      {!validId ? (
        <div
          className={`rounded-[14px] border p-8 text-center text-sm ${
            darkMode
              ? "border-red-500/30 bg-red-500/10 text-red-300"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          رقم سجل الرؤية غير صحيح
        </div>
      ) : isLoading ? (
        /* LOADING SKELETON — same section-card language as EditVideoPage */
        <>
          <SkeletonSection darkMode={darkMode} wide />
          <SkeletonSection darkMode={darkMode} />
          <SkeletonSection darkMode={darkMode} />
          <div className="flex items-center justify-center gap-3 py-2">
            <span
              className={`h-4 w-4 animate-spin rounded-full border-2 border-t-transparent ${
                darkMode ? "border-[#F7B83E]" : "border-[#C77A00]"
              }`}
            />
            <span className={`text-xs font-medium ${mutedClass}`}>
              جاري تحميل بيانات الرؤية...
            </span>
          </div>
        </>
      ) : isError || !data?.data ? (
        /* ERROR */
        <div
          className={`rounded-[14px] border p-8 text-center text-sm ${
            darkMode
              ? "border-red-500/30 bg-[#241010] text-red-300"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          <p className="mb-4">تعذر تحميل سجل الرؤية</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F]"
          >
            <RefreshCw size={14} />
            إعادة المحاولة
          </button>
        </div>
      ) : (
        <EditCenterVisionContent
          key={data.data.Id}
          darkMode={darkMode}
          record={data.data}
          isSaving={isSaving}
          isDeleting={isDeleting}
          onSubmit={handleSubmit}
          onDelete={handleDelete}
          onNew={() => router.push("/admin/center-vision/add")}
        />
      )}

      {isDeleteModalOpen && data?.data && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[3px]"
          onClick={() => {
            if (!isDeleting) setIsDeleteModalOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-center-vision-title"
            aria-describedby="delete-center-vision-description"
            dir="rtl"
            onClick={(event) => event.stopPropagation()}
            className={`w-full max-w-md overflow-hidden rounded-2xl border shadow-2xl ${
              darkMode
                ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
                : "border-[#E6DCC6] bg-white text-[#4A4A4A]"
            }`}
          >
            <div
              className={`flex items-start gap-3 border-b p-5 ${
                darkMode ? "border-[#4A443B]" : "border-[#EEE5D4]"
              }`}
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-500/10 text-red-500">
                <AlertTriangle size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <h2
                  id="delete-center-vision-title"
                  className={`text-base font-bold ${
                    darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
                  }`}
                >
                  تأكيد حذف الرؤية
                </h2>
                <p
                  id="delete-center-vision-description"
                  className={`mt-2 text-sm leading-7 ${
                    darkMode ? "text-[#B8B0A0]" : "text-[#766F63]"
                  }`}
                >
                  {data.data.IsPublished
                    ? "هذه الرؤية منشورة حاليًا. سيتم إلغاء نشرها ثم حذفها نهائيًا، ولن تكون متاحة للمستخدمين. هل تريد المتابعة؟"
                    : "هل أنت متأكد من حذف هذه الرؤية نهائيًا؟ لا يمكن التراجع عن هذا الإجراء."}
                </p>
              </div>

              <button
                type="button"
                aria-label="إغلاق"
                onClick={() => setIsDeleteModalOpen(false)}
                disabled={isDeleting}
                className={`rounded-lg p-2 transition disabled:cursor-not-allowed disabled:opacity-50 ${
                  darkMode
                    ? "text-[#B8B0A0] hover:bg-[#38332D]"
                    : "text-[#766F63] hover:bg-[#F4EBDD]"
                }`}
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-start gap-3 p-5">
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={isDeleting}
                className="inline-flex h-10 min-w-28 items-center justify-center gap-2 rounded-lg bg-red-600 px-5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Trash2 size={16} />
                {isDeleting ? "جاري الحذف..." : "نعم، احذف"}
              </button>

              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(false)}
                disabled={isDeleting}
                className={`inline-flex h-10 min-w-24 items-center justify-center rounded-lg border px-5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                  darkMode
                    ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]"
                    : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0]"
                }`}
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
