// "use client";

// import axios from "axios";
// import { useFormik } from "formik";
// import Image from "next/image";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { useState } from "react";
// import * as Yup from "yup";
// import { jwtDecode } from "jwt-decode";
// import type { User as IUser } from "../../interface/auth-interface";
// import {
//   User,
//   Lock,
//   CircleAlert,
//   Eye,
//   EyeOff,
//   Sun,
//   Moon,
//   Archive,
//   FileText,
//   Video,
//   Headphones,
//   Image as ImageIcon,
//   ArrowLeft,
// } from "lucide-react";

// import { useAuth } from "@/app/context/AuthContext";
// import { useSavedTheme } from "@/app/components/Layout/navbar";

// export default function SignInPage() {
//   const auth = useAuth();
//   const router = useRouter();

//   const [errors, setErrors] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const darkMode = useSavedTheme();

//   const handleThemeToggle = () => {
//     const nextTheme = !darkMode;
//     const themeValue = nextTheme ? "dark" : "light";

//     localStorage.setItem("shamssElber-theme", themeValue);
//     document.documentElement.classList.toggle("dark", nextTheme);
//     window.dispatchEvent(new Event("shamssElber-theme-change"));
//   };

//   const validationSchema = Yup.object({
//     UserName: Yup.string().required("من فضلك أدخل اسم المستخدم"),
//     Password: Yup.string().required("من فضلك أدخل كلمة المرور"),
//   });

//   async function handleLogin(values: {
//     UserName: string;
//     Password: string;
//   }) {
//     try {
//       setErrors(null);
//       setIsLoading(true);

//       const response = await axios.post(
//         `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
//         values
//       );

//       const token = response.data.token;

//       if (!token) {
//         throw new Error("لم يتم استلام رمز الدخول من الخادم");
//       }

//       localStorage.setItem("userToken", token);

//       const decoded = jwtDecode<IUser>(token);
//       auth?.login(decoded);

//       if (response.status === 200) {
//         router.push("/");
//       }
//     } catch (err: unknown) {
//       if (axios.isAxiosError(err)) {
//         const message = err.response?.data?.message;

