export type HomeStackParamList = {
  HomeMain: undefined;
  RestaurantDetail: { restaurantId: string };
  DishDetail: { dishId: string };
  Cart: undefined;
};

export type ProfileStackParamList = {
  ProfileMain: undefined;
  AddressBook: undefined;
  Settings: undefined;
};

export type TabParamList = {
  Home: undefined;
  Search: undefined;
  Orders: undefined;
  Profile: undefined;
};
