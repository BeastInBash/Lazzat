import React, { useState } from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { EyeIcon, EyeOffIcon, Key, LogInIcon, Mail, User2 } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Background from '../../components/background/background';
import CustomInput from '../../components/Input';
import PressableButton from '../../components/PressableButton';
import { checkPasswordStrength } from '../../helper';
import Colors from '../../constant/colors';
import { useTheme } from '../../context/ThemeContext';

export default function Signup({ navigation }: any) {
  const { colors, isDark } = useTheme();

  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  const passwordStrength = checkPasswordStrength(formData.password);

  const handleSignup = async () => {
    try {
      await AsyncStorage.setItem('user', JSON.stringify(formData));
      navigation.navigate('Login');
    } catch (error) {
      console.log(error);
    }
  };

  const inputContainerStyle = {
    backgroundColor: colors.input,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border.medium,
    gap: 12,
  };

  const iconColor = isDark ? Colors.primary[400] : Colors.primary[700];

  return (
    <Background>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Image source={require('../../../assets/logo.png')} style={styles.logo} />

            <Text style={[styles.title, isDark && styles.titleDark]}>Signup</Text>
            <Text style={styles.subtitle}>Create your account</Text>

            <CustomInput
              label="Username"
              placeholder="Enter your username"
              value={formData.username}
              onChangeText={text => setFormData({ ...formData, username: text })}
              containerStyle={inputContainerStyle}
              inputStyle={{ color: colors.text.primary }}
              leftIcon={<User2 size={20} color={iconColor} />}
            />

            <CustomInput
              label="Email"
              placeholder="Enter your email"
              value={formData.email}
              onChangeText={text => setFormData({ ...formData, email: text })}
              keyboardType="email-address"
              autoCapitalize="none"
              containerStyle={inputContainerStyle}
              inputStyle={{ color: colors.text.primary }}
              leftIcon={<Mail size={20} color={iconColor} />}
            />

            <CustomInput
              label="Password"
              placeholder="Enter your password"
              value={formData.password}
              onChangeText={text => setFormData({ ...formData, password: text })}
              secureTextEntry={!showPassword}
              containerStyle={inputContainerStyle}
              inputStyle={{ color: colors.text.primary }}
              leftIcon={<Key size={22} color={iconColor} />}
              rightIcon={
                <Pressable onPress={() => setShowPassword(p => !p)} hitSlop={10}>
                  {showPassword
                    ? <EyeOffIcon size={22} color={iconColor} />
                    : <EyeIcon    size={22} color={iconColor} />
                  }
                </Pressable>
              }
            />

            {formData.password.length > 0 && (
              <View style={styles.passwordStrengthContainer}>
                <View style={styles.passwordTextContainer}>
                  <Text style={[styles.passwordLabel, { color: colors.text.muted }]}>
                    Password Strength
                  </Text>
                  <Text style={[styles.passwordStrengthText, { color: passwordStrength.color }]}>
                    {passwordStrength.label}
                  </Text>
                </View>
                <View style={[styles.progressTrack, { backgroundColor: colors.border.light }]}>
                  <View
                    style={[
                      styles.progressBar,
                      { width: passwordStrength.width, backgroundColor: passwordStrength.color },
                    ]}
                  />
                </View>
              </View>
            )}

            <PressableButton
              title="Submit"
              containerStyle={{ marginTop: 10, borderRadius: 16 }}
              leftIcon={<LogInIcon size={20} color={Colors.primary[50]} />}
              onPress={handleSignup}
            />

            <View style={styles.footer}>
              <Text style={[styles.footerText, { color: colors.text.muted }]}>
                Already have an account?
              </Text>
              <Pressable onPress={() => navigation.navigate('Login')}>
                <Text style={[styles.loginLink, isDark && styles.loginLinkDark]}>Login</Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </Background>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 60,
    paddingBottom: 40,
    gap: 18,
  },
  logo: {
    width: 120,
    height: 120,
    alignSelf: 'center',
    marginBottom: 6,
  },
  title: {
    fontSize: 38,
    fontWeight: '800',
    color: Colors.primary[700],
    textAlign: 'center',
  },
  titleDark: {
    color: Colors.primary[300],
  },
  subtitle: {
    textAlign: 'center',
    color: Colors.neutral[400],
    fontSize: 15,
    marginBottom: 8,
  },
  passwordStrengthContainer: {
    width: '100%',
    marginTop: -6,
    marginBottom: 4,
  },
  passwordTextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  passwordLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  passwordStrengthText: {
    fontSize: 13,
    fontWeight: '700',
  },
  progressTrack: {
    width: '100%',
    height: 6,
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 999,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    gap: 4,
  },
  footerText: {
    fontSize: 14,
  },
  loginLink: {
    color: Colors.primary[700],
    fontWeight: '700',
    fontSize: 14,
  },
  loginLinkDark: {
    color: Colors.primary[300],
  },
});