//         setErrors(
//           typeof message === "string"
//             ? message
//             : typeof err.response?.data === "string"
//               ? err.response.data
//               : "اسم المستخدم أو كلمة المرور غير صحيحة"
//         );
//       } else {
//         setErrors(
//           err instanceof Error
//             ? err.message
//             : "حدث خطأ غير متوقع. حاول مرة أخرى."
//         );
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   const formik = useFormik({
//     initialValues: {
//       UserName: "",
//       Password: "",
//     },
//     validationSchema,
//     onSubmit: handleLogin,
//   });

//   const pageBackground = darkMode
//     ? "bg-[#000000] text-[#F5F5F5]"
//     : "bg-[#F5F7FA] text-[#253746]";

//   const formPanel = darkMode
//     ? "bg-[#080808] text-[#F5F5F5]"
//     : "bg-white text-[#253746]";

//   const mutedText = darkMode ? "text-[#A3A3A3]" : "text-[#718096]";
//   const inputShell = darkMode
//     ? "border-[#334554] bg-[#000000] text-[#F5F5F5] placeholder:text-[#718096]"
//     : "border-[#DCE4EB] bg-white text-[#253746] placeholder:text-[#9AA7B4]";

//   return (
//     <main
//       dir="rtl"
//       lang="ar"
//       className={`grid min-h-screen grid-cols-[minmax(430px,44%)_1fr] font-[Tajawal,sans-serif] transition-colors duration-300 max-[980px]:grid-cols-[minmax(400px,52%)_1fr] max-[760px]:block ${pageBackground}`}
//     >
//       {/* Login panel */}
//       <section className={`relative flex min-h-screen flex-col px-[clamp(28px,5vw,76px)] pb-5 pt-7 max-[760px]:min-h-screen max-[760px]:px-6 ${formPanel}`}>
//         {/* Theme control */}
//         <div className="absolute left-5 right-5 top-5 z-10 flex items-center justify-start">
//           <button
//             type="button"
//             aria-label={darkMode ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
//             aria-pressed={darkMode}
//             onClick={handleThemeToggle}
//             className={`grid h-10 w-10 place-items-center rounded-xl border transition ${
//               darkMode
//                 ? "border-[#303030] bg-[#151515] text-[#fbbd02] hover:bg-[#202020]"
//                 : "border-[#DCE4EB] bg-white text-[#193B50] hover:bg-[#EDF2F6]"
//             }`}
//           >
//             {darkMode ? <Sun size={17} /> : <Moon size={17} />}
//           </button>
//         </div>

//         {/* Brand */}
//         <div className="mt-12 flex items-center justify-center">
//           <Link
//             href="/"
//             aria-label="الصفحة الرئيسية لأرشيف شمس البر"
//             className="flex items-center justify-center transition hover:opacity-80"
//           >
//             <Image
//               src={darkMode ? "/white-text-logo.png" : "/black-text-logo.png"}
//               alt="شعار أرشيف شمس البر"
//               width={808}
//               height={332}
//               priority
//               className="h-auto w-full max-w-55 object-contain"
//             />
//           </Link>
//         </div>

//         <form
//           onSubmit={formik.handleSubmit}
//           noValidate
//           className="my-auto w-full max-w-97.5 self-center py-9 max-[760px]:py-11"
//         >
//           <div className="mb-7">
//             <span className={`mb-2 inline-flex items-center gap-2 text-[20px] font-bold ${darkMode ? "text-[#fbbd02]" : "text-black"}`}>
//               أهلاً بعودتك، أيها المبدع!
//             </span>
//             {/* <h1 className="text-2xl font-bold leading-snug sm:text-3xl">
//               سجّل الدخول إلى حسابك
//             </h1> */}
//             <p className={`mt-2 text-sm leading-6 ${mutedText}`}>
//              سجّل الدخول للمتابعة إلى حسابك
//             </p>
//           </div>

//           {errors && (
//             <div
//               role="alert"
//               className={`mb-5 flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm ${
//                 darkMode
//                   ? "border-red-400/20 bg-red-400/10 text-red-300"
//                   : "border-red-200 bg-red-50 text-red-700"
//               }`}
//             >
//               <CircleAlert size={17} className="shrink-0" />
//               <span>{errors}</span>
//             </div>
//           )}

//           <div className="mb-5">
//             <label
//               htmlFor="UserName"
//               className={`mb-2 block text-xs font-semibold ${
//                 darkMode ? "text-[#F5F5F5]" : "text-[#4A5968]"
//               }`}
//             >
//               اسم المستخدم
//             </label>

//             <div className="relative">
//               <User
//                 size={18}
//                 strokeWidth={1.8}
//                 className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 ${mutedText}`}
//               />
//               <input
//                 id="UserName"
//                 name="UserName"
//                 type="text"
//                 autoComplete="username"
//                 placeholder="أدخل اسم المستخدم"
//                 value={formik.values.UserName}
//                 onChange={formik.handleChange}
//                 onBlur={formik.handleBlur}
//                 aria-invalid={Boolean(
//                   formik.errors.UserName && formik.touched.UserName
//                 )}
//                 className={`h-12 w-full rounded-[10px] border pr-11.5 pl-3.5 text-sm outline-none transition hover:border-[#A8BAC9] focus:border-[#f94c03] focus:ring-2 focus:ring-[#f94c03]/20 ${
//                   inputShell
//                 }`}
//               />
//             </div>

//             {formik.errors.UserName && formik.touched.UserName && (
//               <p className="mt-2 text-xs text-red-500">
//                 {formik.errors.UserName}
//               </p>
//             )}
//           </div>

//           <div className="mb-4">
//             <label
//               htmlFor="Password"
//               className={`mb-2 block text-xs font-semibold ${
//                 darkMode ? "text-[#F5F5F5]" : "text-[#4A5968]"
//               }`}
//             >
//               كلمة المرور
//             </label>

//             <div
//               className={`flex h-12 w-full items-center rounded-[10px] border pe-1.5 transition focus-within:border-[#f94c03] focus-within:ring-2 focus-within:ring-[#f94c03]/20 ${
//                 darkMode
//                   ? "border-[#303030] bg-[#111111]"
//                   : "border-[#DCE4EB] bg-white"
//               }`}
//             >
//               <Lock
//                 size={18}
//                 strokeWidth={1.8}
//                 className={`mr-3.5 shrink-0 ${mutedText}`}
//               />
//               <input
//                 id="Password"
//                 name="Password"
//                 type={showPassword ? "text" : "password"}
//                 autoComplete="current-password"
//                 placeholder="أدخل كلمة المرور"
//                 value={formik.values.Password}
//                 onChange={formik.handleChange}
//                 onBlur={formik.handleBlur}
//                 aria-invalid={Boolean(
//                   formik.errors.Password && formik.touched.Password
//                 )}
//                 className={`h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-[#9AA7B4] ${
//                   darkMode ? "text-[#F5F5F5]" : "text-[#253746]"
//                 }`}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword((current) => !current)}
//                 aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
//                 className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition ${
//                   darkMode
//                     ? "text-[#A3A3A3] hover:bg-[#202020]"
//                     : "text-[#718096] hover:bg-[#EDF2F6]"
//                 }`}
//               >
//                 {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
//               </button>
//             </div>

//             {formik.errors.Password && formik.touched.Password && (
//               <p className="mt-2 text-xs text-red-500">
//                 {formik.errors.Password}
//               </p>
//             )}
//           </div>

//           <div className="mb-6 mt-1 flex justify-start">
//             <Link
//               href="/forget-password"
//               className={`text-[11px] font-semibold transition hover:underline ${darkMode ? "text-[#fbbd02] hover:text-[#f94c03]" : "text-[#1A1A1A] hover:text-[#f94c03]"}`}
//             >
//               نسيت كلمة المرور؟
//             </Link>
//           </div>

//           <button
//             type="submit"
//             disabled={isLoading}
//             className={`flex h-12 w-full items-center justify-center gap-2.5 rounded-[10px] border-0 text-[13px] font-bold transition hover:-translate-y-px active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 ${
//               darkMode
//                 ? "bg-linear-to-l from-[#f94c03] to-[#fbbd02] text-[#241608] shadow-[0_8px_18px_#f94c0338] hover:from-[#ff5a12] hover:to-[#ffd044] hover:shadow-[0_11px_22px_#fbbd0245]"
//                 : "bg-[#111111] text-white shadow-[0_8px_18px_#11111125] hover:bg-[#292929] hover:shadow-[0_11px_22px_#11111135]"
//             }` }
//           >
//             <span>{isLoading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}</span>
//             <ArrowLeft size={16} />
//           </button>
//         </form>

//         <p className={`m-0 text-center text-[9px] ${mutedText}`}>
//           © 2026 أرشيف شمس البر. جميع الحقوق محفوظة.
//         </p>
//       </section>

//       {/* Archive hero panel */}
//       <section className={`relative flex min-h-screen flex-col justify-center overflow-hidden p-[clamp(36px,5vw,76px)] max-[980px]:px-7 max-[980px]:py-11 max-[760px]:hidden ${darkMode ? "bg-[linear-gradient(145deg,#f94c03_0%,#fbbd02_100%)] text-white" : "bg-[linear-gradient(145deg,#f94c03_0%,#fbbd02_100%)] text-[#33220F]"}`}>
//         <div className="pointer-events-none absolute -right-24 -top-44 h-102.5 w-102.5 rounded-full border border-white/25 shadow-[inset_0_0_90px_#fbbd0238] blur-[5px]" />
//         <div className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-[#f94c0330] blur-3xl" />

//         <div className="relative z-10 max-w-137.5">
//           <span className={`mb-5 inline-flex items-center gap-2 rounded-[20px] border px-3 py-2 text-[10px] font-semibold ${darkMode ? "border-[#fbbd02]/30 bg-[#151515] text-[#fbbd02]" : "border-[#33220F]/15 bg-white/25 text-[#33220F]"}`}>
//             <Archive size={14} />
//             أرشيف شمس البر
//           </span>
//           <h2 className="text-4xl font-bold leading-tight text-black">
//             ذاكرة المعرفة...
//             <br />
//             في مكان واحد
//           </h2>
//           <p className={`mt-4 max-w-md text-sm leading-7 ${darkMode ? "text-[#33220F]/80" : "text-[#33220F]/80"}`}>
//             وصول أسهل إلى المواد الأرشيفية، وتنظيم أفضل للمحتوى، وتجربة موحدة
//             لإدارة واستكشاف الأرشيف.
//           </p>
//         </div>

//         {/* Decorative archive dashboard preview */}
//         <div
//           className={`relative z-10 mt-9 h-71.25 w-[min(570px,100%)] overflow-hidden rounded-2xl border shadow-[0_35px_60px_#00000040] ${darkMode ? "border-[#303030] bg-[#080808] text-[#F5F5F5]" : "border-white/20 bg-[#F5F7FA] text-[#253746]"}`}
//         >
//           <div className={`flex h-8 items-center gap-1.5 border-b px-3 ${darkMode ? "border-[#303030] bg-[#111111]" : "border-[#DCE4EB] bg-white"}`}>
//             <span className="h-2 w-2 rounded-full bg-[#D98C83]" />
//             <span className="h-2 w-2 rounded-full bg-[#E5BC69]" />
//             <span className="h-2 w-2 rounded-full bg-[#6EAA91]" />
//             <span className={`mr-3 text-[9px] font-semibold ${darkMode ? "text-[#A3A3A3]" : "text-[#718096]"}`}>
//               لوحة تحكم الأرشيف
//             </span>
//           </div>

//           <div className="grid h-[calc(100%-32px)] grid-cols-[58px_1fr]">
//             <div className={`flex flex-col items-center gap-4 border-l pt-4 ${darkMode ? "border-[#303030] bg-[#111111]" : "border-[#DCE4EB] bg-white"}`}>
//               <span className="mb-1 grid h-7 w-7 place-items-center rounded-lg bg-[#f94c03] text-white">
//                 <Archive size={14} />
//               </span>
//               <FileText size={15} className={darkMode ? "text-[#fbbd02]" : "text-[#f94c03]"} />
//               <Video size={15} className={darkMode ? "text-[#737373]" : "text-[#9AA7B4]"} />
//               <Headphones size={15} className={darkMode ? "text-[#737373]" : "text-[#9AA7B4]"} />
//               <ImageIcon size={15} className={darkMode ? "text-[#737373]" : "text-[#9AA7B4]"} />
//             </div>

//             <div className="p-5">
//               <div className={`h-2.5 w-28 rounded ${darkMode ? "bg-[#303030]" : "bg-[#DCE4EB]"}`} />
//               <div className={`mt-2 h-1.5 w-40 rounded ${darkMode ? "bg-[#222222]" : "bg-[#EDF2F6]"}`} />

//               <div className="mt-4 grid grid-cols-3 gap-2">
//                 {[FileText, Video, Headphones].map((Icon, index) => (
//                   <div
//                     key={index}
//                     className={`h-15.5 rounded-lg border p-2.5 ${darkMode ? "border-[#303030] bg-[#111111]" : "border-[#DCE4EB] bg-white"}`}
//                   >
//                     <Icon size={14} className={darkMode ? "text-[#fbbd02]" : "text-[#f94c03]"} />
//                     <i className={`mt-3 block h-1.5 w-12 rounded ${darkMode ? "bg-[#303030]" : "bg-[#DCE4EB]"}`} />
//                   </div>
//                 ))}
//               </div>

//               <div className={`mt-3 h-7 rounded-md border ${darkMode ? "border-[#303030] bg-[#111111]" : "border-[#DCE4EB] bg-white"}`} />
//               <div className={`mt-2 h-7 rounded-md border ${darkMode ? "border-[#303030] bg-[#111111]" : "border-[#DCE4EB] bg-white"}`} />
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }



// // "use client";

// // import axios from "axios";
// // import { useFormik } from "formik";
// // import Image from "next/image";
// // import Link from "next/link";
// // import { useRouter } from "next/navigation";
// // import { useState } from "react";
// // import * as Yup from "yup";
// // import { jwtDecode } from "jwt-decode";
// // import type { User as IUser } from "../../interface/auth-interface";
// // import {
// //   User,
// //   Lock,
// //   CircleAlert,
// //   Eye,
// //   EyeOff,
// //   Sun,
// //   Moon,
// //   Archive,
// //   FileText,
// //   Video,
// //   Headphones,
// //   Image as ImageIcon,
// //   ArrowLeft,
// // } from "lucide-react";

// // import { useAuth } from "@/app/context/AuthContext";

// // export default function SignInPage() {
// //   const auth = useAuth();
// //   const router = useRouter();

// //   const [errors, setErrors] = useState<string | null>(null);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [darkMode, setDarkMode] = useState(false);

// //   const validationSchema = Yup.object({
// //     UserName: Yup.string().required("من فضلك أدخل اسم المستخدم"),
// //     Password: Yup.string().required("من فضلك أدخل كلمة المرور"),
// //   });

// //   async function handleLogin(values: {
// //     UserName: string;
// //     Password: string;
// //   }) {
// //     try {
// //       setErrors(null);
// //       setIsLoading(true);

// //       const response = await axios.post(
// //         `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
// //         values
// //       );

// //       const token = response.data.token;

// //       if (!token) {
// //         throw new Error("لم يتم استلام رمز الدخول من الخادم");
// //       }

// //       localStorage.setItem("userToken", token);

// //       const decoded = jwtDecode<IUser>(token);
// //       auth?.login(decoded);

// //       if (response.status === 200) {
// //         router.push("/");
// //       }
// //     } catch (err: unknown) {
// //       if (axios.isAxiosError(err)) {
// //         const message = err.response?.data?.message;

// //         setErrors(
// //           typeof message === "string"
// //             ? message
// //             : typeof err.response?.data === "string"
// //               ? err.response.data
// //               : "اسم المستخدم أو كلمة المرور غير صحيحة"
// //         );
// //       } else {
// //         setErrors(
// //           err instanceof Error
// //             ? err.message
// //             : "حدث خطأ غير متوقع. حاول مرة أخرى."
// //         );
// //       }
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   }

