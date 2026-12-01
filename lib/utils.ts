// export { cn } from "cn";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Merge Tailwind classes and remove conflicting styles.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function sizeCalculator(bytes: number): string {
  if (bytes === 0) return "0 Bytes";

  const units = ["Bytes", "KB", "MB", "GB", "TB"];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));

  const size = bytes / Math.pow(1024, index);

  return `${size.toFixed(2)}${units[index]}`;
}

export const getVideoDuration = (video: File) => {
  return new Promise((resolve, reject) => {
    const videoTag = document.createElement("video");
    const url = URL.createObjectURL(video);
    videoTag.src = url;
    videoTag.preload = "metadata";
    videoTag.load();

    videoTag.onloadedmetadata = () => {
      const duration = videoTag.duration;
      URL.revokeObjectURL(url);
      resolve(duration);
    };
    videoTag.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Unable to read video metadata"));
    };
  });
};

export function durationCalculator(seconds: number): string {
  const minutes: number = Math.floor(seconds / 60);
  const remainingSeconds: number = Math.floor(seconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds,
  ).padStart(2, "0")}`;
}
