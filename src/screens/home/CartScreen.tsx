import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import {
  ArrowRight,
  ChevronLeft,
  Leaf,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
} from 'lucide-react-native';
import Colors from '../../constant/colors';
import { CartItem, useCart } from '../../context/CartContext';
import { useOrders } from '../../context/OrdersContext';
import { useTheme } from '../../context/ThemeContext';
import { HomeStackParamList, TabParamList } from '../../navigation/types';
import {
  FEATURED_RESTAURANTS,
  POPULAR_DISHES,
  RESTAURANT_DETAILS,
} from '../../constant/foodData';

const TAX_RATE = 0.08;
const DELIVERY_FEE = 0;

const PROMO_CODES: Record<string, { type: 'percent' | 'flat'; value: number }> = {
  FRESH10:   { type: 'percent', value: 10 },
  BOWL20:    { type: 'percent', value: 20 },
  HARVEST15: { type: 'percent', value: 15 },
  SAVE5:     { type: 'flat',    value: 5 },
};

type Props = NativeStackScreenProps<HomeStackParamList, 'Cart'>;

function getItemSubtitle(itemId: string): string {
  const dish = POPULAR_DISHES.find(d => d.id === itemId);
  if (dish) return dish.ingredients;
  for (const r of RESTAURANT_DETAILS) {
    for (const s of r.menuSections) {
      const item = s.items.find(i => i.id === itemId);
      if (item) return item.description.slice(0, 40) + (item.description.length > 40 ? '...' : '');
    }
  }
  return '';
}

// ─── Cart item card ────────────────────────────────────────────────────────

