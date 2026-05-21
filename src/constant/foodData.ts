import { ImageSourcePropType } from 'react-native';

// ─── Shared types ───────────────────────────────────────────────────────────

export type DietTag =
  | 'VEGAN'
  | 'GLUTEN FREE'
  | 'HIGH PROTEIN'
  | 'OMEGA 3'
  | 'HALAL'
  | 'SPICY'
  | 'DAIRY FREE';

// ─── Listing types (HomeScreen) ────────────────────────────────────────────

export type Category = {
  id: string;
  name: string;
};

export type FeaturedRestaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  tags: string[];
  image: ImageSourcePropType;
};

export type PopularDish = {
  id: string;
  name: string;
  description: string;
  ingredients: string;
  price: number;
  image: ImageSourcePropType;
  dietTags: DietTag[];
  category: string;
  restaurantId: string;
};

// ─── Detail types (RestaurantDetailsScreen) ────────────────────────────────


export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: ImageSourcePropType;
  dietTags: DietTag[];
  cardStyle: 'large' | 'compact';
};

export type MenuSection = {
  id: string;
  title: string;
  tabId: string;
  items: MenuItem[];
};

export type MenuTab = {
  id: string;
  label: string;
};

export type RestaurantDetail = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  distance: string;
  heroImage: ImageSourcePropType;
  menuTabs: MenuTab[];
  menuSections: MenuSection[];
};

// ─── Home data ─────────────────────────────────────────────────────────────

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Salads' },
  { id: '2', name: 'Bowls' },
  { id: '3', name: 'Smoothies' },
  { id: '4', name: 'Wraps' },
  { id: '5', name: 'Soups' },
];

export const FEATURED_RESTAURANTS: FeaturedRestaurant[] = [
  {
    id: '1',
    name: 'Garden Harvest Kitchen',
    cuisine: 'Organic • Bowls • Plant-Based',
    rating: 4.9,
    deliveryTime: '15-25 min',
    tags: ['Gluten Free', 'Vegan'],
    image: require('../../assets/restraunts/restraunt1.jpg'),
  },
  {
    id: '2',
    name: 'Desi Delights',
    cuisine: 'Indian • Traditional • Comfort',
    rating: 4.7,
    deliveryTime: '30 min',
    tags: ['Tasty', 'Spicy'],
    image: require('../../assets/restraunts/restraunt2.jpg'),
  },
  {
    id: '3',
    name: 'Grill House',
    cuisine: 'BBQ • Grilled • Street Food',
    rating: 4.5,
    deliveryTime: '25 min',
    tags: ['Tasty', 'Non-Veg'],
    image: require('../../assets/restraunts/restraunt3.jpg'),
  },
];

export const POPULAR_DISHES: PopularDish[] = [
  {
    id: '1',
    name: 'Avocado Toast',
    description:
      'Creamy smashed avocado on toasted sourdough, topped with radish slices, chili flakes, and a drizzle of cold-pressed olive oil.',
    ingredients: 'Sourdough, Radish, Chili',
    price: 12.5,
    image: require('../../assets/salad.jpg'),
    dietTags: ['VEGAN', 'DAIRY FREE'],
    category: 'toast',
    restaurantId: '1',
  },
  {
    id: '2',
    name: 'Quinoa Power Bowl',
    description:
      'Tri-color quinoa loaded with massaged kale, roasted seasonal vegetables, and a creamy tahini dressing.',
    ingredients: 'Quinoa, Kale, Tahini',
    price: 15.0,
    image: require('../../assets/salad.jpg'),
    dietTags: ['VEGAN', 'GLUTEN FREE', 'HIGH PROTEIN'],
    category: 'bowl',
    restaurantId: '1',
  },
  {
    id: '3',
    name: 'Daal Chawal',
    description:
      'Slow-cooked yellow lentils seasoned with cumin, turmeric, and whole spices, served over perfectly steamed basmati rice.',
    ingredients: 'Lentils, Basmati Rice, Spices',
    price: 9.5,
    image: require('../../assets/daal-chawal.jpg'),
    dietTags: ['VEGAN', 'GLUTEN FREE', 'HALAL'],
    category: 'rice',
    restaurantId: '2',
  },
  {
    id: '4',
    name: 'Seekh Kabab',
    description:
      'Juicy minced beef seekh kababs packed with fresh herbs and warm spices, char-grilled and served with mint chutney.',
    ingredients: 'Minced Meat, Herbs, Spices',
    price: 14.0,
    image: require('../../assets/kabaab.jpg'),
    dietTags: ['HALAL', 'HIGH PROTEIN', 'SPICY'],
    category: 'grill',
    restaurantId: '3',
  },
];

