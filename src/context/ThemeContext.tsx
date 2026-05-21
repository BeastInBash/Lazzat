import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeColors = {
  screen: string;
  card: string;
  header: string;
  input: string;
  tabBar: string;
  backgroundSecondary: string;
  tintedCard: string;
  text: {
    primary: string;
    secondary: string;
    muted: string;
    light: string;
  };
  border: {
    light: string;
    medium: string;
    dark: string;
  };
};

const LIGHT: ThemeColors = {
  screen:              '#F4F7F1',
  card:                '#FFFFFF',
  header:              '#FFFFFF',
  input:               '#F4F7F1',
  tabBar:              '#FFFFFF',
  backgroundSecondary: '#E9EFE5',
  tintedCard:          '#EEF6EE',
  text: {
    primary:   '#111111',
    secondary: '#5F655F',
    muted:     '#8C928C',
    light:     '#FFFFFF',
  },
  border: {
    light:  '#D6DDD2',
    medium: '#B8C0B8',
    dark:   '#6F7A6F',
  },
};

// Deep forest-green dark palette — complements the app's primary green (#6BA368)
const DARK: ThemeColors = {
  screen:              '#0F1A0F',
  card:                '#1A2B1A',
  header:              '#152415',
  input:               '#1E301E',
  tabBar:              '#152415',
  backgroundSecondary: '#1E301E',
  tintedCard:          '#1C2C1C',
  text: {
    primary:   '#EEF2EE',
    secondary: '#A0B5A0',
    muted:     '#678067',
    light:     '#FFFFFF',
  },
  border: {
    light:  '#253A25',
    medium: '#2F4A2F',
    dark:   '#3D603D',
  },
};

type ThemeContextType = {
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
};

const STORAGE_KEY = 'theme';

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then(raw => {
      if (raw === 'dark') setIsDark(true);
    });
  }, []);

  const toggleTheme = async () => {
    const next = !isDark;
    setIsDark(next);
    await AsyncStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
  };

  const colors = useMemo(() => (isDark ? DARK : LIGHT), [isDark]);

  return (
    <ThemeContext.Provider value={{ colors, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
