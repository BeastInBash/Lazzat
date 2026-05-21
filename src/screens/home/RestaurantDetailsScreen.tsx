import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ChevronLeft,
  Clock,
  Heart,
  MapPin,
  Plus,
  Share2,
  Star,
  Users,
} from 'lucide-react-native';
import Colors from '../../constant/colors';
import {
  DietTag,
  MenuItem,
  RESTAURANT_DETAILS,
} from '../../constant/foodData';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { HomeStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'RestaurantDetail'>;

const TAG_STYLE: Record<DietTag, { bg: string; text: string }> = {
  VEGAN:          { bg: Colors.primary[100],   text: Colors.primary[700] },
  'GLUTEN FREE':  { bg: Colors.secondary[100], text: Colors.secondary[700] },
  'HIGH PROTEIN': { bg: '#E3F2FD',             text: '#1565C0' },
  'OMEGA 3':      { bg: '#E0F7FA',             text: '#00695C' },
  HALAL:          { bg: Colors.primary[50],    text: Colors.primary[600] },
  SPICY:          { bg: '#FFEBEE',             text: '#C62828' },
  'DAIRY FREE':   { bg: '#FFF9C4',             text: '#F57F17' },
};

// ─── Sub-components ────────────────────────────────────────────────────────

function DietTagChip({ tag }: { tag: DietTag }) {
  const { bg, text } = TAG_STYLE[tag];
  const styles = useStyles();
  return (
    <View style={[styles.tagChip, { backgroundColor: bg }]}>
      <Text style={[styles.tagChipText, { color: text }]}>{tag}</Text>
    </View>
  );
}

function StatItem({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  const styles = useStyles();
  return (
    <View style={styles.statItem}>
      <View style={styles.statIconWrap}>{icon}</View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function LargeMenuCard({ item, onAdd }: { item: MenuItem; onAdd: () => void }) {
  const styles = useStyles();
  return (
    <View style={styles.largeCard}>
      <Image source={item.image} style={styles.largeCardImage} resizeMode="cover" />
      <View style={styles.largeCardBody}>
        <View style={styles.menuItemNameRow}>
          <Text style={styles.menuItemName}>{item.name}</Text>
          <Text style={styles.menuItemPrice}>${item.price.toFixed(2)}</Text>
        </View>
        <Text style={styles.menuItemDesc} numberOfLines={2}>{item.description}</Text>
        <View style={styles.tagRow}>
          {item.dietTags.map(tag => <DietTagChip key={tag} tag={tag} />)}
        </View>
        <Pressable style={styles.addToCartBtn} onPress={onAdd}>
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </Pressable>
      </View>
    </View>
  );
}

function CompactMenuCard({ item, onAdd }: { item: MenuItem; onAdd: () => void }) {
  const styles = useStyles();
  return (
    <View style={styles.compactCard}>
      <Image source={item.image} style={styles.compactCardImage} resizeMode="cover" />
      <View style={styles.compactCardBody}>
        <Text style={styles.menuItemName}>{item.name}</Text>
        <Text style={styles.menuItemDescSmall} numberOfLines={1}>{item.description}</Text>
        <View style={styles.tagRow}>
          {item.dietTags.slice(0, 2).map(tag => <DietTagChip key={tag} tag={tag} />)}
        </View>
        <Text style={styles.menuItemPrice}>${item.price.toFixed(2)}</Text>
      </View>
      <Pressable style={styles.compactAddBtn} onPress={onAdd}>
        <Plus size={16} color="#fff" />
      </Pressable>
    </View>
  );
}

// ─── Screen ────────────────────────────────────────────────────────────────

export default function RestaurantDetailsScreen({ route, navigation }: Props) {
  const { restaurantId } = route.params;
  const { width } = useWindowDimensions();
  const { addItem } = useCart();
  const { colors } = useTheme();
  const styles = useStyles();

  const restaurant = RESTAURANT_DETAILS.find(r => r.id === restaurantId);
  const [activeTab, setActiveTab] = useState(restaurant?.menuTabs[0]?.id ?? '');
  const [liked, setLiked] = useState(false);

  if (!restaurant) {
    return (
      <SafeAreaView style={styles.screen}>
        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color={colors.text.primary} />
        </Pressable>
        <View style={styles.notFoundWrap}>
          <Text style={styles.notFoundText}>Restaurant not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const visibleSections = restaurant.menuSections.filter(s => s.tabId === activeTab);

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      itemId: item.id,
      restaurantId: restaurant.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });
    Alert.alert('Added to cart', `${item.name} added!`, [{ text: 'OK' }]);
  };

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: colors.header }}>
        <View style={styles.header}>
          <Pressable style={styles.headerIconBtn} onPress={() => navigation.goBack()}>
            <ChevronLeft size={22} color={colors.text.primary} />
          </Pressable>
          <Text style={styles.headerTitle} numberOfLines={1}>{restaurant.name}</Text>
          <View style={styles.headerActions}>
            <Pressable style={styles.headerIconBtn} onPress={() => setLiked(prev => !prev)}>
              <Heart
                size={20}
                color={liked ? Colors.status.danger : Colors.neutral[400]}
                fill={liked ? Colors.status.danger : 'transparent'}
              />
            </Pressable>
            <Pressable style={styles.headerIconBtn}>
              <Share2 size={20} color={Colors.neutral[400]} />
            </Pressable>
          </View>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Image
          source={restaurant.heroImage}
          style={[styles.heroImage, { width }]}
          resizeMode="cover"
        />

        <View style={styles.infoCard}>
          <View style={styles.infoNameRow}>
            <Text style={styles.infoName}>{restaurant.name}</Text>
            <View style={styles.ratingBadge}>
              <Star size={13} color={Colors.tertiary[500]} fill={Colors.tertiary[500]} />
              <Text style={styles.ratingText}>{restaurant.rating}</Text>
            </View>
          </View>
          <Text style={styles.infoCuisine}>{restaurant.cuisine}</Text>
          <View style={styles.statsRow}>
            <StatItem icon={<Clock size={16} color={Colors.secondary[500]} />} value={restaurant.deliveryTime} label="Delivery" />
            <View style={styles.statDivider} />
            <StatItem icon={<Users size={16} color={Colors.secondary[500]} />} value={`${restaurant.reviewCount}+`} label="Reviews" />
            <View style={styles.statDivider} />
            <StatItem icon={<MapPin size={16} color={Colors.secondary[500]} />} value={restaurant.distance} label="Distance" />
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsList}
        >
          {restaurant.menuTabs.map(tab => (
            <Pressable
              key={tab.id}
              style={[styles.tab, activeTab === tab.id && styles.tabActive]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text style={[styles.tabText, activeTab === tab.id && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.menuContent}>
          {visibleSections.map(section => (
            <View key={section.id}>
              <Text style={styles.sectionHeader}>{section.title}</Text>
              {section.items.map(item =>
                item.cardStyle === 'large' ? (
                  <LargeMenuCard key={item.id} item={item} onAdd={() => handleAddToCart(item)} />
                ) : (
                  <CompactMenuCard key={item.id} item={item} onAdd={() => handleAddToCart(item)} />
                )
              )}
            </View>
          ))}
        </View>

        <Pressable style={styles.viewCartBtn} onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.viewCartText}>View Cart</Text>
        </Pressable>

        <View style={{ height: 30 }} />
      </ScrollView>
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
    backBtn: {
      padding: 8,
      marginLeft: 8,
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
    headerIconBtn: {
      padding: 8,
    },
    headerTitle: {
      flex: 1,
      fontSize: 16,
      fontWeight: '700',
      color: colors.text.primary,
      marginHorizontal: 4,
    },
    headerActions: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    scrollContent: {
      paddingBottom: 20,
    },
    heroImage: {
      height: 240,
    },
    infoCard: {
      backgroundColor: colors.card,
      marginHorizontal: 14,
      marginTop: -24,
      borderRadius: 16,
      padding: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
      gap: 6,
    },
    infoNameRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    infoName: {
      fontSize: 18,
      fontWeight: '800',
      color: colors.text.primary,
      flex: 1,
      marginRight: 8,
    },
    ratingBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: Colors.tertiary[50],
      borderRadius: 10,
      paddingHorizontal: 8,
      paddingVertical: 4,
      gap: 4,
    },
    ratingText: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.text.primary,
    },
    infoCuisine: {
      fontSize: 13,
      color: colors.text.secondary,
    },
    statsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
    },
    statItem: {
      flex: 1,
      alignItems: 'center',
      gap: 3,
    },
    statIconWrap: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: Colors.secondary[50],
      justifyContent: 'center',
      alignItems: 'center',
    },
    statValue: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.text.primary,
    },
    statLabel: {
      fontSize: 11,
      color: colors.text.muted,
    },
    statDivider: {
      width: 1,
      height: 40,
      backgroundColor: colors.border.light,
    },
    tabsList: {
      gap: 8,
      paddingHorizontal: 14,
      paddingVertical: 16,
    },
    tab: {
      paddingHorizontal: 18,
      paddingVertical: 8,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border.light,
      backgroundColor: colors.card,
    },
    tabActive: {
      backgroundColor: Colors.primary[500],
      borderColor: Colors.primary[500],
    },
    tabText: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.text.secondary,
    },
    tabTextActive: {
      color: '#fff',
    },
    menuContent: {
      paddingHorizontal: 14,
      gap: 4,
    },
    sectionHeader: {
      fontSize: 17,
      fontWeight: '700',
      color: colors.text.primary,
      marginTop: 16,
      marginBottom: 10,
    },
    tagChip: {
      borderRadius: 6,
      paddingHorizontal: 8,
      paddingVertical: 3,
    },
    tagChipText: {
      fontSize: 11,
      fontWeight: '600',
    },
    tagRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
    },
    largeCard: {
      backgroundColor: colors.card,
      borderRadius: 14,
      overflow: 'hidden',
      marginBottom: 14,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.07,
      shadowRadius: 4,
      elevation: 2,
    },
    largeCardImage: {
      width: '100%',
      height: 180,
    },
    largeCardBody: {
      padding: 14,
      gap: 6,
    },
    menuItemNameRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    menuItemName: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.text.primary,
      flex: 1,
      marginRight: 8,
    },
    menuItemPrice: {
      fontSize: 15,
      fontWeight: '700',
      color: Colors.primary[600],
    },
    menuItemDesc: {
      fontSize: 13,
      color: colors.text.secondary,
      lineHeight: 18,
    },
    addToCartBtn: {
      marginTop: 6,
      backgroundColor: Colors.primary[500],
      borderRadius: 10,
      paddingVertical: 10,
      alignItems: 'center',
    },
    addToCartText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#fff',
    },
    compactCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 10,
      marginBottom: 10,
      gap: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.06,
      shadowRadius: 3,
      elevation: 2,
    },
    compactCardImage: {
      width: 72,
      height: 72,
      borderRadius: 10,
    },
    compactCardBody: {
      flex: 1,
      gap: 3,
    },
    menuItemDescSmall: {
      fontSize: 12,
      color: colors.text.muted,
    },
    compactAddBtn: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: Colors.primary[500],
      justifyContent: 'center',
      alignItems: 'center',
    },
    viewCartBtn: {
      marginHorizontal: 14,
      marginTop: 20,
      backgroundColor: Colors.secondary[500],
      borderRadius: 14,
      paddingVertical: 14,
      alignItems: 'center',
    },
    viewCartText: {
      fontSize: 16,
      fontWeight: '700',
      color: '#fff',
    },
    notFoundWrap: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    notFoundText: {
      fontSize: 16,
      color: colors.text.muted,
    },
  }), [colors]);
}
