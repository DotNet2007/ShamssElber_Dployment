/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useMemo, useState } from "react";
import {
  Archive,
  CalendarDays,
  Camera,
  Check,
  ChevronDown,
  ArrowDown,
  ArrowUp,
  Clapperboard,
  Columns3,
  Eye,
  FileVideo,
  Plus,
  Search,
  X,
} from "lucide-react";

import type { BtsRecord } from "@/app/services/bts-api";
import { useSavedTheme } from "@/app/components/Layout/navbar";

/* =========================================================
   TYPES
   ========================================================= */

export type BtsSortColumn =
  | "Code"
  | "TDate"
  | "ItemType_Code"
  | "ItemCoverage_Code"
  | "RecordStatus";

export type BtsSortDirection = "asc" | "desc";

type BtsColumn =
  | "product"
  | "itemType"
  | "coverage"
  | "date"
  | "cameras"
  | "videos"
  | "remarks"
  | "employee";

type ColumnOption = {
  key: BtsColumn;
  label: string;
  sortColumn?: BtsSortColumn;
};

interface Props {
  records: BtsRecord[];
  isAdmin: boolean;
  isViewer: boolean;
  activeFilter: "all" | "mine";
  search: string;
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onClearDates: () => void;
  onSearchChange: (value: string) => void;
  onFilterChange: (value: "all" | "mine") => void;
  onAdd: () => void;
  onView: (record: BtsRecord) => void;
  onArchiveSelected: (codes: number[]) => Promise<void> | void;
  isArchiving?: boolean;
  isFetching?: boolean;
  isPageLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onPageChange: (page: number) => void;
  sortBy: BtsSortColumn;
  sortOrder: BtsSortDirection;
  onSort: (column: BtsSortColumn) => void;
}

/* =========================================================
   TABLE COLUMNS
   Product name is fixed. Six optional columns are available;
   the complete table is capped at seven columns.
   ========================================================= */

const COLUMN_OPTIONS: ColumnOption[] = [
  { key: "itemType", label: "نوع المنتج", sortColumn: "ItemType_Code" },
  { key: "coverage", label: "التغطية", sortColumn: "ItemCoverage_Code" },
  { key: "date", label: "التاريخ", sortColumn: "TDate" },
  { key: "cameras", label: "الكاميرات" },
  { key: "videos", label: "الفيديوهات" },
  { key: "remarks", label: "ملاحظات" },
  { key: "employee", label: "الموظف" },
];

const DEFAULT_COLUMNS: BtsColumn[] = [
  "itemType",
  "coverage",
  "cameras",
  "date",
];

const COLUMN_LABELS: Record<BtsColumn, string> = {
  product: "اسم المنتج",
  itemType: "نوع المنتج",
  coverage: "تغطية المنتج",
  date: "التاريخ",
  cameras: "الكاميرات",
  videos: "الفيديوهات",
  remarks: "ملاحظات",
  employee: "الموظف",
};

/* =========================================================
   HELPERS
   ========================================================= */

function formatDate(value?: string | Date | null) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getProductName(record: BtsRecord) {
  return record.Item_Name?.ItemName ?? record.Item_Name?.DescA ?? "—";
}

function getItemType(record: BtsRecord) {
  return record.Item_Type?.DescA ?? "—";
}

function getCoverage(record: BtsRecord) {
  return record.ItemCoverage?.DescA ?? "—";
}

function getVideoCount(record: BtsRecord) {
  return (
    record.cameras?.reduce(
      (total, slot) => total + (slot.videos?.length ?? 0),
      0
    ) ?? 0
  );
}

function getEmployeeName(record: BtsRecord) {
  const employee = (record as any).Employee;
  return employee?.DescA ?? employee?.Name ?? employee?.FullName ?? "—";
}

function TableHeader({
  title,
  sortColumn,
  currentSortColumn,
  sortDirection,
  onSort,
}: {
  title: string;
  sortColumn: BtsSortColumn;
  currentSortColumn: BtsSortColumn;
  sortDirection: BtsSortDirection;
  onSort: (column: BtsSortColumn) => void;
}) {
  const darkMode = useSavedTheme();
  const active = currentSortColumn === sortColumn;

  return (
    <button
      type="button"
      onClick={() => onSort(sortColumn)}
      className={`flex w-full items-center justify-between gap-2 text-right transition ${
        darkMode ? "text-[#F7D75A]" : "hover:text-[#9A5B00]"
      }`}
    >
      <span
        className={`text-[12px] font-semibold ${
          darkMode ? "text-[#E6E0D3]" : "text-[#5E5A52]"
        }`}
      >
        {title}
      </span>

      {!active && (
        <span
          className={`text-[15px] ${
            darkMode ? "text-[#8F887A]" : "text-[#766F63]"
          }`}
        >
          ↕
        </span>
      )}

      {active && sortDirection === "asc" && (
        <ArrowUp
          size={14}
          className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}
        />
      )}

      {active && sortDirection === "desc" && (
        <ArrowDown
          size={14}
          className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}
        />
      )}
    </button>
  );
}

