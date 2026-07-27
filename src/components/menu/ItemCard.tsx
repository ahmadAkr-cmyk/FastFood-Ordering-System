import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { MenuItem } from "@/data/menu.mock";
import { money } from "@/lib/format";
import { optimizeImage } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useUiStore } from "@/store/uiStore";

export function ItemCard({ item, priority = false }: { item: MenuItem; priority?: boolean }) {
  const price = item.variants[0]?.price ?? 0;
  const addToCart = useCartStore((s) => s.add);
  const setCart = useUiStore((s) => s.setCart);
  const [showSizes, setShowSizes] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (item.category === "Pizza" && item.variants.length > 1) {
      setShowSizes(true);
      return;
    }
    if (item.variants.length > 0) {
      addToCart(item, item.variants[0], 1);
      setCart(true);
    }
  };

  const handleSizeSelect = (e: React.MouseEvent, variantIndex: number) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(item, item.variants[variantIndex], 1);
    setCart(true);
    setShowSizes(false);
  };

  return (
    <div className="group bg-surface flex flex-col rounded-xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md border border-border relative">

      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {item.isDeal && <span className="text-[10px] font-bold uppercase px-2 py-1 rounded bg-primary text-primary-foreground shadow-sm">🔥 Deal</span>}
        {item.isMidnight && <span className="text-[10px] font-bold uppercase px-2 py-1 rounded bg-secondary text-secondary-foreground shadow-sm">🌙 Midnight</span>}
        {!item.isAvailable && <span className="text-[10px] font-bold uppercase px-2 py-1 rounded bg-surface-2 text-muted-foreground border border-border">Unavailable</span>}
      </div>

      <Link
        to="/menu/$itemId"
        params={{ itemId: item.id }}
        className="relative pt-6 px-6 aspect-square overflow-hidden flex items-center justify-center bg-white cursor-pointer"
      >
        <img src={optimizeImage(item.image, 320)} alt={item.name}
          loading="eager"
          decoding="async"
          // @ts-expect-error fetchPriority is valid HTML
          fetchpriority="high"
          className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" />
      </Link>
      
      <div className="p-4 flex flex-col flex-1 bg-surface">
        <Link to="/menu/$itemId" params={{ itemId: item.id }} className="flex-1 block cursor-pointer">
          <h3 className="text-xl font-bold leading-tight text-foreground font-sans tracking-tight">{item.name}</h3>
          <p className="text-sm text-foreground/80 mt-2 leading-relaxed">{item.description}</p>
        </Link>
        
        <div className="mt-4 pt-2">
          <div className="mb-4 flex items-center gap-2">
            <span className="text-lg font-bold text-foreground font-sans">{money(price)}</span>
            {item.category === "Pizza" && item.variants.length > 1 && (
              <span className="text-[10px] font-bold uppercase px-2 py-1 rounded bg-blue-600 text-white shadow-sm">
                Starting Price
              </span>
            )}
          </div>

          {/* Size selector popup for Pizza */}
          {showSizes && item.category === "Pizza" && (
            <div className="mb-3 p-3 rounded-lg border border-blue-500/30 bg-blue-50 space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">Select Size</p>
              {item.variants.map((v, idx) => (
                <button
                  key={v.id}
                  onClick={(e) => handleSizeSelect(e, idx)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-md border border-blue-200 bg-white hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors text-sm font-semibold group/size"
                >
                  <span>{v.label}</span>
                  <span className="text-mono">{money(v.price)}</span>
                </button>
              ))}
              <button
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowSizes(false); }}
                className="w-full text-xs text-center text-muted-foreground hover:text-foreground pt-1"
              >
                Cancel
              </button>
            </div>
          )}
          
          <button
            onClick={handleAddToCart}
            disabled={!item.isAvailable || item.variants.length === 0}
            className="w-full uppercase font-bold py-3 px-4 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex justify-center items-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            + Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
