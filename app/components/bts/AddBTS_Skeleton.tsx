"use client";

type AddBtsSkeletonProps = { darkMode: boolean; };

function SkeletonBlock({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-lg bg-current/[0.07] ${className}`} />;
}

export default function AddBtsSkeleton({ darkMode }: AddBtsSkeletonProps) {
  const panelClass = darkMode
    ? "border-[#4A443B] bg-[#2E2A25]"
    : "border-[#E6DCC6] bg-white";

  return (
    <main
      dir="rtl"
      aria-label="جاري تحميل صفحة إضافة BTS"
      aria-busy="true"
      className={`min-h-screen w-full px-4 py-7 transition-colors duration-200 sm:px-6 sm:py-9 lg:px-5 ${
        darkMode ? "dark bg-[#1F1D1A] text-[#FAF6EC]" : "bg-[#FFFDF8] text-[#363636]"
      }`}
    >
      <div className="mx-auto w-full max-w-none">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-2">
            <SkeletonBlock className="h-4 w-16" />
            <SkeletonBlock className="h-4 w-4 rounded-full" />
            <SkeletonBlock className="h-4 w-28" />
            <SkeletonBlock className="h-4 w-4 rounded-full" />
            <SkeletonBlock className="h-4 w-20" />
          </div>
          <div className="flex gap-2">
            <SkeletonBlock className="h-10 w-24 rounded-[9px]" />
            <SkeletonBlock className="h-10 w-32 rounded-[9px]" />
          </div>
        </div>

        <section className={`mb-5 overflow-hidden rounded-[14px] border shadow-sm ${panelClass}`}>
          <div className={`flex items-center justify-between border-b px-6 py-5 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
            <div className="flex items-center gap-3">
              <SkeletonBlock className="h-10 w-10 rounded-[10px]" />
              <div className="space-y-2">
                <SkeletonBlock className="h-4 w-28" />
                <SkeletonBlock className="h-3 w-56 max-w-[60vw]" />
              </div>
            </div>
            <div className="hidden gap-2 md:flex">
              <SkeletonBlock className="h-7 w-7" />
              <SkeletonBlock className="h-7 w-7" />
              <SkeletonBlock className="h-7 w-7" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-5 p-6 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1 max-[600px]:p-4">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="space-y-2">
                <SkeletonBlock className="h-3 w-24" />
                <SkeletonBlock className="h-11 w-full rounded-[9px]" />
              </div>
            ))}
            <div className="col-span-full space-y-2">
              <SkeletonBlock className="h-3 w-20" />
              <SkeletonBlock className="h-24 w-full rounded-[9px]" />
            </div>
          </div>
        </section>

        <section className={`mb-5 overflow-hidden rounded-[14px] border shadow-sm ${panelClass}`}>
          <div className={`flex items-center justify-between gap-3 border-b px-6 py-5 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
            <div className="flex items-center gap-3">
              <SkeletonBlock className="h-10 w-10 rounded-[10px]" />
              <div className="space-y-2">
                <SkeletonBlock className="h-4 w-36" />
                <SkeletonBlock className="h-3 w-52 max-w-[55vw]" />
              </div>
            </div>
            <SkeletonBlock className="h-9 w-28 rounded-[9px]" />
          </div>
          <div className="space-y-4 p-6 max-[600px]:p-4">
            {[1, 2].map((camera) => (
              <article key={camera} className={`overflow-hidden rounded-xl border ${darkMode ? "border-[#4A443B] bg-[#26231F]" : "border-[#E6DCC6] bg-[#FFFDF8]"}`}>
                <div className={`flex items-center justify-between border-b px-4 py-3 ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
                  <div className="flex items-center gap-2">
                    <SkeletonBlock className="h-8 w-8 rounded-lg" />
                    <div className="space-y-2">
                      <SkeletonBlock className="h-3 w-16" />
                      <SkeletonBlock className="h-2.5 w-20" />
                    </div>
                  </div>
                  <SkeletonBlock className="h-8 w-8" />
                </div>
                <div className="space-y-4 p-4">
                  <div className="space-y-2">
                    <SkeletonBlock className="h-3 w-24" />
                    <SkeletonBlock className="h-11 w-full rounded-[9px]" />
                  </div>
                  <div className={`flex min-h-32 flex-col items-center justify-center rounded-[10px] border-2 border-dashed ${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"}`}>
                    <SkeletonBlock className="mb-2 h-10 w-10 rounded-full" />
                    <SkeletonBlock className="h-3 w-44 max-w-[70%]" />
                    <SkeletonBlock className="mt-2 h-2.5 w-52 max-w-[80%]" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`relative mt-8 overflow-hidden rounded-3xl border px-6 py-9 sm:px-10 sm:py-12 ${darkMode ? "border-[#66502D] bg-[#29251F]" : "border-[#EAD8AE] bg-[#FFF1D1]"}`}>
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-4">
            <SkeletonBlock className="h-5 w-3/4 max-w-2xl" />
            <SkeletonBlock className="h-5 w-1/2 max-w-xl" />
            <SkeletonBlock className="mt-2 h-2 w-20" />
          </div>
        </section>
      </div>
    </main>
  );
}
