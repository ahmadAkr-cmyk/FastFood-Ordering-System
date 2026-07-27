import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowRight, Flame, MoonStar, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { HeroCanvas } from "@/components/hero/HeroCanvas";
import { ItemCard } from "@/components/menu/ItemCard";
import { ItemSkeleton } from "@/components/ui/ItemSkeleton";
import { BackgroundImagePreloader } from "@/components/ui/ImagePreloader";
import { menuService } from "@/services/menuService";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const featured = useQuery({ queryKey: ["featured"], queryFn: () => menuService.getFeatured(), throwOnError: false });
  const deals = useQuery({ queryKey: ["deals"], queryFn: () => menuService.getDeals(), throwOnError: false });
  const midnight = useQuery({ queryKey: ["midnight"], queryFn: () => menuService.getMidnight(), throwOnError: false });

  useEffect(() => {
    if (window.location.hash === "#about-us") {
      // Allow a tiny delay for rendering
      setTimeout(() => {
        const el = document.getElementById("about-us");
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  return (
    <>
      <BackgroundImagePreloader />
      {/* HERO */}
      {/* Background color requested by user -> HEX: #03122A */}
      <section id="hero-section" style={{ backgroundColor: '#03122A' }} className="relative min-h-[90svh] pt-20 overflow-hidden flex flex-col justify-center text-white">
        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 pt-10 md:pt-16 pb-16 grid md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1 relative z-20">
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-xs uppercase tracking-[0.3em] text-brand mb-4 flex items-center gap-2"
            >
              <Flame className="w-3.5 h-3.5" /> Fire-forward fast food
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[0.95] tracking-tight text-white"
            >
              Cooked with<br /><span className="text-brand">intent.</span><br />
              <span className="italic font-medium">Delivered hot.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="mt-6 text-lg text-white/80 max-w-md"
            >
              Wood-fired pizzas, smash burgers, hand-carved shawarmas and midnight-only deals — all under one glow.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link to="/menu" className="btn-primary px-7 py-3.5 rounded-md font-semibold text-sm inline-flex items-center gap-2">
                Order now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/menu" search={{ cat: "Deal" }} className="px-7 py-3.5 rounded-md border border-white/20 hover:border-brand/60 hover:bg-white/5 font-medium text-sm inline-flex items-center gap-2 text-white">
                See tonight's deals
              </Link>
            </motion.div>
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[["11–4","open daily"],["30m","avg delivery"],["4.8★","3.2k reviews"]].map(([a,b]) => (
                <div key={a} className="border-l border-white/20 pl-3">
                  <p className="text-mono text-xl font-bold text-white">{a}</p>
                  <p className="text-[10px] uppercase tracking-widest text-white/60">{b}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 md:order-2 relative z-10 flex justify-center">
            {/* By making the container physically larger (130-150% width), the uncropped 16:9 frame naturally renders much bigger without needing internal zooming */}
            <div className="w-[125%] sm:w-[130%] md:w-[150%] lg:w-[160%] max-w-none aspect-video relative flex-shrink-0">
              <HeroCanvas />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <Section
        eyebrow={<><Sparkles className="w-3.5 h-3.5" /> Featured</>}
        title="Signature bites"
        subtitle="The classics we're known for. Fired, glazed, plated for you."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.isLoading
            ? Array.from({ length: 4 }).map((_, i) => <ItemSkeleton key={i} />)
            : featured.data?.map((i, idx) => <ItemCard key={i.id} item={i} priority={idx < 4} />)}
        </div>
      </Section>

      {/* DEALS */}
      <Section
        eyebrow={<><Flame className="w-3.5 h-3.5 text-brand" /> Live deals</>}
        title="Deals to feed the room"
        subtitle="Bundle up, save more."
        cta={<Link to="/menu" search={{ cat: "deals" }} className="text-sm text-brand hover:underline inline-flex items-center gap-1">All deals <ArrowRight className="w-3.5 h-3.5" /></Link>}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {deals.isLoading
            ? Array.from({ length: 3 }).map((_, i) => <ItemSkeleton key={i} />)
            : deals.data?.map((i) => <ItemCard key={i.id} item={i} />)}
        </div>
      </Section>

      {/* MIDNIGHT */}
      <Section
        eyebrow={<><MoonStar className="w-3.5 h-3.5 text-gold" /> After hours</>}
        title="Midnight deals"
        subtitle="Only when the city sleeps. 11 PM – 4 AM."
        dark
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {midnight.isLoading
              ? Array.from({ length: 2 }).map((_, i) => <ItemSkeleton key={i} />)
              : midnight.data?.map((i) => <ItemCard key={i.id} item={i} />)}
          </div>
        </div>
      </Section>

      {/* ABOUT US */}
      <section id="about-us" className="py-10 md:py-14" style={{ backgroundColor: '#E4F0FB' }}>
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6" style={{ color: '#2E3A8C' }}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-8" style={{ color: '#0F11A5' }}>
                Spreading Happiness in Our Area, One Bite at a Time
              </h2>
              <p className="text-sm md:text-base leading-relaxed">
                Who would've thought our humble beginnings would turn into one of the most loved hangout spots?
              </p>
              <p className="text-sm md:text-base leading-relaxed">
                We've been serving our area for quite some time now. It all started with a passion for bringing real, mouth-watering flavors—from wood-fired pizzas to smash burgers—to the neighborhood.
              </p>
              <p className="text-sm md:text-base leading-relaxed">
                The love and support from our community have been overwhelming. Weekends are our absolute favorite; families and friends gather here, sharing laughs, creating memories, and hanging out with us. Thank you for making us part of your celebrations!
              </p>
              
              <div className="pt-4 font-bold" style={{ color: '#0F11A5' }}>
                <p>Warmly,</p>
                <p className="mt-1">The Crucheeze Family</p>
              </div>
            </div>
            
            <div className="flex justify-center items-center">
              <img 
                src="/about-character.png" 
                alt="Character holding pizza and burger" 
                className="w-full max-w-[320px] md:max-w-[450px] lg:max-w-[550px] object-contain drop-shadow-2xl" 
                onError={(e) => {
                  // Fallback if user hasn't saved the image yet
                  (e.target as HTMLImageElement).src = 'https://placehold.co/400x500/EAF3FF/0A1B66.png?text=Please+save\\nsticker+as\\nabout-character.png';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* FULL MENU CTA */}
      <section className="py-20 bg-white border-t border-border">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 text-primary">Craving something else?</h2>
          <p className="mb-6 text-lg font-medium text-primary">We have a massive menu full of wood-fired pizzas, smash burgers, wraps, and more.</p>
          <Link to="/menu" className="bg-primary text-primary-foreground px-8 py-3.5 rounded-md text-lg font-bold inline-flex items-center gap-2 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
            Explore Full Menu <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}

function Section({
  eyebrow, title, subtitle, children, cta, dark,
}: {
  eyebrow: React.ReactNode; title: string; subtitle?: string;
  children: React.ReactNode; cta?: React.ReactNode; dark?: boolean;
}) {
  return (
    <section className={`py-10 md:py-12 ${dark ? "bg-surface/40" : ""}`}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground flex items-center gap-2 mb-3">{eyebrow}</p>
            <h2 className="text-display text-4xl md:text-5xl font-black tracking-tight">{title}</h2>
            {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
          </div>
          {cta}
        </div>
        {children}
      </div>
    </section>
  );
}
