import React, { useMemo } from 'react';
import {
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { Search } from 'lucide-react-native';
import Colors from '../constant/colors';
import { useTheme } from '../context/ThemeContext';

type SearchInputProps = TextInputProps & {
  containerStyle?: StyleProp<ViewStyle>;
};

export default function SearchInput({ containerStyle, ...props }: SearchInputProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 14,
      paddingHorizontal: 14,
      height: 46,
      borderWidth: 1,
      borderColor: colors.border.light,
    },
    iconWrap: {
      marginRight: 8,
    },
    input: {
      flex: 1,
      fontSize: 14,
      color: colors.text.primary,
    },
  }), [colors]);

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.iconWrap}>
        <Search size={18} color={colors.text.muted} />
      </View>
      <TextInput
        style={styles.input}
        placeholderTextColor={colors.text.muted}
        returnKeyType="search"
        {...props}
      />
    </View>
  );
}
