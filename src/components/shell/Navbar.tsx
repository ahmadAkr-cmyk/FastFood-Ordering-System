import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag, LayoutDashboard } from "lucide-react";
import { useEffect, useState } from "react";
import { useUiStore } from "@/store/uiStore";
import { useCartStore, cartSelectors } from "@/store/cartStore";


export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const setMenu = useUiStore((s) => s.setMenu);
  const setCart = useUiStore((s) => s.setCart);
  const count = useCartStore(cartSelectors.count);


  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-40 transition-all duration-300 border-b border-white/10"
      style={{ backgroundColor: '#03122A' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-display text-2xl font-black tracking-widest text-white uppercase" style={{ fontFamily: 'Oswald, sans-serif' }}>CRUCHEEZE</span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">

          <button
            onClick={() => setCart(true)}
            aria-label="Open cart"
            className="relative w-10 h-10 grid place-items-center rounded-md hover:bg-white/10 transition text-white"
          >
            <ShoppingBag className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full btn-primary text-[10px] font-bold grid place-items-center text-mono">
                {count}
              </span>
            )}
          </button>
          <button
            onClick={() => setMenu(true)}
            aria-label="Open menu"
            className="w-10 h-10 grid place-items-center rounded-md hover:bg-white/10 transition text-white"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
