import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Bell,
  ChevronRight,
  CreditCard,
  HelpCircle,
  LogOut,
  MapPin,
  Package,
  Settings,
} from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../constant/colors';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { ProfileStackParamList, TabParamList } from '../../navigation/types';

type UserData = {
  username: string;
  email: string;
};

type MenuItemDef = {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  danger?: boolean;
};

function MenuRow({ icon, label, onPress, danger = false }: MenuItemDef) {
  const { colors } = useTheme();
  const styles = useStyles();
  return (
    <Pressable style={styles.menuRow} onPress={onPress}>
      <View style={[styles.menuIconWrap, danger && styles.menuIconWrapDanger]}>
        {icon}
      </View>
      <Text style={[styles.menuLabel, danger && styles.menuLabelDanger]}>{label}</Text>
      <ChevronRight size={18} color={danger ? Colors.status.danger : colors.border.dark} />
    </Pressable>
  );
}

type Props = NativeStackScreenProps<ProfileStackParamList, 'ProfileMain'>;

export default function ProfileScreen({ navigation }: Props) {
  const { logout } = useAuth();
  const { colors } = useTheme();
  const styles = useStyles();
  const tabNavigation = useNavigation<BottomTabNavigationProp<TabParamList>>();
  const [user, setUser] = useState<UserData | null>(null);

  useEffect(() => {
    AsyncStorage.getItem('user').then(raw => {
      if (raw) {
        try {
          setUser(JSON.parse(raw) as UserData);
        } catch {
          // ignore malformed data
        }
      }
    });
  }, []);

  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : '??';

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: logout },
    ]);
  };

  const menuItems: MenuItemDef[] = [
    {
      icon: <Package size={20} color={Colors.primary[600]} />,
      label: 'My Orders',
      onPress: () => tabNavigation.navigate('Orders'),
    },
    {
      icon: <MapPin size={20} color={Colors.primary[600]} />,
      label: 'Saved Addresses',
      onPress: () => navigation.navigate('AddressBook'),
    },
    {
      icon: <CreditCard size={20} color={Colors.primary[600]} />,
      label: 'Payment Methods',
      onPress: () => {},
    },
    {
      icon: <Bell size={20} color={Colors.primary[600]} />,
      label: 'Notifications',
      onPress: () => {},
    },
    {
      icon: <Settings size={20} color={Colors.primary[600]} />,
      label: 'Settings',
      onPress: () => navigation.navigate('Settings'),
    },
    {
      icon: <HelpCircle size={20} color={Colors.primary[600]} />,
      label: 'Help & Support',
      onPress: () => {},
    },
  ];

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: colors.header }}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{user?.username ?? 'Guest'}</Text>
            <Text style={styles.userEmail}>{user?.email ?? ''}</Text>
          </View>
        </View>

        <View style={styles.menuCard}>
          {menuItems.map((item, idx) => (
            <View key={item.label}>
              <MenuRow {...item} />
              {idx < menuItems.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        <View style={[styles.menuCard, { marginTop: 16 }]}>
          <MenuRow
            icon={<LogOut size={20} color={Colors.status.danger} />}
            label="Log Out"
            onPress={handleLogout}
            danger
          />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

function useStyles() {
  const { colors } = useTheme();
  return useMemo(() => StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.screen,
    },
    header: {
      height: 52,
      justifyContent: 'center',
      paddingHorizontal: 20,
      backgroundColor: colors.header,
      borderBottomWidth: 1,
      borderBottomColor: colors.border.light,
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.text.primary,
    },
    profileSection: {
      alignItems: 'center',
      paddingVertical: 28,
      gap: 12,
      backgroundColor: colors.card,
      marginBottom: 16,
    },
    avatarCircle: {
      width: 84,
      height: 84,
      borderRadius: 42,
      backgroundColor: Colors.primary[500],
      justifyContent: 'center',
      alignItems: 'center',
    },
    avatarText: {
      fontSize: 28,
      fontWeight: '800',
      color: '#fff',
    },
    profileInfo: {
      alignItems: 'center',
      gap: 4,
    },
    userName: {
      fontSize: 20,
      fontWeight: '700',
      color: colors.text.primary,
    },
    userEmail: {
      fontSize: 14,
      color: colors.text.muted,
    },
    menuCard: {
      backgroundColor: colors.card,
      marginHorizontal: 14,
      borderRadius: 16,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.06,
      shadowRadius: 4,
      elevation: 2,
    },
    menuRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 14,
      gap: 14,
    },
    menuIconWrap: {
      width: 38,
      height: 38,
      borderRadius: 10,
      backgroundColor: Colors.primary[50],
      justifyContent: 'center',
      alignItems: 'center',
    },
    menuIconWrapDanger: {
      backgroundColor: '#FFEBEE',
    },
    menuLabel: {
      flex: 1,
      fontSize: 15,
      fontWeight: '500',
      color: colors.text.primary,
    },
    menuLabelDanger: {
      color: Colors.status.danger,
    },
    divider: {
      height: 1,
      backgroundColor: colors.border.light,
      marginLeft: 68,
    },
  }), [colors]);
}
