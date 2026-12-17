
// "use client";

// import { FormEvent, useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// import {
//   User,
//   LockKeyhole,
//   Mail,
//   Phone,
//   BriefcaseBusiness,
//   ShieldCheck,
//   Eye,
//   EyeOff,
//   Loader2,
//   Save,
//   RotateCcw,
// } from "lucide-react";

// import { toast } from "sonner";

// import { useSavedTheme } from "@/app/components/Layout/navbar";
// import {
//   useCreateUserMutation,
//   type UserRole,
// } from "@/app/services/users-api";

// // =====================================================
// // HELPERS
// // =====================================================

// function getApiErrorMessage(error: unknown) {
//   if (typeof error === "object" && error !== null) {
//     const value = error as {
//       data?: { message?: string };
//       error?: string;
//     };

//     return (
//       value.data?.message ||
//       value.error ||
//       "حدث خطأ غير متوقع"
//     );
//   }

//   return "حدث خطأ غير متوقع";
// }

// // =====================================================
// // REUSABLE FIELD
// // =====================================================

// type FieldProps = {
//   label: string;
//   value: string;
//   onChange: (value: string) => void;
//   placeholder?: string;
//   type?: string;
//   icon?: React.ElementType;
//   required?: boolean;
//   dir?: "ltr" | "rtl";
// };

// function Field({
//   label,
//   value,
//   onChange,
//   placeholder,
//   type = "text",
//   icon: Icon,
//   required = false,
//   dir,
// }: FieldProps) {
//   return (
//     <label className="block">
//       <span className="mb-2 block text-xs font-bold text-[#5E5A52] dark:text-[#B8B0A0]">
//         {label}
//         {required && (
//           <span className="mr-1 text-red-500">*</span>
//         )}
//       </span>

//       <div className="relative">
//         {Icon && (
//           <Icon
//             size={16}
//             className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A69E91] dark:text-[#8F887A]"
//           />
//         )}

//         <input
//           type={type}
//           value={value}
//           onChange={(event) => onChange(event.target.value)}
//           placeholder={placeholder}
//           required={required}
//           dir={dir}
//           className={`h-11 w-full rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] px-3 text-sm text-[#363636] outline-none transition placeholder:text-right placeholder:text-[#A69E91] focus:border-[#E8890C] focus:ring-2 focus:ring-[#F7B83E]/20 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC] dark:placeholder:text-[#8F887A] ${
//             dir === "ltr" ? "text-left" : "text-right"
//           } ${Icon ? "pr-10" : ""}`}
//         />
//       </div>
//     </label>
//   );
// }

// // =====================================================
// // SELECT FIELD
// // =====================================================

// function SelectField({
//   label,
//   value,
//   onChange,
//   children,
// }: {
//   label: string;
//   value: string;
//   onChange: (value: string) => void;
//   children: React.ReactNode;
// }) {
//   return (
//     <label className="block">
//       <span className="mb-2 block text-xs font-bold text-[#5E5A52] dark:text-[#B8B0A0]">
//         {label}
//         <span className="mr-1 text-red-500">*</span>
//       </span>

//       <div className="relative">
//         <select
//           value={value}
//           onChange={(event) => onChange(event.target.value)}
//           required
//           className="h-11 w-full appearance-none rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] py-2 pl-10 pr-3 text-right text-sm text-[#363636] outline-none transition focus:border-[#E8890C] focus:ring-2 focus:ring-[#F7B83E]/20 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC]"
//         >
//           {children}
//         </select>

//         {/* Custom SVG Arrow */}
//         <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#C77A00] dark:text-[#F7B83E]">
//           <svg
//             width="18"
//             height="18"
//             viewBox="0 0 24 24"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M7 10L12 15L17 10"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//           </svg>
//         </div>
//       </div>
//     </label>
//   );
// }

// // =====================================================
// // SECTION TITLE
// // =====================================================

// function SectionTitle({
//   title,
//   description,
//   icon: Icon,
// }: {
//   title: string;
//   description: string;
//   icon: React.ElementType;
// }) {
//   return (
//     <div className="mb-5 flex items-center gap-3">
//       <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]">
//         <Icon size={21} />
//       </div>

