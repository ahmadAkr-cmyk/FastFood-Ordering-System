import { AnimatePresence, motion } from "framer-motion";
import { X, Check, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useUiStore } from "@/store/uiStore";
import { useCartStore, cartSelectors } from "@/store/cartStore";
import { menuService } from "@/services/menuService";
import { money } from "@/lib/format";
import { toast } from "sonner";

type Suggestion = { itemId: string; variantId: string; name: string; label: string; price: number };

export function VoiceAgent() {
  const open = useUiStore((s) => s.voiceOpen);
  const setVoice = useUiStore((s) => s.setVoice);
  const items = useCartStore((s) => s.items);
  const hasBev = useCartStore(cartSelectors.hasBeverage);
  const add = useCartStore((s) => s.add);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const [message, setMessage] = useState("");

  const speak = (text: string) => {
    setMessage(text);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.05; u.pitch = 1;
      u.onstart = () => setIsSpeaking(true);
      u.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(u);
    }
  };

  useEffect(() => {
    if (!open) {
      window.speechSynthesis?.cancel();
      return;
    }
    setSuggestion(null);
    setMessage("");
    
    const summary = items.length === 0
      ? "Your cart is currently empty."
      : `You have ${items.reduce((a, b) => a + b.qty, 0)} items, totalling ${money(items.reduce((a, b) => a + b.price * b.qty, 0))}.`;
    
    speak(`Hi, this is Crucheeze. ${summary}`);
    
    if (items.length > 0 && !hasBev) {
      menuService.getItems("Cold Drink").then((drinks) => {
        if (drinks && drinks.length > 0) {
          const drink = drinks[Math.floor(Math.random() * drinks.length)];
          const variant = drink.variants?.find((v: any) => v.isAvailable) ?? drink.variants?.[0];
          if (drink && variant) {
            const price = variant.price;
            setTimeout(() => {
              const text = `I notice you don't have a drink. Would you like a ${drink.name} ${variant.label} for Rs. ${price}?`;
              speak(text);
              setSuggestion({ itemId: drink.id, variantId: variant.id, name: drink.name, label: variant.label, price });
            }, 3000);
          }
        }
      }).catch(() => {
        setTimeout(() => speak("I notice you don't have a drink. Would you like a cold drink?"), 3000);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const confirmAdd = async () => {
    if (!suggestion) return;
    const it = await menuService.getItem(suggestion.itemId);
    if (!it) return;
    const v = it.variants.find((x) => x.id === suggestion.variantId)!;
    add(it, v);
    toast.success(`Added ${it.name}`);
    speak("Added successfully. You can close this window now.");
    setSuggestion(null);
  };

  const closeAgent = () => {
    setVoice(false);
    window.speechSynthesis?.cancel();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm" onClick={closeAgent} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-[55] grid place-items-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-md bg-surface/90 backdrop-blur-3xl border border-border/50 rounded-[2rem] p-8 shadow-2xl relative overflow-hidden text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-brand/10 to-transparent pointer-events-none" />
              
              <button onClick={closeAgent} className="absolute top-6 right-6 w-10 h-10 grid place-items-center rounded-full bg-surface-2 hover:bg-surface-3 transition-colors z-50 pointer-events-auto touch-manipulation cursor-pointer"><X className="w-5 h-5 text-muted-foreground" /></button>
              
              <div className="relative z-10 mb-8 mt-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand/80 mb-2">Order Assistant</p>
                <h3 className="text-2xl font-display font-semibold text-foreground">Reviewing your order...</h3>
              </div>

              <div className="my-10 grid place-items-center relative z-10">
                <AnimatePresence>
                  {isSpeaking && (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: [1, 1.8, 1], opacity: [0.1, 0.3, 0.1] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                      className="absolute w-32 h-32 rounded-full bg-brand blur-xl"
                    />
                  )}
                </AnimatePresence>
                
                <div className={`relative z-10 w-24 h-24 rounded-full grid place-items-center transition-all duration-500 shadow-2xl ${
                  isSpeaking 
                    ? "bg-brand text-white scale-110 shadow-brand/40" 
                    : "bg-surface border-2 border-border text-brand"
                }`}>
                  <motion.div animate={isSpeaking ? { scale: [1, 1.2, 1] } : {}} transition={{ repeat: Infinity, duration: 1 }}>
                    <Volume2 className="w-10 h-10" />
                  </motion.div>
                </div>
              </div>

              <div className="mt-8 mb-4 min-h-[3rem] relative z-10">
                <p className="text-sm font-medium text-foreground italic px-4">
                  "{message}"
                </p>
              </div>

              {suggestion && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 p-5 rounded-2xl bg-surface-2 border border-brand/20 relative z-10 text-left">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-brand mb-1">Suggested Add-on</p>
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-foreground">{suggestion.name}</p>
                      <p className="text-muted-foreground text-xs">{suggestion.label}</p>
                    </div>
                    <p className="text-mono font-medium text-brand">{money(suggestion.price)}</p>
                  </div>
                  <button onClick={confirmAdd} className="mt-4 w-full bg-brand hover:bg-brand/90 text-white py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors">
                    <Check className="w-4 h-4" /> Add to Cart
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
