// "use client";

// import { ScanText, Package } from "lucide-react";
// import { useSavedTheme } from "./navbar";

// export default function Footer() {
//   const darkMode = useSavedTheme();

//   return (
//     <footer
//       dir="rtl"
//       className={`w-full border-t font-[Cairo] transition-colors duration-200  ${
//         darkMode
//           ? "border-[#262626] bg-[#000000] text-[#A3A3A3]"
//           : "border-gray-200 bg-white text-slate-500"
//       }`}
//     >
//       <div className="mx-auto flex min-h-17 w-full max-w-[calc(100%-40px)] flex-wrap items-center justify-center gap-4.5 text-center max-[1250px]:max-w-[calc(100%-32px)] max-[768px]:flex-col">

//         {/* Brand */}
//         <div
//           className={`flex items-center justify-center gap-1.75 text-xs font-bold ${
//             darkMode ? "text-white" : "text-slate-800"
//           }`}
//         >
//           <ScanText
//             className={`h-4 w-4 ${
//               darkMode ? "text-[#fbbd02]" : "text-[#f94c03]"
//             }`}
//           />
//           <span>أرشيف شمس البر</span>
//         </div>

//         {/* Version and Copyright */}
//         <div
//           className={`flex items-center justify-center gap-3 text-[10px] ${
//             darkMode ? "text-[#888888]" : "text-slate-400"
//           }`}
//         >
//           <div className="flex items-center justify-center gap-1.25">
//             <Package
//               className={`h-3.25 w-3.25 ${
//                 darkMode ? "text-[#777777]" : "text-slate-400"
//               }`}
//             />
//             <span>الإصدار 1.0.0</span>
//           </div>

//           <div
//             className={`h-4 w-px ${
//               darkMode ? "bg-[#333333]" : "bg-slate-200"
//             }`}
//           />

//           <div className="flex items-center justify-center gap-1.25">
//             <span>© {new Date().getFullYear()}</span>
//             <span>جميع الحقوق محفوظة</span>
//           </div>
//         </div>

//       </div>
//     </footer>
//   );
// }



"use client";

import { ScanText, Package } from "lucide-react";
import { useSavedTheme } from "./navbar";

export default function Footer() {
  const darkMode = useSavedTheme();

  return (
    <footer
      dir="rtl"
      className={`w-full border-t font-[Cairo] transition-colors duration-200 ${
        darkMode
          ? "bg-[#26231F] border-[#4A443B] text-[#E6E0D3]"
          : "bg-white border-[#E6DCC6] text-[#4A4A4A]"
      }`}
    >
      <div className="mx-auto flex min-h-17 w-full max-w-[calc(100%-40px)] flex-wrap items-center justify-center gap-4.5 text-center max-[1250px]:max-w-[calc(100%-32px)] max-[768px]:flex-col">

        {/* Brand */}
        <div
          className={`flex items-center justify-center gap-1.75 text-xs font-bold ${
            darkMode ? "text-[#FAF6EC]" : "text-[#363636]"
          }`}
        >
          <ScanText
            className={`h-4 w-4 ${
              darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"
            }`}
          />
          <span>أرشيف شمس البر</span>
        </div>

        {/* Version and Copyright */}
        <div
          className={`flex items-center justify-center gap-3 text-[10px] ${
            darkMode ? "text-[#8F887A]" : "text-[#766F63]"
          }`}
        >
          <div className="flex items-center justify-center gap-1.25">
            <Package
              className={`h-3.25 w-3.25 ${
                darkMode ? "text-[#A39B8B]" : "text-[#6B655A]"
              }`}
            />
            <span>الإصدار 1.0.0</span>
          </div>

          <div
            className={`h-4 w-px ${
              darkMode ? "bg-[#37322B]" : "bg-[#F0E8D6]"
            }`}
          />

          <div className="flex items-center justify-center gap-1.25">
            <span>© {new Date().getFullYear()}</span>
            <span>جميع الحقوق محفوظة</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
