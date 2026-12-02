// "use client";

// import Link from "next/link";
// import { useEffect } from "react";
// import { useRouter } from "next/navigation";

// import {
//   FileText,
//   Video,
//   Headphones,
//   Image as ImageIcon,
//   Users,
//   ArrowLeft,
//   Compass,
//   BookOpen,
//   Quote,
//   Archive,
// } from "lucide-react";

// import { useAuth } from "@/app/context/AuthContext";
// import { useSavedTheme } from "../components/Layout/navbar";

// const archiveSections = [
//   {
//     title: "أرشيف الملفات",
//     eyebrow: "المستندات والمراجع",
//     description:
//       "مساحة منظمة لحفظ المستندات والملفات المهمة، والرجوع إليها بسهولة عند الحاجة.",
//     href: "/files",
//     icon: FileText,
//     iconTone: "bg-orange-50 text-[#f94c03] dark:bg-orange-400/10 dark:text-[#ff8a55]",
//     number: "01",
//   },
//   {
//     title: "أرشيف الفيديوهات",
//     eyebrow: "الصورة المتحركة",
//     description:
//       "شاهد واستكشف التسجيلات المرئية التي توثق اللقاءات والفعاليات والمواد الأرشيفية.",
//     href: "/videos",
//     icon: Video,
//     iconTone: "bg-amber-50 text-[#c58b00] dark:bg-amber-300/10 dark:text-[#fbbd02]",
//     number: "02",
//   },
//   {
//     title: "أرشيف الملفات الصوتية",
//     eyebrow: "الصوت والتسجيلات",
//     description:
//       "استمع إلى التسجيلات والمواد الصوتية، واحتفظ بها ضمن مكتبة يسهل تصفحها.",
//     href: "/audios",
//     icon: Headphones,
//     iconTone: "bg-orange-50 text-[#e66a22] dark:bg-orange-400/10 dark:text-[#ffad70]",
//     number: "03",
//   },
//   {
//     title: "أرشيف الصور",
//     eyebrow: "اللحظات والذكريات",
//     description:
//       "تصفح الصور والألبومات التي تحفظ تفاصيل المناسبات والأنشطة والذكريات.",
//     href: "/images",
//     icon: ImageIcon,
//     iconTone: "bg-yellow-50 text-[#b88700] dark:bg-yellow-300/10 dark:text-[#f5ce55]",
//     number: "04",
//   },
//   {
//     title: "أرشيف المكرسين",
//     eyebrow: "الأشخاص والخدمة",
//     description:
//       "تعرف على بيانات وملفات المكرسين، واجمع ما يرتبط بمسيرتهم وخدمتهم في مكان واحد.",
//     href: "/deacons",
//     icon: Users,
//     iconTone: "bg-rose-50 text-[#c65a43] dark:bg-rose-300/10 dark:text-[#ff9a83]",
//     number: "05",
//   },
// ];

// export default function DashboardPage() {
//   const { user, isLoading, isAuthenticated } = useAuth();
//   const router = useRouter();
//   const darkMode = useSavedTheme();

//   // Keep Tailwind dark: variants in sync with the saved theme used by the navbar.
//   useEffect(() => {
//     document.documentElement.classList.toggle("dark", darkMode);
//   }, [darkMode]);

//   useEffect(() => {
//     if (!isLoading && !isAuthenticated) {
//       router.replace("/sign-in");
//     }
//   }, [isLoading, isAuthenticated, router]);

//   if (isLoading) {
//     return (
//       <main
//         dir="rtl"
//         className="flex min-h-[calc(100vh-74px)] items-center justify-center bg-[#F5F7FA] dark:bg-[#000000] "
//       >
//         <div className="flex flex-col items-center gap-4">
//           <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#fbbd02]/25 border-t-[#f94c03]" />
//           <p className="text-sm text-slate-500 dark:text-slate-400">
//             جاري التحقق من تسجيل الدخول...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   if (!isAuthenticated) return null;

//   const displayName = user?.userName?.trim() || "بك";