function CartItemCard({ item, editMode }: { item: CartItem; editMode: boolean }) {
  const { setQty, removeItem } = useCart();
  const styles = useStyles();
  const subtitle = getItemSubtitle(item.itemId);

  return (
    <View style={styles.itemCard}>
      <Image source={item.image} style={styles.itemImage} resizeMode="cover" />
      <View style={styles.itemBody}>
        <View style={styles.itemTopRow}>
          <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
          {editMode && (
            <Pressable onPress={() => removeItem(item.itemId)} hitSlop={8}>
              <Trash2 size={16} color={Colors.status.danger} />
            </Pressable>
          )}
        </View>
        {subtitle !== '' && (
          <Text style={styles.itemSubtitle} numberOfLines={1}>{subtitle}</Text>
        )}
        <View style={styles.itemFooter}>
          <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
          <View style={styles.qtyPill}>
            <Pressable
              style={styles.qtyPillBtn}
              onPress={() => setQty(item.itemId, item.quantity - 1)}
            >
              <Minus size={13} color={Colors.primary[600]} />
            </Pressable>
            <Text style={styles.qtyPillNum}>{item.quantity}</Text>
            <Pressable
              style={styles.qtyPillBtn}
              onPress={() => setQty(item.itemId, item.quantity + 1)}
            >
              <Plus size={13} color={Colors.primary[600]} />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

// ─── Screen ────────────────────────────────────────────────────────────────

export default function CartScreen({ navigation }: Props) {
  const { items, total: subtotal, clear } = useCart();
  const { placeOrder } = useOrders();
  const { colors } = useTheme();
  const styles = useStyles();
  const tabNavigation = useNavigation<BottomTabNavigationProp<TabParamList>>();

  const [editMode, setEditMode] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  const cartTitle = useMemo(() => {
    if (items.length === 0) return 'My Cart';
    const ids = new Set(items.map(i => i.restaurantId));
    if (ids.size === 1) {
      const rid = items[0].restaurantId;
      const r =
        RESTAURANT_DETAILS.find(x => x.id === rid) ??
        FEATURED_RESTAURANTS.find(x => x.id === rid);
      if (r) {
        const words = r.name.split(' ');
        return words.length > 2 ? words.slice(0, 2).join(' ') : r.name;
      }
    }
    return 'My Cart';
  }, [items]);

  const discountAmount = useMemo(() => {
    if (!appliedPromo) return 0;
    const promo = PROMO_CODES[appliedPromo];
    if (!promo) return 0;
    return promo.type === 'percent'
      ? subtotal * (promo.value / 100)
      : Math.min(promo.value, subtotal);
  }, [appliedPromo, subtotal]);

  const discountedSubtotal = subtotal - discountAmount;
  const tax = discountedSubtotal * TAX_RATE;
  const grandTotal = discountedSubtotal + tax + DELIVERY_FEE;
  const ecoSavings = (subtotal * 0.026).toFixed(1);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      const promo = PROMO_CODES[code];
      const label =
        promo.type === 'percent' ? `${promo.value}% off` : `$${promo.value} off`;
      Alert.alert('Promo Applied!', `Code "${code}" gives you ${label}.`);
    } else {
      Alert.alert('Invalid Code', 'That promo code is not valid.');
    }
  };

  const handlePlaceOrder = async () => {
    if (items.length === 0) return;
    try {
      await placeOrder({
        items: items.map(i => ({
          itemId: i.itemId,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
        })),
        subtotal,
        discount: discountAmount,
        promoCode: appliedPromo ?? '',
        tax,
        deliveryFee: DELIVERY_FEE,
        total: grandTotal,
      });
      clear();
      tabNavigation.navigate('Orders');
    } catch {
      Alert.alert('Error', 'Failed to place order. Please try again.');
    }
  };

  if (items.length === 0) {
    return (
      <View style={styles.screen}>
        <SafeAreaView edges={['top']} style={{ backgroundColor: colors.header }}>
          <View style={styles.header}>
            <Pressable style={styles.headerBtn} onPress={() => navigation.goBack()}>
              <ChevronLeft size={22} color={colors.text.primary} />
            </Pressable>
            <Text style={styles.headerTitle}>My Cart</Text>
            <View style={styles.headerBtn} />
          </View>
        </SafeAreaView>
        <View style={styles.emptyState}>
          <ShoppingCart size={64} color={Colors.neutral[200]} />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>Add items from a restaurant to get started</Text>
          <Pressable style={styles.browseBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.browseBtnText}>Browse Restaurants</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: colors.header }}>
        <View style={styles.header}>
          <Pressable style={styles.headerBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={22} color={colors.text.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>{cartTitle}</Text>
          <Pressable style={styles.headerBtn} onPress={() => setEditMode(e => !e)}>
            <Text style={styles.editText}>{editMode ? 'Done' : 'Edit'}</Text>
          </Pressable>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.itemsSection}>
          {items.map(item => (
            <CartItemCard key={item.itemId} item={item} editMode={editMode} />
          ))}
        </View>

        <View style={styles.promoRow}>
          <TextInput
            style={styles.promoInput}
            placeholder="Add Promo Code"
            placeholderTextColor={colors.text.muted}
            value={promoInput}
            onChangeText={setPromoInput}
            autoCapitalize="characters"
          />
          <Pressable style={styles.applyBtn} onPress={handleApplyPromo}>
            <Text style={styles.applyBtnText}>Apply</Text>
          </Pressable>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
          </View>
          {discountAmount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={styles.discountLabel}>Discount ({appliedPromo})</Text>
              <Text style={styles.discountValue}>−${discountAmount.toFixed(2)}</Text>
            </View>
          )}
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.freeText}>FREE</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Estimated Tax</Text>
            <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${grandTotal.toFixed(2)}</Text>
          </View>
          <View style={styles.ecoBadge}>
            <Leaf size={13} color={Colors.primary[600]} />
            <Text style={styles.ecoText}>
              Your order saves {ecoSavings}kg of CO₂ emissions
            </Text>
          </View>
        </View>

        <View style={{ height: 110 }} />
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.footerWrap}>
        <Pressable style={styles.placeOrderBtn} onPress={handlePlaceOrder}>
          <Text style={styles.placeOrderText}>Place Order</Text>
          <ArrowRight size={20} color="#fff" />
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

// ─── Shared styles hook ────────────────────────────────────────────────────

