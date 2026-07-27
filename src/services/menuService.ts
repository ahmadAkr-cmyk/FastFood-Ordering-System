
import { supabase, type SupabaseMenuItem, type SupabaseReview } from "@/lib/supabase";
import type { MenuItem, Review } from "@/data/menu.mock";

const mapItem = (item: SupabaseMenuItem): MenuItem => {
  const variants = item.variants?.map((v, index) => ({
    id: item.id ? `${item.id}-${index}` : `${v.label}-${index}`,
    label: v.label,
    price: v.isDealActive && v.discountedPrice != null ? v.discountedPrice : v.originalPrice,
    originalPrice: v.isDealActive && v.discountedPrice != null ? v.originalPrice : undefined,
    isAvailable: v.isAvailable ?? true,
  })) || [];

  return {
    ...item,
    id: item.id,
    category: item.category as any,
    image: item.image_url || "",
    description: item.description || "",
    variants,
    isAvailable: variants.length > 0 ? variants.some((v) => v.isAvailable) : true,
  };
};

const mapReview = (r: SupabaseReview): Review => ({
  id: r.id,
  itemId: r.menu_item_id,
  user: r.customer_name,
  rating: r.rating,
  text: r.comment || "",
  createdAt: r.created_at,
});

export const menuService = {
  async getCategories(): Promise<string[]> {
    return ["Pizza", "Burger", "Shawarma", "Fries", "Cold Drink", "Deal", "Midnight Deal", "Steak"];
  },
  async getItems(category?: string): Promise<MenuItem[]> {
    let query = supabase.from("menu_items").select("*");
    if (category) {
      query = query.eq("category", category);
    }
    const { data, error } = await query;
    if (error) throw error;
    return (data || []).map(mapItem);
  },
  async getItem(id: string): Promise<MenuItem | undefined> {
    const { data, error } = await supabase
      .from("menu_items")
      .select("*")
      .eq("id", id)
      .single();
    if (error) throw error;
    return data ? mapItem(data) : undefined;
  },
  async getFeatured(): Promise<MenuItem[]> {
    const data = await this.getItems();
    const signatureNames = [
      "Crispy Zinger Burger",
      "Arabian Shawarma Platter",
      "Pepperoni Feast Pizza",
      "Beef Deluxe Burger",
    ];
    const ordered: MenuItem[] = [];
    for (const name of signatureNames) {
      const found = data.find((i) => i.name === name);
      if (found) ordered.push(found);
    }
    return ordered;
  },
  async getDeals(): Promise<MenuItem[]> {
    return this.getItems("Deal");
  },
  async getMidnight(): Promise<MenuItem[]> {
    return this.getItems("Midnight Deal");
  },
  async getReviews(itemId: string): Promise<Review[]> {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("menu_item_id", itemId)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data || []).map(mapReview);
  },
  async addReview(r: Omit<Review, "id" | "createdAt">): Promise<Review> {
    const { data, error } = await supabase
      .from("reviews")
      .insert({
        menu_item_id: r.itemId,
        customer_name: r.user,
        rating: r.rating,
        comment: r.text,
      })
      .select()
      .single();
    if (error) throw error;
    return mapReview(data);
  }
};
