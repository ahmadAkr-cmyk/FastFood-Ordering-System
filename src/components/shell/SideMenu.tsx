import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation } from "@tanstack/react-router";
import { X, LayoutDashboard } from "lucide-react";
import { useUiStore } from "@/store/uiStore";


const LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/menu", label: "Deals", search: { cat: "Deal" } },
  { to: "/menu", label: "Midnight Deals", search: { cat: "Midnight Deal" } },
  { to: "/", label: "About Us", hash: "about-us" },
] as const;

export function SideMenu() {
  const open = useUiStore((s) => s.menuOpen);
  const setMenu = useUiStore((s) => s.setMenu);

  const location = useLocation();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setMenu(false)}
          />
          <motion.aside
            className="fixed top-0 left-0 bottom-0 z-50 w-[280px] bg-background border-r border-border flex flex-col shadow-2xl"
            initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="flex justify-between items-center p-4 border-b border-[#03122A] bg-[#03122A]">
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-white">Crucheeze</span>
              </div>
              <button 
                onClick={() => setMenu(false)} 
                className="w-8 h-8 grid place-items-center rounded-md hover:bg-white/10 transition-colors text-white/70 hover:text-white" 
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <nav className="flex flex-col p-4 gap-3 overflow-y-auto">
              {LINKS.map((l) => {
                const isHashLink = "hash" in l && l.hash === "about-us";

                return (
                  <Link
                    key={l.label}
                    to={l.to}
                    search={"search" in l ? (l as { search: Record<string, string> }).search : undefined}
                    hash={"hash" in l ? (l as { hash: string }).hash : undefined}
                    onClick={(e) => {
                      setMenu(false);
                      if (isHashLink) {
                        const el = document.getElementById("about-us");
                        if (el) {
                          e.preventDefault();
                          const y = el.getBoundingClientRect().top + window.scrollY - 100;
                          window.scrollTo({ top: y, behavior: 'smooth' });
                          window.history.pushState(null, "", "/#about-us");
                        }
                      }
                    }}
                    activeProps={{ className: "" }}
                    inactiveProps={{ className: "" }}
                    className="block px-5 py-4 rounded-md text-xl font-bold transition-all text-foreground/80 hover:bg-blue-600 hover:text-white active:bg-blue-600 active:text-white active:scale-[0.98]"
                  >
                    {l.label}
                  </Link>
                );
              })}
            </nav>
            

          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