/* =========================================================
   MAIN COMPONENT
   ========================================================= */

export default function BtsCard({
  records,
  isAdmin,
  isViewer,
  activeFilter,
  search,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  onClearDates,
  onSearchChange,
  onFilterChange,
  onAdd,
  onView,
  onArchiveSelected,
  isArchiving = false,
  isFetching = false,
  isPageLoading = false,
  isError = false,
  onRetry,
  
  page,
  totalPages,
  total,
  limit,
  hasNextPage,
  hasPreviousPage,
  onPageChange,
  sortBy,
  sortOrder,
  onSort,
}: Props) {
  const darkMode = useSavedTheme();
  const isEmployee = !isAdmin && !isViewer;
  const canArchive =
    !isViewer && (isAdmin || (isEmployee && activeFilter === "mine"));

  const [selectedCodes, setSelectedCodes] = useState<number[]>([]);
  const [showColumnMenu, setShowColumnMenu] = useState(false);
  const [visibleColumns, setVisibleColumns] =
    useState<BtsColumn[]>(DEFAULT_COLUMNS);

  const selectableRecords = useMemo(
    () => records.filter((record) => record.RecordStatus !== "SUBMITTED"),
    [records]
  );

  const allVisibleSelected =
    selectableRecords.length > 0 &&
    selectableRecords.every((record) => selectedCodes.includes(record.Code));

  const tableColumns = useMemo<BtsColumn[]>(
    () => [
      "product",
      ...visibleColumns.filter(
        (column) => column !== "employee" || isAdmin
      ),
    ],
    [visibleColumns, isAdmin]
  );

  const theme = {
    panel: darkMode
      ? "border-[#4A443B] bg-[#2E2A25] text-[#E6E0D3]"
      : "border-[#E6DCC6] bg-white text-[#4A4A4A]",
    toolbar: darkMode
      ? "border-[#4A443B] bg-[#2E2A25]"
      : "border-[#E6DCC6] bg-white",
    head: darkMode
      ? "border-[#4A443B] bg-[#26231F]"
      : "border-[#E6DCC6] bg-[#FFF6E0]",
    row: darkMode
      ? "border-[#37322B] hover:bg-[#38332D]"
      : "border-[#F0E8D6] hover:bg-[#FFFAEF]",
    line: darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]",
    muted: darkMode ? "text-[#8F887A]" : "text-[#766F63]",
    input: darkMode
      ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A]"
      : "border-[#E6DCC6] bg-white text-[#4A4A4A] placeholder:text-[#A39A8B]",
    inner: darkMode ? "bg-[#26231F]" : "bg-[#FFFDF8]",
    accent: darkMode
      ? "bg-[#3D3320] text-[#F7D75A]"
      : "bg-[#FFF0C7] text-[#9A5B00]",
  };

  const toggleSelectedCode = (code: number) => {
    setSelectedCodes((current) =>
      current.includes(code)
        ? current.filter((item) => item !== code)
        : [...current, code]
    );
  };

  const toggleAll = () => {
    setSelectedCodes(
      allVisibleSelected
        ? []
        : selectableRecords.map((record) => record.Code)
    );
  };

  const handleArchiveSelected = async () => {
    if (!selectedCodes.length || isArchiving) return;

    // Revalidate against the currently displayed records before submitting.
    const currentSelectableCodes = new Set(
      selectableRecords.map((record) => record.Code)
    );
    const codes = selectedCodes.filter((code) =>
      currentSelectableCodes.has(code)
    );

    if (!codes.length) {
      setSelectedCodes([]);
      return;
    }

    await onArchiveSelected(codes);
    setSelectedCodes([]);
  };

  const toggleColumn = (column: BtsColumn) => {
    if (column === "product") return;

    setVisibleColumns((current) => {
      if (current.includes(column)) {
        return current.filter((item) => item !== column);
      }
      if (current.length >= 6) return current;
      return [...current, column];
    });
  };


  const renderCell = (record: BtsRecord, column: BtsColumn) => {

    switch (column) {
      case "product":
        return (
          <div className="min-w-36">
            <p className="font-semibold">{getProductName(record)}</p>
          </div>
        );
      case "itemType":
        return getItemType(record);
      case "coverage":
        return getCoverage(record);
      case "date":
        return (
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <CalendarDays size={13} className={theme.muted} />
            {formatDate(record.TDate)}
          </span>
        );
      case "cameras":
        return (
          <span className="inline-flex items-center gap-1.5">
            <Camera size={14} />
            {record.cameras?.length ?? 0}
          </span>
        );
      case "videos":
        return (
          <span className="inline-flex items-center gap-1.5">
            <FileVideo size={14} />
            {getVideoCount(record)}
          </span>
        );
      case "remarks":
        return (
          <span
            className="block max-w-48 truncate"
            title={record.Remarks ?? ""}
          >
            {record.Remarks || "—"}
          </span>
        );
      case "employee":
        return getEmployeeName(record);
      default:
        return "—";
    }
  };

  return (
    <section
      dir="rtl"
      className={`mt-4 flex min-h-[60vh] w-full min-w-0 flex-col overflow-hidden rounded-2xl border shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-colors ${
        theme.panel
      } ${darkMode ? "shadow-none" : ""}`}
    >
      {isPageLoading ? (
        <BtsToolbarSkeleton isViewer={isViewer} isEmployee={isEmployee} />
      ) : (
        <BtsToolbar
          total={total}
          totalVideos={records.reduce((sum, record) => sum + getVideoCount(record), 0)}
          isViewer={isViewer}
          isEmployee={isEmployee}
          isAdmin={isAdmin}
          activeFilter={activeFilter}
          search={search}
          dateFrom={dateFrom}
          dateTo={dateTo}
          selectedCount={selectedCodes.length}
          isArchiving={isArchiving}
          canArchive={canArchive}
          showColumnMenu={showColumnMenu}
          visibleColumns={visibleColumns}
          onSearchChange={onSearchChange}
          onDateFromChange={onDateFromChange}
          onDateToChange={onDateToChange}
          onClearDates={onClearDates}
          onFilterChange={onFilterChange}
          onAdd={onAdd}
          onArchiveSelected={handleArchiveSelected}
          onToggleColumnMenu={() => setShowColumnMenu((value) => !value)}
          onToggleColumn={toggleColumn}
        />
      )}

      {isError ? (
        <div
          className={`flex min-h-72 flex-col items-center justify-center gap-4 px-4 ${theme.muted}`}
        >
          <p className="text-sm font-semibold">
            حدث خطأ أثناء تحميل سجلات BTS
          </p>
          <button
            type="button"
            onClick={onRetry}
            className="rounded-lg bg-[#F7B83E] px-5 py-2 text-xs font-bold text-[#2B2B2B]"
          >
            إعادة المحاولة
          </button>
        </div>
      ) : isViewer ? (
        <BtsViewerGrid
          records={records}
          isFetching={isFetching}
          onView={onView}
          darkMode={darkMode}
        />
      ) : (
       
            <>
            {/* DESKTOP TABLE */}
            <div className="hidden w-full min-h-0 flex-1 flex-col overflow-x-auto lg:flex">
                <table className="w-full min-w-212.5 border-collapse text-right">
                    <thead>
                    <tr
                        className={`border-b ${
                        darkMode
                            ? "border-[#4A443B] bg-[#26231F]"
                            : "border-[#E6DCC6] bg-[#FFF6E0]"
                        }`}
                    >
                        {canArchive && (
                        <th className="w-12 px-4 py-3">
                            <input
                            type="checkbox"
                            aria-label="تحديد الكل"
                            checked={allVisibleSelected}
                            onChange={toggleAll}
                            className="accent-[#F7B83E]"
                            />
                        </th>
                        )}

                        {tableColumns.map((column) => {
                        const option = COLUMN_OPTIONS.find(
                            (item) => item.key === column
                        );

                        const sortColumn =
                            column === "product" ? "Code" : option?.sortColumn;

                        return (
                            <th key={column} className="px-5 py-3 text-right">
                            {sortColumn ? (
                                <TableHeader
                                  title={COLUMN_LABELS[column]}
                                  sortColumn={sortColumn}
                                  currentSortColumn={sortBy}
                                  sortDirection={sortOrder}
                                  onSort={onSort}
                                />
                            ) : (
                                <span
                                className={`text-[12px] font-semibold ${
                                    darkMode ? "text-[#E6E0D3]" : "text-[#5E5A52]"
                                }`}
                                >
                                {COLUMN_LABELS[column]}
                                </span>
                            )}
                            </th>
                        );
                        })}


                    </tr>
                    </thead>

                    {isFetching ? (
                    <BtsTableSkeleton
                        columnCount={tableColumns.length + (canArchive ? 1 : 0)}
                        darkMode={darkMode}
                    />
                    ) : records.length > 0 ? (
                    <tbody>
                        {records.map((record) => (
                        <BtsRow
                            key={record.Code}
                            record={record}
                            columns={tableColumns}
                            canArchive={canArchive}
                            isSelected={selectedCodes.includes(record.Code)}
                            onToggleSelected={() => toggleSelectedCode(record.Code)}
                            onView={onView}
                            darkMode={darkMode}
                            renderCell={renderCell}
                        />
                        ))}
                    </tbody>
                    ) : null}
                </table>

                {!isFetching && records.length === 0 && (
                    <EmptyState darkMode={darkMode} />
                )}
            </div>

            {/* MOBILE / TABLET */}
            <div className="grid grid-cols-1 gap-3 p-4 lg:hidden max-[480px]:p-3">
            {isFetching ? (
                <BtsMobileSkeleton darkMode={darkMode} />
            ) : records.length > 0 ? (
                records.map((record) => (
                <BtsMobileCard
                    key={record.Code}
                    record={record}
                    canArchive={canArchive}
                    isSelected={selectedCodes.includes(record.Code)}
                    onToggleSelected={() => toggleSelectedCode(record.Code)}
                    onView={onView}
                    darkMode={darkMode}
                />
                ))
            ) : (
                <EmptyState darkMode={darkMode} />
            )}
            </div>
            </>

      )}

      {/* PAGINATION */}
      {total > 0 && (
        <BtsPagination
          page={page}
          totalPages={totalPages}
          total={total}
          limit={limit}
          hasNextPage={hasNextPage}
          hasPreviousPage={hasPreviousPage}
          onPageChange={onPageChange}
        />
      )}
    </section>
  );
}