// //   const formik = useFormik({
// //     initialValues: {
// //       UserName: "",
// //       Password: "",
// //     },
// //     validationSchema,
// //     onSubmit: handleLogin,
// //   });

// //   const pageBackground = darkMode
// //     ? "bg-[#111C27] text-[#E8EFF5]"
// //     : "bg-[#F5F7FA] text-[#253746]";

// //   const formPanel = darkMode
// //     ? "bg-[#1B2936] text-[#E8EFF5]"
// //     : "bg-white text-[#253746]";

// //   const mutedText = darkMode ? "text-[#A8BAC9]" : "text-[#718096]";
// //   const inputShell = darkMode
// //     ? "border-[#334554] bg-[#111C27] text-[#E8EFF5] placeholder:text-[#718096]"
// //     : "border-[#DCE4EB] bg-white text-[#253746] placeholder:text-[#9AA7B4]";

// //   return (
// //     <main
// //       dir="rtl"
// //       lang="ar"
// //       className={`grid min-h-screen grid-cols-[minmax(430px,44%)_1fr] font-[Tajawal,sans-serif] transition-colors duration-300 max-[980px]:grid-cols-[minmax(400px,52%)_1fr] max-[760px]:block ${pageBackground}`}
// //     >
// //       {/* Login panel */}
// //       <section className={`relative flex min-h-screen flex-col px-[clamp(28px,5vw,76px)] pb-5 pt-7 max-[760px]:min-h-screen max-[760px]:px-6 ${formPanel}`}>
// //         {/* Theme control */}
// //         <div className="absolute left-5 right-5 top-5 z-10 flex items-center justify-start">
// //           <button
// //             type="button"
// //             aria-label={darkMode ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
// //             onClick={() => setDarkMode((current) => !current)}
// //             className={`grid h-10 w-10 place-items-center rounded-xl border transition ${
// //               darkMode
// //                 ? "border-[#334554] bg-[#263746] text-amber-300 hover:bg-[#334554]"
// //                 : "border-[#DCE4EB] bg-white text-[#193B50] hover:bg-[#EDF2F6]"
// //             }`}
// //           >
// //             {darkMode ? <Sun size={17} /> : <Moon size={17} />}
// //           </button>
// //         </div>

