import { ChevronDown, Plus } from "lucide-react";

export function FormGroup({ label, children, required = false }: { label: string; children: React.ReactNode; required?: boolean; }) {
  return (
    <div className="flex flex-col gap-1.75">
      <label className="text-xs font-semibold text-[#5E5A52] dark:text-[#E6E0D3]">
        {label} {required && ( <span className="mr-1 text-[14px] font-bold text-red-500" aria-label="حقل مطلوب" > *</span>)}
      </label>
      {children}
    </div>
  );
}

export function InputWrapper({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="group relative w-full">
      <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 items-center text-[#8F887A] group-focus-within:text-[#F7B83E] dark:text-[#B8B0A0]"> {icon} </span>
      {children}
    </div>
  );
}

export function SelectWrapper({ icon, children, onAdd, isAdmin, disabled = false, }: { icon: React.ReactNode; children: React.ReactNode; onAdd?: () => void; isAdmin: boolean; disabled?: boolean; }) {
  return (
    <div className="flex w-full items-center gap-2">
      <div className="group relative min-w-0 flex-1">
        <span className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 text-[#8F887A]"> {icon} </span>
        <span className="pointer-events-none absolute left-3 top-1/2 z-10 flex -translate-y-1/2 text-[#766F63] dark:text-[#B8B0A0]"> <ChevronDown size={16} /> </span>
        {children}
      </div>
      {isAdmin && onAdd && (
        <button type="button" onClick={onAdd} disabled={disabled} title="إضافة" aria-label="إضافة" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E6DCC6] bg-white text-[#766F63] transition-all duration-200 hover:border-[#F7B83E] hover:bg-[#FFF6E0] hover:text-[#F7B83E] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#4A443B] dark:bg-[#26231F] dark:text-[#B8B0A0] dark:hover:border-[#F7B83E] dark:hover:bg-[#26231F] dark:hover:text-[#F7B83E]" > <Plus size={18} /> </button>
      )}
    </div>
  );
}

export const inputClass = ` h-11 w-full rounded-lg border border-[#E6DCC6] dark:border-[#4A443B] bg-[#FFFFFF] dark:bg-[#26231F] pr-[42px] pl-3 text-xs font-medium text-[#363636] dark:text-[#FAF6EC] outline-none transition-colors duration-200 placeholder:text-[#8F887A] dark:placeholder:text-[#B8B0A0] focus:border-[#B86E00] dark:focus:border-[#B86E00] focus:bg-white dark:focus:bg-[#26231F] `;
export const selectClass = `${inputClass} appearance-none cursor-pointer pl-[38px]`;
