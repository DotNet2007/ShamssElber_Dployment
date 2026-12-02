// "use client";

// import type { ReactNode } from "react";
// import { ChevronDown, Plus } from "lucide-react";

// export function FormGroup({ label, children, required = false }: { label: string; children: ReactNode; required?: boolean }) {
//   return (
//     <div className="flex flex-col gap-1.75">
//       <label className="text-xs font-semibold text-[#4a5568] dark:text-[#D4D4D4]">
//         {label}
//         {required && (
//           <span className="mr-1 text-[14px] font-bold text-red-500" title="هذا الحقل مطلوب" aria-label="حقل مطلوب">
//             *
//           </span>
//         )}
//       </label>
//       {children}
//     </div>
//   );
// }

// export function InputWrapper({ icon, children }: { icon: ReactNode; children: ReactNode }) {
//   return (
//     <div className="relative w-full">
//       <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#a0aec0] dark:text-[#737373]">
//         {icon}
//       </span>
//       {children}
//     </div>
//   );
// }

// export function SelectWrapper({ icon, children, onAdd, disabled = false, isAdmin = false }: { icon: ReactNode; children: ReactNode; onAdd?: () => void; disabled?: boolean; isAdmin?: boolean }) {
//   return (
//     <div className="flex w-full items-center gap-2">
//       <div className="relative min-w-0 flex-1">
//         <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#a0aec0] dark:text-[#737373]">
//           {icon}
//         </span>
//         <span className="pointer-events-none absolute left-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#718096] dark:text-[#A3A3A3]">
//           <ChevronDown size={16} strokeWidth={2} />
//         </span>
//         {children}
//       </div>
//       {isAdmin && (
//         <button type="button" title="إضافة" aria-label="إضافة" onClick={onAdd} disabled={disabled}
//           className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[9px] border border-[#dfe5ed] dark:border-[#303030] bg-white dark:bg-[#080808] text-[#718096] dark:text-[#A3A3A3] transition-all duration-200 hover:border-[#E66A22] dark:hover:border-[#FFAD70] hover:bg-[#FFF3EA] dark:hover:bg-[#211909] hover:text-[#E66A22]  active:scale-95 disabled:cursor-not-allowed disabled:opacity-50">          <Plus size={18} strokeWidth={2} />
//         </button>

        
//       )}
//     </div>
//   );
// }

// // export const inputClass = ` h-11 w-full rounded-[9px] border border-[#dfe5ed] bg-[#fbfcfe] pr-[42px] pl-3 text-xs text-[#172033] outline-none transition placeholder:text-[#a0aec0] focus:border-[#2563eb] focus:bg-white focus:ring-[3px] focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-[#f1f5f9] disabled:text-[#94a3b8] disabled:opacity-80 `;

// // export const selectClass = ` h-11 w-full appearance-none rounded-[9px] border border-[#dfe5ed] bg-[#fbfcfe] pr-[42px] pl-[38px] text-xs text-[#172033] outline-none transition cursor-pointer focus:border-[#2563eb] focus:bg-white focus:ring-[3px] focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:bg-[#f1f5f9] disabled:text-[#94a3b8] disabled:opacity-80 `;


// // ==================================================
// // INPUT STYLE
// // ==================================================

// export const inputClass = `
//   h-11
//   w-full
//   rounded-[9px]
//   border
//   border-[#dfe5ed] dark:border-[#303030]
//   bg-[#fbfcfe] dark:bg-[#111111]
//   pr-[42px]
//   pl-3
//   text-xs
//   text-[#172033] dark:text-[#F5F5F5]
//   outline-none
//   transition
//   placeholder:text-[#a0aec0] dark:placeholder:text-[#737373]
//   focus:border-[#E66A22] dark:focus:border-[#FFAD70]
//   focus:bg-white dark:focus:bg-[#171717]
//   focus:ring-[3px]
//   focus:ring-[#E66A22]/10 dark:focus:ring-[#FFAD70]/10
// `;

// // ==================================================
// // SELECT STYLE
// // ==================================================

// export const selectClass = `
//   h-11
//   w-full
//   appearance-none
//   rounded-[9px]
//   border
//   border-[#dfe5ed] dark:border-[#303030]
//   bg-[#fbfcfe] dark:bg-[#111111]
//   pr-[42px]
//   pl-[38px]
//   text-xs
//   text-[#172033] dark:text-[#F5F5F5]
//   outline-none
//   transition
//   cursor-pointer
//   focus:border-[#E66A22] dark:focus:border-[#FFAD70]
//   focus:bg-white dark:focus:bg-[#171717]
//   focus:ring-[3px]
//   focus:ring-[#E66A22]/10 dark:focus:ring-[#FFAD70]/10
// `;



// // ==================================================
// // SECTION HEADER
// // ==================================================

// export function SectionHeader({
//   icon,
//   title,
//   description,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   description: string;
// }) {
//   return (
//     <div className="flex items-center gap-3 border-b border-[#e6eaf0] dark:border-[#292929] px-6 py-4 max-[600px]:px-4">
//       <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-[#FFF3EA] dark:bg-[#211909] text-[#E66A22] dark:text-[#FFAD70]">
//         {icon}
//       </div>

