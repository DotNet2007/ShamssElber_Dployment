
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  MessageSquareQuote,
  ChevronDown,
} from "lucide-react";
import { toast } from "sonner";

import { useSavedTheme } from "@/app/components/Layout/navbar";
import {
  MotivationalPhrase,
  MotivationalPhraseInput,
  MotivationalPhraseRole,
} from "@/app/services/motivationalPhrases-api";

interface Props {
  mode: "create" | "edit";
  initialData?: MotivationalPhrase;
  onSubmit: (data: MotivationalPhraseInput) => Promise<unknown>;
  isSaving: boolean;
  isActive: boolean;
  onValuesChange?: (values: {
    Phrase: string;
    TargetRole: MotivationalPhraseRole;
  }) => void;
}

const roleOptions: {
  value: MotivationalPhraseRole;
  label: string;
}[] = [
  { value: "admin", label: "Admin" },
  { value: "employee", label: "Data Entry" },
  { value: "viewer", label: "Viewer" },
];

export default function MotivationalPhraseForm({
  mode,
  initialData,
  onSubmit,
  isSaving,
  isActive,
  onValuesChange,
}: Props) {
  const router = useRouter();
  const darkMode = useSavedTheme();

  const [phrase, setPhrase] = useState(
    initialData?.Phrase ?? ""
  );

  const [targetRole, setTargetRole] =
    useState<MotivationalPhraseRole>(
      initialData?.TargetRole ?? "employee"
    );

  const cardClass = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
    : "border-[#E6DCC6] bg-white text-[#4A4A4A]";

  const headingClass = darkMode
    ? "text-[#FAF6EC]"
    : "text-[#363636]";

  const inputClass = darkMode
    ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7B83E]"
    : "border-[#E6DCC6] bg-white text-[#4A4A4A] placeholder:text-[#9A9285] focus:border-[#B86E00]";

  const handlePhraseChange = (value: string) => {
    setPhrase(value);

    onValuesChange?.({
      Phrase: value,
      TargetRole: targetRole,
    });
  };

  const handleRoleChange = (
    value: MotivationalPhraseRole
  ) => {
    setTargetRole(value);

    onValuesChange?.({
      Phrase: phrase,
      TargetRole: value,
    });
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!phrase.trim()) {
      toast.error("من فضلك أدخل العبارة التحفيزية");
      return;
    }

    try {
      await onSubmit({
        Phrase: phrase.trim(),
        TargetRole: targetRole,
        IsActive: isActive,
      });

      toast.success(
        mode === "create"
          ? "تمت إضافة العبارة بنجاح"
          : "تم تحديث العبارة بنجاح"
      );

      router.push("/admin/motivational-phrases");
    } catch {
      toast.error("تعذر حفظ العبارة، حاول مرة أخرى");
    }
  };

  return (
    <form
      id="motivational-phrase-form"
      onSubmit={handleSubmit}
      dir="rtl"
      className="space-y-5"
    >
      <section
        className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}
      >
        {/* Section Heading */}
        <div className="mb-5 flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7B83E]/15 text-[#D99A20]">
            <MessageSquareQuote
              size={22}
              strokeWidth={1.8}
            />
          </span>

          <div>
            <h2 className={`text-base font-bold ${headingClass}`}>
              بيانات العبارة التحفيزية
            </h2>

            <p className="mt-1 text-xs leading-6 opacity-70">
              أدخل نص العبارة وحدد الفئة المستهدفة بها.
            </p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-5">
          {/* Phrase */}
          <label className="block">
            <span
              className={`mb-2 block text-sm font-semibold ${headingClass}`}
            >
              نص العبارة
            </span>

            <textarea
              rows={5}
              value={phrase}
              onChange={(e) =>
                handlePhraseChange(e.target.value)
              }
              placeholder="اكتب العبارة التحفيزية هنا..."
              disabled={isSaving}
              className={`w-full resize-y rounded-xl border px-4 py-3 text-sm leading-8 outline-none transition focus:ring-2 focus:ring-[#F7B83E]/20 disabled:cursor-not-allowed disabled:opacity-60 ${inputClass}`}
            />
          </label>

          {/* Target Role */}
          <label className="block">
            <span
              className={`mb-2 block text-sm font-semibold ${headingClass}`}
            >
              الفئة المستهدفة
            </span>

            <div className="relative">
              <select
                value={targetRole}
                onChange={(e) =>
                  handleRoleChange(
                    e.target.value as MotivationalPhraseRole
                  )
                }
                disabled={isSaving}
                className={`h-11 w-full appearance-none rounded-xl border px-4 pl-10 pr-3 text-sm outline-none transition focus:ring-2 focus:ring-[#F7B83E]/20 disabled:cursor-not-allowed disabled:opacity-60 ${inputClass}`}
              >
                {roleOptions.map((role) => (
                  <option
                    key={role.value}
                    value={role.value}
                  >
                    {role.label}
                  </option>
                ))}
              </select>

              {/* Custom Dropdown Arrow */}
              <span
                className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${
                  darkMode
                    ? "text-[#B8B0A0]"
                    : "text-[#8F887A]"
                }`}
              >
                <ChevronDown
                  size={18}
                  strokeWidth={2}
                />
              </span>
            </div>
          </label>
        </div>
      </section>
    </form>
  );
}