// //         {/* Brand */}
// //         <div className="mt-12 flex items-center justify-center">
// //           <Link
// //             href="/"
// //             aria-label="الصفحة الرئيسية لأرشيف شمس البر"
// //             className="flex items-center justify-center transition hover:opacity-80"
// //           >
// //             <Image
// //               src={darkMode ? "/white-text-logo.png" : "/black-text-logo.png"}
// //               alt="شعار أرشيف شمس البر"
// //               width={808}
// //               height={332}
// //               priority
// //               className="h-auto w-full max-w-55 object-contain"
// //             />
// //           </Link>
// //         </div>

// //         <form
// //           onSubmit={formik.handleSubmit}
// //           noValidate
// //           className="my-auto w-full max-w-97.5 self-center py-9 max-[760px]:py-11"
// //         >
// //           <div className="mb-7">
// //             <span className={`mb-2 inline-flex items-center gap-2 text-[20px] font-bold ${darkMode ? "text-white" : "text-black"}`}>
// //               أهلاً بعودتك، أيها المبدع!
// //             </span>
// //             {/* <h1 className="text-2xl font-bold leading-snug sm:text-3xl">
// //               سجّل الدخول إلى حسابك
// //             </h1> */}
// //             <p className={`mt-2 text-sm leading-6 ${mutedText}`}>
// //              سجّل الدخول للمتابعة إلى حسابك
// //             </p>
// //           </div>

// //           {errors && (
// //             <div
// //               role="alert"
// //               className={`mb-5 flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm ${
// //                 darkMode
// //                   ? "border-red-400/20 bg-red-400/10 text-red-300"
// //                   : "border-red-200 bg-red-50 text-red-700"
// //               }`}
// //             >
// //               <CircleAlert size={17} className="shrink-0" />
// //               <span>{errors}</span>
// //             </div>
// //           )}

// //           <div className="mb-5">
// //             <label
// //               htmlFor="UserName"
// //               className={`mb-2 block text-xs font-semibold ${
// //                 darkMode ? "text-[#E8EFF5]" : "text-[#4A5968]"
// //               }`}
// //             >
// //               اسم المستخدم
// //             </label>

