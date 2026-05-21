import React from 'react';
import { Image, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRightIcon } from 'lucide-react-native';
import Colors from '../../constant/colors';
import { useTheme } from '../../context/ThemeContext';

export default function OnboardingScreen({ navigation }: any) {
  const { isDark } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground
        source={require('../../../assets/background.png')}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={[styles.overlay, isDark && styles.darkOverlay]}>
          <Image source={require('../../../assets/logo.png')} style={styles.logo} />
          <Text style={[styles.branding, isDark && styles.brandingDark]}>
            Welcome to Lazzat
          </Text>
          <Image
            source={require('../../../assets/organic-onboarding.jpg')}
            style={styles.heroImage}
          />
          <Text style={[styles.headingText, isDark && styles.headingTextDark]}>
            Nourish your body with nature's best
          </Text>
          <Text style={styles.subText}>
            Fresh organic harvests delivered from the farm straight to your doorstep.
          </Text>

          <Pressable style={styles.getStarted} onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.pressableText}>Get Started</Text>
            <ArrowRightIcon color={Colors.neutral[50]} size={24} />
          </Pressable>

          <Pressable
            style={[styles.loginBtn, isDark && styles.loginBtnDark]}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={[styles.loginText, isDark && styles.loginTextDark]}>
              I already have an account
            </Text>
          </Pressable>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 8,
  },
  darkOverlay: {
    backgroundColor: 'rgba(0,0,0,0.72)',
  },
  logo: {
    width: 150,
    height: 150,
  },
  branding: {
    fontSize: 28,
    marginBottom: 12,
    color: Colors.primary[700],
    fontWeight: '900',
  },
  brandingDark: {
    color: Colors.primary[300],
  },
  heroImage: {
    width: 300,
    height: 300,
    borderRadius: 20,
    marginBottom: 8,
  },
  headingText: {
    fontSize: 28,
    color: '#000000',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 4,
  },
  headingTextDark: {
    color: '#EEF2EE',
  },
  subText: {
    fontSize: 15,
    color: Colors.neutral[400],
    textAlign: 'center',
    marginHorizontal: 10,
    lineHeight: 22,
  },
  getStarted: {
    backgroundColor: Colors.primary[500],
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginTop: 10,
    width: 300,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  pressableText: {
    fontSize: 14,
    color: Colors.primary[50],
    textAlign: 'center',
    fontWeight: '600',
  },
  loginBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.primary[900],
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginTop: 6,
    width: 300,
  },
  loginBtnDark: {
    borderColor: Colors.primary[300],
  },
  loginText: {
    fontSize: 14,
    color: Colors.primary[900],
    textAlign: 'center',
    fontWeight: '500',
  },
  loginTextDark: {
    color: Colors.primary[300],
  },
});
