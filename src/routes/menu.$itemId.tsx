import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Minus, Plus, ShoppingBag, Star } from "lucide-react";
import { menuService } from "@/services/menuService";
import { useCartStore } from "@/store/cartStore";
import { useUiStore } from "@/store/uiStore";
import { money } from "@/lib/format";
import { toast } from "sonner";

export const Route = createFileRoute("/menu/$itemId")({
  component: ItemDetail,
});

function ItemDetail() {
  const { itemId } = Route.useParams();
  const item = useQuery({ queryKey: ["item", itemId], queryFn: () => menuService.getItem(itemId) });
  const reviews = useQuery({ queryKey: ["reviews", itemId], queryFn: () => menuService.getReviews(itemId) });

  const [variantId, setVariantId] = useState<string>();
  const [qty, setQty] = useState(1);
  const add = useCartStore((s) => s.add);
  const setCart = useUiStore((s) => s.setCart);

  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [customerName, setCustomerName] = useState("");

  if (item.isLoading) return <div className="pt-32 mx-auto max-w-6xl px-6"><div className="h-96 card-surface animate-pulse" /></div>;
  if (!item.data) return <div className="pt-32 text-center">Not found</div>;

  const it = item.data;
  const variant = it.variants.find((v) => v.id === variantId) ?? it.variants[0];

  const onAdd = () => {
    add(it, variant, qty);
    toast.success(`Added ${qty}× ${it.name}`);
    setCart(true);
  };

  const submitReview = async () => {
    if (!customerName.trim() || !text.trim()) return;
    await menuService.addReview({ itemId: it.id, user: customerName, rating, text });
    setText(""); setRating(5); setCustomerName("");
    toast.success("Review posted");
    reviews.refetch();
  };

  return (
    <div className="pt-28 pb-20 mx-auto max-w-6xl px-6">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="relative rounded-xl overflow-hidden card-surface aspect-square">
          <img src={optimizeImage(it.image, 800)} alt={it.name} loading="eager" decoding="async" fetchpriority="high" className="w-full h-full object-cover" />
          <div className="absolute top-4 left-4 flex gap-2">
            {it.isDeal && <span className="text-xs font-bold uppercase px-3 py-1 rounded-md bg-primary text-primary-foreground">🔥 Deal</span>}
            {it.isMidnight && <span className="text-xs font-bold uppercase px-3 py-1 rounded-md bg-gold/90 text-background">🌙 Midnight</span>}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-brand">{it.category}</p>
          <h1 className="text-display text-4xl md:text-5xl font-black mt-2">{it.name}</h1>
          {it.rating && (
            <div className="mt-3 flex items-center gap-2 text-sm text-mono">
              <Star className="w-4 h-4 fill-gold text-gold" /> {it.rating.toFixed(1)}
              <span className="text-muted-foreground">({it.reviewsCount} reviews)</span>
            </div>
          )}
          <p className="mt-5 text-muted-foreground leading-relaxed">{it.description}</p>

          <div className="mt-8">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Choose size</p>
            <div className="flex flex-wrap gap-2">
              {it.variants.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setVariantId(v.id)}
                  className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                    variant.id === v.id ? "bg-primary text-primary-foreground border-primary primary-glow" : "bg-surface border-border hover:border-brand/50"
                  }`}
                >{v.label} · <span className="text-mono">{money(v.price)}</span></button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-6">
            <div className="flex items-center gap-3 card-surface p-1.5">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-9 h-9 grid place-items-center rounded-md hover:bg-surface-2"><Minus className="w-4 h-4" /></button>
              <span className="w-6 text-center text-mono font-bold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="w-9 h-9 grid place-items-center rounded-md hover:bg-surface-2"><Plus className="w-4 h-4" /></button>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Total</p>
              <p className="text-mono text-2xl font-bold text-brand">{money(variant.price * qty)}</p>
            </div>
          </div>

          <button
            disabled={!it.isAvailable}
            onClick={onAdd}
            className="mt-8 w-full btn-primary py-4 rounded-md font-semibold inline-flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            {it.isAvailable ? "Add to cart" : "Currently unavailable"}
          </button>
        </div>
      </div>

      <div className="mt-24">
        <h2 className="text-display text-3xl font-black mb-6">Reviews</h2>
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {(reviews.data ?? []).map((r) => (
            <div key={r.id} className="card-surface p-5">
              <div className="text-brand">{"★".repeat(r.rating)}<span className="text-muted-foreground">{"★".repeat(5 - r.rating)}</span></div>
              <p className="text-sm mt-2">{r.text}</p>
              <p className="text-mono text-xs text-muted-foreground mt-3">— {r.user} · {r.createdAt}</p>
            </div>
          ))}
          {(!reviews.data || reviews.data.length === 0) && <p className="text-muted-foreground text-sm col-span-full">Be the first to review.</p>}
        </div>

        <div className="card-surface p-6 max-w-2xl">
          <h3 className="text-display text-xl font-bold">Leave a review</h3>
          <div className="flex gap-1 mt-3">
            {[1,2,3,4,5].map((n) => (
              <button key={n} onClick={() => setRating(n)} aria-label={`${n} stars`}>
                <Star className={`w-6 h-6 ${n <= rating ? "fill-gold text-gold" : "text-muted-foreground"}`} />
              </button>
            ))}
          </div>
          <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Your Name" className="mt-3 w-full bg-surface-2 border border-border rounded-md p-3 text-sm outline-none focus:border-brand" />
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} placeholder="Share your thoughts…" className="mt-3 w-full bg-surface-2 border border-border rounded-md p-3 text-sm outline-none focus:border-brand" />
          <button onClick={submitReview} disabled={!text.trim() || !customerName.trim()} className="mt-3 btn-primary px-5 py-2.5 rounded-md text-sm font-semibold">Submit</button>
        </div>
      </div>
    </div>
  );
}
