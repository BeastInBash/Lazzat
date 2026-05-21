import { ThemeProvider } from './src/context/ThemeContext';
import { AuthProvider } from './src/context/AuthContext';
import { CartProvider } from './src/context/CartContext';
import { OrdersProvider } from './src/context/OrdersContext';
import { AddressProvider } from './src/context/AddressContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AddressProvider>
          <OrdersProvider>
            <CartProvider>
              <RootNavigator />
            </CartProvider>
          </OrdersProvider>
        </AddressProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
