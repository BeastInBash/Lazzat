import React, {
  createContext,
  ReactNode,
  useContext,
  useReducer,
} from 'react';
import { ImageSourcePropType } from 'react-native';

export type CartItem = {
  itemId: string;
  restaurantId: string;
  name: string;
  price: number;
  image: ImageSourcePropType;
  quantity: number;
};

type CartState = { items: CartItem[] };

type CartAction =
  | { type: 'ADD'; item: Omit<CartItem, 'quantity'> }
  | { type: 'REMOVE'; itemId: string }
  | { type: 'SET_QTY'; itemId: string; quantity: number }
  | { type: 'CLEAR' };

function reducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD': {
      const idx = state.items.findIndex(i => i.itemId === action.item.itemId);
      if (idx >= 0) {
        const items = [...state.items];
        items[idx] = { ...items[idx], quantity: items[idx].quantity + 1 };
        return { items };
      }
      return { items: [...state.items, { ...action.item, quantity: 1 }] };
    }
    case 'REMOVE':
      return { items: state.items.filter(i => i.itemId !== action.itemId) };
    case 'SET_QTY':
      if (action.quantity <= 0) {
        return { items: state.items.filter(i => i.itemId !== action.itemId) };
      }
      return {
        items: state.items.map(i =>
          i.itemId === action.itemId ? { ...i, quantity: action.quantity } : i
        ),
      };
    case 'CLEAR':
      return { items: [] };
  }
}

type CartContextType = {
  items: CartItem[];
  itemCount: number;
  total: number;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (itemId: string) => void;
  setQty: (itemId: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [{ items }, dispatch] = useReducer(reducer, { items: [] });

  const itemCount = items.reduce((s, i) => s + i.quantity, 0);
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        total,
        addItem: item => dispatch({ type: 'ADD', item }),
        removeItem: itemId => dispatch({ type: 'REMOVE', itemId }),
        setQty: (itemId, quantity) => dispatch({ type: 'SET_QTY', itemId, quantity }),
        clear: () => dispatch({ type: 'CLEAR' }),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