//       <div>
//         <h2 className="text-base font-extrabold text-[#363636] dark:text-[#FAF6EC]">
//           {title}
//         </h2>

//         <p className="mt-1 text-xs text-[#766F63] dark:text-[#B8B0A0]">
//           {description}
//         </p>
//       </div>
//     </div>
//   );
// }

// // =====================================================
// // MAIN PAGE
// // =====================================================

// export default function AddUserPage() {
//   const router = useRouter();
//   const darkMode = useSavedTheme();

//   const [createUser, { isLoading }] = useCreateUserMutation();

//   // Employee information
//   const [nameArabic, setNameArabic] = useState("");
//   const [nameEnglish, setNameEnglish] = useState("");
//   const [email, setEmail] = useState("");
//   const [mobile, setMobile] = useState("");
//   const [jobTitle, setJobTitle] = useState("");

//   // Account information
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [role, setRole] = useState<UserRole>("EMPLOYEE");

//   useEffect(() => {
//     document.documentElement.classList.toggle("dark", darkMode);
//   }, [darkMode]);

//   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
//     event.preventDefault();

//     if (!nameArabic.trim()) {
//       toast.error("أدخل اسم الموظف");
//       return;
//     }

//     if (!username.trim()) {
//       toast.error("أدخل اسم المستخدم");
//       return;
//     }

//     if (!password) {
//       toast.error("أدخل كلمة المرور");
//       return;
//     }

//     if (password.length < 6) {
//       toast.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
//       return;
//     }

//     if (password !== confirmPassword) {
//       toast.error("كلمتا المرور غير متطابقتين");
//       return;
//     }

//     if (mobile && mobile.length !== 11) {
//       toast.error("رقم الهاتف يجب أن يتكون من 11 رقمًا");
//       return;
//     }

//     try {
//       await createUser({
//         DescA: nameArabic.trim(),
//         DescL: nameEnglish.trim() || undefined,
//         UserName: username.trim(),
//         Password: password,
//         Email1: email.trim() || undefined,
//         MTel: mobile.trim() || undefined,
//         Title: jobTitle.trim() || undefined,
//         role,
//       }).unwrap();

//       toast.success("تم إنشاء حساب الموظف بنجاح");

//       router.push("/admin/users");
//     } catch (error) {
//       toast.error(getApiErrorMessage(error));
//     }
//   }

//   function resetForm() {
//     setNameArabic("");
//     setNameEnglish("");
//     setEmail("");
//     setMobile("");
//     setJobTitle("");
//     setUsername("");
//     setPassword("");
//     setConfirmPassword("");
//     setRole("EMPLOYEE");
//     setShowPassword(false);
//   }

//   return (
//     <main
//       dir="rtl"
//       className="min-h-screen w-full bg-[#FFFDF8] px-4 py-6 text-[#363636] transition-colors duration-300 sm:px-6 lg:px-8 dark:bg-[#1F1D1A] dark:text-[#FAF6EC]"
//     >
//       <div className="mx-auto w-full">

//         {/* HEADER */}

//         <section
//           className={`relative mb-6 overflow-hidden rounded-3xl border px-5 py-7 shadow-[0_18px_45px_rgba(154,91,0,0.07)] sm:px-7 lg:px-9 ${
//             darkMode
//               ? "border-[#4A443B] bg-[linear-gradient(120deg,#1F1D1A_0%,#302B24_55%,#59401F_130%)]"
//               : "border-[#F0E2C3] bg-[linear-gradient(120deg,#FFFDF8_0%,#FFF3D8_55%,#F7E5BB_130%)]"
//           }`}
//         >
//           <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-[#F7B83E]/10 blur-3xl" />

//           <div className="relative">
//             <div className="mb-3 flex items-center gap-2 text-xs font-bold text-[#C77A00] dark:text-[#F7D75A]">
//               <ShieldCheck size={16} />
//               ADMINISTRATION / USER MANAGEMENT
//             </div>

