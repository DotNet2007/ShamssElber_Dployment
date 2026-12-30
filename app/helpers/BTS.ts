/* eslint-disable @typescript-eslint/no-explicit-any */

export function formatFileSize(bytes: number) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 MB";
  const mb = bytes / (1024 * 1024);
  return mb < 1024 ? `${mb.toFixed(2)} MB` : `${(mb / 1024).toFixed(2)} GB`;
}


export function getSubmittedVideoLabel(entry: any): string {
  return (
    entry?.ItemName ??
    entry?.Item?.DescA ??
    entry?.Item?.ItemName ??
    entry?.DescA ??
    entry?.Title ??
    entry?.Name ??
    `فيديو رقم ${entry?.Code ?? ""}`
  );
}

export function getExistingVideoLabel(video: any): string {
  return (
    video?.FileName ??
    video?.fileName ??
    video?.OriginalName ??
    video?.originalName ??
    video?.Name ??
    video?.name ??
    `فيديو رقم ${video?.Code ?? ""}`
  );
}