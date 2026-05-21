import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStackNavigator from './HomeScreenNavigator';
import SearchScreen from '../screens/tabs/SearchScreen';
import OrdersScreen from '../screens/tabs/OrdersScreen';
import ProfileStackNavigator from './ProfileStackNavigator';
import { Birdhouse, Box, SearchCodeIcon } from 'lucide-react-native';
import { User } from 'lucide-react-native/icons';
import Colors from '../constant/colors';
import { useTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary[600],
        tabBarInactiveTintColor: colors.text.muted,
        tabBarLabelStyle: {
          fontWeight: '600',
        },
        tabBarStyle: {
          height: 80,
          paddingTop: 10,
          paddingBottom: 10,
          borderTopWidth: 1,
          borderTopColor: colors.border.light,
          backgroundColor: colors.tabBar,
          elevation: 10,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <Birdhouse
              color={focused ? Colors.primary[600] : colors.text.muted}
              size={24}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Box
              color={focused ? Colors.primary[600] : colors.text.muted}
              size={24}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <User
              color={focused ? Colors.primary[600] : colors.text.muted}
              size={24}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