//       <div>
//         <h3 className="text-[15px] font-bold text-[#172033] dark:text-[#F5F5F5]">
//           {title}
//         </h3>

//         <span className="mt-0.5 block text-[11px] text-[#718096] dark:text-[#A3A3A3]">
//           {description}
//         </span>
//       </div>
//     </div>
//   );
// }





"use client";

import type { ReactNode } from "react";
import { ChevronDown, Plus } from "lucide-react";

export function FormGroup({
  label,
  children,
  required = false,
}: {
  label: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.75">
      <label className="text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3]">
        {label}
        {required && (
          <span
            className="mr-1 text-[14px] font-bold text-[#C62F2F] dark:text-[#FF7A7A]"
            title="هذا الحقل مطلوب"
            aria-label="حقل مطلوب"
          >
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

export function InputWrapper({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="relative w-full">
      <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#766F63] dark:text-[#8F887A]">
        {icon}
      </span>
      {children}
    </div>
  );
}

export function SelectWrapper({
  icon,
  children,
  onAdd,
  disabled = false,
  isAdmin = false,
}: {
  icon: ReactNode;
  children: ReactNode;
  onAdd?: () => void;
  disabled?: boolean;
  isAdmin?: boolean;
}) {
  return (
    <div className="flex w-full items-center gap-2">
      <div className="relative min-w-0 flex-1">
        <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#766F63] dark:text-[#8F887A]">
          {icon}
        </span>

        <span className="pointer-events-none absolute left-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center text-[#5E5A52] dark:text-[#B8B0A0]">
          <ChevronDown size={16} strokeWidth={2} />
        </span>

        {children}
      </div>

      {isAdmin && (
        <button
          type="button"
          title="إضافة"
          aria-label="إضافة"
          onClick={onAdd}
          disabled={disabled}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E6DCC6] bg-white text-[#766F63] transition-all duration-200 hover:border-[#F7B83E] hover:bg-[#FFF6E0] hover:text-[#F7B83E] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#B8B0A0] dark:hover:border-[#F7B83E] dark:hover:bg-[#26231F] dark:hover:text-[#F7B83E]"
        >
          <Plus size={18} strokeWidth={2} />
        </button>
      )}
    </div>
  );
}

// ==================================================
// INPUT STYLE
// ==================================================

export const inputClass = `
  h-11
  w-full
  rounded-[9px]
  border
  border-[#E6DCC6] dark:border-[#4A443B]
  bg-white dark:bg-[#26231F]
  pr-[42px]
  pl-3
  text-xs
  text-[#4A4A4A] dark:text-[#E6E0D3]
  outline-none
  transition
  placeholder:text-[#766F63] dark:placeholder:text-[#8F887A]
  focus:border-[#B86E00] dark:focus:border-[#F7D75A]
  focus:bg-white dark:focus:bg-[#26231F]
  focus:ring-[3px]
  focus:ring-[#B86E00]/10 dark:focus:ring-[#F7D75A]/10
  disabled:cursor-not-allowed
  disabled:bg-[#F0E8D6] dark:disabled:bg-[#2E2A25]
  disabled:text-[#766F63] dark:disabled:text-[#8F887A]
  disabled:opacity-80
`;

// ==================================================
// SELECT STYLE
// ==================================================

export const selectClass = `
  h-11
  w-full
  appearance-none
  rounded-[9px]
  border
  border-[#E6DCC6] dark:border-[#4A443B]
  bg-white dark:bg-[#26231F]
  pr-[42px]
  pl-[38px]
  text-xs
  text-[#4A4A4A] dark:text-[#E6E0D3]
  outline-none
  transition
  cursor-pointer
  focus:border-[#B86E00] dark:focus:border-[#F7D75A]
  focus:bg-white dark:focus:bg-[#26231F]
  focus:ring-[3px]
  focus:ring-[#B86E00]/10 dark:focus:ring-[#F7D75A]/10
  disabled:cursor-not-allowed
  disabled:bg-[#F0E8D6] dark:disabled:bg-[#2E2A25]
  disabled:text-[#766F63] dark:disabled:text-[#8F887A]
  disabled:opacity-80
`;

// ==================================================
// SECTION HEADER
// ==================================================

export function SectionHeader({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-[#E6DCC6] dark:border-[#4A443B] px-6 py-4 max-[600px]:px-4">
      <div className="flex h-9.5 w-9.5 items-center justify-center rounded-[10px] bg-[#FFF6E0] dark:bg-[#3D3320] text-[#C77A00] dark:text-[#F7B83E]">
        {icon}
      </div>

      <div>
        <h3 className="text-[15px] font-bold text-[#363636] dark:text-[#FAF6EC]">
          {title}
        </h3>

        <span className="mt-0.5 block text-[11px] text-[#766F63] dark:text-[#8F887A]">
          {description}
        </span>
      </div>
    </div>
  );
}