//             <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
//               إضافة مستخدم جديد

//               <span className="mt-2 block text-lg font-bold text-[#A96B08] dark:text-[#F7B83E] sm:text-xl">
//                 Add New User
//               </span>
//             </h1>

//             <p className="mt-3 max-w-2xl text-xs leading-7 text-[#5E5A52] dark:text-[#B8B0A0] sm:text-sm">
//               إنشاء سجل مستخدم جديد وتجهيز بيانات تسجيل الدخول
//               وتحديد صلاحيات الوصول إلى النظام.
//             </p>
//           </div>
//         </section>

//         {/* FORM */}

//         <form onSubmit={handleSubmit} className="space-y-5">

//           {/* EMPLOYEE INFORMATION */}

//           <section className="rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25] sm:p-6">
//             <SectionTitle
//               title="البيانات الأساسية"
//               description="المعلومات الشخصية والوظيفية للمستخدم"
//               icon={User}
//             />

//             <div className="grid gap-4 sm:grid-cols-2">
//               <Field
//                 label="اسم المستخدم بالعربية"
//                 value={nameArabic}
//                 onChange={setNameArabic}
//                 placeholder="أندرو اليكسيس"
//                 icon={User}
//                 required
//               />

//               <Field
//                 label="User Name (English)"
//                 value={nameEnglish}
//                 onChange={setNameEnglish}
//                 placeholder="Andrew Alexis"
//                 icon={User}
//                 dir="rtl"
//               />

//               <Field
//                 label="البريد الإلكتروني"
//                 value={email}
//                 onChange={setEmail}
//                 placeholder="employee@example.com"
//                 type="email"
//                 icon={Mail}
//                 dir="rtl"
//               />

//               <Field
//                 label="رقم الهاتف"
//                 value={mobile}
//                 onChange={(value) =>
//                   setMobile(value.replace(/\D/g, "").slice(0, 11))
//                 }
//                 placeholder="01000000000"
//                 icon={Phone}
//                 dir="ltr"
//               />

//               <div className="sm:col-span-2">
//                 <Field
//                   label="المسمى الوظيفي"
//                   value={jobTitle}
//                   onChange={setJobTitle}
//                   placeholder="Example: Graphic Designer"
//                   icon={BriefcaseBusiness}
//                 />
//               </div>
//             </div>
//           </section>

//           {/* ACCOUNT INFORMATION */}

//           <section className="rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25] sm:p-6">
//             <SectionTitle
//               title="بيانات تسجيل الدخول"
//               description="إنشاء اسم المستخدم وكلمة المرور الخاصة بالحساب"
//               icon={LockKeyhole}
//             />

//             <div className="grid gap-4 sm:grid-cols-2">
//               <Field
//                 label="اسم المستخدم"
//                 value={username}
//                 onChange={setUsername}
//                 placeholder="Andrew"
//                 icon={User}
//                 required
//                 dir="rtl"
//               />

//               <div className="relative">
//                 <Field
//                   label="كلمة المرور"
//                   value={password}
//                   onChange={setPassword}
//                   placeholder="أدخل كلمة المرور"
//                   type={showPassword ? "text" : "password"}
//                   icon={LockKeyhole}
//                   required
//                   dir="rtl"
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowPassword((value) => !value)}
//                   className="absolute left-3 top-9.75 text-[#8F887A] transition hover:text-[#C77A00] dark:hover:text-[#F7B83E]"
//                   aria-label="Toggle password visibility"
//                 >
//                   {showPassword ? (
//                     <EyeOff size={17} />
//                   ) : (
//                     <Eye size={17} />
//                   )}
//                 </button>
//               </div>

//               <div className="sm:col-span-2">
//                 <Field
//                   label="تأكيد كلمة المرور"
//                   value={confirmPassword}
//                   onChange={setConfirmPassword}
//                   placeholder="أعد إدخال كلمة المرور"
//                   type={showPassword ? "text" : "password"}
//                   icon={LockKeyhole}
//                   required
//                   dir="rtl"
//                 />
//               </div>
//             </div>
//           </section>

