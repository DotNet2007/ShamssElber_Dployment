"use client";

function Skeleton({
  className = "",
  darkMode,
}: {
  className?: string;
  darkMode: boolean;
}) {
  return (
    <div
      className={`animate-pulse rounded-lg ${
        darkMode ? "bg-[#484139]" : "bg-[#F0E8D6]"
      } ${className}`}
    />
  );
}

export default function EditBtsSkeleton({
  darkMode = false,
}: {
  darkMode?: boolean;
}) {
  const surface = darkMode
    ? "border-[#4A443B] bg-[#2E2A25]"
    : "border-[#E6DCC6] bg-white";

  return (
    <main
      dir="rtl"
      className={`min-h-screen w-full px-4 py-7 sm:px-6 lg:px-5 ${
        darkMode
          ? "dark bg-[#1F1D1A] text-[#FAF6EC]"
          : "bg-[#FFFDF8] text-[#363636]"
      }`}
    >
      <div className="w-full space-y-5">

        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-2">
            <Skeleton darkMode={darkMode} className="h-4 w-16" />
            <Skeleton darkMode={darkMode} className="h-3 w-3 rounded-full" />
            <Skeleton darkMode={darkMode} className="h-4 w-28" />
            <Skeleton darkMode={darkMode} className="h-3 w-3 rounded-full" />
            <Skeleton darkMode={darkMode} className="h-4 w-20" />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Skeleton darkMode={darkMode} className="h-10 w-20 rounded-[9px]" />
            <Skeleton darkMode={darkMode} className="h-10 w-20 rounded-[9px]" />
            <Skeleton darkMode={darkMode} className="h-10 w-32 rounded-[9px]" />
            <Skeleton darkMode={darkMode} className="h-10 w-24 rounded-[9px]" />
          </div>
        </div>

        {/* Product Information */}
        <section className={`overflow-hidden rounded-[14px] border shadow-sm ${surface}`}>
          <div
            className={`flex items-center justify-between border-b px-6 py-5 ${
              darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
            }`}
          >
            <div className="flex items-center gap-3">
              <Skeleton darkMode={darkMode} className="h-10 w-10 rounded-[10px]" />

              <div className="space-y-2">
                <Skeleton darkMode={darkMode} className="h-4 w-28" />
                <Skeleton darkMode={darkMode} className="h-3 w-52" />
              </div>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <Skeleton darkMode={darkMode} className="h-8 w-8 rounded-md" />
              <Skeleton darkMode={darkMode} className="h-8 w-8 rounded-md" />
              <Skeleton darkMode={darkMode} className="h-8 w-8 rounded-md" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-5 p-6 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="space-y-2.5">
                <Skeleton darkMode={darkMode} className="h-3.5 w-24" />
                <Skeleton darkMode={darkMode} className="h-11 w-full rounded-[9px]" />
              </div>
            ))}

            <div className="col-span-full space-y-2.5">
              <Skeleton darkMode={darkMode} className="h-3.5 w-20" />
              <Skeleton darkMode={darkMode} className="h-24 w-full rounded-[9px]" />
            </div>
          </div>
        </section>

        {/* Cameras and Videos */}
        <section className={`overflow-hidden rounded-[14px] border shadow-sm ${surface}`}>
          <div
            className={`flex items-center justify-between border-b px-6 py-5 ${
              darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
            }`}
          >
            <div className="flex items-center gap-3">
              <Skeleton darkMode={darkMode} className="h-10 w-10 rounded-[10px]" />

              <div className="space-y-2">
                <Skeleton darkMode={darkMode} className="h-4 w-36" />
                <Skeleton darkMode={darkMode} className="h-3 w-64" />
              </div>
            </div>

            <Skeleton darkMode={darkMode} className="h-9 w-28 rounded-[9px]" />
          </div>

          <div className="space-y-4 p-6 max-[600px]:p-4">
            {[1, 2].map((camera) => (
              <article
                key={camera}
                className={`overflow-hidden rounded-xl border ${
                  darkMode
                    ? "border-[#4A443B] bg-[#26231F]"
                    : "border-[#E6DCC6] bg-[#FFFDF8]"
                }`}
              >
                {/* Camera Header */}
                <div
                  className={`flex items-center justify-between border-b px-4 py-3 ${
                    darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Skeleton darkMode={darkMode} className="h-8 w-8 rounded-lg" />

                    <div className="space-y-2">
                      <Skeleton darkMode={darkMode} className="h-3.5 w-20" />
                      <Skeleton darkMode={darkMode} className="h-2.5 w-14" />
                    </div>
                  </div>

                  <Skeleton darkMode={darkMode} className="h-8 w-8 rounded-lg" />
                </div>

                <div className="space-y-4 p-4">
                  {/* Camera Select */}
                  <div className="space-y-2.5">
                    <Skeleton darkMode={darkMode} className="h-3.5 w-28" />
                    <Skeleton darkMode={darkMode} className="h-11 w-full rounded-[9px]" />
                  </div>

                  {/* Existing Videos */}
                  <div className="space-y-2.5">
                    <Skeleton darkMode={darkMode} className="h-3.5 w-28" />

                    {[1, 2].map((video) => (
                      <div
                        key={video}
                        className={`flex items-center gap-3 rounded-[9px] border p-3 ${
                          darkMode
                            ? "border-[#4A443B] bg-[#2E2A25]"
                            : "border-[#E6DCC6] bg-white"
                        }`}
                      >
                        <Skeleton darkMode={darkMode} className="h-9 w-9 shrink-0 rounded-lg" />

                        <div className="min-w-0 flex-1 space-y-2">
                          <Skeleton darkMode={darkMode} className="h-3 w-2/3" />
                          <Skeleton darkMode={darkMode} className="h-2.5 w-24" />
                        </div>

                        <Skeleton darkMode={darkMode} className="h-8 w-8 shrink-0 rounded-lg" />
                      </div>
                    ))}
                  </div>

                  {/* Upload Area */}
                  <div
                    className={`flex min-h-28 flex-col items-center justify-center rounded-[10px] border-2 border-dashed ${
                      darkMode
                        ? "border-[#4A443B] bg-[#2E2A25]"
                        : "border-[#E6DCC6] bg-white"
                    }`}
                  >
                    <Skeleton darkMode={darkMode} className="mb-3 h-10 w-10 rounded-full" />
                    <Skeleton darkMode={darkMode} className="h-3.5 w-36" />
                    <Skeleton darkMode={darkMode} className="mt-2 h-2.5 w-48" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
