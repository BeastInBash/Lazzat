import React, { useRef, useMemo, useState } from 'react';
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Background from '../../components/background/background';
import SearchInput from '../../components/SearchInput';
import Colors from '../../constant/colors';
import {
  CATEGORIES,
  FEATURED_RESTAURANTS,
  POPULAR_DISHES,
} from '../../constant/foodData';
import {
  ChevronDown,
  ChevronRight,
  Clock,
  Heart,
  MapPin,
  Plus,
  ShoppingBag,
  Star,
} from 'lucide-react-native';
import { useCart } from '../../context/CartContext';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../navigation/types';
import { ADDRESS_LABEL_COLORS, useAddress } from '../../context/AddressContext';
import { useTheme } from '../../context/ThemeContext';

type HomeScreenProps = NativeStackScreenProps<HomeStackParamList, 'HomeMain'>;

const HEADER_HEIGHT = 56;

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const { width } = useWindowDimensions();
  const cardWidth = width - 28;

  const { itemCount, addItem } = useCart();
  const { addresses, defaultAddress, setDefault } = useAddress();
  const { colors } = useTheme();
  const styles = useStyles();

  const [showLocationModal, setShowLocationModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('1');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [likedRestaurants, setLikedRestaurants] = useState<Set<string>>(new Set());

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-10)).current;

  const locationLabel = defaultAddress
    ? defaultAddress.label === 'Custom' && defaultAddress.customLabel
      ? defaultAddress.customLabel
      : defaultAddress.label
    : 'Home';

  const toggleModal = () => {
    if (showLocationModal) {
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: -10, duration: 200, useNativeDriver: true }),
      ]).start(() => setShowLocationModal(false));
    } else {
      setShowLocationModal(true);
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
      ]).start();
    }
  };

  const toggleLike = (id: string) => {
    setLikedRestaurants(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <Background>
      <View style={styles.root}>
        {/* Header */}
        <View style={styles.headerWrapper}>
          <View style={styles.header}>
            <Pressable onPress={toggleModal}>
              <View style={styles.headerLeft}>
                <View style={styles.iconWrap}>
                  <MapPin color={Colors.primary[500]} size={20} />
                </View>
                <Text style={styles.locationText}>Delivery to {locationLabel}</Text>
                <View style={styles.iconWrap}>
                  <ChevronDown color={Colors.neutral[700]} size={16} />
                </View>
              </View>
            </Pressable>
            <View style={styles.avatarContainer}>
              <Image source={require('../../../assets/logo.png')} style={styles.avatar} />
            </View>
          </View>

          {showLocationModal && (
            <Animated.View
              style={[
                styles.locationModal,
                { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
              ]}
            >
              <Text style={styles.locationModalTitle}>Delivery Address</Text>
              {addresses.length === 0 ? (
                <Text style={styles.locationModalEmpty}>
                  No saved addresses — add one in Profile → Saved Addresses
                </Text>
              ) : (
                addresses.map(addr => {
                  const { color, bg } = ADDRESS_LABEL_COLORS[addr.label];
                  const displayLabel =
                    addr.label === 'Custom' && addr.customLabel
                      ? addr.customLabel
                      : addr.label;
                  return (
                    <Pressable
                      key={addr.id}
                      style={styles.modalAddrRow}
                      onPress={() => { setDefault(addr.id); toggleModal(); }}
                    >
                      <View style={[styles.modalAddrIcon, { backgroundColor: bg }]}>
                        <Text style={[styles.modalAddrIconText, { color }]}>
                          {displayLabel[0].toUpperCase()}
                        </Text>
                      </View>
                      <View style={styles.modalAddrInfo}>
                        <Text style={styles.modalAddrLabel}>{displayLabel}</Text>
                        <Text style={styles.modalAddrStreet} numberOfLines={1}>
                          {addr.street}{addr.city ? `, ${addr.city}` : ''}
                        </Text>
                      </View>
                      {addr.isDefault && (
                        <View style={styles.modalDefaultBadge}>
                          <Text style={[styles.modalDefaultText, { color }]}>Default</Text>
                        </View>
                      )}
                    </Pressable>
                  );
                })
              )}
            </Animated.View>
          )}
        </View>

        {/* Scrollable Body */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <SearchInput
            placeholder="Search fresh harvest, bowls, or juice..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />

          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          >
            {CATEGORIES.map(cat => (
              <Pressable
                key={cat.id}
                style={[
                  styles.categoryPill,
                  selectedCategory === cat.id && styles.categoryPillActive,
                ]}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <Text
                  style={[
                    styles.categoryPillText,
                    selectedCategory === cat.id && styles.categoryPillTextActive,
                  ]}
                >
                  {cat.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Featured</Text>
            <Pressable>
              <Text style={styles.viewAllText}>View All</Text>
            </Pressable>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredList}
            snapToInterval={cardWidth + 12}
            decelerationRate="fast"
          >
            {FEATURED_RESTAURANTS.map(restaurant => (
              <Pressable
                key={restaurant.id}
                style={[styles.restaurantCard, { width: cardWidth }]}
                onPress={() =>
                  navigation.navigate('RestaurantDetail', { restaurantId: restaurant.id })
                }
              >
                <View style={styles.restaurantImageWrap}>
                  <Image
                    source={restaurant.image}
                    style={styles.restaurantImage}
                    resizeMode="cover"
                  />
                  <View style={styles.ratingBadge}>
                    <Star size={12} color={Colors.tertiary[500]} fill={Colors.tertiary[500]} />
                    <Text style={styles.ratingText}>{restaurant.rating}</Text>
                  </View>
                  <View style={styles.deliveryBadge}>
                    <View style={styles.iconWrapSmall}>
                      <Clock size={12} color="#fff" />
                    </View>
                    <Text style={styles.deliveryText}>{restaurant.deliveryTime}</Text>
                  </View>
                </View>
                <View style={styles.restaurantBody}>
                  <View style={styles.restaurantNameRow}>
                    <Text style={styles.restaurantName}>{restaurant.name}</Text>
                    <Pressable onPress={() => toggleLike(restaurant.id)} hitSlop={8}>
                      <Heart
                        size={20}
                        color={
                          likedRestaurants.has(restaurant.id)
                            ? Colors.status.danger
                            : Colors.neutral[300]
                        }
                        fill={
                          likedRestaurants.has(restaurant.id)
                            ? Colors.status.danger
                            : 'transparent'
                        }
                      />
                    </Pressable>
                  </View>
                  <Text style={styles.restaurantCuisine}>{restaurant.cuisine}</Text>
                  <View style={styles.tagRow}>
                    {restaurant.tags.map(tag => (
                      <View key={tag} style={styles.tag}>
                        <Text style={styles.tagText}>{tag}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Nearby Restaurants</Text>
          </View>
          {FEATURED_RESTAURANTS.map(restaurant => (
            <Pressable
              key={restaurant.id}
              style={styles.restaurantRow}
              onPress={() =>
                navigation.navigate('RestaurantDetail', { restaurantId: restaurant.id })
              }
            >
              <Image
                source={restaurant.image}
                style={styles.restaurantRowImage}
                resizeMode="cover"
              />
              <View style={styles.restaurantRowInfo}>
                <Text style={styles.restaurantRowName}>{restaurant.name}</Text>
                <Text style={styles.restaurantRowCuisine} numberOfLines={1}>
                  {restaurant.cuisine}
                </Text>
                <View style={styles.restaurantRowMeta}>
                  <Star size={11} color={Colors.tertiary[500]} fill={Colors.tertiary[500]} />
                  <Text style={styles.restaurantRowRating}>{restaurant.rating}</Text>
                  <Text style={styles.restaurantRowDot}>·</Text>
                  <Clock size={11} color={colors.text.muted} />
                  <Text style={styles.restaurantRowTime}>{restaurant.deliveryTime}</Text>
                </View>
              </View>
              <ChevronRight size={18} color={colors.border.dark} />
            </Pressable>
          ))}

          <Text style={styles.sectionTitle}>Popular Dishes</Text>
          {POPULAR_DISHES.map(dish => (
            <Pressable
              key={dish.id}
              style={styles.dishCard}
              onPress={() => navigation.navigate('DishDetail', { dishId: dish.id })}
            >
              <Image source={dish.image} style={styles.dishImage} resizeMode="cover" />
              <View style={styles.dishInfo}>
                <Text style={styles.dishName}>{dish.name}</Text>
                <Text style={styles.dishIngredients}>{dish.ingredients}</Text>
                <Text style={styles.dishPrice}>${dish.price.toFixed(2)}</Text>
              </View>
              <Pressable
                style={styles.addButton}
                onPress={() =>
                  addItem({
                    itemId: dish.id,
                    restaurantId: dish.restaurantId,
                    name: dish.name,
                    price: dish.price,
                    image: dish.image,
                  })
                }
              >
                <Plus size={18} color="#fff" />
              </Pressable>
            </Pressable>
          ))}

          <View style={styles.bottomSpacer} />
        </ScrollView>

        {/* Floating Cart Button */}
        <Pressable style={styles.fab} onPress={() => navigation.navigate('Cart')}>
          <ShoppingBag size={24} color="#fff" />
          {itemCount > 0 && (
            <View style={styles.fabBadge}>
              <Text style={styles.fabBadgeText}>{itemCount > 99 ? '99+' : itemCount}</Text>
            </View>
          )}
        </Pressable>
      </View>
    </Background>
  );
}

// ─── Shared styles hook ────────────────────────────────────────────────────

function useStyles() {
  const { colors } = useTheme();
  return useMemo(() => StyleSheet.create({
    root: {
      flex: 1,
      paddingHorizontal: 14,
    },

    headerWrapper: {
      zIndex: 20,
    },
    header: {
      height: HEADER_HEIGHT,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconWrap: {
      marginHorizontal: 4,
    },
    iconWrapSmall: {
      marginRight: 4,
    },
    locationText: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.text.primary,
    },
    avatarContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      overflow: 'hidden',
      borderWidth: 1.5,
      borderColor: colors.border.medium,
      backgroundColor: colors.backgroundSecondary,
    },
    avatar: {
      width: '100%',
      height: '100%',
    },

    // Location Modal
    locationModal: {
      position: 'absolute',
      top: HEADER_HEIGHT + 4,
      left: 0,
      right: 0,
      backgroundColor: colors.card,
      borderRadius: 14,
      paddingVertical: 14,
      paddingHorizontal: 16,
      zIndex: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 10,
      elevation: 6,
      borderWidth: 1,
      borderColor: colors.border.light,
    },
    locationModalTitle: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.text.muted,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      marginBottom: 10,
    },
    locationModalEmpty: {
      fontSize: 13,
      color: colors.text.muted,
      lineHeight: 18,
    },
    modalAddrRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 8,
      gap: 10,
    },
    modalAddrIcon: {
      width: 34,
      height: 34,
      borderRadius: 17,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalAddrIconText: {
      fontSize: 14,
      fontWeight: '700',
    },
    modalAddrInfo: {
      flex: 1,
    },
    modalAddrLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text.primary,
    },
    modalAddrStreet: {
      fontSize: 12,
      color: colors.text.muted,
      marginTop: 1,
    },
    modalDefaultBadge: {
      backgroundColor: Colors.primary[50],
      borderRadius: 8,
      paddingHorizontal: 8,
      paddingVertical: 3,
    },
    modalDefaultText: {
      fontSize: 11,
      fontWeight: '600',
    },

    // Scroll
    scrollContent: {
      paddingTop: 12,
      paddingBottom: 20,
    },

    // Section headers
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.text.primary,
      marginTop: 20,
      marginBottom: 12,
    },
    sectionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 20,
      marginBottom: 12,
    },
    viewAllText: {
      fontSize: 14,
      color: Colors.primary[500],
      fontWeight: '500',
    },

    // Categories
    categoriesList: {
      gap: 8,
      paddingBottom: 4,
    },
    categoryPill: {
      paddingHorizontal: 18,
      paddingVertical: 9,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border.light,
      backgroundColor: colors.card,
    },
    categoryPillActive: {
      backgroundColor: Colors.primary[500],
      borderColor: Colors.primary[500],
    },
    categoryPillText: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.text.secondary,
    },
    categoryPillTextActive: {
      color: '#fff',
    },

    // Featured restaurants
    featuredList: {
      gap: 12,
      paddingBottom: 4,
    },
    restaurantCard: {
      backgroundColor: colors.card,
      borderRadius: 16,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 3,
    },
    restaurantImageWrap: {
      height: 180,
      position: 'relative',
    },
    restaurantImage: {
      width: '100%',
      height: '100%',
    },
    ratingBadge: {
      position: 'absolute',
      top: 10,
      right: 10,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255,255,255,0.92)',
      borderRadius: 12,
      paddingHorizontal: 8,
      paddingVertical: 4,
      gap: 4,
    },
    ratingText: {
      fontSize: 12,
      fontWeight: '700',
      color: Colors.text.primary,
    },
    deliveryBadge: {
      position: 'absolute',
      bottom: 10,
      left: 10,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(0,0,0,0.52)',
      borderRadius: 12,
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    deliveryText: {
      fontSize: 12,
      color: '#fff',
      fontWeight: '500',
    },
    restaurantBody: {
      padding: 14,
      gap: 4,
    },
    restaurantNameRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    restaurantName: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.text.primary,
      flex: 1,
      marginRight: 8,
    },
    restaurantCuisine: {
      fontSize: 13,
      color: colors.text.secondary,
      marginTop: 2,
    },
    tagRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 8,
    },
    tag: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 4,
    },
    tagText: {
      fontSize: 12,
      color: colors.text.secondary,
      fontWeight: '500',
    },

    // Nearby Restaurants rows
    restaurantRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 14,
      padding: 10,
      marginBottom: 10,
      gap: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.06,
      shadowRadius: 4,
      elevation: 2,
    },
    restaurantRowImage: {
      width: 64,
      height: 64,
      borderRadius: 10,
    },
    restaurantRowInfo: {
      flex: 1,
      gap: 3,
    },
    restaurantRowName: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.text.primary,
    },
    restaurantRowCuisine: {
      fontSize: 12,
      color: colors.text.muted,
    },
    restaurantRowMeta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      marginTop: 2,
    },
    restaurantRowRating: {
      fontSize: 12,
      fontWeight: '600',
      color: colors.text.primary,
    },
    restaurantRowDot: {
      fontSize: 12,
      color: colors.text.muted,
    },
    restaurantRowTime: {
      fontSize: 12,
      color: colors.text.muted,
    },

    // Popular Dishes
    dishCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 14,
      padding: 12,
      marginBottom: 10,
      gap: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.06,
      shadowRadius: 4,
      elevation: 2,
    },
    dishImage: {
      width: 72,
      height: 72,
      borderRadius: 10,
    },
    dishInfo: {
      flex: 1,
      gap: 3,
    },
    dishName: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.text.primary,
    },
    dishIngredients: {
      fontSize: 13,
      color: colors.text.muted,
    },
    dishPrice: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.text.primary,
      marginTop: 4,
    },
    addButton: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: Colors.primary[500],
      justifyContent: 'center',
      alignItems: 'center',
    },

    // FAB
    fab: {
      position: 'absolute',
      bottom: 16,
      right: 0,
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: Colors.secondary[500],
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.22,
      shadowRadius: 8,
      elevation: 6,
    },
    fabBadge: {
      position: 'absolute',
      top: -4,
      right: -4,
      minWidth: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: Colors.status.danger,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 3,
    },
    fabBadgeText: {
      fontSize: 10,
      fontWeight: '800',
      color: '#fff',
    },
    bottomSpacer: {
      height: 80,
    },
  }), [colors]);
}