// //             <div className="relative">
// //               <User
// //                 size={18}
// //                 strokeWidth={1.8}
// //                 className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 ${mutedText}`}
// //               />
// //               <input
// //                 id="UserName"
// //                 name="UserName"
// //                 type="text"
// //                 autoComplete="username"
// //                 placeholder="أدخل اسم المستخدم"
// //                 value={formik.values.UserName}
// //                 onChange={formik.handleChange}
// //                 onBlur={formik.handleBlur}
// //                 aria-invalid={Boolean(
// //                   formik.errors.UserName && formik.touched.UserName
// //                 )}
// //                 className={`h-12 w-full rounded-[10px] border pr-11.5 pl-3.5 text-sm outline-none transition hover:border-[#A8BAC9] focus:border-[#3D8190] focus:ring-2 focus:ring-[#3D8190]/20 ${
// //                   inputShell
// //                 }`}
// //               />
// //             </div>

// //             {formik.errors.UserName && formik.touched.UserName && (
// //               <p className="mt-2 text-xs text-red-500">
// //                 {formik.errors.UserName}
// //               </p>
// //             )}
// //           </div>

// //           <div className="mb-4">
// //             <label
// //               htmlFor="Password"
// //               className={`mb-2 block text-xs font-semibold ${
// //                 darkMode ? "text-[#E8EFF5]" : "text-[#4A5968]"
// //               }`}
// //             >
// //               كلمة المرور
// //             </label>

// //             <div
// //               className={`flex h-12 w-full items-center rounded-[10px] border pe-1.5 transition focus-within:border-[#3D8190] focus-within:ring-2 focus-within:ring-[#3D8190]/20 ${
// //                 darkMode
// //                   ? "border-[#334554] bg-[#111C27]"
// //                   : "border-[#DCE4EB] bg-white"
// //               }`}
// //             >
// //               <Lock
// //                 size={18}
// //                 strokeWidth={1.8}
// //                 className={`mr-3.5 shrink-0 ${mutedText}`}
// //               />
// //               <input
// //                 id="Password"
// //                 name="Password"
// //                 type={showPassword ? "text" : "password"}
// //                 autoComplete="current-password"
// //                 placeholder="أدخل كلمة المرور"
// //                 value={formik.values.Password}
// //                 onChange={formik.handleChange}
// //                 onBlur={formik.handleBlur}
// //                 aria-invalid={Boolean(
// //                   formik.errors.Password && formik.touched.Password
// //                 )}
// //                 className={`h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-[#9AA7B4] ${
// //                   darkMode ? "text-[#E8EFF5]" : "text-[#253746]"
// //                 }`}
// //               />
// //               <button
// //                 type="button"
// //                 onClick={() => setShowPassword((current) => !current)}
// //                 aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
// //                 className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition ${
// //                   darkMode
// //                     ? "text-[#A8BAC9] hover:bg-[#263746]"
// //                     : "text-[#718096] hover:bg-[#EDF2F6]"
// //                 }`}
// //               >
// //                 {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
// //               </button>
// //             </div>

// //             {formik.errors.Password && formik.touched.Password && (
// //               <p className="mt-2 text-xs text-red-500">
// //                 {formik.errors.Password}
// //               </p>
// //             )}
// //           </div>

// //           <div className="mb-6 mt-1 flex justify-start">
// //             <Link
// //               href="/forget-password"
// //               className={`text-[11px] font-semibold transition hover:underline ${darkMode ? "text-[#fbbd02] hover:text-[#f94c03]" : "text-[#1A1A1A] hover:text-[#f94c03]"}`}
// //             >
// //               نسيت كلمة المرور؟
// //             </Link>
// //           </div>

// //           <button
// //             type="submit"
// //             disabled={isLoading}
// //             className={`flex h-12 w-full items-center justify-center gap-2.5 rounded-[10px] border-0 text-[13px] font-bold transition hover:-translate-y-px active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 ${
// //               darkMode
// //                 ? "bg-linear-to-l from-[#f94c03] to-[#fbbd02] text-[#241608] shadow-[0_8px_18px_#f94c0338] hover:from-[#ff5a12] hover:to-[#ffd044] hover:shadow-[0_11px_22px_#fbbd0245]"
// //                 : "bg-[#111111] text-white shadow-[0_8px_18px_#11111125] hover:bg-[#292929] hover:shadow-[0_11px_22px_#11111135]"
// //             }` }
// //           >
// //             <span>{isLoading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}</span>
// //             <ArrowLeft size={16} />
// //           </button>
// //         </form>

// //         <p className={`m-0 text-center text-[9px] ${mutedText}`}>
// //           © 2026 أرشيف شمس البر. جميع الحقوق محفوظة.
// //         </p>
// //       </section>

// //       {/* Archive hero panel */}
// //       <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[linear-gradient(145deg,#f94c03_0%,#fbbd02_100%)] p-[clamp(36px,5vw,76px)] text-[#33220F] max-[980px]:px-7 max-[980px]:py-11 max-[760px]:hidden">
// //         <div className="pointer-events-none absolute -right-24 -top-44 h-102.5 w-102.5 rounded-full border border-white/25 shadow-[inset_0_0_90px_#fbbd0238] blur-[5px]" />
// //         <div className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-[#f94c0330] blur-3xl" />

// //         <div className="relative z-10 max-w-137.5">
// //           <span className="mb-5 inline-flex items-center gap-2 rounded-[20px] border border-[#33220F]/15 bg-white/25 px-3 py-2 text-[10px] font-semibold text-[#33220F]">
// //             <Archive size={14} />
// //             أرشيف شمس البر
// //           </span>
// //           <h2 className="text-4xl font-bold leading-tight">
// //             ذاكرة المعرفة...
// //             <br />
// //             في مكان واحد
// //           </h2>
// //           <p className="mt-4 max-w-md text-sm leading-7 text-[#33220F]/80">
// //             وصول أسهل إلى المواد الأرشيفية، وتنظيم أفضل للمحتوى، وتجربة موحدة
// //             لإدارة واستكشاف الأرشيف.
// //           </p>
// //         </div>

