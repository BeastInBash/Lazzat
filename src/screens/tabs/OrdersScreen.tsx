import React, { useMemo } from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Package, ReceiptText } from 'lucide-react-native';
import Colors from '../../constant/colors';
import { Order, OrderStatus, useOrders } from '../../context/OrdersContext';
import { useTheme } from '../../context/ThemeContext';
import { POPULAR_DISHES, RESTAURANT_DETAILS } from '../../constant/foodData';

// ─── Helpers ───────────────────────────────────────────────────────────────

function getItemImage(itemId: string): ImageSourcePropType | null {
  const dish = POPULAR_DISHES.find(d => d.id === itemId);
  if (dish) return dish.image;
  for (const r of RESTAURANT_DETAILS) {
    for (const s of r.menuSections) {
      const item = s.items.find(i => i.id === itemId);
      if (item) return item.image;
    }
  }
  return null;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1)  return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatOrderId(id: string): string {
  const digits = id.replace('ORD-', '');
  return `#${digits.slice(-6)}`;
}

// ─── Status badge ──────────────────────────────────────────────────────────

const STATUS_COLORS: Record<OrderStatus, { bg: string; text: string }> = {
  Placed:       { bg: '#EEF4FF', text: '#3B5BDB' },
  Preparing:    { bg: Colors.secondary[50],  text: Colors.secondary[600] },
  'On the way': { bg: '#F3ECFF', text: '#7950F2' },
  Delivered:    { bg: Colors.primary[50],    text: Colors.primary[600] },
};

function StatusBadge({ status }: { status: OrderStatus }) {
  const { bg, text } = STATUS_COLORS[status];
  return (
    <View style={[statusBadgeStyles.badge, { backgroundColor: bg }]}>
      <Text style={[statusBadgeStyles.text, { color: text }]}>{status}</Text>
    </View>
  );
}

const statusBadgeStyles = StyleSheet.create({
  badge: { borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4 },
  text:  { fontSize: 12, fontWeight: '600' },
});

// ─── Order card ────────────────────────────────────────────────────────────

function OrderCard({ order }: { order: Order }) {
  const styles = useStyles();
  const { colors } = useTheme();

  const itemImages = order.items
    .slice(0, 3)
    .map(i => getItemImage(i.itemId))
    .filter((img): img is ImageSourcePropType => img !== null);

  const itemNamesStr = order.items
    .map(i => `${i.name}${i.quantity > 1 ? ` ×${i.quantity}` : ''}`)
    .join(' · ');

  return (
    <View style={styles.orderCard}>
      <View style={styles.orderTopRow}>
        <View>
          <Text style={styles.orderId}>{formatOrderId(order.id)}</Text>
          <Text style={styles.orderDate}>{formatDate(order.createdAt)}</Text>
        </View>
        <StatusBadge status={order.status} />
      </View>

      {itemImages.length > 0 && (
        <View style={styles.thumbnailRow}>
          {itemImages.map((img, idx) => (
            <Image key={idx} source={img} style={styles.thumbnail} resizeMode="cover" />
          ))}
          {order.items.length > 3 && (
            <View style={styles.thumbnailMore}>
              <Text style={styles.thumbnailMoreText}>+{order.items.length - 3}</Text>
            </View>
          )}
        </View>
      )}

      <Text style={styles.itemNames} numberOfLines={2}>{itemNamesStr}</Text>

      <View style={styles.orderFooter}>
        <View style={styles.orderFooterDivider} />
        <View style={styles.orderTotalRow}>
          <Text style={styles.orderItemCount}>
            {order.items.reduce((s, i) => s + i.quantity, 0)} item
            {order.items.reduce((s, i) => s + i.quantity, 0) !== 1 ? 's' : ''}
          </Text>
          <Text style={styles.orderTotal}>${order.total.toFixed(2)}</Text>
        </View>
      </View>

      <Pressable style={styles.reorderBtn}>
        <Text style={styles.reorderText}>Reorder</Text>
      </Pressable>
    </View>
  );
}

// ─── Screen ────────────────────────────────────────────────────────────────

export default function OrdersScreen() {
  const { orders } = useOrders();
  const { colors } = useTheme();
  const styles = useStyles();

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: colors.header }}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Orders</Text>
          {orders.length > 0 && (
            <View style={styles.orderCountBadge}>
              <Text style={styles.orderCountText}>{orders.length}</Text>
            </View>
          )}
        </View>
      </SafeAreaView>

      {orders.length === 0 ? (
        <View style={styles.emptyState}>
          <ReceiptText size={64} color={Colors.neutral[200]} />
          <Text style={styles.emptyTitle}>No orders yet</Text>
          <Text style={styles.emptySubtitle}>Your completed orders will appear here</Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.listLabel}>
            {orders.length} order{orders.length !== 1 ? 's' : ''}
          </Text>
          {orders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))}
          <View style={{ height: 30 }} />
        </ScrollView>
      )}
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
      paddingHorizontal: 20,
      backgroundColor: colors.header,
      borderBottomWidth: 1,
      borderBottomColor: colors.border.light,
      gap: 10,
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.text.primary,
    },
    orderCountBadge: {
      backgroundColor: Colors.primary[500],
      borderRadius: 10,
      minWidth: 20,
      height: 20,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 5,
    },
    orderCountText: {
      fontSize: 11,
      fontWeight: '800',
      color: '#fff',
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
    scrollContent: {
      paddingTop: 16,
      paddingHorizontal: 14,
    },
    listLabel: {
      fontSize: 13,
      color: colors.text.muted,
      marginBottom: 12,
      fontWeight: '500',
    },
    orderCard: {
      backgroundColor: colors.card,
      borderRadius: 18,
      padding: 16,
      marginBottom: 14,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.07,
      shadowRadius: 8,
      elevation: 3,
      gap: 10,
    },
    orderTopRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    orderId: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.text.primary,
    },
    orderDate: {
      fontSize: 12,
      color: colors.text.muted,
      marginTop: 2,
    },
    thumbnailRow: {
      flexDirection: 'row',
      gap: 6,
    },
    thumbnail: {
      width: 52,
      height: 52,
      borderRadius: 10,
    },
    thumbnailMore: {
      width: 52,
      height: 52,
      borderRadius: 10,
      backgroundColor: colors.backgroundSecondary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    thumbnailMoreText: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.text.secondary,
    },
    itemNames: {
      fontSize: 13,
      color: colors.text.secondary,
      lineHeight: 18,
    },
    orderFooter: {
      gap: 8,
    },
    orderFooterDivider: {
      height: 1,
      backgroundColor: colors.border.light,
    },
    orderTotalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    orderItemCount: {
      fontSize: 13,
      color: colors.text.muted,
    },
    orderTotal: {
      fontSize: 17,
      fontWeight: '800',
      color: colors.text.primary,
    },
    reorderBtn: {
      borderWidth: 1.5,
      borderColor: Colors.primary[400],
      borderRadius: 10,
      paddingVertical: 9,
      alignItems: 'center',
    },
    reorderText: {
      fontSize: 14,
      fontWeight: '600',
      color: Colors.primary[600],
    },
  }), [colors]);
}
