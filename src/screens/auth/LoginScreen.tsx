import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Background from '../../components/background/background';
import CustomInput from '../../components/Input';
import { EyeIcon, EyeOffIcon, Key, LogInIcon, Mail, User } from 'lucide-react-native';
import Colors from '../../constant/colors';
import PressableButton from '../../components/PressableButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function LoginScreen({ navigation }: any) {
  const { login } = useAuth();
  const { colors, isDark } = useTheme();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    try {
      await AsyncStorage.setItem('isAuthenticated', 'true');
      login();
    } catch (error) {
      console.log(error);
    }
  };

  const inputContainerStyle = {
    backgroundColor: colors.input,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border.medium,
    gap: 10,
    alignItems: 'center' as const,
  };

  const iconColor = isDark ? Colors.primary[400] : Colors.primary[700];

  return (
    <Background>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Image source={require('../../../assets/logo.png')} style={styles.logo} />

        <Text style={[styles.loginText, isDark && styles.loginTextDark]}>Login</Text>

        <CustomInput
          placeholder="Enter your email"
          value={formData.email}
          onChangeText={text => setFormData({ ...formData, email: text })}
          keyboardType="email-address"
          autoCapitalize="none"
          containerStyle={inputContainerStyle}
          inputStyle={{ color: colors.text.primary, flex: 1 }}
          leftIcon={<Mail size={20} color={iconColor} />}
        />

        <CustomInput
          placeholder="Enter your password"
          value={formData.password}
          onChangeText={text => setFormData({ ...formData, password: text })}
          secureTextEntry={!showPassword}
          containerStyle={inputContainerStyle}
          inputStyle={{ color: colors.text.primary, flex: 1 }}
          leftIcon={<Key size={20} color={iconColor} />}
          rightIcon={
            <Pressable onPress={() => setShowPassword(p => !p)}>
              {showPassword
                ? <EyeOffIcon size={24} color={iconColor} />
                : <EyeIcon    size={24} color={iconColor} />
              }
            </Pressable>
          }
        />

        <View style={styles.buttonContainer}>
          <PressableButton
            title="Signup"
            containerStyle={{ flex: 1, backgroundColor: Colors.secondary[500] }}
            leftIcon={<User size={20} color={Colors.primary[50]} />}
            onPress={() => navigation.navigate('Signup')}
          />
          <PressableButton
            title="Submit"
            containerStyle={{ flex: 1 }}
            leftIcon={<LogInIcon size={20} color={Colors.primary[50]} />}
            onPress={handleLogin}
          />
        </View>
      </KeyboardAvoidingView>
    </Background>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    gap: 20,
  },
  logo: {
    width: 150,
    height: 150,
  },
  loginText: {
    fontSize: 36,
    fontWeight: '600',
    color: Colors.primary[600],
  },
  loginTextDark: {
    color: Colors.primary[300],
  },
  buttonContainer: {
    width: '100%',
    flexDirection: 'row',
    gap: 14,
    marginTop: 10,
  },
});
