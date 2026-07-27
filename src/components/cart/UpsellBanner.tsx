import { useCartStore, cartSelectors } from "@/store/cartStore";
import { menuService } from "@/services/menuService";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { money } from "@/lib/format";

export function UpsellBanner() {
  const hasBeverage = useCartStore(cartSelectors.hasBeverage);
  const hasFood = useCartStore(cartSelectors.hasFood);
  const add = useCartStore((s) => s.add);
  const [drinks, setDrinks] = useState<any[]>([]);

  useEffect(() => {
    if (!hasBeverage && hasFood) {
      menuService.getItems("Cold Drink").then((res) => {
        setDrinks(res.slice(0, 2));
      }).catch(console.error);
    }
  }, [hasBeverage, hasFood]);

  if (hasBeverage || !hasFood || drinks.length === 0) return null;

  const quickAdd = async (drink: any) => {
    try {
      const v = drink.variants.find((x: any) => x.isAvailable) || drink.variants[0];
      if (!v) return;
      add(drink, v);
      toast.success(`Added ${drink.name} to cart`);
    } catch (e: any) {
      console.error(e);
      toast.error(e.message || "Failed to add item");
    }
  };

  return (
    <div className="relative overflow-hidden card-surface p-4 border-brand/40 bg-brand/5">
      <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-brand/20 blur-2xl" />
      <p className="text-xs uppercase tracking-widest text-brand">Complete your order</p>
      <p className="text-sm mt-1 font-medium">Add a cold drink?</p>
      <div className="flex gap-2 mt-3 flex-wrap">
        {drinks.map(drink => {
          const v = drink.variants.find((x: any) => x.isAvailable) || drink.variants[0];
          if (!v) return null;
          const price = v.discountedPrice ?? v.originalPrice ?? v.price;
          return (
            <button key={drink.id || drink._id} onClick={() => quickAdd(drink)} className="flex-1 text-xs py-2 px-2 rounded-md bg-surface-2 hover:bg-brand/20 border border-border">
              + {drink.name} {v.label} · {money(price)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