//           {/* ROLE */}

//           <section className="rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm dark:border-[#4A443B] dark:bg-[#2E2A25] sm:p-6">
//             <SectionTitle
//               title="الصلاحيات"
//               description="تحديد نوع الحساب والصلاحيات المرتبطة به"
//               icon={ShieldCheck}
//             />

//             <SelectField
//               label="نوع المستخدم"
//               value={role}
//               onChange={(value) => setRole(value as UserRole)}
//             >
//               <option value="EMPLOYEE">Data Entry - مدخل بيانات</option>
//               <option value="VIEWER">Viewer - مشاهد</option>
//               <option value="ADMIN">Admin - مدير النظام</option>
//             </SelectField>

//             <div className="mt-4 grid gap-3 sm:grid-cols-3">
//               <RoleCard
//                 active={role === "EMPLOYEE"}
//                 title="Employee"
//                 description="إنشاء وتعديل البيانات حسب الصلاحيات المسموحة."
//               />

//               <RoleCard
//                 active={role === "VIEWER"}
//                 title="Viewer"
//                 description="الوصول للبيانات المسموح بمشاهدتها فقط."
//               />

//               <RoleCard
//                 active={role === "ADMIN"}
//                 title="Admin"
//                 description="إدارة المستخدمين والإعدادات والوظائف الإدارية."
//               />
//             </div>
//           </section>

//           {/* ACTIONS */}

//           <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
//             <button
//               type="button"
//               onClick={resetForm}
//               disabled={isLoading}
//               className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#E6DCC6] bg-white px-5 text-xs font-bold text-[#766F63] transition hover:bg-[#FFF6E0] disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#2E2A25] dark:text-[#B8B0A0] dark:hover:bg-[#26231F]"
//             >
//               <RotateCcw size={15} />
//               إعادة تعيين
//             </button>

//             <button
//               type="submit"
//               disabled={isLoading}
//               className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#F7B83E] px-7 text-xs font-extrabold text-[#2B2B2B] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#F0A81F] disabled:cursor-not-allowed disabled:opacity-50"
//             >
//               {isLoading ? (
//                 <Loader2 size={16} className="animate-spin" />
//               ) : (
//                 <Save size={16} />
//               )}

//               {isLoading ? "جاري إنشاء الحساب..." : "إنشاء المستخدم"}
//             </button>
//           </div>
//         </form>

//         {/* FOOTER */}

//         {/* <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-[#8F887A]">
//           <ShieldCheck size={13} className="text-[#C77A00] dark:text-[#F7B83E]" />
//           User Management · Admin Control Panel
//         </div> */}
//       </div>
//     </main>
//   );
// }

// // =====================================================
// // ROLE CARD
// // =====================================================

// function RoleCard({
//   active,
//   title,
//   description,
// }: {
//   active: boolean;
//   title: string;
//   description: string;
// }) {
//   return (
//     <div
//       className={`rounded-xl border p-4 transition ${
//         active
//           ? "border-[#E8890C] bg-[#FFF6E0] shadow-sm dark:border-[#F7B83E] dark:bg-[#F7B83E]/10"
//           : "border-[#E6DCC6] bg-[#FFFDF8] dark:border-[#4A443B] dark:bg-[#26231F]"
//       }`}
//     >
//       <div className="flex items-center justify-between gap-2">
//         <p
//           className={`text-xs font-extrabold ${
//             active
//               ? "text-[#A96B08] dark:text-[#F7B83E]"
//               : "text-[#5E5A52] dark:text-[#B8B0A0]"
//           }`}
//         >
//           {title}
//         </p>

//         {active && (
//           <span className="h-2 w-2 rounded-full bg-[#E8890C] dark:bg-[#F7B83E]" />
//         )}
//       </div>

//       <p className="mt-2 text-[11px] leading-6 text-[#766F63] dark:text-[#B8B0A0]">
//         {description}
//       </p>
//     </div>
//   );
// }