/* =========================================================
   TOOLBAR SKELETON
   ========================================================= */

function BtsToolbarSkeleton({
  isViewer,
  isEmployee,
}: {
  isViewer: boolean;
  isEmployee: boolean;
}) {
  const darkMode = useSavedTheme();

  return (
    <div
      aria-hidden="true"
      className={`rounded-t-2xl border-b px-5 py-4 ${
        darkMode
          ? "border-[#4A443B] bg-[#2E2A25]"
          : "border-[#E6DCC6] bg-white"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <SkeletonLine className="h-5 w-5" />
          <SkeletonLine className="h-4 w-28" />
          <SkeletonLine className="h-6 w-7 rounded-full" />
        </div>
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
          {!isEmployee && <SkeletonLine className="h-10 w-52" />}
          {!isViewer && <SkeletonLine className="h-10 w-32" />}
          <SkeletonLine className="h-10 w-36" />
          <SkeletonLine className="h-10 w-36" />
          {!isViewer && <SkeletonLine className="h-10 w-28" />}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   TOOLBAR
   ========================================================= */

function BtsToolbar({
  total,
  isViewer,
  isEmployee,
  isAdmin,
  activeFilter,
  search,
  dateFrom,
  dateTo,
  selectedCount,
  isArchiving,
  canArchive,
  showColumnMenu,
  visibleColumns,
  onSearchChange,
  onDateFromChange,
  onDateToChange,
  onClearDates,
  onFilterChange,
  onAdd,
  onArchiveSelected,
  onToggleColumnMenu,
  onToggleColumn,
}: {
  total: number;
  totalVideos: number;
  isViewer: boolean;
  isEmployee: boolean;
  isAdmin: boolean;
  activeFilter: "all" | "mine";
  search: string;
  dateFrom: string;
  dateTo: string;
  selectedCount: number;
  isArchiving: boolean;
  canArchive: boolean;
  showColumnMenu: boolean;
  visibleColumns: BtsColumn[];
  onSearchChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onClearDates: () => void;
  onFilterChange: (value: "all" | "mine") => void;
  onAdd: () => void;
  onArchiveSelected: () => void;
  onToggleColumnMenu: () => void;
  onToggleColumn: (column: BtsColumn) => void;
}) {
  const darkMode = useSavedTheme();
  const toolbarText = darkMode ? "text-[#FAF6EC]" : "text-[#363636]";
  const muted = darkMode ? "text-[#8F887A]" : "text-[#766F63]";

  return (
    <div
      className={`rounded-t-2xl border-b px-5 py-4 max-[600px]:px-4 ${
        darkMode
          ? "border-[#4A443B] bg-[#2E2A25]"
          : "border-[#E6DCC6] bg-white"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className={`flex shrink-0 items-center gap-2 ${toolbarText}`}>
          <Clapperboard
            size={19}
            className={darkMode ? "text-[#F7B83E]" : "text-[#C77A00]"}
          />
          <span className="whitespace-nowrap text-[17px] font-bold">
            كواليس التصوير (BTS)
          </span>
          <span
            className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${
              darkMode
                ? "bg-[#3D3320] text-[#F7D75A]"
                : "bg-[#FFF0C7] text-[#9A5B00]"
            }`}
          >
            {total}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2.5">
          {!isEmployee && (
            <div className="relative w-52 max-[600px]:min-w-0 max-[600px]:flex-1">
              <Search
                size={16}
                className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${muted}`}
              />
              <input
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="ابحث في سجلات BTS..."
                className={`h-10 w-full rounded-lg border pr-9 pl-9 text-[12px] outline-none transition focus:ring-2 ${
                  darkMode
                    ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] placeholder:text-[#8F887A] focus:border-[#F7D75A] focus:ring-[#F7D75A]/20"
                    : "border-[#E6DCC6] bg-white text-[#4A4A4A] placeholder:text-[#766F63] focus:border-[#B86E00] focus:ring-[#B86E00]/15"
                }`}
              />
              {search && (
                <button
                  type="button"
                  aria-label="مسح البحث"
                  onClick={() => onSearchChange("")}
                  className={`absolute left-2 top-1/2 -translate-y-1/2 ${muted}`}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          )}

          {/* ADMIN / EMPLOYEE ONLY */}
          {!isViewer && (
            <div
              className={`flex h-10 shrink-0 items-center rounded-lg border p-1 ${
                darkMode
                  ? "border-[#4A443B] bg-[#26231F]"
                  : "border-[#E6DCC6] bg-white"
              }`}
            >
              
                <button
                  type="button"
                  onClick={() => onFilterChange("all")}
                  className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${
                    activeFilter === "all"
                      ? darkMode
                        ? "bg-[#3D3320] text-[#F7D75A]"
                        : "bg-[#FFF0C7] text-[#9A5B00]"
                      : muted
                  }`}
                >
                  كل السجلات
                </button>
             
              <button
                type="button"
                onClick={() => onFilterChange("mine")}
                className={`h-8 rounded-md px-3 text-[11px] font-medium transition ${
                  activeFilter === "mine"
                    ? darkMode
                      ? "bg-[#3D3320] text-[#F7D75A]"
                      : "bg-[#FFF0C7] text-[#9A5B00]"
                    : muted
                }`}
              >
                مسوداتي
              </button>
            </div>
          )}

          {!isViewer && (
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={onToggleColumnMenu}
                aria-expanded={showColumnMenu}
                className={`flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-semibold transition ${
                  darkMode
                    ? "border-[#4A443B] bg-[#3D3320] text-[#F7D75A] hover:bg-[#48423A]"
                    : "border-[#E6DCC6] bg-[#FFF0C7] text-[#9A5B00] hover:border-[#B86E00]"
                }`}
              >
                <Columns3 size={15} />
                مراجعة الانتاج
                <ChevronDown
                  size={14}
                  className={`transition-transform ${
                    showColumnMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showColumnMenu && (
                <div
                  className={`absolute right-0 top-12 z-40 max-h-80 w-60 overflow-y-auto rounded-xl border p-2 shadow-xl ${
                    darkMode
                      ? "border-[#4A443B] bg-[#38332D]"
                      : "border-[#E6DCC6] bg-white"
                  }`}
                >
                  <p
                    className={`px-2 pb-2 pt-1 text-[11px] font-bold ${muted}`}
                  >
                    اسم المنتج ثابت. يمكنك اختيار حتى 6 أعمدة إضافية.
                  </p>
                  {COLUMN_OPTIONS.filter(
                    (option) => isAdmin || option.key !== "employee"
                  ).map((option) => {
                    const checked = visibleColumns.includes(option.key);
                    const disabled = !checked && visibleColumns.length >= 6;

                    return (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => onToggleColumn(option.key)}
                        disabled={disabled}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-right text-xs transition ${
                          checked
                            ? darkMode
                              ? "bg-[#3D3320] font-semibold text-[#F7D75A]"
                              : "bg-[#FFF0C7] font-semibold text-[#9A5B00]"
                            : darkMode
                              ? "text-[#E6E0D3] hover:bg-[#38332D]"
                              : "text-[#5E5A52] hover:bg-[#FFF6E0]"
                        } ${disabled ? "cursor-not-allowed opacity-40" : ""}`}
                      >
                        <span>{option.label}</span>
                        {checked && <Check size={14} />}
                      </button>
                    );
                  })}
                  <p
                    className={`mt-2 border-t px-2 pt-2 text-[10px] ${
                      darkMode
                        ? "border-[#4A443B] text-[#8F887A]"
                        : "border-[#F0E8D6] text-[#766F63]"
                    }`}
                  >
                    الحد الأقصى 7 أعمدة إجمالًا، بما فيها اسم المنتج.
                  </p>
                </div>
              )}
            </div>
          )}

          <DateFilter
            label="من تاريخ"
            value={dateFrom}
            onChange={onDateFromChange}
          />
          <DateFilter
            label="إلى تاريخ"
            value={dateTo}
            onChange={onDateToChange}
          />

          {(dateFrom || dateTo) && (
            <button
              type="button"
              onClick={onClearDates}
              className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-[11px] font-semibold transition ${
                darkMode
                  ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]"
                  : "border-[#E6DCC6] bg-white text-[#5E5A52] hover:bg-[#FFF6E0]"
              }`}
            >
              <X size={13} />
              مسح التاريخ
            </button>
          )}

          {canArchive && (
            <button
              type="button"
              onClick={onArchiveSelected}
              disabled={selectedCount === 0 || isArchiving}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-[9px] bg-emerald-600 px-4 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Archive size={15} />
              {isArchiving
                ? "جاري الإرسال..."
                : `أرشفة (${selectedCount})`}
            </button>
          )}

          {!isViewer && (
            <button
              type="button"
              onClick={onAdd}
              className="flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-[#F7B83E] px-4 text-[12px] font-semibold text-[#2B2B2B] shadow-sm transition hover:bg-[#F0A81F] active:scale-[0.98] max-[600px]:w-full max-[600px]:justify-center"
            >
              <Plus size={16} />
              <span>إضافة BTS</span>
            </button>
          )}

        </div>
      </div>
    </div>
  );
}

/* ===== DATE FILTER ===== */
function DateFilter({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  
  const darkMode = useSavedTheme();
  
  return (
    <div className="relative shrink-0 max-[600px]:flex-1">
      <label className={`absolute -top-2 right-2 z-10 px-1 text-[9px] ${darkMode ? "bg-[#26231F] text-[#B8B0A0]" : "bg-[#FFFFFF] text-[#766F63]"}`}> {label} </label>
      <input type="date" value={value} onChange={(e) => onChange(e.target.value)} className={`${darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3]" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#5E5A52]"} px-3 text-[11px] h-10 w-33.75 rounded-lg border outline-none focus:border-blue-400 max-[600px]:w-full`} />
    </div>
  );
}

/* =========================================================
   VIEWER GRID
   Viewer sees read-only BTS cards, following the video-card
   viewer layout, and opens the BTS details page on selection.
   ========================================================= */

function BtsViewerGrid({
  records,
  isFetching,
  onView,
  darkMode,
}: {
  records: BtsRecord[];
  isFetching: boolean;
  onView: (record: BtsRecord) => void;
  darkMode: boolean;
}) {
  if (isFetching) return <BtsViewerSkeleton darkMode={darkMode} />;

  if (!records.length) return <EmptyState darkMode={darkMode} />;

  return (
    <div className="grid flex-1 content-start grid-cols-1 gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {records.map((record) => (
        <article
          key={record.Code}
          className={`overflow-hidden rounded-2xl border transition ${
            darkMode
              ? "border-[#4A443B] bg-[#26231F] hover:border-[#76613B]"
              : "border-[#E6DCC6] bg-white hover:border-[#D6B56F]"
          }`}
        >
          <div
            className={`flex aspect-16/7 items-center justify-center ${
              darkMode ? "bg-[#332E27]" : "bg-[#FFF6E0]"
            }`}
          >
            <Clapperboard
              size={38}
              className={darkMode ? "text-[#A78B50]" : "text-[#C99A37]"}
            />
          </div>
          <div className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p
                  className={`truncate text-sm font-bold ${
                    darkMode ? "text-[#F5F0E6]" : "text-[#363636]"
                  }`}
                >
                  {getProductName(record)}
                </p>
                <p
                  className={`mt-1 text-[11px] ${
                    darkMode ? "text-[#8F887A]" : "text-[#766F63]"
                  }`}
                >
                  BTS #{record.Code}
                </p>
              </div>
            </div>

            <div
              className={`grid grid-cols-2 gap-2 border-t pt-3 text-[11px] ${
                darkMode
                  ? "border-[#4A443B] text-[#B8B0A0]"
                  : "border-[#F0E8D6] text-[#766F63]"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <CalendarDays size={13} />
                {formatDate(record.TDate)}
              </span>
              <span className="flex items-center gap-1.5">
                <Camera size={13} />
                {record.cameras?.length ?? 0} كاميرا
              </span>
              <span className="flex items-center gap-1.5">
                <FileVideo size={13} />
                {getVideoCount(record)} فيديو
              </span>
              <span className="truncate">{getCoverage(record)}</span>
            </div>

            <button
              type="button"
              onClick={() => onView(record)}
              className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-[#F7B83E] text-xs font-semibold text-[#2B2B2B] transition hover:bg-[#F0A81F]"
            >
              <Eye size={14} />
              عرض التفاصيل
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}



function BtsMobileCard({
  record,
  canArchive,
  isSelected,
  onToggleSelected,
  onView,
  darkMode,
}: {
  record: BtsRecord;
  canArchive: boolean;
  isSelected: boolean;
  onToggleSelected: () => void;
  onView: (record: BtsRecord) => void;
  darkMode: boolean;
}) {
  const submitted = record.RecordStatus === "SUBMITTED";

  const border = darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]";
  const surface = darkMode ? "bg-[#2E2A25]" : "bg-white";
  const inner = darkMode ? "bg-[#26231F]" : "bg-[#FFFDF8]";
  const text = darkMode ? "text-[#E6E0D3]" : "text-[#363636]";
  const muted = darkMode ? "text-[#A49B8B]" : "text-[#766F63]";

  return (
    <article
      className={`overflow-hidden rounded-2xl border shadow-sm transition-all ${
        border
      } ${surface} ${darkMode ? "hover:border-[#76613B]" : "hover:border-[#D6B56F]"}`}
    >
      {/* HEADER */}
      <div className="flex items-start justify-between gap-3 p-4">
        <div className="flex min-w-0 items-start gap-3">
          {canArchive && (
            <input
              type="checkbox"
              aria-label={`تحديد BTS ${record.Code}`}
              disabled={submitted}
              checked={isSelected}
              onChange={onToggleSelected}
              className="mt-1 h-4 w-4 shrink-0 accent-[#F7B83E]"
            />
          )}

          <div className="min-w-0">
            <div className="mb-1 flex items-center gap-2">
              <span className={`text-[10px] font-semibold ${muted}`}>
                BTS #{record.Code}
              </span>
            </div>

            <h3 className={`truncate text-sm font-bold ${text}`}>
              {getProductName(record)}
            </h3>
          </div>
        </div>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-semibold ${
            submitted
              ? darkMode
                ? "bg-emerald-900/40 text-emerald-300"
                : "bg-emerald-50 text-emerald-700"
              : darkMode
                ? "bg-amber-900/30 text-amber-300"
                : "bg-amber-50 text-amber-700"
          }`}
        >
          {submitted ? "تم الإرسال" : "مسودة"}
        </span>
      </div>

      {/* METADATA */}
      <div className={`mx-4 border-t ${border}`} />

      <div className="grid grid-cols-2 gap-3 p-4">
        <div className={`rounded-xl p-3 ${inner}`}>
          <div className={`mb-1 flex items-center gap-2 text-[10px] ${muted}`}>
            <CalendarDays size={13} />
            التاريخ
          </div>
          <p className={`text-xs font-semibold ${text}`}>
            {formatDate(record.TDate)}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${inner}`}>
          <div className={`mb-1 text-[10px] ${muted}`}>
            نوع المنتج
          </div>
          <p className={`truncate text-xs font-semibold ${text}`}>
            {getItemType(record)}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${inner}`}>
          <div className={`mb-1 text-[10px] ${muted}`}>
            التغطية
          </div>
          <p className={`truncate text-xs font-semibold ${text}`}>
            {getCoverage(record)}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${inner}`}>
          <div className={`mb-1 text-[10px] ${muted}`}>
            عدد الكاميرات
          </div>
          <p className={`flex items-center gap-2 text-xs font-semibold ${text}`}>
            <Camera size={14} className="text-[#C99A37]" />
            {record.cameras?.length ?? 0}
          </p>
        </div>
      </div>

      {/* MEDIA SUMMARY */}
      <div className={`mx-4 rounded-xl border p-3 ${border} ${inner}`}>
        <div className="flex items-center justify-around gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
              <Camera size={17} className="text-[#C99A37]" />
            </div>
            <div>
              <p className={`text-[10px] ${muted}`}>الكاميرات</p>
              <p className={`text-sm font-bold ${text}`}>
                {record.cameras?.length ?? 0}
              </p>
            </div>
          </div>

          <div className={`h-8 w-px ${darkMode ? "bg-[#4A443B]" : "bg-[#E6DCC6]"}`} />

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10">
              <FileVideo size={17} className="text-blue-500" />
            </div>
            <div>
              <p className={`text-[10px] ${muted}`}>الفيديوهات</p>
              <p className={`text-sm font-bold ${text}`}>
                {getVideoCount(record)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* REMARKS */}
      {record.Remarks && (
        <div className="px-4 pt-3">
          <p className={`mb-1 text-[10px] font-semibold ${muted}`}>
            ملاحظات
          </p>
          <p className={`line-clamp-2 text-xs leading-6 ${text}`}>
            {record.Remarks}
          </p>
        </div>
      )}

      {/* ACTION */}
      <div className="p-4">
        <button
          type="button"
          onClick={() => onView(record)}
          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#F7B83E] text-xs font-bold text-[#2B2B2B] transition hover:bg-[#F0A81F] active:scale-[0.99]"
        >
          <Eye size={15} />
          عرض تفاصيل BTS
        </button>
      </div>
    </article>
  );
}




function EmptyState({ darkMode }: { darkMode: boolean }) {
  return (
    <div
      className={`flex min-h-48 flex-1 flex-col items-center justify-center px-4 py-10 text-center text-sm ${
        darkMode ? "text-[#8F887A]" : "text-[#766F63]"
      }`}
    >
      <Clapperboard size={32} className="mb-3 opacity-40" />
      لا توجد سجلات BTS مطابقة
    </div>
  );
}

function SkeletonLine({ className = "" }: { className?: string }) {
  const darkMode = useSavedTheme();
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md ${
        darkMode ? "bg-[#4A443B]" : "bg-[#EEE7D8]"
      } ${className}`}
    />
  );
}

function BtsTableSkeleton({
  columnCount,
  darkMode,
}: {
  columnCount: number;
  darkMode: boolean;
}) {
  return (
    <tbody aria-label="جاري تحميل سجلات BTS">
      {Array.from({ length: 6 }).map((_, rowIndex) => (
        <tr
          key={rowIndex}
          className={`border-b ${
            darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]/70"
          }`}
        >
          {Array.from({ length: columnCount }).map((__, cellIndex) => (
            <td key={cellIndex} className="px-5 py-5">
              <SkeletonLine
                className={`h-3 ${
                  cellIndex === 0 ? "w-3/4" : "w-2/3"
                }`}
              />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}

function BtsMobileSkeleton({ darkMode }: { darkMode: boolean }) {
  return (
    <div className="space-y-3" aria-label="جاري تحميل سجلات BTS">
      {Array.from({ length: 3 }).map((_, index) => (
        <div
          key={index}
          className={`rounded-2xl border p-4 ${
            darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
          }`}
        >
          <div className="mb-4 flex items-center justify-between">
            <SkeletonLine className="h-5 w-32" />
            <SkeletonLine className="h-6 w-16 rounded-full" />
          </div>
          <div
            className={`mb-4 border-t ${
              darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
            }`}
          />
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((__, lineIndex) => (
              <SkeletonLine
                key={lineIndex}
                className={`h-3 ${
                  lineIndex % 2 === 0 ? "w-4/5" : "w-3/5"
                }`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function BtsViewerSkeleton({ darkMode }: { darkMode: boolean }) {
  return (
    <div
      className="grid flex-1 content-start grid-cols-1 gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      aria-label="جاري تحميل سجلات BTS"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className={`overflow-hidden rounded-2xl border p-3 ${
            darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"
          }`}
        >
          <SkeletonLine className="aspect-16/7 w-full rounded-xl" />
          <div className="space-y-3 p-2 pt-4">
            <SkeletonLine className="h-4 w-3/4" />
            <SkeletonLine className="h-3 w-1/2" />
            <SkeletonLine className="h-3 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   PAGINATION
   ========================================================= */

function BtsPagination({
  page,
  totalPages,
  total,
  limit,
  hasNextPage,
  hasPreviousPage,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onPageChange: (page: number) => void;
}) {

  const darkMode = useSavedTheme();
  const startItem = total === 0 ? 0 : (page - 1) * limit + 1;
  const endItem = Math.min(page * limit, total);

  return (
    <div
      className={`${darkMode ? "border-[#4A443B]" : "border-[#E6DCC6]"} mt-auto flex shrink-0 flex-wrap items-center justify-between gap-3 border-t px-4 py-4`}
    >
      {/* RESULTS INFO */}

      <span className={`text-xs ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" }`}>
        عرض{" "}
        <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
          {startItem}-{endItem}
        </span>
        {" "}من{" "}
        <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
          {total}
        </span>
        {" "}سجل
      </span>

        {/* NAVIGATION */}

      <div className="flex items-center justify-center gap-2">
        <button type="button" disabled={!hasPreviousPage} onClick={() => onPageChange(page - 1)} className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${
            darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] hover:bg-[#FFF6E0]" }`}>        
          السابق
        </button>

        <span className={`min-w-24 text-center text-xs font-medium ${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" }`}>
          صفحة{" "}
          <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
            {page}
          </span>
          {" "}من{" "}
          <span className={`${darkMode ? "text-[#E6E0D3]" : "text-[#4A4A4A]" } font-semibold `}>
            {totalPages}
          </span>
        </span>

        <button type="button" disabled={!hasNextPage} onClick={() => onPageChange(page + 1)} className={`rounded-lg border px-3 py-2 text-xs transition disabled:cursor-not-allowed disabled:opacity-40 ${
            darkMode ? "border-[#4A443B] bg-[#26231F] text-[#E6E0D3] hover:bg-[#38332D]" : "border-[#E6DCC6] bg-[#FFFFFF] text-[#4A4A4A] hover:bg-[#FFF6E0]" }`}>
          التالي
        </button>
      </div>
    </div>
  );
}



function BtsRow({
  record,
  columns,
  canArchive,
  isSelected,
  onToggleSelected,
  onView,
  darkMode,
  renderCell,
}: {
  record: BtsRecord;
  columns: BtsColumn[];
  canArchive: boolean;
  isSelected: boolean;
  onToggleSelected: () => void;
  onView: (record: BtsRecord) => void;
  darkMode: boolean;
  renderCell: (record: BtsRecord, column: BtsColumn) => React.ReactNode;
}) {
  return (
    <tr
      onClick={() => onView(record)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onView(record);
        }
      }}
      className={`h-17 cursor-pointer border-b text-[12px] transition-colors ${
        darkMode
          ? "border-[#37322B] text-[#E6E0D3] hover:bg-[#38332D]"
          : "border-[#F0E8D6] text-[#4A4A4A] hover:bg-[#FFFAEF]"
      }`}
    >
      {canArchive && (
        <td className="px-4 py-3">
          <input
            type="checkbox"
            aria-label={`تحديد BTS ${record.Code}`}
            onClick={(event) => event.stopPropagation()}
            disabled={record.RecordStatus === "SUBMITTED"}
            checked={isSelected}
            onChange={onToggleSelected}
            className="accent-[#F7B83E]"
          />
        </td>
      )}

      {columns.map((column) => (
        <td key={column} className="whitespace-nowrap px-5 py-3.5 text-[14px]">
          {renderCell(record, column)}
        </td>
      ))}

    </tr>
  );
}


