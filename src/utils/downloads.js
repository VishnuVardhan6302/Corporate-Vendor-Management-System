// File download helpers shared by the modules.

// Starts a browser download for a URL (blob URL or data URL).
export const downloadFile = (url, fileName) => {
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.rel = "noopener";
  link.style.display = "none";

  // The link must be in the page for Firefox to start the download.
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Turns a stored data URL back into a Blob (used for previews and downloads).
export const dataUrlToBlob = (dataUrl) => {
  const [meta, data = ""] = String(dataUrl).split(",");
  const mime = meta.match(/data:([^;]+)/)?.[1] || "application/octet-stream";

  if (!meta.includes(";base64")) {
    return new Blob([decodeURIComponent(data)], { type: mime });
  }

  const binary = atob(data);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }

  return new Blob([bytes], { type: mime });
};

// Downloads a Blob and releases its URL once the browser has it.
export const downloadBlob = (blob, fileName) => {
  const url = URL.createObjectURL(blob);
  downloadFile(url, fileName);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

// Builds a CSV (Excel-friendly) from headers + rows and downloads it.
export const downloadCSV = (fileName, headers, rows) => {
  const escape = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;

  const csv = [headers, ...rows]
    .map((row) => row.map(escape).join(","))
    .join("\r\n");

  downloadBlob(
    new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" }),
    fileName
  );
};

// Date stamp for export file names, e.g. 2026-12-08.
export const fileDateStamp = () => {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};
