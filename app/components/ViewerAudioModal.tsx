"use client";

import { useEffect, useState } from "react";
import {
  X,
  Download,
  Loader2,
  AlertCircle,
  Headphones,
} from "lucide-react";

import type { AudioItem } from "@/app/interface/audio";

interface ViewerAudioModalProps {
  audio: AudioItem | null;
  onClose: () => void;
  darkMode: boolean;
}

export default function ViewerAudioModal({
  audio,
  onClose,
  darkMode,
}: ViewerAudioModalProps) {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


    useEffect(() => {
    if (!audio?.Code) return;

    let cancelled = false;
    let objectUrl: string | null = null;

    const loadAudio = async () => {
        try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("userToken");

        if (!token) {
            throw new Error("لم يتم العثور على رمز تسجيل الدخول.");
        }

        const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/audios/${audio.Code}/download`,
            {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
                "ngrok-skip-browser-warning": "true",
            },
            }
        );

        if (!response.ok) {
            throw new Error(
            `فشل تحميل الملف الصوتي (${response.status}).`
            );
        }

        const blob = await response.blob();

        if (!blob.size) {
            throw new Error("الملف الصوتي فارغ.");
        }

        objectUrl = URL.createObjectURL(blob);

        if (!cancelled) {
            setAudioUrl(objectUrl);
        }
        } catch (err) {
        if (!cancelled) {
            setError(
            err instanceof Error
                ? err.message
                : "تعذر تحميل الملف الصوتي."
            );
        }
        } finally {
        if (!cancelled) {
            setLoading(false);
        }
        }
    };

    loadAudio();

    return () => {
        cancelled = true;

        if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
        }
    };
    }, [audio?.Code]);


  useEffect(() => {
    if (!audio) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [audio, onClose]);

  if (!audio) return null;


  const downloadName =
    audio.DisplayedName ||
    audio.ItemName ||
    `audio-${audio.Code}`;

  const extension =
    audio.FileName?.match(/\.[^/.]+$/)?.[0] || ".mp3";

  const finalDownloadName = downloadName
    .toLowerCase()
    .endsWith(extension.toLowerCase())
    ? downloadName
    : `${downloadName}${extension}`;


  const bg = darkMode ? "#2E2A25" : "#FFFFFF";
  const text = darkMode ? "#F5EFE5" : "#292524";
  const muted = darkMode ? "#B8AA98" : "#78716C";
  const border = darkMode ? "#4A443B" : "#E7E0D5";


  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-10000 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
        style={{
          backgroundColor: bg,
          color: text,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* =====================================
            HEADER
        ===================================== */}
        <div
          className="flex items-center justify-between border-b px-5 py-4"
          style={{ borderColor: border }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="rounded-xl bg-amber-500/10 p-2.5">
              <Headphones
                size={22}
                className="text-amber-500"
              />
            </div>

            <div className="min-w-0">
              <h3 className="truncate font-bold">
                {audio.DisplayedName ||
                  audio.ItemName ||
                  "ملف صوتي"}
              </h3>

              <p
                className="text-xs"
                style={{ color: muted }}
              >
                معاينة الملف الصوتي
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="إغلاق"
          >
            <X size={20} />
          </button>
        </div>

        {/* =====================================
            CONTENT
        ===================================== */}
        <div className="space-y-5 p-6">

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center gap-3 py-10">
              <Loader2
                className="animate-spin text-amber-500"
                size={32}
              />

              <p
                className="text-sm"
                style={{ color: muted }}
              >
                جاري تحميل الملف الصوتي...
              </p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="flex items-center gap-3 rounded-xl bg-red-500/10 p-4 text-sm text-red-500">
              <AlertCircle
                size={20}
                className="shrink-0"
              />

              <span>{error}</span>
            </div>
          )}

          {/* Audio Player */}
          {audioUrl && !loading && (
            <>
              <div
                className="rounded-xl border p-4"
                style={{ borderColor: border }}
              >
                <audio
                  controls
                  autoPlay
                  preload="auto"
                  src={audioUrl}
                  className="w-full"
                >
                  المتصفح لا يدعم تشغيل الملفات الصوتية.
                </audio>
              </div>

              {/* Download Button */}
              <a
                href={audioUrl}
                download={finalDownloadName}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F7B83E] px-5 py-3 font-semibold text-black transition hover:bg-[#F0A81F]"
              >
                <Download size={18} />
                تحميل الملف الصوتي
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
