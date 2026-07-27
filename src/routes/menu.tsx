import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState, useEffect } from "react";
import { z } from "zod";
import { Search } from "lucide-react";
import { menuService } from "@/services/menuService";
import { CATEGORIES } from "@/data/menu.mock";
import { ItemCard } from "@/components/menu/ItemCard";
import { ItemSkeleton } from "@/components/ui/ItemSkeleton";

const search = z.object({ cat: z.string().optional(), q: z.string().optional() }).catch({});

export const Route = createFileRoute("/menu")({
  validateSearch: search,
  loader: ({ context: { queryClient } }: any) => queryClient.ensureQueryData({ queryKey: ["items"], queryFn: () => menuService.getItems() }),
  component: MenuPage,
});

function MenuPage() {
  const { cat, q } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const [term, setTerm] = useState(q ?? "");
  const [activeCategory, setActiveCategory] = useState<string>("");

  const items = useQuery({ queryKey: ["items"], queryFn: () => menuService.getItems(), throwOnError: false });

  const filtered = useMemo(() => {
    // Clone the array to avoid mutating React Query's frozen cache
    let out = [...(items.data ?? [])];
    const query = (q ?? term).toLowerCase().trim();
    if (query) {
      out = out.filter((i) => (i.name || "").toLowerCase().includes(query) || (i.description || "").toLowerCase().includes(query));
    }

    // Sort according to CATEGORIES order
    const catOrder = CATEGORIES.map((c) => c.id.toLowerCase());
    out.sort((a, b) => {
      const idxA = catOrder.indexOf((a.category || "").toLowerCase());
      const idxB = catOrder.indexOf((b.category || "").toLowerCase());
      // If category not found in CATEGORIES, put it at the end
      const posA = idxA === -1 ? 999 : idxA;
      const posB = idxB === -1 ? 999 : idxB;
      return posA - posB;
    });

    return out;
  }, [items.data, q, term]);

  const groupedItems = useMemo(() => {
    const groups: { categoryId: string; label: string; items: typeof filtered }[] = [];
    const catOrder = CATEGORIES.map((c) => c.id.toLowerCase());
    
    CATEGORIES.forEach(c => {
      const catItems = filtered.filter(i => (i.category || "").toLowerCase() === c.id.toLowerCase());
      if (catItems.length > 0) {
        groups.push({ categoryId: c.id, label: c.label, items: catItems });
      }
    });

    const otherItems = filtered.filter(i => !catOrder.includes((i.category || "").toLowerCase()));
    if (otherItems.length > 0) {
      groups.push({ categoryId: "other", label: "Other", items: otherItems });
    }

    return groups;
  }, [filtered]);

  const displayedGroups = useMemo(() => {
    if (cat) {
      return groupedItems.filter(g => g.categoryId.toLowerCase() === cat.toLowerCase());
    }
    return groupedItems;
  }, [groupedItems, cat]);

  useEffect(() => {
    if (displayedGroups.length > 0 && !activeCategory) {
      setActiveCategory(displayedGroups[0].categoryId);
    }
  }, [displayedGroups, activeCategory]);

  useEffect(() => {
    // Only track scroll if we are showing all categories
    if (cat) return;
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;
      let newActiveCategory = groupedItems[0]?.categoryId || "";
      
      for (const group of groupedItems) {
        const element = document.getElementById(`category-${group.categoryId}`);
        if (element) {
          if (element.offsetTop <= scrollPosition) {
            newActiveCategory = group.categoryId;
          }
        }
      }
      
      if (newActiveCategory !== activeCategory && newActiveCategory !== "") {
        setActiveCategory(newActiveCategory);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [groupedItems, activeCategory, cat]);

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    const element = document.getElementById(`category-${id}`);
    if (element) {
      const yOffset = -140;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleCategoryClick = (id: string) => {
    if (cat) {
      navigate({ search: (p: any) => ({ ...p, cat: id }), replace: true });
    } else {
      scrollToCategory(id);
    }
  };

  // We no longer need the timeout effect for 'cat' scrolling since we filter it out now!

  return (
    <div className="bg-background min-h-screen pt-20">
      
      {/* Sticky Top Navbar */}
      <div className="sticky top-[72px] z-40 bg-surface border-b border-border shadow-sm py-3">
        <div className="mx-auto max-w-7xl px-4 flex items-center gap-3 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map((c) => {
            const isActive = cat ? cat.toLowerCase() === c.id.toLowerCase() : activeCategory === c.id;
            return (
              <button
                key={c.id}
                onClick={() => handleCategoryClick(c.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-md text-sm font-bold transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-surface-2 text-foreground hover:bg-surface-2/80"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-8 pb-20">
        
        {/* Search Bar */}
        <div className="relative w-full max-w-md mb-8">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={term}
            onChange={(e) => { 
              setTerm(e.target.value); 
              navigate({ search: (p: any) => ({ ...p, q: e.target.value || undefined }), replace: true }); 
            }}
            placeholder="Search dishes…"
            className="w-full bg-surface border border-border rounded-md pl-9 pr-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>

        {/* Main Content Area (Items) */}
        <main>
          {items.isError ? (
            <div key="error-state" className="py-24 text-center bg-surface rounded-lg border border-border mt-4">
              <h2 className="text-xl font-bold text-red-500 mb-2">Could not load menu</h2>
              <p className="text-muted-foreground mb-4 text-sm">{String(items.error)}</p>
              <button onClick={() => items.refetch()} className="btn-primary px-5 py-2 rounded-md text-sm">Try again</button>
            </div>
          ) : items.isLoading ? (
            <div key="loading-state" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
               {Array.from({ length: 12 }).map((_, i) => <ItemSkeleton key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div key="empty-state" className="py-24 text-center text-muted-foreground bg-surface rounded-lg border border-border mt-4">
              <p>No dishes match your search.</p>
            </div>
          ) : (
            <div key="content-state" className="flex flex-col gap-12">
              {displayedGroups.map(group => (
                <div key={group.categoryId} id={`category-${group.categoryId}`} className="flex flex-col gap-6">
                  <h2 className="text-3xl font-bold font-sans uppercase tracking-tight relative pb-2 inline-block self-start">
                    {group.label}
                    <span className="absolute bottom-0 left-0 w-12 h-1 bg-primary rounded-full"></span>
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {group.items.map(i => <ItemCard key={i.id} item={i} />)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

      </div>
    </div>
  );
}