// ─── Restaurant detail data ─────────────────────────────────────────────────

export const RESTAURANT_DETAILS: RestaurantDetail[] = [
  {
    id: '1',
    name: 'Garden Harvest Kitchen',
    cuisine: 'Organic • Bowls • Plant-Based',
    rating: 4.9,
    reviewCount: 120,
    deliveryTime: '15-25 min',
    distance: '1.2 km',
    heroImage: require('../../assets/restraunts/restraunt1.jpg'),
    menuTabs: [
      { id: 'main', label: 'Main' },
      { id: 'sides', label: 'Sides' },
      { id: 'drinks', label: 'Drinks' },
      { id: 'desserts', label: 'Desserts' },
    ],
    menuSections: [
      {
        id: 'signature-bowls',
        title: 'Signature Bowls',
        tabId: 'main',
        items: [
          {
            id: 'ghk-1',
            name: 'Sun-Drenched Quinoa Bowl',
            description:
              'Tri-color quinoa, massaged kale, roasted seasonal roots, avocado, and house tahini dressing.',
            price: 16.5,
            image: require('../../assets/salad.jpg'),
            dietTags: ['VEGAN', 'GLUTEN FREE'],
            cardStyle: 'large',
          },
          {
            id: 'ghk-2',
            name: 'Harvest Salmon Bowl',
            description:
              'Sustainably sourced salmon, edamame, cucumber, pickled ginger over nutty black rice.',
            price: 18.0,
            image: require('../../assets/salad.jpg'),
            dietTags: ['HIGH PROTEIN', 'OMEGA 3'],
            cardStyle: 'large',
          },
        ],
      },
      {
        id: 'seasonal-sides-main',
        title: 'Seasonal Sides',
        tabId: 'main',
        items: [
          {
            id: 'ghk-3',
            name: 'Artisan Sourdough',
            description: 'House-fermented 24hr loaf',
            price: 4.5,
            image: require('../../assets/salad.jpg'),
            dietTags: ['VEGAN'],
            cardStyle: 'compact',
          },
          {
            id: 'ghk-4',
            name: 'Small Avocado Side',
            description: 'Half hass avocado with chili flakes',
            price: 3.5,
            image: require('../../assets/salad.jpg'),
            dietTags: ['VEGAN', 'GLUTEN FREE'],
            cardStyle: 'compact',
          },
        ],
      },
      {
        id: 'garden-sides',
        title: 'Garden Sides',
        tabId: 'sides',
        items: [
          {
            id: 'ghk-5',
            name: 'Roasted Sweet Potato',
            description: 'Caramelized sweet potato wedges with fresh herbs',
            price: 5.5,
            image: require('../../assets/salad.jpg'),
            dietTags: ['VEGAN', 'GLUTEN FREE'],
            cardStyle: 'compact',
          },
          {
            id: 'ghk-6',
            name: 'Steamed Brown Rice',
            description: 'Organic whole-grain brown rice, perfectly steamed',
            price: 3.0,
            image: require('../../assets/salad.jpg'),
            dietTags: ['VEGAN', 'GLUTEN FREE'],
            cardStyle: 'compact',
          },
          {
            id: 'ghk-7',
            name: 'Green Salad',
            description: 'Mixed garden greens with lemon vinaigrette',
            price: 6.0,
            image: require('../../assets/salad.jpg'),
            dietTags: ['VEGAN', 'GLUTEN FREE', 'DAIRY FREE'],
            cardStyle: 'compact',
          },
        ],
      },
      {
        id: 'cold-drinks',
        title: 'Cold Drinks',
        tabId: 'drinks',
        items: [
          {
            id: 'ghk-8',
            name: 'Green Smoothie',
            description: 'Spinach, banana, mango, coconut water',
            price: 7.5,
            image: require('../../assets/salad.jpg'),
            dietTags: ['VEGAN', 'GLUTEN FREE'],
            cardStyle: 'compact',
          },
          {
            id: 'ghk-9',
            name: 'Cold Brew Lemonade',
            description: 'House cold brew, fresh lemon, mint, agave',
            price: 5.5,
            image: require('../../assets/salad.jpg'),
            dietTags: ['VEGAN', 'DAIRY FREE'],
            cardStyle: 'compact',
          },
        ],
      },
      {
        id: 'sweet-treats',
        title: 'Sweet Treats',
        tabId: 'desserts',
        items: [
          {
            id: 'ghk-10',
            name: 'Chia Seed Pudding',
            description: 'Coconut milk chia pudding with seasonal berries',
            price: 6.5,
            image: require('../../assets/salad.jpg'),
            dietTags: ['VEGAN', 'GLUTEN FREE'],
            cardStyle: 'compact',
          },
          {
            id: 'ghk-11',
            name: 'Raw Brownie Bites',
            description: 'Dates, almonds, cacao — no bake, no guilt',
            price: 5.0,
            image: require('../../assets/salad.jpg'),
            dietTags: ['VEGAN', 'GLUTEN FREE', 'DAIRY FREE'],
            cardStyle: 'compact',
          },
        ],
      },
    ],
  },
  {
    id: '2',
    name: 'Desi Delights',
    cuisine: 'Indian • Traditional • Comfort',
    rating: 4.7,
    reviewCount: 98,
    deliveryTime: '30 min',
    distance: '2.1 km',
    heroImage: require('../../assets/restraunts/restraunt2.jpg'),
    menuTabs: [
      { id: 'main', label: 'Mains' },
      { id: 'rice', label: 'Rice' },
      { id: 'breads', label: 'Breads' },
      { id: 'drinks', label: 'Drinks' },
    ],
    menuSections: [
      {
        id: 'dd-classics',
        title: 'Indian Classics',
        tabId: 'main',
        items: [
          {
            id: 'dd-1',
            name: 'Chicken Karahi',
            description:
              'Tender chicken cooked in a wok with tomatoes, ginger, and fragrant spices.',
            price: 17.5,
            image: require('../../assets/kabaab.jpg'),
            dietTags: ['HALAL', 'SPICY'],
            cardStyle: 'large',
          },
          {
            id: 'dd-2',
            name: 'Daal Makhani',
            description:
              'Slow-cooked black lentils with butter, cream, and aromatic spices.',
            price: 13.0,
            image: require('../../assets/daal-chawal.jpg'),
            dietTags: ['VEGAN', 'GLUTEN FREE'],
            cardStyle: 'large',
          },
        ],
      },
      {
        id: 'dd-rice',
        title: 'Rice Dishes',
        tabId: 'rice',
        items: [
          {
            id: 'dd-3',
            name: 'Chicken Biryani',
            description: 'Fragrant basmati rice layered with spiced chicken',
            price: 14.5,
            image: require('../../assets/daal-chawal.jpg'),
            dietTags: ['HALAL'],
            cardStyle: 'compact',
          },
          {
            id: 'dd-4',
            name: 'Daal Chawal',
            description: 'Yellow lentils with steamed basmati rice',
            price: 9.5,
            image: require('../../assets/daal-chawal.jpg'),
            dietTags: ['VEGAN', 'GLUTEN FREE'],
            cardStyle: 'compact',
          },
        ],
      },
    ],
  },
  {
    id: '3',
    name: 'Grill House',
    cuisine: 'BBQ • Grilled • Street Food',
    rating: 4.5,
    reviewCount: 76,
    deliveryTime: '25 min',
    distance: '1.8 km',
    heroImage: require('../../assets/restraunts/restraunt3.jpg'),
    menuTabs: [
      { id: 'main', label: 'Grills' },
      { id: 'sides', label: 'Sides' },
      { id: 'drinks', label: 'Drinks' },
    ],
    menuSections: [
      {
        id: 'gh-signature',
        title: 'Signature Grills',
        tabId: 'main',
        items: [
          {
            id: 'gh-1',
            name: 'Seekh Kabab Platter',
            description:
              'Minced beef kababs with aromatic herbs, served with raita and naan.',
            price: 18.0,
            image: require('../../assets/kabaab.jpg'),
            dietTags: ['HALAL', 'HIGH PROTEIN'],
            cardStyle: 'large',
          },
          {
            id: 'gh-2',
            name: 'Chicken Tikka',
            description:
              'Marinated chicken pieces grilled over charcoal, served with green chutney.',
            price: 15.5,
            image: require('../../assets/kabaab.jpg'),
            dietTags: ['HALAL', 'SPICY', 'GLUTEN FREE'],
            cardStyle: 'large',
          },
        ],
      },
      {
        id: 'gh-sides',
        title: 'Grill Sides',
        tabId: 'sides',
        items: [
          {
            id: 'gh-3',
            name: 'Garlic Naan',
            description: 'Freshly baked naan with garlic butter',
            price: 3.5,
            image: require('../../assets/kabaab.jpg'),
            dietTags: ['HALAL'],
            cardStyle: 'compact',
          },
          {
            id: 'gh-4',
            name: 'Mint Raita',
            description: 'Chilled yogurt with fresh mint and cumin',
            price: 2.5,
            image: require('../../assets/salad.jpg'),
            dietTags: ['GLUTEN FREE'],
            cardStyle: 'compact',
          },
        ],
      },
    ],
  },
];
