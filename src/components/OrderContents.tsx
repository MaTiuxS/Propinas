import type { OrderItem } from "../types";
import { OrderItemCard } from "./OrderItem";

type OrderContentsProps = {
  order: OrderItem[];
  removeItem: (id: OrderItem["id"]) => void;
};
export const OrderContents = ({ order, removeItem }: OrderContentsProps) => {
  return (
    <div>
      <h2 className="font-black text-4xl">Consumo</h2>
      <div className="space-y-3 mt-10"></div>
      {order.map((item) => (
        <OrderItemCard key={item.id} item={item} removeItem={removeItem} />
      ))}
    </div>
  );
};
