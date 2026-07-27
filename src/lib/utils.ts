import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Optimizes image URLs for faster loading (reduces MBs to KBs)
 * Injects quality/format/resizing parameters for Supabase, Cloudinary & Unsplash
 */
export function optimizeImage(url: string, width = 600) {
  if (!url) return url;
  
  // Supabase Storage Optimization
  if (url.includes(".supabase.co/storage/v1/object/public/")) {
    const baseUrl = url.replace("/object/public/", "/render/image/public/");
    return `${baseUrl}?width=${width}&quality=80`;
  }

  // Cloudinary Optimization
  if (url.includes("res.cloudinary.com") && !url.includes("q_auto") && url.includes("/upload/")) {
    return url.replace("/upload/", `/upload/q_auto,f_auto,w_${width}/`);
  }
  
  // Unsplash Optimization
  if (url.includes("images.unsplash.com")) {
    const baseUrl = url.split("?")[0];
    return `${baseUrl}?auto=format&fit=crop&w=${width}&q=80`;
  }
  
  return url;
}