// //         {/* Decorative archive dashboard preview */}
// //         <div
// //           className={`relative z-10 mt-9 h-71.25 w-[min(570px,100%)] overflow-hidden rounded-2xl border border-white/20 bg-[#F5F7FA] text-[#253746] shadow-[0_35px_60px_#8B390F40]`}
// //         >
// //           <div className="flex h-8 items-center gap-1.5 border-b border-[#DCE4EB] bg-white px-3">
// //             <span className="h-2 w-2 rounded-full bg-[#D98C83]" />
// //             <span className="h-2 w-2 rounded-full bg-[#E5BC69]" />
// //             <span className="h-2 w-2 rounded-full bg-[#6EAA91]" />
// //             <span className="mr-3 text-[9px] font-semibold text-[#718096]">
// //               لوحة تحكم الأرشيف
// //             </span>
// //           </div>

// //           <div className="grid h-[calc(100%-32px)] grid-cols-[58px_1fr]">
// //             <div className="flex flex-col items-center gap-4 border-l border-[#DCE4EB] bg-white pt-4">
// //               <span className="mb-1 grid h-7 w-7 place-items-center rounded-lg bg-[#193B50] text-white">
// //                 <Archive size={14} />
// //               </span>
// //               <FileText size={15} className="text-[#3D8190]" />
// //               <Video size={15} className="text-[#9AA7B4]" />
// //               <Headphones size={15} className="text-[#9AA7B4]" />
// //               <ImageIcon size={15} className="text-[#9AA7B4]" />
// //             </div>

// //             <div className="p-5">
// //               <div className="h-2.5 w-28 rounded bg-[#DCE4EB]" />
// //               <div className="mt-2 h-1.5 w-40 rounded bg-[#EDF2F6]" />

// //               <div className="mt-4 grid grid-cols-3 gap-2">
// //                 {[FileText, Video, Headphones].map((Icon, index) => (
// //                   <div
// //                     key={index}
// //                     className="h-15.5 rounded-lg border border-[#DCE4EB] bg-white p-2.5"
// //                   >
// //                     <Icon size={14} className="text-[#3D8190]" />
// //                     <i className="mt-3 block h-1.5 w-12 rounded bg-[#DCE4EB]" />
// //                   </div>
// //                 ))}
// //               </div>

// //               <div className="mt-3 h-7 rounded-md border border-[#DCE4EB] bg-white" />
// //               <div className="mt-2 h-7 rounded-md border border-[#DCE4EB] bg-white" />
// //             </div>
// //           </div>
// //         </div>
// //       </section>
// //     </main>
// //   );
// // }




"use client";

import axios from "axios";
import { useFormik } from "formik";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as Yup from "yup";
import { jwtDecode } from "jwt-decode";
import type { User as IUser } from "../../interface/auth-interface";
import {
  User,
  Lock,
  CircleAlert,
  Eye,
  EyeOff,
  Sun,
  Moon,
  Archive,
  FileText,
  Video,
  Headphones,
  Image as ImageIcon,
  ArrowLeft,
  Home,
  Users,
} from "lucide-react";

import { useAuth } from "@/app/context/AuthContext";
import { useSavedTheme } from "@/app/components/Layout/navbar";

