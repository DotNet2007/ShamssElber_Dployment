// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { toast } from "sonner";

// import DropdownManagement, { DropdownItem, DropdownPayload } from "@/app/components/DropdownManagement";

// import { useAddProductEntityTwoMutation, useDeleteProductEntityTwoMutation, useGetProductEntityTwoQuery, useUpdateProductEntityTwoMutation } from "@/app/services/sectors-api";
// import { useAuth } from "@/app/context/AuthContext";

// export default function ProductEntityTwoAdminPage() {
//   const router = useRouter();

//   const { user, isLoading, isAuthenticated } = useAuth();

//   const { data: productEntitiesTwo = [], isLoading: productEntitiesTwoIsLoading, refetch: refetchProductEntitiesTwo, isFetching: productEntitiesTwoIsFetching, isError: productEntitiesTwoIsError } = useGetProductEntityTwoQuery();
  

//   const [addProductEntityTwo, { isLoading: isAdding }] = useAddProductEntityTwoMutation();
//   const [updateProductEntityTwo, { isLoading: isUpdating }] = useUpdateProductEntityTwoMutation();
//   const [deleteProductEntityTwo, { isLoading: isDeleting }] = useDeleteProductEntityTwoMutation();

//   const isSaving = isAdding || isUpdating || isDeleting;

//   // Check authentication and admin permissions.
//   useEffect(() => {
//     if (isLoading) return;

//     if (!isAuthenticated) {
//       router.replace("/sign-in");
//       return;
//     }

//     if (user?.isAdmin !== true) {
//       router.replace("/");
//     }
//   }, [isLoading, isAuthenticated, user, router]);

//   // Show loading errors through Sonner only.
//   useEffect(() => {
//     if (!isLoading && isAuthenticated && user?.isAdmin === true && productEntitiesTwoIsError) {
//       toast.error("تعذر تحميل جهات الإنتاج. حاول تحديث البيانات.");
//     }
//   }, [productEntitiesTwoIsError, isLoading, isAuthenticated, user?.isAdmin]);

//   function getErrorMessage(
//     error: unknown,
//     fallback: string
//   ): string {
//     if (typeof error !== "object" || error === null) {
//       return fallback;
//     }

//     if ("data" in error) {
//       const data = error.data;

//       if (typeof data === "string") {
//         return data;
//       }

//       if (
//         typeof data === "object" &&
//         data !== null &&
//         "message" in data &&
//         typeof data.message === "string"
//       ) {
//         if (data.message.includes("Already Used In Videos")) {
//           return "لا يمكن حذف جهة الانتاج لأنها مستخدمه بالفعل في فيديوهات.";
//         }

//         return data.message;
//       }
//     }

//     if ("error" in error && typeof error.error === "string") {
//       return error.error;
//     }

//     return fallback;
//   }

//   async function createItem(data: DropdownPayload): Promise<void> {
//     try {
//       await addProductEntityTwo({ DescA: data.DescA }).unwrap();
//       await refetchProductEntitiesTwo();
//     } catch (error) {
//       throw new Error(
//         getErrorMessage(error, "فشل إضافة جهة الانتاج. حاول مرة أخرى.")
//       );
//     }
//   }

//   async function editItem(
//     code: number,
//     data: DropdownPayload
//   ): Promise<void> {
//     try {
//       await updateProductEntityTwo({
//         code,
//         DescA: data.DescA,
//       }).unwrap();

//       await refetchProductEntitiesTwo();
//     } catch (error) {
//       throw new Error(
//         getErrorMessage(error, "فشل تعديل جهة الانتاج. حاول مرة أخرى.")
//       );
//     }
//   }

//   async function removeItem(code: number): Promise<void> {
//     try {
//       await deleteProductEntityTwo(code).unwrap();
//       await refetchProductEntitiesTwo();
//     } catch (error) {
//       throw new Error(
//         getErrorMessage(
//           error,
//           "لا يمكن حذف هذا الصنف لأنه مستخدم في فيديوهات."
//         )
//       );
//     }
//   }

//   // Keep all hooks above conditional returns.
//   if (isLoading) {
//     return (
//       <main dir="rtl" className="flex min-h-[calc(100vh-74px)] items-center justify-center">
//         <div className="flex flex-col items-center gap-4">
//           <div className=" h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600 " />