"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ChevronLeft,
  Home,
  User,
  LockKeyhole,
  Mail,
  Phone,
  BriefcaseBusiness,
  ShieldCheck,
  Eye,
  EyeOff,
  Loader2,
  Save,
//   RotateCcw,
  List,
  Users,
} from "lucide-react";

import { toast } from "sonner";

import { useSavedTheme } from "@/app/components/Layout/navbar";
import {
  useCreateUserMutation,
  type UserRole,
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

// =====================================================
// REUSABLE FIELD
// =====================================================

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  icon?: React.ElementType;
  required?: boolean;
  dir?: "ltr" | "rtl";
};

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  icon: Icon,
  required = false,
  dir,
}: FieldProps) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-xs font-bold text-[#5E5A52] dark:text-[#B8B0A0]">
        {label}
        {required && <span className="mr-1 text-red-500">*</span>}
      </span>

      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A69E91] dark:text-[#8F887A]"
          />
        )}

        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required={required}
          dir={dir}
          className={`h-11 w-full rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] px-3 text-sm text-[#363636] outline-none transition placeholder:text-right placeholder:text-[#A69E91] focus:border-[#E8890C] focus:ring-2 focus:ring-[#F7B83E]/20 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC] dark:placeholder:text-[#8F887A] ${
            dir === "ltr" ? "text-left" : "text-right"
          } ${Icon ? "pr-10" : ""}`}
        />
      </div>
    </label>
  );
}

// =====================================================
// SELECT FIELD
// =====================================================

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
        <span className="mr-1 text-red-500">*</span>
      </span>

      <div className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required
          className="h-11 w-full appearance-none rounded-xl border border-[#E6DCC6] bg-[#FFFDF8] py-2 pl-10 pr-3 text-right text-sm text-[#363636] outline-none transition focus:border-[#E8890C] focus:ring-2 focus:ring-[#F7B83E]/20 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#FAF6EC]"
        >
          {children}
        </select>

        <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#C77A00] dark:text-[#F7B83E]">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 10L12 15L17 10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </label>
  );
}

// =====================================================
// SECTION TITLE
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
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]">
        <Icon size={20} />
      </div>

      <div className="min-w-0">
        <h2 className="text-sm font-extrabold text-[#363636] dark:text-[#FAF6EC]">
          {title}
        </h2>

        <p className="mt-1 text-[11px] leading-5 text-[#766F63] dark:text-[#B8B0A0]">
          {description}
        </p>
      </div>
    </div>
  );
}

// =====================================================
// MAIN PAGE
// =====================================================

