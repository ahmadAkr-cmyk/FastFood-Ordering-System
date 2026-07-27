import { useEffect } from "react";
import { optimizeImage } from "@/lib/utils";
import { menuService } from "@/services/menuService";
import { useQuery } from "@tanstack/react-query";

export function BackgroundImagePreloader() {
  // Fetch all items in the background with low priority
  const { data: items } = useQuery({ 
    queryKey: ["items"], 
    queryFn: () => menuService.getItems(),
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (!items || items.length === 0) return;

    // Use requestIdleCallback to not block the main thread
    const preloadImages = () => {
      const urls = items.map(item => optimizeImage(item.image, 320)).filter(Boolean);
      
      // Preload in batches of 5 to avoid overwhelming the network
      let i = 0;
      const loadNextBatch = () => {
        const batch = urls.slice(i, i + 5);
        if (batch.length === 0) return;
        
        batch.forEach(url => {
          const img = new Image();
          img.src = url;
        });
        
        i += 5;
        setTimeout(loadNextBatch, 500); // 500ms delay between batches
      };
      
      loadNextBatch();
    };

    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(preloadImages);
    } else {
      setTimeout(preloadImages, 2000);
    }
  }, [items]);

  return null;
}
