import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore, cartSelectors } from "@/store/cartStore";
import { UpsellBanner } from "@/components/cart/UpsellBanner";
import { money } from "@/lib/format";
import { optimizeImage } from "@/lib/utils";

export const Route = createFileRoute("/cart")({ component: CartPage });

function CartPage() {
  const items = useCartStore((s) => s.items);
  const setQty = useCartStore((s) => s.setQty);
  const remove = useCartStore((s) => s.remove);
  const subtotal = useCartStore(cartSelectors.subtotal);

  const buildWhatsAppMessage = () => {
    let message = "Hi! I'd like to order:\n";
    items.forEach((item) => {
      message += `${item.qty}x ${item.name} (${item.variantLabel}) - ${money(item.price * item.qty)}\n`;
    });
    message += `\nTotal: ${money(subtotal)}\n\nPlease let me know if this is available, and I'll share my delivery location here.`;
    return encodeURIComponent(message);
  };

  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
  const openWhatsApp = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${buildWhatsAppMessage()}`;
    window.open(url, "_blank");
  };

  return (
    <div className="pt-28 pb-20 mx-auto max-w-5xl px-6">
      <h1 className="text-display text-5xl font-black mb-10">Your cart</h1>
      {items.length === 0 ? (
        <div className="card-surface p-12 text-center">
          <p className="text-muted-foreground">Cart is empty.</p>
          <Link to="/menu" className="mt-4 inline-block btn-primary px-5 py-2.5 rounded-md text-sm font-semibold">Browse menu</Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[1fr_360px] gap-8">
          <div className="space-y-3">
            {items.map((i) => (
              <div key={i.key} className="card-surface p-4 flex gap-4">
                <img src={optimizeImage(i.image, 200)} alt={i.name} className="w-24 h-24 rounded-md object-cover" />
                <div className="flex-1">
                  <p className="font-semibold text-lg">{i.name}</p>
                  <p className="text-xs text-muted-foreground">{i.variantLabel}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <button onClick={() => setQty(i.key, i.qty - 1)} className="w-8 h-8 rounded-md bg-surface-2 grid place-items-center"><Minus className="w-3 h-3" /></button>
                    <span className="text-mono w-6 text-center">{i.qty}</span>
                    <button onClick={() => setQty(i.key, i.qty + 1)} className="w-8 h-8 rounded-md bg-surface-2 grid place-items-center"><Plus className="w-3 h-3" /></button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-mono font-bold text-brand">{money(i.price * i.qty)}</p>
                  <button onClick={() => remove(i.key)} className="mt-2 text-muted-foreground hover:text-brand"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
            <UpsellBanner />
          </div>
          <aside className="card-surface p-6 h-fit sticky top-24">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Summary</p>
            <div className="flex justify-between mt-4 text-sm"><span>Subtotal</span><span className="text-mono">{money(subtotal)}</span></div>
            <div className="h-px bg-border my-4" />
            <div className="flex justify-between items-baseline"><span className="text-muted-foreground">Total</span><span className="text-mono text-2xl font-bold text-brand">{money(subtotal)}</span></div>
            <button onClick={openWhatsApp} className="mt-6 w-full btn-primary py-3.5 rounded-md font-semibold">Order via WhatsApp</button>
          </aside>
        </div>
      )}
    </div>
  );
}
