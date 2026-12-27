export interface CartItem {
  name: string;
  price: number;
  quantity: number;
}

export function cartTotal(items: CartItem[]): number {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i]!.price * items[i]!.quantity;
  }
  return total;
}

export function applyDiscount(total: number, percent: number): number {
  return total - total * percent;
}

export function averageItemPrice(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price, 0) / items.length;
}