export default function SignInPage() {
  const auth = useAuth();
  const router = useRouter();

  const [errors, setErrors] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const darkMode = useSavedTheme();

  const handleThemeToggle = () => {
    const nextTheme = !darkMode;
    const themeValue = nextTheme ? "dark" : "light";

    localStorage.setItem("shamssElber-theme", themeValue);
    document.documentElement.classList.toggle("dark", nextTheme);
    window.dispatchEvent(new Event("shamssElber-theme-change"));
  };

  const validationSchema = Yup.object({
    UserName: Yup.string().required("من فضلك أدخل اسم المستخدم"),
    Password: Yup.string().required("من فضلك أدخل كلمة المرور"),
  });

  async function handleLogin(values: {
    UserName: string;
    Password: string;
  }) {
    try {
      setErrors(null);
      setIsLoading(true);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
        values
      );

      const token = response.data.token;

      if (!token) {
        throw new Error("لم يتم استلام رمز الدخول من الخادم");
      }

      localStorage.setItem("userToken", token);

      const decoded = jwtDecode<IUser>(token);
      auth?.login(decoded);

      if (response.status === 200) {
        router.push("/");
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const message = err.response?.data?.message;

        setErrors(
          typeof message === "string"
            ? message
            : typeof err.response?.data === "string"
              ? err.response.data
              : "اسم المستخدم أو كلمة المرور غير صحيحة"
        );
      } else {
        setErrors(
          err instanceof Error
            ? err.message
            : "حدث خطأ غير متوقع. حاول مرة أخرى."
        );
      }
    } finally {
      setIsLoading(false);
    }
  }

  const formik = useFormik({
    initialValues: {
      UserName: "",
      Password: "",
    },
    validationSchema,
    onSubmit: handleLogin,
  });

  const pageBackground = darkMode
    ? "bg-[#1F1D1A] text-[#E6E0D3]"
    : "bg-[#FFFDF8] text-[#363636]";

  const formPanel = darkMode
    ? "bg-[#2E2A25] text-[#FAF6EC]"
    : "bg-white text-[#363636]";

  const mutedText = darkMode ? "text-[#8F887A]" : "text-[#766F63]";
  const inputShell = darkMode
    ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A]"
    : "border-[#E6DCC6] bg-white text-[#363636] placeholder:text-[#766F63]";

  return (
    <main
      dir="rtl"
      lang="ar"
      className={`grid min-h-screen grid-cols-[minmax(430px,44%)_1fr] font-[Tajawal,sans-serif] transition-colors duration-300 max-[980px]:grid-cols-[minmax(400px,52%)_1fr] max-[760px]:block ${pageBackground}`}
    >
      {/* Login panel */}
      <section className={`relative flex min-h-screen flex-col px-[clamp(28px,5vw,76px)] pb-5 pt-7 max-[760px]:min-h-screen max-[760px]:px-6 ${formPanel}`}>
        {/* Theme control */}
        <div className="absolute left-5 right-5 top-5 z-10 flex items-center justify-start">
          <button
            type="button"
            aria-label={darkMode ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
            aria-pressed={darkMode}
            onClick={handleThemeToggle}
            className={`grid h-10 w-10 place-items-center rounded-xl border transition ${
              darkMode
                ? "border-[#4A443B] bg-[#38332D] text-[#F7D75A] hover:bg-[#48423A]"
                : "border-[#E6DCC6] bg-white text-[#9A5B00] hover:bg-[#FFF6E0]"
            }`}
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>

        {/* Brand */}
        <div className="mt-12 flex flex-col items-center justify-center">
          <Link
            href="/"
            aria-label="الصفحة الرئيسية لأرشيف شمس البر"
            className="flex items-center justify-center transition hover:opacity-80"
          >
            <Image
              src={darkMode ? "/white-text-logo.png" : "/black-text-logo.png"}
              alt="شعار أرشيف شمس البر"
              width={808}
              height={332}
              priority
              className="h-auto w-full max-w-55 object-contain"
            />
          </Link>

          <p dir="rtl" className={`mt-1 max-w-100 text-center text-xl font-bold leading-10  ${ darkMode ? "text-white" : "text-black" }`}>
            وَلَكُمْ أَيُّهَا الْمُتَّقُونَ اسْمِي تُشْرِقُ شَمْسُ الْبِرِّ وَالشِّفَاءُ فِي أَجْنِحَتِهَا (ملاخي ٤: ٢)
          </p>

        </div>

        <form
          onSubmit={formik.handleSubmit}
          noValidate
          className="my-auto w-full max-w-97.5 self-center py-9 max-[760px]:py-11"
        >
          <div className="mb-7">
            <span className={`mb-2 inline-flex items-center gap-2 text-[20px] font-bold ${darkMode ? "text-[#F7D75A]" : "text-[#363636]"}`}>
              أهلاً بعودتك، أيها المبدع!
            </span>
            <p className={`mt-2 text-sm leading-6 ${mutedText}`}>
             سجّل الدخول للمتابعة إلى حسابك
            </p>
          </div>

          {errors && (
            <div
              role="alert"
              className={`mb-5 flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm ${
                darkMode
                  ? "border-[#FF7A7A]/20 bg-[#FF7A7A]/10 text-[#FF7A7A]"
                  : "border-[#C62F2F]/20 bg-[#C62F2F]/5 text-[#C62F2F]"
              }`}
            >
              <CircleAlert size={17} className="shrink-0" />
              <span>{errors}</span>
            </div>
          )}

          <div className="mb-5">
            <label
              htmlFor="UserName"
              className={`mb-2 block text-xs font-semibold ${
                darkMode ? "text-[#FAF6EC]" : "text-[#4A4A4A]"
              }`}
            >
              اسم المستخدم
            </label>

            <div className="relative">
              <User
                size={18}
                strokeWidth={1.8}
                className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 ${mutedText}`}
              />
              <input
                id="UserName"
                name="UserName"
                type="text"
                autoComplete="username"
                placeholder="أدخل اسم المستخدم"
                value={formik.values.UserName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                aria-invalid={Boolean(
                  formik.errors.UserName && formik.touched.UserName
                )}
                className={`h-12 w-full rounded-[10px] border pr-11.5 pl-3.5 text-sm outline-none transition hover:border-[#A8BAC9] focus:border-[#f94c03] focus:ring-2 focus:ring-[#f94c03]/20 ${
                  inputShell
                }`}
              />
            </div>

            {formik.errors.UserName && formik.touched.UserName && (
              <p className="mt-2 text-xs text-[#C62F2F]">
                {formik.errors.UserName}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label
              htmlFor="Password"
              className={`mb-2 block text-xs font-semibold ${
                darkMode ? "text-[#FAF6EC]" : "text-[#4A4A4A]"
              }`}
            >
              كلمة المرور
            </label>

            <div
              className={`flex h-12 w-full items-center rounded-[10px] border pe-1.5 transition focus-within:border-[#f94c03] focus-within:ring-2 focus-within:ring-[#f94c03]/20 ${
                darkMode
                  ? "border-[#4A443B] bg-[#26231F]"
                  : "border-[#E6DCC6] bg-white"
              }`}
            >
              <Lock
                size={18}
                strokeWidth={1.8}
                className={`mr-3.5 shrink-0 ${mutedText}`}
              />
              <input
                id="Password"
                name="Password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="أدخل كلمة المرور"
                value={formik.values.Password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                aria-invalid={Boolean(
                  formik.errors.Password && formik.touched.Password
                )}
                className={`h-full min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-[#766F63] ${
                  darkMode ? "text-[#E6E0D3]" : "text-[#363636]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition ${
                  darkMode
                    ? "text-[#A39B8B] hover:bg-[#38332D]"
                    : "text-[#6B655A] hover:bg-[#FFF6E0]"
                }`}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {formik.errors.Password && formik.touched.Password && (
              <p className="mt-2 text-xs text-[#C62F2F]">
                {formik.errors.Password}
              </p>
            )}
          </div>

          <div className="mb-6 mt-1 flex justify-start">
            <Link
              href="/forget-password"
              className={`text-[11px] font-semibold transition hover:underline ${darkMode ? "text-[#F7D75A] hover:text-[#FFC95C]" : "text-[#9A5B00] hover:text-[#6F4200]"}`}
            >
              نسيت كلمة المرور؟
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`flex h-12 w-full items-center justify-center gap-2.5 rounded-[10px] border-0 text-[13px] font-bold transition hover:-translate-y-px active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 ${
              darkMode
                ? "bg-[#F7B83E] text-[#2B2B2B] shadow-[0_8px_18px_rgba(247,184,62,0.18)] hover:bg-[#FFC95C] hover:shadow-[0_11px_22px_rgba(247,184,62,0.24)]"
                : "bg-[#F7B83E] text-[#2B2B2B] shadow-[0_8px_18px_rgba(247,184,62,0.18)] hover:bg-[#F0A81F] hover:shadow-[0_11px_22px_rgba(247,184,62,0.24)]"
            }` }
          >
            <span>{isLoading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}</span>
            <ArrowLeft size={16} />
          </button>
        </form>

        <p className={`m-0 text-center text-[9px] ${mutedText}`}>
          © 2026 أرشيف شمس البر. جميع الحقوق محفوظة.
        </p>
      </section>

      {/* Archive hero panel */}
      <section className={`relative flex min-h-screen flex-col justify-center overflow-hidden p-[clamp(36px,5vw,76px)] max-[980px]:px-7 max-[980px]:py-11 max-[760px]:hidden ${darkMode ? "bg-[linear-gradient(145deg,#F7B83E_0%,#F7D75A_100%)] text-[#2B2B2B]" : "bg-[linear-gradient(145deg,#F7B83E_0%,#F7D75A_100%)] text-[#2B2B2B]"}`}>
        <div className="pointer-events-none absolute -right-24 -top-44 h-102.5 w-102.5 rounded-full border border-white/25 shadow-[inset_0_0_90px_#F7B83E38] blur-[5px]" />
        <div className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-[#E8890C]/20 blur-3xl" />

        <div className="relative z-10 max-w-137.5">
          <span className={`mb-5 inline-flex items-center gap-2 rounded-[20px] border px-3 py-2 text-lg font-semibold ${darkMode ? "border-[#9A5B00]/20 bg-[#FFFDF8]/35 text-[#2B2B2B]" : "border-[#2B2B2B]/15 bg-white/30 text-[#2B2B2B]"}`}>
            <Archive size={14} />
            أرشيف شمس البر
          </span>
          <h2 className="text-4xl font-bold leading-tight text-[#2B2B2B]">
            ذاكرة المعرفة...
            <br />
          </h2>
          <div className={`mt-4 max-w-130 space-y-4 text-[16px] font-semibold leading-8 `} >
            <p>
             بين يديك كنوز حية أودعها روح الله في قلوب آباء ومكرسين، جيلًا بعد جيل ،
               وملأهم بالحكمة والفهم والمعرفة وكل صنعة لاختراع مخترعات
            </p>

            <p>
              نحن نمنحك الخريطة، فابدأ رحلة البحث.
              <br />
             <span className="inline-flex items-center">
                وتذكّر
                <span className="text-[#2B2B2B] text-[30px] mx-2">←</span>
              </span>

              <span className="font-bold text-[#2B2B2B] text-[20px]">
                «الأرشيف ليس مجرد ماضٍ نحتفظ به، بل هو وقود لإبداعات جديدة».
              </span>
            </p>
          </div>
        </div>

        {/* Decorative archive dashboard preview */}
        <div
          className={`relative z-10 mt-9 h-71.25 w-[min(570px,100%)] overflow-hidden rounded-2xl border shadow-[0_35px_60px_rgba(43,43,43,0.25)] ${darkMode ? "border-[#4A443B] bg-[#2E2A25] text-[#FAF6EC]" : "border-white/30 bg-[#FFFDF8] text-[#363636]"}`}
        >
          <div className={`flex h-8 items-center gap-1.5 border-b px-3 ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
            <span className="h-2 w-2 rounded-full bg-[#D98C83]" />
            <span className="h-2 w-2 rounded-full bg-[#E5BC69]" />
            <span className="h-2 w-2 rounded-full bg-[#6EAA91]" />
            <span className={`mr-3 text-[9px] font-semibold ${darkMode ? "text-[#8F887A]" : "text-[#766F63]"}`}>
              خريطة وصولك للكنز
            </span>
          </div>

          <div className="grid h-[calc(100%-32px)] grid-cols-[58px_1fr]">
            <div className={`flex flex-col items-center gap-4 border-l pt-4 ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}>
              <span className="mb-1 grid h-7 w-7 place-items-center rounded-lg bg-[#F7B83E] text-[#2B2B2B]">
                <Home size={14} />
              </span>
              <Video size={15} className={darkMode ? "text-[#A39B8B]" : "text-[#6B655A]"} />
              <Headphones size={15} className={darkMode ? "text-[#A39B8B]" : "text-[#6B655A]"} />
              <ImageIcon size={15} className={darkMode ? "text-[#A39B8B]" : "text-[#6B655A]"} />
              <FileText size={15} className={darkMode ? "text-[#A39B8B]" : "text-[#6B655A]"} />
              <Users size={15} className={darkMode ? "text-[#A39B8B]" : "text-[#6B655A]"} />
            </div>

            <div className="p-5">
              <div className={`h-2.5 w-28 rounded ${darkMode ? "bg-[#4A443B]" : "bg-[#E6DCC6]"}`} />
              <div className={`mt-2 h-1.5 w-40 rounded ${darkMode ? "bg-[#37322B]" : "bg-[#F0E8D6]"}`} />

              <div className="mt-4 grid grid-cols-3 gap-2">
                {[Video, Headphones, ImageIcon, FileText, Users].map((Icon, index) => (
                  <div
                    key={index}
                    className={`h-15.5 rounded-lg border p-2.5 ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`}
                  >
                    <Icon size={14} className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"} />
                    <i className={`mt-3 block h-1.5 w-12 rounded ${darkMode ? "bg-[#4A443B]" : "bg-[#E6DCC6]"}`} />
                  </div>
                ))}
              </div>

              <div className={`mt-3 h-7 rounded-md border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`} />
              <div className={`mt-2 h-7 rounded-md border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-white"}`} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