export default function AddUserPage() {
  const router = useRouter();
  const darkMode = useSavedTheme();

  const [createUser, { isLoading }] = useCreateUserMutation();

  // Employee information
  const [nameArabic, setNameArabic] = useState("");
  const [nameEnglish, setNameEnglish] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [jobTitle, setJobTitle] = useState("");

  // Account information
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole>("EMPLOYEE");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!nameArabic.trim()) {
      toast.error("أدخل اسم الموظف");
      return;
    }

    if (!username.trim()) {
      toast.error("أدخل اسم المستخدم");
      return;
    }

    if (!password) {
      toast.error("أدخل كلمة المرور");
      return;
    }

    if (password.length < 6) {
      toast.error("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("كلمتا المرور غير متطابقتين");
      return;
    }

    if (mobile && mobile.length !== 11) {
      toast.error("رقم الهاتف يجب أن يتكون من 11 رقمًا");
      return;
    }

    try {
      await createUser({
        DescA: nameArabic.trim(),
        DescL: nameEnglish.trim() || undefined,
        UserName: username.trim(),
        Password: password,
        Email1: email.trim() || undefined,
        MTel: mobile.trim() || undefined,
        Title: jobTitle.trim() || undefined,
        role,
      }).unwrap();

      toast.success("تم إنشاء حساب الموظف بنجاح");
      router.push("/admin/users");
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

//   function resetForm() {
//     setNameArabic("");
//     setNameEnglish("");
//     setEmail("");
//     setMobile("");
//     setJobTitle("");
//     setUsername("");
//     setPassword("");
//     setConfirmPassword("");
//     setRole("EMPLOYEE");
//     setShowPassword(false);
//   }

  const secondaryButton = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3] hover:bg-[#26231F] hover:text-[#F7B83E]"
    : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0] hover:text-[#C77A00]";

  const sectionClass = darkMode
    ? "border-[#4A443B] bg-[#2E2A25]"
    : "border-[#E6DCC6] bg-white";

  return (
    <main
      dir="rtl"
      className={`min-h-screen w-full px-3 py-6 transition-colors duration-200 sm:px-6 sm:py-7 lg:px-5 ${
        darkMode
          ? "bg-[#1F1D1A] text-[#FAF6EC]"
          : "bg-[#FFFDF8] text-[#4A4A4A]"
      }`}
    >
      <div className="mx-auto w-full max-w-none">

        {/* BREADCRUMB + TOOLBAR */}
        <div className="mb-6 flex flex-col gap-4 min-[900px]:flex-row min-[900px]:items-center min-[900px]:justify-between">

          {/* BREADCRUMB */}
          <nav
            aria-label="مسار التنقل"
            className={`flex flex-wrap items-center gap-2 text-sm ${
              darkMode ? "text-[#B8B0A0]" : "text-slate-500"
            }`}
          >
            <Link
              href="/"
              className={`inline-flex items-center gap-1.5 transition-colors ${
                darkMode
                  ? "hover:text-[#F7B83E]"
                  : "hover:text-[#C77A00]"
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
              href="/admin/users"
              className={`inline-flex items-center gap-1.5 transition-colors ${
                darkMode
                  ? "hover:text-[#F7B83E]"
                  : "hover:text-[#C77A00]"
              }`}
            >
              <Users size={15} strokeWidth={1.8} />
              <span>إدارة المستخدمين</span>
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
              إضافة مستخدم جديد
            </span>
          </nav>

          {/* TOOLBAR */}
          <div className="flex flex-wrap items-center gap-2.5 max-[600px]:w-full">

            {/* SAVE */}
            <button
              type="submit"
              form="add-user-form"
              disabled={isLoading}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-[#F7B83E] px-4 text-xs font-semibold text-[#2B2B2B] shadow-sm transition hover:bg-[#F0A81F] disabled:cursor-not-allowed disabled:opacity-60 max-[600px]:flex-1"
            >
              {isLoading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Save size={16} />
              )}
              {isLoading ? "جاري الحفظ..." : "حفظ المستخدم"}
            </button>

            {/* RESET */}
            {/* <button
              type="button"
              onClick={resetForm}
              disabled={isLoading}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${secondaryButton} max-[600px]:flex-1`}
            >
              <RotateCcw size={15} />
              إعادة تعيين
            </button> */}

            {/* BACK TO LIST */}
            <button
              type="button"
              onClick={() => router.push("/admin/users")}
              disabled={isLoading}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded-[9px] border px-4 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${secondaryButton} max-[600px]:flex-1`}
            >
              <List size={16} />
              قائمة المستخدمين
            </button>
          </div>
        </div>

        {/* FORM */}
        <form
          id="add-user-form"
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* EMPLOYEE INFORMATION */}
          <section
            className={`rounded-2xl border p-5 shadow-sm sm:p-6 ${sectionClass}`}
          >
            <SectionTitle
              title="البيانات الأساسية"
              description="المعلومات الشخصية والوظيفية للمستخدم"
              icon={User}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="اسم المستخدم بالعربية"
                value={nameArabic}
                onChange={setNameArabic}
                placeholder="أندرو اليكسيس"
                icon={User}
                required
              />

              <Field
                label="User Name (English)"
                value={nameEnglish}
                onChange={setNameEnglish}
                placeholder="Andrew Alexis"
                icon={User}
                dir="rtl"
              />

              <Field
                label="البريد الإلكتروني"
                value={email}
                onChange={setEmail}
                placeholder="employee@example.com"
                type="email"
                icon={Mail}
                dir="rtl"
              />

              <Field
                label="رقم الهاتف"
                value={mobile}
                onChange={(value) =>
                  setMobile(value.replace(/\D/g, "").slice(0, 11))
                }
                placeholder="01000000000"
                icon={Phone}
                dir="rtl"
              />

              <div className="sm:col-span-2">
                <Field
                  label="المسمى الوظيفي"
                  value={jobTitle}
                  onChange={setJobTitle}
                  placeholder="Example: Graphic Designer"
                  icon={BriefcaseBusiness}
                  dir="rtl"
                />
              </div>
            </div>
          </section>

          {/* ACCOUNT INFORMATION */}
          <section
            className={`rounded-2xl border p-5 shadow-sm sm:p-6 ${sectionClass}`}
          >
            <SectionTitle
              title="بيانات تسجيل الدخول"
              description="إنشاء اسم المستخدم وكلمة المرور الخاصة بالحساب"
              icon={LockKeyhole}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="اسم المستخدم"
                value={username}
                onChange={setUsername}
                placeholder="Andrew"
                icon={User}
                required
                dir="rtl"
              />

              <div className="relative">
                <Field
                  label="كلمة المرور"
                  value={password}
                  onChange={setPassword}
                  placeholder="أدخل كلمة المرور"
                  type={showPassword ? "text" : "password"}
                  icon={LockKeyhole}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute left-3 top-9.5 text-[#8F887A] transition hover:text-[#C77A00] dark:hover:text-[#F7B83E]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>

              <div className="sm:col-span-2">
                <Field
                  label="تأكيد كلمة المرور"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  placeholder="أعد إدخال كلمة المرور"
                  type={showPassword ? "text" : "password"}
                  icon={LockKeyhole}
                  required
                />
              </div>
            </div>
          </section>

          {/* ROLE */}
          <section
            className={`rounded-2xl border p-5 shadow-sm sm:p-6 ${sectionClass}`}
          >
            <SectionTitle
              title="الصلاحيات"
              description="تحديد نوع الحساب والصلاحيات المرتبطة به"
              icon={ShieldCheck}
            />

            <SelectField
              label="نوع المستخدم"
              value={role}
              onChange={(value) => setRole(value as UserRole)}
            >
              <option value="EMPLOYEE">
                Data Entry - مدخل بيانات
              </option>
              <option value="VIEWER">
                Viewer - مشاهد
              </option>
              <option value="ADMIN">
                Admin - مدير النظام
              </option>
            </SelectField>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <RoleCard
                active={role === "EMPLOYEE"}
                title="Data Entry"
                description="إنشاء وتعديل البيانات حسب الصلاحيات المسموحة."
              />

              <RoleCard
                active={role === "VIEWER"}
                title="Viewer"
                description="الوصول للبيانات المسموح بمشاهدتها فقط."
              />

              <RoleCard
                active={role === "ADMIN"}
                title="Admin"
                description="إدارة المستخدمين والإعدادات والوظائف الإدارية."
              />
            </div>
          </section>
        </form>
      </div>
    </main>
  );
}

// =====================================================
// ROLE CARD
// =====================================================

function RoleCard({
  active,
  title,
  description,
}: {
  active: boolean;
  title: string;
  description: string;
}) {
  return (
    <div
      className={`rounded-xl border p-4 transition ${
        active
          ? "border-[#E8890C] bg-[#FFF6E0] shadow-sm dark:border-[#F7B83E] dark:bg-[#F7B83E]/10"
          : "border-[#E6DCC6] bg-[#FFFDF8] dark:border-[#4A443B] dark:bg-[#26231F]"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <p
          className={`text-xs font-extrabold ${
            active
              ? "text-[#A96B08] dark:text-[#F7B83E]"
              : "text-[#5E5A52] dark:text-[#B8B0A0]"
          }`}
        >
          {title}
        </p>

        {active && (
          <span className="h-2 w-2 rounded-full bg-[#E8890C] dark:bg-[#F7B83E]" />
        )}
      </div>

      <p className="mt-2 text-[11px] leading-6 text-[#766F63] dark:text-[#B8B0A0]">
        {description}
      </p>
    </div>
  );
}
