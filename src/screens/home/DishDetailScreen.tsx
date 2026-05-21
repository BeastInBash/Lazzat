import React, { useMemo, useState } from 'react';
import {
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
  Minus,
  Plus,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react-native';
import Colors from '../../constant/colors';
import { DietTag, POPULAR_DISHES } from '../../constant/foodData';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { HomeStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'DishDetail'>;

const TAG_STYLE: Record<DietTag, { bg: string; text: string }> = {
  VEGAN:          { bg: Colors.primary[100],   text: Colors.primary[700] },
  'GLUTEN FREE':  { bg: Colors.secondary[100], text: Colors.secondary[700] },
  'HIGH PROTEIN': { bg: '#E3F2FD',             text: '#1565C0' },
  'OMEGA 3':      { bg: '#E0F7FA',             text: '#00695C' },
  HALAL:          { bg: Colors.primary[50],    text: Colors.primary[600] },
  SPICY:          { bg: '#FFEBEE',             text: '#C62828' },
  'DAIRY FREE':   { bg: '#FFF9C4',             text: '#F57F17' },
};

function DietTagChip({ tag }: { tag: DietTag }) {
  const { bg, text } = TAG_STYLE[tag];
  const styles = useStyles();
  return (
    <View style={[styles.tagChip, { backgroundColor: bg }]}>
      <Text style={[styles.tagChipText, { color: text }]}>{tag}</Text>
    </View>
  );
}

export default function DishDetailScreen({ route, navigation }: Props) {
  const { dishId } = route.params;
  const { width } = useWindowDimensions();
  const { addItem } = useCart();
  const { colors } = useTheme();
  const styles = useStyles();

  const dish = POPULAR_DISHES.find(d => d.id === dishId);
  const [quantity, setQuantity] = useState(1);

  if (!dish) {
    return (
      <SafeAreaView style={styles.screen}>
        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft size={24} color={colors.text.primary} />
        </Pressable>
        <View style={styles.notFoundWrap}>
          <UtensilsCrossed size={48} color={Colors.neutral[200]} />
          <Text style={styles.notFoundText}>Dish not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const similarDishes = POPULAR_DISHES.filter(
    d => d.id !== dish.id && (d.category === dish.category || d.restaurantId === dish.restaurantId)
  );
  const otherDishes = similarDishes.length > 0
    ? similarDishes
    : POPULAR_DISHES.filter(d => d.id !== dish.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        itemId: dish.id,
        restaurantId: dish.restaurantId,
        name: dish.name,
        price: dish.price,
        image: dish.image,
      });
    }
    navigation.navigate('Cart');
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero image with floating back button */}
        <View style={{ width, height: 300 }}>
          <Image source={dish.image} style={styles.heroImage} resizeMode="cover" />
          <SafeAreaView edges={['top']} style={styles.heroOverlay}>
            <Pressable style={styles.backCircleBtn} onPress={() => navigation.goBack()}>
              <ChevronLeft size={20} color={Colors.text.primary} />
            </Pressable>
          </SafeAreaView>
        </View>

        {/* Info card */}
        <View style={styles.infoCard}>
          <View style={styles.nameRow}>
            <Text style={styles.dishName}>{dish.name}</Text>
            <Text style={styles.dishPrice}>${dish.price.toFixed(2)}</Text>
          </View>
          <View style={styles.tagRow}>
            {dish.dietTags.map(tag => <DietTagChip key={tag} tag={tag} />)}
          </View>
          <Text style={styles.sectionLabel}>About this dish</Text>
          <Text style={styles.description}>{dish.description}</Text>
          <Text style={styles.sectionLabel}>Ingredients</Text>
          <View style={styles.ingredientsRow}>
            {dish.ingredients.split(', ').map(ing => (
              <View key={ing} style={styles.ingredientChip}>
                <Text style={styles.ingredientText}>{ing}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quantity + Add to Cart */}
        <View style={styles.orderSection}>
          <View style={styles.qtySelector}>
            <Pressable style={styles.qtyBtn} onPress={() => setQuantity(q => Math.max(1, q - 1))}>
              <Minus size={16} color={Colors.primary[600]} />
            </Pressable>
            <Text style={styles.qtyText}>{quantity}</Text>
            <Pressable style={styles.qtyBtn} onPress={() => setQuantity(q => q + 1)}>
              <Plus size={16} color={Colors.primary[600]} />
            </Pressable>
          </View>
          <Pressable style={styles.addToCartBtn} onPress={handleAddToCart}>
            <ShoppingBag size={18} color="#fff" />
            <Text style={styles.addToCartText}>
              Add to Cart — ${(dish.price * quantity).toFixed(2)}
            </Text>
          </Pressable>
        </View>

        {/* Similar Dishes */}
        <View style={styles.similarSection}>
          <Text style={styles.similarTitle}>You Might Also Like</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.similarList}
          >
            {otherDishes.map(similar => (
              <Pressable
                key={similar.id}
                style={styles.similarCard}
                onPress={() => navigation.replace('DishDetail', { dishId: similar.id })}
              >
                <Image source={similar.image} style={styles.similarImage} resizeMode="cover" />
                <View style={styles.similarInfo}>
                  <Text style={styles.similarName} numberOfLines={1}>{similar.name}</Text>
                  <Text style={styles.similarIngredients} numberOfLines={1}>{similar.ingredients}</Text>
                  <View style={styles.similarBottom}>
                    <Text style={styles.similarPrice}>${similar.price.toFixed(2)}</Text>
                    <Pressable
                      style={styles.similarAddBtn}
                      onPress={() => addItem({
                        itemId: similar.id,
                        restaurantId: similar.restaurantId,
                        name: similar.name,
                        price: similar.price,
                        image: similar.image,
                      })}
                    >
                      <Plus size={14} color="#fff" />
                    </Pressable>
                  </View>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>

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
      margin: 8,
    },
    scrollContent: {
      paddingBottom: 20,
    },
    heroImage: {
      width: '100%',
      height: '100%',
    },
    heroOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
    },
    backCircleBtn: {
      margin: 14,
      width: 38,
      height: 38,
      borderRadius: 19,
      backgroundColor: 'rgba(255,255,255,0.92)',
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
      elevation: 3,
    },
    infoCard: {
      backgroundColor: colors.card,
      marginHorizontal: 14,
      marginTop: -20,
      borderRadius: 20,
      padding: 18,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.09,
      shadowRadius: 8,
      elevation: 4,
      gap: 10,
    },
    nameRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    dishName: {
      fontSize: 22,
      fontWeight: '800',
      color: colors.text.primary,
      flex: 1,
      marginRight: 12,
      lineHeight: 28,
    },
    dishPrice: {
      fontSize: 22,
      fontWeight: '800',
      color: Colors.primary[600],
      paddingTop: 2,
    },
    tagRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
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
    sectionLabel: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.text.muted,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
      marginTop: 4,
    },
    description: {
      fontSize: 14,
      color: colors.text.secondary,
      lineHeight: 21,
      marginTop: -4,
    },
    ingredientsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: -4,
    },
    ingredientChip: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    ingredientText: {
      fontSize: 13,
      color: colors.text.secondary,
      fontWeight: '500',
    },
    orderSection: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: 14,
      marginTop: 16,
      gap: 12,
    },
    qtySelector: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 14,
      borderWidth: 1.5,
      borderColor: Colors.primary[200],
      overflow: 'hidden',
    },
    qtyBtn: {
      width: 40,
      height: 48,
      justifyContent: 'center',
      alignItems: 'center',
    },
    qtyText: {
      fontSize: 16,
      fontWeight: '800',
      color: colors.text.primary,
      minWidth: 28,
      textAlign: 'center',
    },
    addToCartBtn: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: Colors.primary[500],
      borderRadius: 14,
      paddingVertical: 14,
      gap: 8,
      shadowColor: Colors.primary[600],
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.28,
      shadowRadius: 8,
      elevation: 5,
    },
    addToCartText: {
      fontSize: 15,
      fontWeight: '700',
      color: '#fff',
    },
    similarSection: {
      marginTop: 28,
      paddingHorizontal: 14,
    },
    similarTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.text.primary,
      marginBottom: 14,
    },
    similarList: {
      gap: 12,
      paddingBottom: 4,
    },
    similarCard: {
      width: 150,
      backgroundColor: colors.card,
      borderRadius: 14,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.07,
      shadowRadius: 4,
      elevation: 2,
    },
    similarImage: {
      width: '100%',
      height: 100,
    },
    similarInfo: {
      padding: 10,
      gap: 3,
    },
    similarName: {
      fontSize: 13,
      fontWeight: '700',
      color: colors.text.primary,
    },
    similarIngredients: {
      fontSize: 11,
      color: colors.text.muted,
    },
    similarBottom: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 6,
    },
    similarPrice: {
      fontSize: 13,
      fontWeight: '700',
      color: Colors.primary[600],
    },
    similarAddBtn: {
      width: 26,
      height: 26,
      borderRadius: 13,
      backgroundColor: Colors.primary[500],
      justifyContent: 'center',
      alignItems: 'center',
    },
    notFoundWrap: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      gap: 12,
    },
    notFoundText: {
      fontSize: 16,
      color: colors.text.muted,
    },
  }), [colors]);
}
