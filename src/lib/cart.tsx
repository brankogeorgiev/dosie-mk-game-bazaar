import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartItem = { gameId: string; slug: string; title: string; price: number; quantity: number; stock: number };

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  setQty: (gameId: string, qty: number) => void;
  remove: (gameId: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "dosie-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw) as CartItem[]);
    } catch { /* ignore broken cart */ }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, loaded]);

  const value = useMemo<CartCtx>(() => ({
    items,
    count: items.reduce((s, i) => s + i.quantity, 0),
    subtotal: items.reduce((s, i) => s + i.quantity * i.price, 0),
    add: (item, qty = 1) =>
      setItems((prev) => {
        const found = prev.find((p) => p.gameId === item.gameId);
        if (found) return prev.map((p) => p.gameId === item.gameId ? { ...p, ...item, quantity: Math.min(p.quantity + qty, item.stock, 20) } : p);
        return [...prev, { ...item, quantity: Math.min(qty, item.stock, 20) }];
      }),
    setQty: (gameId, qty) =>
      setItems((prev) => prev.map((p) => p.gameId === gameId ? { ...p, quantity: Math.max(1, Math.min(qty, p.stock, 20)) } : p)),
    remove: (gameId) => setItems((prev) => prev.filter((p) => p.gameId !== gameId)),
    clear: () => setItems([]),
  }), [items]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
