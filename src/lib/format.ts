export function formatMKD(value: number): string {
  return `${new Intl.NumberFormat("mk-MK").format(value)} ден.`;
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("mk-MK", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} ч ${m} мин` : `${h} ч`;
}

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: "Нова нарачка",
  confirmed: "Потврдена",
  processing: "Се подготвува",
  shipped: "Испратена",
  delivered: "Доставена",
  cancelled: "Откажана",
  returned: "Вратена",
};

export const DIFFICULTY_LABELS = ["", "Лесна", "Умерена", "Средна", "Тешка", "Експертска"];

/** Price the customer pays for one unit: the sale price when set, else the regular price. */
export function unitPrice(game: { price: number; sale_price: number | null }): number {
  return game.sale_price ?? game.price;
}

/** Delivery is free when the order total after discounts reaches the method's threshold. */
export function deliveryCost(
  method: { price: number; free_above: number | null },
  totalAfterDiscount: number,
): number {
  if (method.free_above != null && totalAfterDiscount >= method.free_above) return 0;
  return method.price;
}