//           <p className="text-sm text-slate-500">
//             جاري التحقق من الصلاحيات...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   if (!isAuthenticated || user?.isAdmin !== true) {
//     return null;
//   }


//   return (
//     <main dir="rtl" className="mx-auto w-full max-w-400 px-5 py-12 md:py-16" >
//       <DropdownManagement
//         title="إدارة جهات الإنتاج الثانويه"
//         description="إضافة وتعديل وحذف جهات الإنتاج الثانويه"
//         items={productEntitiesTwo as DropdownItem[]}
//         isLoading={productEntitiesTwoIsLoading || productEntitiesTwoIsFetching}
//         isSaving={isSaving}
//         onCreate={createItem}
//         onUpdate={editItem}
//         onDelete={removeItem}
//       />
//     </main>
//   );
// }





"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  Home,
  ChevronLeft,
  Settings2,
} from "lucide-react";

import DropdownManagement, {
  DropdownItem,
  DropdownPayload,
} from "@/app/components/DropdownManagement";

import {
  useAddProductEntityTwoMutation,
  useDeleteProductEntityTwoMutation,
  useGetProductEntityTwoQuery,
  useUpdateProductEntityTwoMutation,
} from "@/app/services/sectors-api";

import { useAuth } from "@/app/context/AuthContext";
import { useSavedTheme } from "@/app/components/Layout/navbar";