//   return (
//     <main
//       dir="rtl"
//       className="min-h-screen  overflow-hidden bg-[#F5F7FA] px-4 py-7 text-[#253746] sm:px-6 sm:py-9 lg:px-8 dark:bg-[#000000] dark:text-[#E8EFF5] w-auto max-w-none"
//     >
//       <div className="mx-auto w-full ">
//         {/* Welcome hero */}
//         <section className="relative isolate overflow-hidden rounded-3xl bg-[linear-gradient(120deg,#171717_0%,#30251d_48%,#f94c03_130%)] px-5 py-6 text-white shadow-[0_18px_45px_rgba(249,76,3,0.14)] sm:px-7 sm:py-7 lg:px-9 lg:py-8">
//           <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-[#fbbd02]/20 blur-3xl" />
//           <div className="pointer-events-none absolute -bottom-28 right-[35%] h-64 w-64 rounded-full bg-[#f94c03]/30 blur-3xl" />
//           <div className="pointer-events-none absolute left-8 top-8 hidden h-28 w-28 rounded-full border border-white/10 sm:block" />
//           <div className="pointer-events-none absolute left-14 top-14 hidden h-16 w-16 rounded-full border border-white/10 sm:block" />

//           <div className="relative z-10 max-w-3xl animate-[fadeUp_.7s_ease-out_both]">

//             <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
//              مرحبا، {displayName}
//               <span className="mt-1.5 block text-[#fbbd02] text-xl sm:text-2xl lg:text-3xl">
//                 هنا تحفظ الحكايات وتبقى الذكريات
//               </span>
//             </h1>

//             <p className="mt-3 max-w-2xl text-xs leading-6 text-white/75 sm:text-sm sm:leading-7">
//               كل مادة أرشيفية تحمل قصة، وكل قصة تستحق أن تبقى حاضرة. ابدأ
//               رحلتك في استكشاف محتوى المركز من مكان واحد.
//             </p>

//             <Link
//               href="#archive-sections"
//               className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#fbbd02] px-4 py-2.5 text-xs font-bold text-[#21170b] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-[#ffd447]"
//             >
//               استكشف الأرشيف
//               <ArrowLeft size={17} />
//             </Link>
//           </div>

//           <div className="pointer-events-none absolute -bottom-9.5 left-[7%] hidden -rotate-12 opacity-20 md:block">
//             <Archive size={150} strokeWidth={0.7} />
//           </div>
//         </section>

//         {/* Vision and motivational message */}
//         <section className="mt-5 grid gap-4 ">
//           <article className="group relative overflow-hidden rounded-2xl border border-[#E6E8EB] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5 sm:p-6 dark:border-[#292929] dark:bg-[#050505] dark:hover:shadow-black/30">
//             <div className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-[#fbbd02]/10 blur-2xl transition duration-500 group-hover:scale-150" />
//             <div className="relative">
//               <div className="mb-4 flex items-center gap-3">
//                 <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#fff3e8] text-[#f94c03] dark:bg-[#f94c03]/15 dark:text-[#ff8958]">
//                   <Compass size={20} />
//                 </span>
//                 <div>
//                   <p className="text-xs font-bold tracking-wide text-[#f94c03] dark:text-[#ff9a70]">
//                     إلى أين نتجه؟
//                   </p>
//                   <h2 className="mt-1 text-lg font-extrabold">رؤية المركز</h2>
//                 </div>
//               </div>
//               <p className="max-w-4xl text-[13px] leading-7 text-[#5B6874] sm:text-sm dark:text-[#B8C5D0]">
//                 أن يكون الأرشيف ذاكرةً حيةً تحفظ تراث المركز وتاريخه، وتيسر
//                 الوصول إلى مواده ومعارفه، وتقدمها للأجيال القادمة بصورة منظمة وموثوقة.
//               </p>
//               <div className="mt-4 flex items-center gap-2 text-[11px] font-semibold text-[#8A96A1] dark:text-[#91A3B2]">
//                 <BookOpen size={15} />
//                 نحفظ الماضي، ونفتح أبواب المعرفة للمستقبل
//               </div>
//             </div>
//           </article>

          
//           {/* <article className={`relative overflow-hidden rounded-2xl border  ${ darkMode ? "border-[#292929] bg-[#080808] shadow-none  hover:shadow-black/40" : "border-orange-100 bg-[linear-gradient(135deg,#fff4e8_0%,#fff9e8_100%)] hover:shadow-orange-900/5" }   p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg  sm:p-6 `}>
//             <div className={`absolute -bottom-12 -left-10 h-40 w-40 rounded-full blur-2xl ${
//               darkMode ? "bg-[#fbbd02]/6" : "bg-[#f94c03]/10"
//             }`} />

