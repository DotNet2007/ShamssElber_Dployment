"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Plus, Trash2, Target, Heart, Eye } from "lucide-react";
import { toast } from "sonner";
import { useSavedTheme } from "@/app/components/Layout/navbar";
import {
  CenterVision,
  CenterVisionObjectiveInput,
  CenterVisionValueInput,
  SaveCenterVisionRequest,
} from "@/app/services/centerVision-api";

interface CenterVisionFormProps {
  mode: "create" | "edit";
  initialData?: CenterVision;
  onSubmit: (data: SaveCenterVisionRequest) => Promise<unknown>;
  isSaving: boolean;
  isPublished?: boolean;
  onPublishedChange?: (value: boolean) => void;
}

type ObjectiveFormItem = CenterVisionObjectiveInput & { key: string };
type ValueFormItem = CenterVisionValueInput & { key: string };

const makeKey = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;

interface SectionTitleProps {
  icon: ReactNode;
  title: string;
  description: string;
  darkMode: boolean;
  headingClass: string;
  mutedClass: string;
}

function SectionTitle({
  icon,
  title,
  description,
  darkMode,
  headingClass,
  mutedClass,
}: SectionTitleProps) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
          darkMode
            ? "bg-[#3D3320] text-[#F7B83E]"
            : "bg-[#FFF0C7] text-[#9A5B00]"
        }`}
      >
        {icon}
      </div>
      <div>
        <h2 className={`text-base font-bold ${headingClass}`}>{title}</h2>
        <p className={`mt-1 text-xs leading-6 ${mutedClass}`}>
          {description}
        </p>
      </div>
    </div>
  );
}

export default function CenterVisionForm({
  mode,
  initialData,
  onSubmit,
  isPublished: publishedProp,
  onPublishedChange,
}: CenterVisionFormProps) {
  const router = useRouter();
  const darkMode = useSavedTheme();

  // The edit page renders this form only after the record has loaded and
  // supplies key={initialData.Id}, so initialize the form state directly.
  // This avoids synchronously setting React state inside an effect.
  const [vision, setVision] = useState(initialData?.Vision ?? "");
  const [mission, setMission] = useState(initialData?.Mission ?? "");
  const [internalIsPublished, setInternalIsPublished] = useState(initialData?.IsPublished ?? false);
  const isPublished = publishedProp ?? internalIsPublished;

  const handlePublishedChange = (value: boolean) => {
    if (publishedProp === undefined) {
      setInternalIsPublished(value);
    }
    onPublishedChange?.(value);
  };

  const [objectives, setObjectives] = useState<ObjectiveFormItem[]>(() =>
    initialData?.Objectives.map((item) => ({
      key: `objective-${item.Id}`,
      title: item.Title,
      description: item.Description ?? "",
      sortOrder: item.SortOrder,
    })) ?? []
  );
  const [values, setValues] = useState<ValueFormItem[]>(() =>
    initialData?.Values.map((item) => ({
      key: `value-${item.Id}`,
      title: item.Title,
      description: item.Description ?? "",
      sortOrder: item.SortOrder,
    })) ?? []
  );

  const cardClass = darkMode
    ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
    : "border-[#E6DCC6] bg-white text-[#4A4A4A]";
  const headingClass = darkMode ? "text-[#FAF6EC]" : "text-[#363636]";
  const mutedClass = darkMode ? "text-[#B8B0A0]" : "text-[#766F63]";
  const inputClass = darkMode
    ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7B83E] focus:ring-[#F7B83E]/20"
    : "border-[#E6DCC6] bg-white text-[#4A4A4A] placeholder:text-[#9A9285] focus:border-[#B86E00] focus:ring-[#B86E00]/15";

  const updateObjective = (key: string, field: "title" | "description", value: string) => {
    setObjectives((current) => current.map((item) => item.key === key ? { ...item, [field]: value } : item));
  };
  const updateValue = (key: string, field: "title" | "description", value: string) => {
    setValues((current) => current.map((item) => item.key === key ? { ...item, [field]: value } : item));
  };

  const moveItem = <T extends { key: string }>(items: T[], setItems: (items: T[]) => void, index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!vision.trim() && !mission.trim()) {
      toast.error("من فضلك أدخل الرؤية أو الرسالة على الأقل");
      return;
    }
    if (objectives.some((item) => !item.title.trim())) {
      toast.error("من فضلك أدخل عنوانًا لكل هدف أو احذف الهدف الفارغ");
      return;
    }
    if (values.some((item) => !item.title.trim())) {
      toast.error("من فضلك أدخل عنوانًا لكل قيمة أو احذف القيمة الفارغة");
      return;
    }

    const payload: SaveCenterVisionRequest = {
      vision: vision.trim() || null,
      mission: mission.trim() || null,
      isPublished,
      objectives: objectives.map((item, index) => ({
        title: item.title.trim(),
        description: item.description?.trim() || null,
        sortOrder: index,
      })),
      values: values.map((item, index) => ({
        title: item.title.trim(),
        description: item.description?.trim() || null,
        sortOrder: index,
      })),
    };

    try {
      await onSubmit(payload);
      toast.success(mode === "create" ? "تمت إضافة الرؤية بنجاح" : "تم تحديث الرؤية بنجاح");
      router.push("/admin/center-vision");
    } catch {
      toast.error("تعذر حفظ البيانات، حاول مرة أخرى");
    }
  };

  return (
    <form id="center-vision-form" onSubmit={handleSubmit} dir="rtl" className="space-y-5">
      <section className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
        <SectionTitle icon={<Eye size={19} />} title="الرؤية والرسالة" description="أدخل الرؤية والرسالة الخاصتين بالمركز."
          darkMode={darkMode}
          headingClass={headingClass}
          mutedClass={mutedClass}
        />
        <div className="grid grid-cols-1 gap-5">
          <label className="block">
            <span className={`mb-2 block text-sm font-semibold ${headingClass}`}>الرؤية</span>
            <textarea rows={4} value={vision} onChange={(e) => setVision(e.target.value)} placeholder="اكتب رؤية المركز..." className={`w-full resize-y rounded-xl border px-4 py-3 text-sm leading-7 outline-none transition focus:ring-2 ${inputClass}`} />
          </label>
          <label className="block">
            <span className={`mb-2 block text-sm font-semibold ${headingClass}`}>الرسالة</span>
            <textarea rows={4} value={mission} onChange={(e) => setMission(e.target.value)} placeholder="اكتب رسالة المركز..." className={`w-full resize-y rounded-xl border px-4 py-3 text-sm leading-7 outline-none transition focus:ring-2 ${inputClass}`} />
          </label>
        </div>
      </section>

      <section className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle icon={<Target size={19} />} title="الأهداف" description="أضف أهداف المركز ورتبها حسب الأولوية."
              darkMode={darkMode}
              headingClass={headingClass}
              mutedClass={mutedClass}
            />
          <button type="button" onClick={() => setObjectives((items) => [...items, { key: makeKey(), title: "", description: "" }])} className="mb-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#F7B83E] px-4 text-xs font-bold text-[#2B2B2B] transition hover:bg-[#F0A81F]"><Plus size={16} /> إضافة هدف</button>
        </div>
        {objectives.length === 0 ? <p className={`rounded-xl border border-dashed px-4 py-8 text-center text-sm ${darkMode ? "border-[#4A443B] text-[#8F887A]" : "border-[#E6DCC6] text-[#766F63]"}`}>لم تتم إضافة أهداف بعد</p> : <div className="space-y-3">
          {objectives.map((item, index) => <div key={item.key} className={`rounded-xl border p-4 ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#EEE5D4] bg-[#FFFDF8]"}`}>
            <div className="mb-3 flex items-center justify-between"><span className={`text-xs font-bold ${mutedClass}`}>الهدف {index + 1}</span><div className="flex items-center gap-1">
              <button type="button" title="تحريك لأعلى" disabled={index === 0} onClick={() => moveItem(objectives, setObjectives, index, -1)} className={`rounded-lg p-2 disabled:opacity-30 ${darkMode ? "hover:bg-[#38332D]" : "hover:bg-[#F4EBDD]"}`}><ArrowUp size={15} /></button>
              <button type="button" title="تحريك لأسفل" disabled={index === objectives.length - 1} onClick={() => moveItem(objectives, setObjectives, index, 1)} className={`rounded-lg p-2 disabled:opacity-30 ${darkMode ? "hover:bg-[#38332D]" : "hover:bg-[#F4EBDD]"}`}><ArrowDown size={15} /></button>
              <button type="button" title="حذف الهدف" onClick={() => setObjectives((items) => items.filter((entry) => entry.key !== item.key))} className="rounded-lg p-2 text-red-500 hover:bg-red-500/10"><Trash2 size={15} /></button>
            </div></div>
            <input value={item.title} onChange={(e) => updateObjective(item.key, "title", e.target.value)} placeholder="عنوان الهدف" className={`mb-3 h-10 w-full rounded-lg border px-3 text-sm outline-none focus:ring-2 ${inputClass}`} />
            <textarea rows={2} value={item.description ?? ""} onChange={(e) => updateObjective(item.key, "description", e.target.value)} placeholder="وصف الهدف (اختياري)" className={`w-full resize-y rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 ${inputClass}`} />
          </div>)}
        </div>}
      </section>

      <section className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle icon={<Heart size={19} />} title="القيم" description="أضف القيم التي تمثل المركز ورتبها كما تريد."
              darkMode={darkMode}
              headingClass={headingClass}
              mutedClass={mutedClass}
            />
          <button type="button" onClick={() => setValues((items) => [...items, { key: makeKey(), title: "", description: "" }])} className="mb-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#F7B83E] px-4 text-xs font-bold text-[#2B2B2B] transition hover:bg-[#F0A81F]"><Plus size={16} /> إضافة قيمة</button>
        </div>
        {values.length === 0 ? <p className={`rounded-xl border border-dashed px-4 py-8 text-center text-sm ${darkMode ? "border-[#4A443B] text-[#8F887A]" : "border-[#E6DCC6] text-[#766F63]"}`}>لم تتم إضافة قيم بعد</p> : <div className="space-y-3">
          {values.map((item, index) => <div key={item.key} className={`rounded-xl border p-4 ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#EEE5D4] bg-[#FFFDF8]"}`}>
            <div className="mb-3 flex items-center justify-between"><span className={`text-xs font-bold ${mutedClass}`}>القيمة {index + 1}</span><div className="flex items-center gap-1">
              <button type="button" title="تحريك لأعلى" disabled={index === 0} onClick={() => moveItem(values, setValues, index, -1)} className={`rounded-lg p-2 disabled:opacity-30 ${darkMode ? "hover:bg-[#38332D]" : "hover:bg-[#F4EBDD]"}`}><ArrowUp size={15} /></button>
              <button type="button" title="تحريك لأسفل" disabled={index === values.length - 1} onClick={() => moveItem(values, setValues, index, 1)} className={`rounded-lg p-2 disabled:opacity-30 ${darkMode ? "hover:bg-[#38332D]" : "hover:bg-[#F4EBDD]"}`}><ArrowDown size={15} /></button>
              <button type="button" title="حذف القيمة" onClick={() => setValues((items) => items.filter((entry) => entry.key !== item.key))} className="rounded-lg p-2 text-red-500 hover:bg-red-500/10"><Trash2 size={15} /></button>
            </div></div>
            <input value={item.title} onChange={(e) => updateValue(item.key, "title", e.target.value)} placeholder="عنوان القيمة" className={`mb-3 h-10 w-full rounded-lg border px-3 text-sm outline-none focus:ring-2 ${inputClass}`} />
            <textarea rows={2} value={item.description ?? ""} onChange={(e) => updateValue(item.key, "description", e.target.value)} placeholder="وصف القيمة (اختياري)" className={`w-full resize-y rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 ${inputClass}`} />
          </div>)}
        </div>}
      </section>

      

      {publishedProp === undefined && (
        <section className={`flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between ${cardClass}`}>
          <div>
            <p className={`text-sm font-bold ${headingClass}`}>حالة النشر</p>
            <p className={`mt-1 text-xs ${mutedClass}`}>يمكنك حفظ السجل كمسودة أو نشره مباشرة.</p>
          </div>
          <label className="flex cursor-pointer items-center gap-3">
            <span className={`text-sm font-semibold ${headingClass}`}>{isPublished ? "منشور" : "مسودة"}</span>
            <input type="checkbox" checked={isPublished} onChange={(event) => handlePublishedChange(event.target.checked)} className="sr-only" />
            <span className={`relative h-6 w-11 rounded-full transition ${isPublished ? "bg-[#D99A20]" : darkMode ? "bg-[#5A5349]" : "bg-[#D8D0C2]"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${isPublished ? "right-1" : "right-6"}`} /></span>
          </label>
        </section>
      )}

    </form>
  );
}
