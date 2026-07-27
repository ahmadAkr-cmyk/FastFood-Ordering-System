import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X, Mic } from "lucide-react";
import { useUiStore } from "@/store/uiStore";
import { useCartStore, cartSelectors } from "@/store/cartStore";
import { UpsellBanner } from "@/components/cart/UpsellBanner";
import { money } from "@/lib/format";
import { optimizeImage } from "@/lib/utils";

export function CartDrawer() {
  const open = useUiStore((s) => s.cartOpen);
  const setCart = useUiStore((s) => s.setCart);
  const setVoice = useUiStore((s) => s.setVoice);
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
    setCart(false);
    const url = `https://wa.me/${whatsappNumber}?text=${buildWhatsAppMessage()}`;
    window.open(url, "_blank");
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setCart(false)}
          />
          <motion.aside
            className="fixed top-0 right-0 bottom-0 z-50 w-[85%] sm:w-[420px] max-w-[360px] sm:max-w-none bg-background border-l border-border flex flex-col shadow-2xl"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Modern Header */}
            <div className="flex justify-between items-center p-5 border-b border-[#03122A] bg-[#03122A]">
              <div>
                <p className="text-[10px] text-white/60 uppercase tracking-widest font-semibold mb-0.5">Your Order</p>
                <h3 className="text-2xl font-bold tracking-tight text-white">Cart</h3>
              </div>
              <button 
                onClick={() => setCart(false)} 
                className="w-9 h-9 grid place-items-center rounded-full hover:bg-white/15 transition-colors text-white/80 hover:text-white" 
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-surface/30">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-20 h-20 bg-surface rounded-full grid place-items-center mb-6 shadow-sm">
                    <ShoppingBag className="w-10 h-10 text-muted-foreground/60" />
                  </div>
                  <p className="text-xl font-bold text-foreground">Your cart is empty</p>
                  <p className="text-sm text-muted-foreground mt-2 max-w-[250px]">Looks like you haven't added anything delicious yet.</p>
                </div>
              ) : (
                items.map((i) => (
                  <div key={i.key} className="flex gap-4 bg-background rounded-xl p-3 shadow-sm border border-border/60 hover:shadow-md transition-shadow relative group">
                    <img src={optimizeImage(i.image, 200)} alt={i.name} className="w-20 h-20 rounded-lg object-cover shadow-sm" />
                    <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                      <div>
                        <p className="font-bold text-base truncate pr-6">{i.name}</p>
                        <p className="text-xs font-medium text-muted-foreground">{i.variantLabel}</p>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1 bg-surface rounded-lg p-0.5 border border-border">
                          <button onClick={() => setQty(i.key, i.qty - 1)} className="w-7 h-7 rounded-md grid place-items-center hover:bg-surface-2 transition-colors" aria-label="Decrease"><Minus className="w-3.5 h-3.5" /></button>
                          <span className="text-sm font-bold w-6 text-center">{i.qty}</span>
                          <button onClick={() => setQty(i.key, i.qty + 1)} className="w-7 h-7 rounded-md grid place-items-center hover:bg-surface-2 transition-colors" aria-label="Increase"><Plus className="w-3.5 h-3.5" /></button>
                        </div>
                        <span className="text-lg font-bold text-brand">{money(i.price * i.qty)}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => remove(i.key)} 
                      className="absolute top-3 right-3 text-muted-foreground/50 hover:text-red-500 transition-colors bg-background rounded-full p-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100" 
                      aria-label="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}

              {items.length > 0 && <UpsellBanner />}
            </div>

            {items.length > 0 && (
              <div className="border-t border-border p-5 space-y-4 bg-background shadow-[0_-10px_20px_-15px_rgba(0,0,0,0.1)]">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-muted-foreground font-medium">Subtotal</span>
                  <span className="text-3xl font-black">{money(subtotal)}</span>
                </div>
                
                <button 
                  onClick={openWhatsApp} 
                  className="w-full bg-[#03122A] text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-xl hover:bg-[#041a3a] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Order via WhatsApp
                </button>
                
                <button 
                  onClick={() => { setVoice(true); setCart(false); }} 
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-border text-sm font-bold hover:bg-surface hover:border-brand/30 transition-all text-foreground/80"
                >
                  <Mic className="w-4 h-4 text-brand" /> Use Voice to Order
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
