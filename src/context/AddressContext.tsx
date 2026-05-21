import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colors from '../constant/colors';

export type AddressLabel = 'Home' | 'Office' | 'Friend' | 'Custom';

export type Address = {
  id: string;
  label: AddressLabel;
  customLabel: string;
  street: string;
  city: string;
  isDefault: boolean;
};

export const ADDRESS_LABEL_COLORS: Record<
  AddressLabel,
  { color: string; bg: string }
> = {
  Home:   { color: Colors.primary[600],   bg: Colors.primary[100] },
  Office: { color: '#1565C0',             bg: '#E3F2FD' },
  Friend: { color: '#7950F2',             bg: '#F3ECFF' },
  Custom: { color: Colors.secondary[600], bg: Colors.secondary[100] },
};

type AddressContextType = {
  addresses: Address[];
  defaultAddress: Address | null;
  addAddress: (data: Omit<Address, 'id' | 'isDefault'>) => Promise<void>;
  setDefault: (id: string) => Promise<void>;
  removeAddress: (id: string) => Promise<void>;
};

const STORAGE_KEY = 'addresses';

const AddressContext = createContext<AddressContextType | null>(null);

export function AddressProvider({ children }: { children: ReactNode }) {
  const [addresses, setAddresses] = useState<Address[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then(raw => {
      if (raw) {
        try {
          setAddresses(JSON.parse(raw) as Address[]);
        } catch {
          // ignore malformed data
        }
      }
    });
  }, []);

  const persist = async (updated: Address[]) => {
    setAddresses(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const addAddress = async (data: Omit<Address, 'id' | 'isDefault'>) => {
    const isFirst = addresses.length === 0;
    const newAddr: Address = {
      ...data,
      id: `addr-${Date.now()}`,
      isDefault: isFirst,
    };
    await persist([...addresses, newAddr]);
  };

  const setDefault = async (id: string) => {
    await persist(addresses.map(a => ({ ...a, isDefault: a.id === id })));
  };

  const removeAddress = async (id: string) => {
    const filtered = addresses.filter(a => a.id !== id);
    const wasDefault = addresses.find(a => a.id === id)?.isDefault ?? false;
    const updated =
      wasDefault && filtered.length > 0
        ? filtered.map((a, i) => ({ ...a, isDefault: i === 0 }))
        : filtered;
    await persist(updated);
  };

  const defaultAddress =
    addresses.find(a => a.isDefault) ?? addresses[0] ?? null;

  return (
    <AddressContext.Provider
      value={{ addresses, defaultAddress, addAddress, setDefault, removeAddress }}
    >
      {children}
    </AddressContext.Provider>
  );
}

export function useAddress(): AddressContextType {
  const ctx = useContext(AddressContext);
  if (!ctx) throw new Error('useAddress must be within AddressProvider');
  return ctx;
}
