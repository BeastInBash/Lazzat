import React, { useMemo } from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import Colors from '../constant/colors';
import { useTheme } from '../context/ThemeContext';

type CustomInputProps = TextInputProps & {
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  label?: string;
  labelStyle?: StyleProp<TextStyle>;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

export default function CustomInput({
  containerStyle,
  inputStyle,
  label,
  labelStyle,
  leftIcon,
  rightIcon,
  ...props
}: CustomInputProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => StyleSheet.create({
    wrapper: {
      width: '100%',
      gap: 8,
    },
    label: {
      fontSize: 15,
      fontWeight: '600',
      color: colors.text.primary,
      marginLeft: 4,
    },
    container: {
      width: '100%',
      height: 58,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.input,
      borderWidth: 1,
      borderColor: colors.border.medium,
      borderRadius: 18,
      paddingHorizontal: 16,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: colors.text.primary,
    },
  }), [colors]);

  return (
    <View style={styles.wrapper}>
      {label && (
        <Text style={[styles.label, labelStyle]}>{label}</Text>
      )}
      <View style={[styles.container, containerStyle]}>
        {leftIcon}
        <TextInput
          placeholderTextColor={colors.text.muted}
          style={[styles.input, inputStyle]}
          {...props}
        />
        {rightIcon}
      </View>
    </View>
  );
}