export default function ProductEntityTwoAdminPage() {
  const router = useRouter();

  const { user, isLoading, isAuthenticated } = useAuth();

  const darkMode = useSavedTheme();

  // =========================================
  // API QUERIES
  // =========================================

  const {
    data: productEntitiesTwo = [],
    isLoading: productEntitiesTwoIsLoading,
    isFetching: productEntitiesTwoIsFetching,
    isError: productEntitiesTwoIsError,
    refetch: refetchProductEntitiesTwo,
  } = useGetProductEntityTwoQuery();

  const [addProductEntityTwo, { isLoading: isAdding }] =
    useAddProductEntityTwoMutation();

  const [updateProductEntityTwo, { isLoading: isUpdating }] =
    useUpdateProductEntityTwoMutation();

  const [deleteProductEntityTwo, { isLoading: isDeleting }] =
    useDeleteProductEntityTwoMutation();

  const isSaving = isAdding || isUpdating || isDeleting;

  // =========================================
  // THEME COLORS
  // =========================================

  const pageBg = darkMode ? "#1F1D1A" : "#FFFDF8";
  const sectionBg = darkMode ? "#26231F" : "#FFF6E0";
  const borderColor = darkMode ? "#4A443B" : "#E6DCC6";

  const headingColor = darkMode ? "#FAF6EC" : "#363636";
  const mutedColor = darkMode ? "#A69D8D" : "#766F63";

  const accentColor = "#F7B83E";
  const iconColor = darkMode ? "#F7B83E" : "#C77A00";

  // =========================================
  // AUTHENTICATION & PERMISSIONS
  // =========================================

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace("/sign-in");
      return;
    }

    if (user?.isAdmin !== true) {
      router.replace("/");
    }
  }, [isLoading, isAuthenticated, user, router]);

  // =========================================
  // API ERROR HANDLING
  // =========================================

  useEffect(() => {
    if (
      !isLoading &&
      isAuthenticated &&
      user?.isAdmin === true &&
      productEntitiesTwoIsError
    ) {
      toast.error(
        "تعذر تحميل جهات الإنتاج الثانوية. حاول تحديث البيانات."
      );
    }
  }, [
    productEntitiesTwoIsError,
    isLoading,
    isAuthenticated,
    user?.isAdmin,
  ]);

  // =========================================
  // ERROR MESSAGE
  // =========================================

  function getErrorMessage(
    error: unknown,
    fallback: string
  ): string {
    if (typeof error !== "object" || error === null) {
      return fallback;
    }

    if ("data" in error) {
      const data = error.data;

      if (typeof data === "string") {
        return data;
      }

      if (
        typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof data.message === "string"
      ) {
        if (data.message.includes("Already Used In Videos")) {
          return "لا يمكن حذف جهة الإنتاج لأنها مستخدمة بالفعل في فيديوهات.";
        }

        return data.message;
      }
    }

    if ("error" in error && typeof error.error === "string") {
      return error.error;
    }

    return fallback;
  }

  // =========================================
  // CREATE
  // =========================================

  async function createItem(data: DropdownPayload): Promise<void> {
    try {
      await addProductEntityTwo({
        DescA: data.DescA,
      }).unwrap();

      await refetchProductEntitiesTwo();
    } catch (error) {
      throw new Error(
        getErrorMessage(
          error,
          "فشل إضافة جهة الإنتاج الثانوية. حاول مرة أخرى."
        )
      );
    }
  }

  // =========================================
  // UPDATE
  // =========================================

  async function editItem(
    code: number,
    data: DropdownPayload
  ): Promise<void> {
    try {
      await updateProductEntityTwo({
        code,
        DescA: data.DescA,
      }).unwrap();

      await refetchProductEntitiesTwo();
    } catch (error) {
      throw new Error(
        getErrorMessage(
          error,
          "فشل تعديل جهة الإنتاج الثانوية. حاول مرة أخرى."
        )
      );
    }
  }

  // =========================================
  // DELETE
  // =========================================

  async function removeItem(code: number): Promise<void> {
    try {
      await deleteProductEntityTwo(code).unwrap();

      await refetchProductEntitiesTwo();
    } catch (error) {
      throw new Error(
        getErrorMessage(
          error,
          "لا يمكن حذف جهة الإنتاج لأنها مستخدمة في فيديوهات."
        )
      );
    }
  }

  // =========================================
  // LOADING
  // =========================================

  if (isLoading) {
    return (
      <main
        dir="rtl"
        className="flex min-h-[calc(100vh-74px)] items-center justify-center transition-colors duration-300"
        style={{ backgroundColor: pageBg }}
      >
        <div className="flex flex-col items-center gap-4">
          <div
            className="h-11 w-11 animate-spin rounded-full border-[3px]"
            style={{
              borderColor,
              borderTopColor: accentColor,
            }}
          />

          <p
            className="text-sm font-medium"
            style={{ color: mutedColor }}
          >
            جاري التحقق من الصلاحيات...
          </p>
        </div>
      </main>
    );
  }

  if (!isAuthenticated || user?.isAdmin !== true) {
    return null;
  }

  // =========================================
  // MAIN PAGE
  // =========================================

  return (
    <main
      dir="rtl"
      className="transition-colors duration-300"
      style={{
        backgroundColor: pageBg,
        color: headingColor,
      }}
    >
      <div className="mx-auto w-full px-4 py-8 sm:px-6">

        {/* =====================================
            PAGE HEADER
        ===================================== */}

        <div className="mb-5 flex items-center justify-between gap-3">

          {/* Breadcrumb */}

          <nav
            aria-label="مسار التنقل"
            className="flex flex-wrap items-center gap-2 text-sm"
          >
            <Link
              href="/"
              className="flex items-center gap-2 transition-colors duration-200"
              style={{ color: mutedColor }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = iconColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = mutedColor;
              }}
            >
              <Home size={16} strokeWidth={1.8} />
              <span>الرئيسية</span>
            </Link>

            <ChevronLeft
              size={16}
              style={{
                color: darkMode ? "#8F887A" : "#C9BFAE",
              }}
            />

            <Link
              href="/categories"
              className="transition-colors duration-200"
              style={{ color: mutedColor }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = iconColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = mutedColor;
              }}
            >
              إدارة قوائم الاختيارات
            </Link>

            <ChevronLeft
              size={16}
              style={{
                color: darkMode ? "#8F887A" : "#C9BFAE",
              }}
            />

            <span
              aria-current="page"
              className="font-bold"
              style={{
                color: darkMode ? "#F7D75A" : "#9A5B00",
              }}
            >
              جهات الإنتاج الثانوية
            </span>
          </nav>

          {/* System Badge */}

          <div
            className="flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold"
            style={{
              backgroundColor: sectionBg,
              color: iconColor,
              borderColor,
            }}
          >
            <Settings2 size={15} />
            <span>إدارة النظام</span>
          </div>
        </div>

        {/* =====================================
            CONTENT
        ===================================== */}

        <div className="space-y-5">
          <div>
            <DropdownManagement
              title=""
              description=""
              items={productEntitiesTwo as DropdownItem[]}
              isLoading={
                productEntitiesTwoIsLoading ||
                productEntitiesTwoIsFetching
              }
              isSaving={isSaving}
              onCreate={createItem}
              onUpdate={editItem}
              onDelete={removeItem}
            />
          </div>
        </div>

      </div>
    </main>
  );
}