//             <div className="relative">
//               <span className={`mb-5 grid h-10 w-10 place-items-center rounded-xl  shadow-sm ${darkMode ? "bg-[#f94c03]/15 text-[#ff8958]" : "bg-white/80 text-[#f94c03]"} `}>
//                 <Quote size={20} />
//               </span>

//               <p className={`text-xs font-bold ${
//                 darkMode ? "text-[#fbbd02]" : "text-[#c36a27]"
//               }`}>
//                 رسالة اليوم
//               </p>

//               <blockquote className={`mt-2 text-base font-extrabold leading-7 sm:text-lg ${
//                 darkMode ? "text-[#F5F5F5]" : "text-[#38271d]"
//               }`}>
//                 «ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»
//               </blockquote>

//               <p className={`mt-3 text-[13px] leading-6 ${
//                 darkMode ? "text-[#A3A3A3]" : "text-[#806b5b]"
//               }`}>
//                 لكل ملف تضيفه قيمة، ولكل صورة تحفظها ذكرى، ولكل تسجيل توثقه
//                 أثر. مساهمتك اليوم تصنع ذاكرة تدوم.
//               </p>

//               <div className={`mt-4 flex items-center gap-2 text-[11px] font-bold ${
//                 darkMode ? "text-[#fbbd02]" : "text-[#b65a1d]"
//               }`}>
//                 <HeartHandshake size={16} />
//                 شكرًا لكونك جزءًا من هذه الرسالة
//               </div>
//             </div>
//           </article> */}
//         </section>

//         {/* Archive section heading */}
//         <section id="archive-sections" className="scroll-mt-24 pt-8">
//           <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
//             <div>
//               <p className="mb-2 text-xs font-bold tracking-wider text-[#f94c03] dark:text-[#ff9a70]">
//                 اكتشف محتوياتنا
//               </p>
//               <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
//                 أقسام الأرشيف
//               </h2>
//               <p className="mt-2 text-sm leading-6 text-[#718096] dark:text-[#A8BAC9]">
//                 لكل نوع من المحتوى مساحته الخاصة؛ اختر القسم وابدأ الاستكشاف.
//               </p>
//             </div>
//             <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E6E8EB] bg-white px-3.5 py-2 text-xs font-semibold text-[#687785] dark:border-[#262626] dark:bg-[#080808] dark:text-[#B8C5D0]">
//               <Archive size={14} className="text-[#f94c03]" />
//               ٥ أقسام رئيسية
//             </span>
//           </div>

//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
//             {archiveSections.map((section, index) => {
//               const Icon = section.icon;

//               return (
//                 <Link
//                   key={section.href}
//                   href={section.href}
//                   style={{ animationDelay: `${index * 90}ms` }}
//                   className="group relative flex min-h-55 flex-col overflow-hidden rounded-2xl border border-[#E5E9ED] bg-white p-6 shadow-[0_3px_16px_rgba(20,35,50,0.035)] transition duration-300 ease-out animate-[fadeUp_.65s_ease-out_both] hover:-translate-y-1.5 hover:border-[#fbbd02]/70 hover:shadow-[0_18px_38px_rgba(249,76,3,0.10)] dark:border-[#262626] dark:bg-[#080808] dark:hover:border-[#fbbd02]/40"
//                 >
//                   <span className="absolute left-5 top-5 text-[11px] font-extrabold tracking-[0.18em] text-[#B8C1C9] dark:text-[#667B8B]">
//                     {section.number}
//                   </span>
//                   <div className="absolute -left-12 -top-12 h-36 w-36 rounded-full bg-[#fbbd02]/0 transition duration-500 group-hover:bg-[#fbbd02]/10 group-hover:scale-125" />

//                   <div className="relative flex items-start justify-between">
//                     <span className={`grid h-14 w-14 place-items-center rounded-2xl transition duration-300 group-hover:-rotate-6 group-hover:scale-110 ${section.iconTone}`}>
//                       <Icon size={27} strokeWidth={1.8} />
//                     </span>
//                     <span className="mt-1 grid h-9 w-9 place-items-center rounded-full bg-[#F5F7FA] text-[#8A96A1] transition duration-300 group-hover:bg-[#f94c03] group-hover:text-white dark:bg-[#181818] dark:text-[#A8BAC9] dark:group-hover:bg-[#f94c03]">
//                       <ArrowLeft size={16} />
//                     </span>
//                   </div>