function useStyles() {
  const { colors } = useTheme();
  return useMemo(() => StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.screen,
    },
    header: {
      height: 52,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 8,
      backgroundColor: colors.header,
      borderBottomWidth: 1,
      borderBottomColor: colors.border.light,
    },
    headerBtn: {
      width: 52,
      height: 52,
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerTitle: {
      flex: 1,
      fontSize: 17,
      fontWeight: '700',
      color: colors.text.primary,
      textAlign: 'center',
    },
    editText: {
      fontSize: 15,
      fontWeight: '500',
      color: Colors.primary[500],
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 40,
      gap: 12,
    },
    emptyTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: colors.text.primary,
      marginTop: 8,
    },
    emptySubtitle: {
      fontSize: 14,
      color: colors.text.muted,
      textAlign: 'center',
    },
    browseBtn: {
      marginTop: 12,
      backgroundColor: Colors.primary[500],
      borderRadius: 12,
      paddingHorizontal: 24,
      paddingVertical: 12,
    },
    browseBtnText: {
      fontSize: 15,
      fontWeight: '600',
      color: '#fff',
    },
    scroll: {
      paddingTop: 14,
      paddingHorizontal: 14,
      paddingBottom: 20,
    },
    itemsSection: {
      gap: 10,
      marginBottom: 14,
    },
    itemCard: {
      flexDirection: 'row',
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 12,
      gap: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.07,
      shadowRadius: 6,
      elevation: 3,
    },
    itemImage: {
      width: 70,
      height: 70,
      borderRadius: 35,
    },
    itemBody: {
      flex: 1,
      justifyContent: 'space-between',
    },
    itemTopRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    itemName: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.text.primary,
      flex: 1,
      marginRight: 8,
    },
    itemSubtitle: {
      fontSize: 12,
      color: colors.text.muted,
      marginTop: 2,
    },
    itemFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 8,
    },
    itemPrice: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.text.primary,
    },
    qtyPill: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 20,
      overflow: 'hidden',
    },
    qtyPillBtn: {
      paddingHorizontal: 10,
      paddingVertical: 7,
    },
    qtyPillNum: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.text.primary,
      minWidth: 20,
      textAlign: 'center',
    },
    promoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 14,
      padding: 6,
      paddingLeft: 14,
      marginBottom: 14,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    promoInput: {
      flex: 1,
      fontSize: 14,
      color: colors.text.primary,
      paddingVertical: 6,
    },
    applyBtn: {
      backgroundColor: Colors.primary[500],
      borderRadius: 10,
      paddingHorizontal: 18,
      paddingVertical: 10,
    },
    applyBtnText: {
      fontSize: 14,
      fontWeight: '700',
      color: '#fff',
    },
    summaryCard: {
      backgroundColor: colors.tintedCard,
      borderRadius: 16,
      padding: 16,
      gap: 10,
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    summaryLabel: {
      fontSize: 14,
      color: colors.text.secondary,
    },
    summaryValue: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.text.primary,
    },
    discountLabel: {
      fontSize: 14,
      color: Colors.primary[600],
    },
    discountValue: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.primary[600],
    },
    freeText: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.primary[500],
    },
    summaryDivider: {
      height: 1,
      backgroundColor: colors.border.light,
    },
    totalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    totalLabel: {
      fontSize: 17,
      fontWeight: '700',
      color: colors.text.primary,
    },
    totalValue: {
      fontSize: 22,
      fontWeight: '800',
      color: colors.text.primary,
    },
    ecoBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: Colors.primary[100],
      borderRadius: 10,
      paddingVertical: 8,
      paddingHorizontal: 12,
      gap: 6,
      marginTop: 2,
    },
    ecoText: {
      fontSize: 12,
      color: Colors.primary[700],
      fontWeight: '500',
    },
    footerWrap: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      paddingHorizontal: 14,
      paddingBottom: 12,
      paddingTop: 8,
      backgroundColor: colors.screen,
      borderTopWidth: 1,
      borderTopColor: colors.border.light,
    },
    placeOrderBtn: {
      backgroundColor: Colors.primary[700],
      borderRadius: 30,
      paddingVertical: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      shadowColor: Colors.primary[800],
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35,
      shadowRadius: 8,
      elevation: 6,
    },
    placeOrderText: {
      fontSize: 17,
      fontWeight: '700',
      color: '#fff',
    },
  }), [colors]);
}
