import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type Game = Database["public"]["Tables"]["games"]["Row"];
export type DeliveryMethod = Database["public"]["Tables"]["delivery_methods"]["Row"];

export const gamesQuery = () =>
  queryOptions({
    queryKey: ["games"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("games")
        .select("*, categories(name, slug)")
        .in("status", ["published", "coming_soon", "out_of_stock"])
        .order("sort_order");
      if (error) throw error;
      return data;
    },
  });

export const gameQuery = (slug: string) =>
  queryOptions({
    queryKey: ["game", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("games")
        .select("*, categories(name, slug), game_images(*)")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const reviewsQuery = (gameId: string) =>
  queryOptions({
    queryKey: ["reviews", gameId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .eq("game_id", gameId)
        .eq("approved", true)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

export const categoriesQuery = () =>
  queryOptions({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase.from("categories").select("*").order("sort_order");
      if (error) throw error;
      return data;
    },
  });

export const deliveryQuery = () =>
  queryOptions({
    queryKey: ["delivery"],
    queryFn: async () => {
      const { data, error } = await supabase.from("delivery_methods").select("*").eq("active", true).order("sort_order");
      if (error) throw error;
      return data;
    },
  });

export type GeneralSettings = {
  site_name: string; tagline: string; email: string; phone: string; address: string;
  instagram?: string; facebook?: string; tiktok?: string;
};
export type HomepageSettings = { hero_title: string; hero_subtitle: string; sections: { id: string; enabled: boolean }[] };

export const settingsQuery = () =>
  queryOptions({
    queryKey: ["settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_settings").select("key, value");
      if (error) throw error;
      const map = Object.fromEntries(data.map((r) => [r.key, r.value]));
      return {
        general: map["general"] as unknown as GeneralSettings,
        homepage: map["homepage"] as unknown as HomepageSettings,
      };
    },
    staleTime: 5 * 60 * 1000,
  });