//                   <div className="relative mt-4">
//                     <p className="text-[11px] font-bold text-[#f94c03] dark:text-[#ff9a70]">
//                       {section.eyebrow}
//                     </p>
//                     <h3 className="mt-1.5 text-base font-extrabold text-[#253746] transition-colors group-hover:text-[#d94305] dark:text-[#E8EFF5] dark:group-hover:text-[#fbbd02]">
//                       {section.title}
//                     </h3>
//                     <p className="mt-2 text-xs leading-6 text-[#718096] dark:text-[#A8BAC9]">
//                       {section.description}
//                     </p>
//                   </div>
//                   <div className="mt-auto pt-4">
//                     <span className="inline-flex items-center gap-2 text-xs font-bold text-[#394B59] transition-colors group-hover:text-[#f94c03] dark:text-[#D5E0E8] dark:group-hover:text-[#fbbd02]">
//                       تصفح القسم
//                       <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
//                     </span>
//                   </div>
//                 </Link>
//               );
//             })}
//           </div>
//         </section>

//         <section className={`relative mt-8 flex flex-col gap-4 overflow-hidden rounded-3xl border p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-6 ${ darkMode ? "border-[#292929] bg-[#080808] shadow-none hover:shadow-black/40" : "border-orange-100 bg-[linear-gradient(135deg,#fff4e8_0%,#fff9e8_100%)] hover:shadow-orange-900/5" }`} >
//           {/* Decorative background */}
//           <div className={`pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full blur-2xl ${ darkMode ? "bg-[#fbbd02]/6" : "bg-[#f94c03]/10" }`}/>

//           <div className="relative z-10 flex items-center gap-3">
//             <div>
//               <span
//                 className={`mb-5 grid h-10 w-10 place-items-center rounded-xl shadow-sm ${
//                   darkMode
//                     ? "bg-[#f94c03]/15 text-[#fbbd02]"
//                     : "bg-white/80 text-[#f94c03]"
//                 }`}
//               >
//                 <Quote size={20} />
//               </span>

//               <blockquote
//                 className={`mt-2 text-base font-extrabold leading-7 sm:text-lg ${
//                   darkMode ? "text-[#F5F5F5]" : "text-[#38271d]"
//                 }`}
//               >
//                 «ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»
//               </blockquote>
//             </div>
//           </div>
//         </section>

//         {/* <article className={`relative overflow-hidden rounded-2xl border  ${ darkMode ? "border-[#292929] bg-[#080808] shadow-none  hover:shadow-black/40" : "border-orange-100 bg-[linear-gradient(135deg,#fff4e8_0%,#fff9e8_100%)] hover:shadow-orange-900/5" }   p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg  sm:p-6 `}>
//             <div className={`absolute -bottom-12 -left-10 h-40 w-40 rounded-full blur-2xl ${
//               darkMode ? "bg-[#fbbd02]/6" : "bg-[#f94c03]/10"
//             }`} />

//             <div className="relative">
//               <span className={`mb-5 grid h-10 w-10 place-items-center rounded-xl  shadow-sm ${darkMode ? "bg-[#f94c03]/15 text-[#ff8958]" : "bg-white/80 text-[#f94c03]"} `}>
//                 <Quote size={20} />
//               </span>

//               <p className={`text-xs font-bold ${
//                 darkMode ? "text-[#fbbd02]" : "text-[#c36a27]"
//               }`}>
//                 رسالة اليوم
//               </p>

//               <blockquote className={`mt-2 text-base font-extrabold leading-7 sm:text-lg ${
//                 darkMode ? "text-[#F5F5F5]" : "text-[#38271d]"
//               }`}>
//                 «ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»
//               </blockquote>

//               <p className={`mt-3 text-[13px] leading-6 ${
//                 darkMode ? "text-[#A3A3A3]" : "text-[#806b5b]"
//               }`}>
//                 لكل ملف تضيفه قيمة، ولكل صورة تحفظها ذكرى، ولكل تسجيل توثقه
//                 أثر. مساهمتك اليوم تصنع ذاكرة تدوم.
//               </p>

