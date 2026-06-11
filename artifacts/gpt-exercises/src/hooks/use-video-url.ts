import { useState, useEffect } from "react";

const STORAGE_KEY = "gpt-workbook-video-url";

export function useVideoUrl() {
  const [url, setUrlState] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) ?? "";
    } catch {
      return "";
    }
  });

  const setUrl = (value: string) => {
    setUrlState(value);
    try {
      if (value.trim()) {
        localStorage.setItem(STORAGE_KEY, value.trim());
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  };

  return { url, setUrl };
}

export function getEmbedUrl(url: string): string | null {
  if (!url.trim()) return null;

  // YouTube formats:
  // https://www.youtube.com/watch?v=VIDEO_ID
  // https://youtu.be/VIDEO_ID
  // https://www.youtube.com/embed/VIDEO_ID
  const ytMatch =
    url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/) ;
  if (ytMatch) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`;
  }

  // Loom formats:
  // https://www.loom.com/share/VIDEO_ID
  // https://www.loom.com/embed/VIDEO_ID
  const loomMatch = url.match(/loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/);
  if (loomMatch) {
    return `https://www.loom.com/embed/${loomMatch[1]}`;
  }

  return null;
}
