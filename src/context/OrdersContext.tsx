import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type OrderStatus = 'Placed' | 'Preparing' | 'On the way' | 'Delivered';

export type OrderItem = {
  itemId: string;
  name: string;
  price: number;
  quantity: number;
};

export type Order = {
  id: string;
  createdAt: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  promoCode: string;
  tax: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
};

type NewOrderPayload = Omit<Order, 'id' | 'createdAt' | 'status'>;

type OrdersContextType = {
  orders: Order[];
  placeOrder: (payload: NewOrderPayload) => Promise<Order>;
};

const STORAGE_KEY = 'orders';

const OrdersContext = createContext<OrdersContextType | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then(raw => {
      if (raw) {
        try {
          setOrders(JSON.parse(raw) as Order[]);
        } catch {
          // ignore malformed storage
        }
      }
    });
  }, []);

  const placeOrder = async (payload: NewOrderPayload): Promise<Order> => {
    const newOrder: Order = {
      ...payload,
      id: `ORD-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'Placed',
    };
    const updated = [newOrder, ...orders];
    setOrders(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return newOrder;
  };

  return (
    <OrdersContext.Provider value={{ orders, placeOrder }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders(): OrdersContextType {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error('useOrders must be used within OrdersProvider');
  return ctx;
}