//               <div className={`mt-4 flex items-center gap-2 text-[11px] font-bold ${
//                 darkMode ? "text-[#fbbd02]" : "text-[#b65a1d]"
//               }`}>
//                 <HeartHandshake size={16} />
//                 شكرًا لكونك جزءًا من هذه الرسالة
//               </div>
//             </div>
//           </article>  */}
//       </div>

//       <style jsx>{`
//         @keyframes fadeUp {
//           from {
//             opacity: 0;
//             transform: translateY(18px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//       `}</style>
//     </main>
//   );
// }




"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

import {
  FileText,
  Video,
  Headphones,
  Image as ImageIcon,
  Users,
  ArrowLeft,
  Compass,
  BookOpen,
  Quote,
  Archive,
} from "lucide-react";

import { useAuth } from "@/app/context/AuthContext";
import { useSavedTheme } from "../components/Layout/navbar";
import { useLazyGetRandomMotivationalPhraseQuery } from "../services/motivationalPhrases-api";
import { useGetCenterVisionQuery } from "../services/centerVision-api";

const archiveSections = [
    {
    title: "أرشيف الفيديو",
    eyebrow: "الصورة المتحركة",
    description:
      "شاهد واستكشف التسجيلات المرئية التي توثق اللقاءات والفعاليات والمواد الأرشيفية.",
    href: "/videos",
    icon: Video,
    iconTone: "bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]",
    number: "02",
  },
  {
    title: "أرشيف الصوت",
    eyebrow: "الصوت والتسجيلات",
    description:
      "استمع إلى التسجيلات والمواد الصوتية، واحتفظ بها ضمن مكتبة يسهل تصفحها.",
    href: "/audios",
    icon: Headphones,
    iconTone: "bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]",
    number: "03",
  },
  {
    title: "أرشيف الصور",
    eyebrow: "اللحظات والذكريات",
    description:
      "تصفح الصور والألبومات التي تحفظ تفاصيل المناسبات والأنشطة والذكريات.",
    href: "/images",
    icon: ImageIcon,
    iconTone: "bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]",
    number: "04",
  },
    {
    title: "أرشيف الملفات",
    eyebrow: "المستندات والمراجع",
    description:
      "مساحة منظمة لحفظ المستندات والملفات المهمة، والرجوع إليها بسهولة عند الحاجة.",
    href: "/files",
    icon: FileText,
    iconTone: "bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]",
    number: "01",
  },
  {
    title:  "أرشيف ُمكرسي شمس البر",
    eyebrow: "الأشخاص والخدمة",
    description:
      "تعرف على بيانات وملفات المكرسين، واجمع ما يرتبط بمسيرتهم وخدمتهم في مكان واحد.",
    href: "/deacons",
    icon: Users,
    iconTone: "bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]",
    number: "05",
  },
];

