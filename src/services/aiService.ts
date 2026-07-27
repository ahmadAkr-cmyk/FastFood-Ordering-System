import { supabase } from "@/lib/supabase";
import { menuService } from "@/services/menuService";
import { MENU_ITEMS } from "@/data/menu.mock";

export type ChatReply = { 
  text: string; 
  items?: { id: string; name: string; price: number }[];
  action?: string;
  menuItemId?: string;
};

async function getSmartFallback(message: string): Promise<ChatReply> {
  const q = message.toLowerCase().trim();
  
  let allItems = [];
  try {
    allItems = await menuService.getItems();
  } catch {
    allItems = MENU_ITEMS;
  }
  if (!allItems || allItems.length === 0) allItems = MENU_ITEMS;

  // Check for deals
  if (q.includes("deal") || q.includes("offer") || q.includes("discount") || q.includes("sasta")) {
    const deals = allItems.filter((i) => i.isDeal || i.category?.toLowerCase().includes("deal"));
    const items = deals.slice(0, 3).map((d) => ({
      id: d.id,
      name: d.name,
      price: d.variants?.[0]?.price || 0,
    }));
    return {
      text: "Yeh rahi hamari sab se best aur hottest deals! Aap neeche click karke inhein order kar sakte hain:",
      items,
    };
  }

  // Check for pizza
  if (q.includes("pizza")) {
    const pizzas = allItems.filter((i) => i.category?.toLowerCase().includes("pizza") || i.name.toLowerCase().includes("pizza"));
    const items = pizzas.slice(0, 3).map((d) => ({
      id: d.id,
      name: d.name,
      price: d.variants?.[0]?.price || 0,
    }));
    return {
      text: "Hamare paas freshly baked wood-fired pizzas hain! Yeh hain top choices:",
      items,
    };
  }

  // Check for burger / zinger
  if (q.includes("burger") || q.includes("zinger")) {
    const burgers = allItems.filter((i) => i.category?.toLowerCase().includes("burger") || i.name.toLowerCase().includes("burger") || i.name.toLowerCase().includes("zinger"));
    const items = burgers.slice(0, 3).map((d) => ({
      id: d.id,
      name: d.name,
      price: d.variants?.[0]?.price || 0,
    }));
    return {
      text: "Crucheeze ke super crispy Zinger aur Smash Burgers try karein:",
      items,
    };
  }

  // Check for shawarma
  if (q.includes("shawarma")) {
    const shawarmas = allItems.filter((i) => i.category?.toLowerCase().includes("shawarma") || i.name.toLowerCase().includes("shawarma"));
    const items = shawarmas.slice(0, 3).map((d) => ({
      id: d.id,
      name: d.name,
      price: d.variants?.[0]?.price || 0,
    }));
    return {
      text: "Hamare authentic Arabian aur Turkish Shawarmas:",
      items,
    };
  }

  // Check for drinks
  if (q.includes("drink") || q.includes("coke") || q.includes("sprite") || q.includes("beverage")) {
    const drinks = allItems.filter((i) => i.category?.toLowerCase().includes("drink") || i.name.toLowerCase().includes("coke") || i.name.toLowerCase().includes("sprite"));
    const items = drinks.slice(0, 3).map((d) => ({
      id: d.id,
      name: d.name,
      price: d.variants?.[0]?.price || 0,
    }));
    return {
      text: "Chilled cold drinks available hain:",
      items,
    };
  }

  // Check for timing / location
  if (q.includes("time") || q.includes("open") || q.includes("timing") || q.includes("kilo") || q.includes("kahan")) {
    return {
      text: "Crucheeze daily 11:00 AM se 4:00 AM tak open rehta hai. Midnight Deals raat 11 PM ke baad active hoti hain!",
    };
  }

  // General search for matching item name
  const matched = allItems.filter((i) => 
    i.name.toLowerCase().includes(q) || 
    (i.description && i.description.toLowerCase().includes(q))
  );

  if (matched.length > 0) {
    const items = matched.slice(0, 3).map((d) => ({
      id: d.id,
      name: d.name,
      price: d.variants?.[0]?.price || 0,
    }));
    return {
      text: `Aap ke poochne par mujhe yeh items mile hain:`,
      items,
    };
  }

  return {
    text: "Main Crucheeze AI Assistant hoon! Aap mujh se menu, deals, pizzas, burgers, ya timing ke baray mein pooch sakte hain. Kya dekhna chahenge?",
  };
}

export const aiService = {
  async chat(message: string, conversationHistory: any[] = [], signal?: AbortSignal): Promise<ChatReply> {
    try {
      const { data, error } = await supabase.functions.invoke("chat", {
        body: { message, conversationHistory },
      });

      if (error || !data?.data?.reply) {
        return await getSmartFallback(message);
      }
      
      let items;
      if (data?.data?.action === "navigate" && data?.data?.menuItemId) {
        const { data: itemData } = await supabase
          .from("menu_items")
          .select("id, name, variants")
          .eq("id", data.data.menuItemId)
          .single();
        
        if (itemData) {
          items = [{
            id: itemData.id,
            name: itemData.name,
            price: itemData.variants?.[0]?.isDealActive && itemData.variants?.[0]?.discountedPrice != null
              ? itemData.variants[0].discountedPrice
              : itemData.variants?.[0]?.originalPrice || 0
          }];
        }
      }

      return { 
        text: data?.data?.reply,
        action: data?.data?.action,
        menuItemId: data?.data?.menuItemId,
        items
      };
    } catch {
      return await getSmartFallback(message);
    }
  },
  
  async voiceIntent(transcript: string, cart: any[] = [], conversationHistory: any[] = [], signal?: AbortSignal) {
    try {
      const { data, error } = await supabase.functions.invoke("voice", {
        body: { transcript, cart, conversationHistory },
      });

      if (error || !data?.data) throw new Error("Fallback required");
      return data?.data;
    } catch {
      return {
        reply: "Shukriya! Main aap ki voice request process kar raha hoon.",
        suggestedItem: null,
      };
    }
  },
};
