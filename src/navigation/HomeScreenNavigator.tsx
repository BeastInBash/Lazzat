import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/home/HomeScreen";
import CartScreen from "../screens/home/CartScreen";
import RestaurantDetailsScreen from "../screens/home/RestaurantDetailsScreen";
import { HomeStackParamList } from "./types";
import DishDetailScreen from "../screens/home/DishDetailScreen";

const Stack = createNativeStackNavigator<HomeStackParamList>();
export default function HomeStackNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false
            }}
        >
            <Stack.Screen name="HomeMain" component={HomeScreen} />
            <Stack.Screen
            
                name="RestaurantDetail"
                component={RestaurantDetailsScreen}
            />

            <Stack.Screen
            
                name="DishDetail"
                component={DishDetailScreen}
            />
            <Stack.Screen name="Cart" component={CartScreen} />
        </Stack.Navigator>
    );
}