export default function DashboardPage() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();
  const darkMode = useSavedTheme();

    // ==================================================
    // MOTIVATIONAL PHRASE
    // ==================================================
  
    const [ getRandomPhrase, { data: phraseResponse, isFetching: isPhraseLoading }, ] = useLazyGetRandomMotivationalPhraseQuery();
  
    const motivationalPhrase = phraseResponse?.data?.Phrase;

    const textHeading = darkMode ? "text-[#FAF6EC]" : "text-[#363636]";

    const { data: centerVisionResponse, isLoading: isVisionLoading } = useGetCenterVisionQuery();

    const centerVision = centerVisionResponse?.data?.Vision?.trim() || "شباب مشفى، واثق في إلهه ومتمتع بأبوته";



  // Keep Tailwind dark: variants in sync with the saved theme used by the navbar.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/sign-in");
    }
  }, [isLoading, isAuthenticated, router]);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      void getRandomPhrase();
    }
  }, [isLoading, isAuthenticated, getRandomPhrase]);

  if (isLoading) {
    return (
      <main
        dir="rtl"
        className="flex min-h-[calc(100vh-74px)] items-center justify-center bg-[#FFFDF8] dark:bg-[#1F1D1A] "
      >
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#F7B83E]/25 border-t-[#E8890C]" />
          <p className="text-sm text-[#766F63] dark:text-[#8F887A]">
            جاري التحقق من تسجيل الدخول...
          </p>
        </div>
      </main>
    );
  }

  if (!isAuthenticated) return null;

  const displayName = user?.userName?.trim() || "بك";

  return (
    <main
      dir="rtl"
      className="min-h-screen  overflow-hidden bg-[#FFFDF8] px-4 py-7 text-[#363636] sm:px-6 sm:py-9 lg:px-8 dark:bg-[#1F1D1A] dark:text-[#FAF6EC] w-auto max-w-none"
    >
      <div className="mx-auto w-full ">
        {/* Welcome hero */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-[linear-gradient(120deg,#1F1D1A_0%,#38332D_55%,#E8890C_130%)] px-5 py-6 text-white shadow-[0_18px_45px_rgba(154,91,0,0.12)] sm:px-7 sm:py-7 lg:px-9 lg:py-8">
          <div className="pointer-events-none absolute -left-16 -top-24 h-64 w-64 rounded-full bg-[#F7B83E]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 right-[35%] h-64 w-64 rounded-full bg-[#E8890C]/20 blur-3xl" />
          <div className="pointer-events-none absolute left-8 top-8 hidden h-28 w-28 rounded-full border border-white/10 sm:block" />
          <div className="pointer-events-none absolute left-14 top-14 hidden h-16 w-16 rounded-full border border-white/10 sm:block" />

          <div className="relative z-10 max-w-3xl animate-[fadeUp_.7s_ease-out_both]">

            <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
             مرحبا، {displayName}
              <span className="mt-1.5 block text-[#E8890C] text-xl sm:text-2xl lg:text-3xl">
                هنا تحفظ الحكايات وتبقى الذكريات
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-xs leading-6 text-white/75 sm:text-sm sm:leading-7">
              كل مادة أرشيفية تحمل قصة، وكل قصة تستحق أن تبقى حاضرة. ابدأ
              رحلتك في استكشاف محتوى المركز من مكان واحد.
            </p>

            <Link
              href="#archive-sections"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#F7B83E] px-4 py-2.5 text-xs font-bold text-[#2B2B2B] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:bg-[#F0A81F]"
            >
              استكشف الأرشيف
              <ArrowLeft size={17} />
            </Link>
          </div>

          <div className="pointer-events-none absolute -bottom-9.5 left-[7%] hidden -rotate-12 opacity-20 md:block">
            <Archive size={150} strokeWidth={0.7} />
          </div>
        </section>

        {/* Vision and motivational message */}
        <section className="mt-5 grid gap-4 ">
          <article className="group relative overflow-hidden rounded-2xl border border-[#E6DCC6] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#363636]/5 sm:p-6 dark:border-[#4A443B] dark:bg-[#2E2A25] dark:hover:shadow-black/20">
            <div className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-[#F7B83E]/10 blur-2xl transition duration-500 group-hover:scale-150" />
            <div className="relative">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#FFF6E0] text-[#C77A00] dark:bg-[#F7B83E]/10 dark:text-[#F7B83E]">
                  <Compass size={20} />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#C77A00] dark:text-[#F7D75A]">
                    إلى أين نتجه؟
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold">رؤية المركز</h2>
                </div>
              </div>
              <p
                className="max-w-4xl text-[13px] leading-7 text-[#4A4A4A] sm:text-sm dark:text-[#B8B0A0]"
                aria-live="polite"
              >
                {isVisionLoading
                  ? "جاري تحميل رؤية المركز..."
                  : centerVision}
              </p>
              <div className="mt-4 flex items-center gap-2 text-[11px] font-semibold text-[#766F63] dark:text-[#8F887A]">
                <BookOpen size={15} />
                رؤية المركز ورسالتها
              </div>
            </div>
          </article>

          
          {/* <article className={`relative overflow-hidden rounded-2xl border  ${ darkMode ? "border-[#4A443B] bg-[#2E2A25] shadow-none  hover:shadow-black/40" : "border-[#E6DCC6] bg-[linear-gradient(135deg,#FFF6E0_0%,#FFFDF8_100%)] hover:shadow-[#9A5B00]/5" }   p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg  sm:p-6 `}>
            <div className={`absolute -bottom-12 -left-10 h-40 w-40 rounded-full blur-2xl ${
              darkMode ? "bg-[#F7B83E]/6" : "bg-[#E8890C]/10"
            }`} />

            <div className="relative">
              <span className={`mb-5 grid h-10 w-10 place-items-center rounded-xl  shadow-sm ${darkMode ? "bg-[#F7B83E]/15 text-[#F7B83E]" : "bg-white/80 text-[#C77A00]"} `}>
                <Quote size={20} />
              </span>

              <p className={`text-xs font-bold ${
                darkMode ? "text-[#9A5B00]" : "text-[#9A5B00]"
              }`}>
                رسالة اليوم
              </p>

              <blockquote className={`mt-2 text-base font-extrabold leading-7 sm:text-lg ${
                darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
              }`}>
                «ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»
              </blockquote>

              <p className={`mt-3 text-[13px] leading-6 ${
                darkMode ? "text-[#A3A3A3]" : "text-[#806b5b]"
              }`}>
                لكل ملف تضيفه قيمة، ولكل صورة تحفظها ذكرى، ولكل تسجيل توثقه
                أثر. مساهمتك اليوم تصنع ذاكرة تدوم.
              </p>

              <div className={`mt-4 flex items-center gap-2 text-[11px] font-bold ${
                darkMode ? "text-[#9A5B00]" : "text-[#9A5B00]"
              }`}>
                <HeartHandshake size={16} />
                شكرًا لكونك جزءًا من هذه الرسالة
              </div>
            </div>
          </article> */}
        </section>

        {/* Archive section heading */}
        <section id="archive-sections" className="scroll-mt-24 pt-8">
          <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-bold tracking-wider text-[#C77A00] dark:text-[#F7D75A]">
                اكتشف محتوياتنا
              </p>
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                أقسام الأرشيف
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#5E5A52] dark:text-[#B8B0A0]">
                لكل نوع من المحتوى مساحته الخاصة؛ اختر القسم وابدأ الاستكشاف.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E6DCC6] bg-white px-3.5 py-2 text-xs font-semibold text-[#5E5A52] dark:border-[#4A443B] dark:bg-[#2E2A25] dark:text-[#B8B0A0]">
              <Archive size={14} className="text-[#C77A00]" />
              ٥ أقسام رئيسية
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {archiveSections.map((section, index) => {
              const Icon = section.icon;

              return (
                <Link
                  key={section.href}
                  href={section.href}
                  style={{ animationDelay: `${index * 90}ms` }}
                  className="group relative flex min-h-55 flex-col overflow-hidden rounded-2xl border border-[#E6DCC6] bg-white p-6 shadow-[0_3px_16px_rgba(20,35,50,0.035)] transition duration-300 ease-out animate-[fadeUp_.65s_ease-out_both] hover:-translate-y-1.5 hover:border-[#E8890C]/70 hover:shadow-[0_18px_38px_rgba(154,91,0,0.10)] dark:border-[#4A443B] dark:bg-[#2E2A25] dark:hover:border-[#F7B83E]/40"
                >
                  <span className="absolute left-5 top-5 text-[11px] font-extrabold tracking-[0.18em] text-[#766F63] dark:text-[#8F887A]">
                    {section.number}
                  </span>
                  <div className="absolute -left-12 -top-12 h-36 w-36 rounded-full bg-[#F7B83E]/0 transition duration-500 group-hover:bg-[#F7B83E]/10 group-hover:scale-125" />

                  <div className="relative flex items-start justify-between">
                    <span className={`grid h-14 w-14 place-items-center rounded-2xl transition duration-300 group-hover:-rotate-6 group-hover:scale-110 ${section.iconTone}`}>
                      <Icon size={27} strokeWidth={1.8} />
                    </span>
                    <span className="mt-1 grid h-9 w-9 place-items-center rounded-full bg-[#FFF6E0] text-[#766F63] transition duration-300 group-hover:bg-[#F7B83E] group-hover:text-white dark:bg-[#26231F] dark:text-[#B8B0A0] dark:group-hover:bg-[#F7B83E]">
                      <ArrowLeft size={16} />
                    </span>
                  </div>

                  <div className="relative mt-4">
                    <p className="text-[11px] font-bold text-[#C77A00] dark:text-[#F7D75A]">
                      {section.eyebrow}
                    </p>
                    <h3 className="mt-1.5 text-base font-extrabold text-[#363636] transition-colors group-hover:text-[#6F4200] dark:text-[#FAF6EC] dark:group-hover:text-[#F7D75A]">
                      {section.title}
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-[#5E5A52] dark:text-[#B8B0A0]">
                      {section.description}
                    </p>
                  </div>
                  <div className="mt-auto pt-4">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-[#363636] transition-colors group-hover:text-[#C77A00] dark:text-[#E6E0D3] dark:group-hover:text-[#F7D75A]">
                      تصفح القسم
                      <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section
          className={`
            relative mt-8 flex flex-col gap-4
            overflow-hidden rounded-3xl border
            p-5 shadow-sm transition duration-300
            hover:-translate-y-1 hover:shadow-lg
            sm:flex-row sm:items-center
            sm:justify-between sm:p-6
            ${
              darkMode
                ? "border-[#4A443B] bg-[#2E2A25] shadow-none hover:shadow-black/40"
                : "border-[#E6DCC6] bg-[linear-gradient(135deg,#FFF6E0_0%,#FFFDF8_100%)] hover:shadow-[#B86E00]/5"
            }
          `}
        >
          {/* Decorative Background */}
          <div
            className={`
              pointer-events-none absolute
              -bottom-12 -left-10
              h-40 w-40 rounded-full blur-2xl
              ${
                darkMode
                  ? "bg-[#F7B83E]/6"
                  : "bg-[#E8890C]/10"
              }
            `}
          />

          {/* Quote Content */}
          <div className="relative z-10 flex items-center gap-3">
            <div>
              <span
                className={`
                  mb-5 grid h-10 w-10
                  place-items-center rounded-xl shadow-sm
                  ${
                    darkMode
                      ? "bg-[#E8890C]/15 text-[#F7B83E]"
                      : "bg-white/80 text-[#E8890C]"
                  }
                `}
              >
                <Quote size={20} />
              </span>

              <blockquote
                className={`
                  mt-2 text-base font-extrabold
                  leading-7 sm:text-lg
                  ${textHeading}
                `}
                aria-live="polite"
              >
                {isPhraseLoading
                  ? "جاري تحميل رسالتك التحفيزية..."
                  : motivationalPhrase ||
                    "«ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»"}
              </blockquote>
            </div>
          </div>
        </section>

        {/* <article className={`relative overflow-hidden rounded-2xl border  ${ darkMode ? "border-[#4A443B] bg-[#2E2A25] shadow-none  hover:shadow-black/40" : "border-[#E6DCC6] bg-[linear-gradient(135deg,#FFF6E0_0%,#FFFDF8_100%)] hover:shadow-[#9A5B00]/5" }   p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg  sm:p-6 `}>
            <div className={`absolute -bottom-12 -left-10 h-40 w-40 rounded-full blur-2xl ${
              darkMode ? "bg-[#F7B83E]/6" : "bg-[#E8890C]/10"
            }`} />

            <div className="relative">
              <span className={`mb-5 grid h-10 w-10 place-items-center rounded-xl  shadow-sm ${darkMode ? "bg-[#F7B83E]/15 text-[#F7B83E]" : "bg-white/80 text-[#C77A00]"} `}>
                <Quote size={20} />
              </span>

              <p className={`text-xs font-bold ${
                darkMode ? "text-[#9A5B00]" : "text-[#9A5B00]"
              }`}>
                رسالة اليوم
              </p>

              <blockquote className={`mt-2 text-base font-extrabold leading-7 sm:text-lg ${
                darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
              }`}>
                «ما نحفظه اليوم، يصبح نورًا يهتدي به الغد»
              </blockquote>

              <p className={`mt-3 text-[13px] leading-6 ${
                darkMode ? "text-[#A3A3A3]" : "text-[#806b5b]"
              }`}>
                لكل ملف تضيفه قيمة، ولكل صورة تحفظها ذكرى، ولكل تسجيل توثقه
                أثر. مساهمتك اليوم تصنع ذاكرة تدوم.
              </p>

              <div className={`mt-4 flex items-center gap-2 text-[11px] font-bold ${
                darkMode ? "text-[#9A5B00]" : "text-[#9A5B00]"
              }`}>
                <HeartHandshake size={16} />
                شكرًا لكونك جزءًا من هذه الرسالة
              </div>
            </div>
          </article>  */}
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </main>
  );
}
