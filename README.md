# Lazzat — Food Delivery App

A React Native food delivery application built with Expo. The name *Lazzat* (لذت) means "taste" or "flavour" — a fitting name for an app that connects users with great food.

## Features

- Onboarding flow with sign up and login
- Bottom-tab navigation: Home, Orders, Profile
- Restaurant listing and menu browsing
- Cart management
- Order history
- Address book
- Dark / Light theme with persistence
- Mock authentication via AsyncStorage (no backend required to run)

## Tech Stack

| Concern | Library / Version |
|---|---|
| Framework | Expo ~54.0.33 (New Architecture enabled) |
| React | 19.1.0 |
| React Native | 0.81.5 |
| Language | TypeScript ~5.9.2 (strict mode) |
| Navigation | React Navigation 7.x (native-stack, bottom-tabs, drawer) |
| State / Context | React Context API |
| Local Storage | AsyncStorage |
| Icons | Lucide React Native |
| Gestures | react-native-gesture-handler |
| Animations | react-native-reanimated |
| Styling | React Native `StyleSheet` |

## Prerequisites

Make sure you have the following installed before getting started:

- **Node.js** >= 18.x — [nodejs.org](https://nodejs.org)
- **npm** >= 9.x (comes with Node)
- **Expo CLI** — installed automatically via `npx`, or install globally:
  ```bash
  npm install -g expo-cli
  ```
- **EAS CLI** (only needed for building APK/IPA):
  ```bash
  npm install -g eas-cli
  ```
- A mobile device or emulator:
  - **Android**: Android Studio with an AVD, or a physical device with USB debugging on
  - **iOS**: Xcode with Simulator (macOS only), or a physical device
  - **Expo Go app** on your phone for the quickest start (scan QR code)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/BeastInBash/Lazzat.git
cd Lazzat
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm start
```

This opens the Expo dev server. From there:

| Action | How |
|---|---|
| Open on Android emulator | Press `a` |
| Open on iOS simulator | Press `i` |
| Open in browser | Press `w` |
| Scan QR with Expo Go | Use your phone camera |

### Alternative start commands

```bash
npm run android   # Launch directly on Android
npm run ios       # Launch directly on iOS
npm run web       # Launch in browser
```

## Building an APK (Android)

The project uses [EAS Build](https://docs.expo.dev/build/introduction/) for cloud builds.

### 1. Log in to your Expo account

```bash
eas login
```

### 2. Build a preview APK (internal distribution)

```bash
eas build --platform android --profile preview
```

This produces a shareable `.apk` you can install directly on any Android device. The build runs in the cloud — no local Android SDK required.

### 3. Build a production AAB (for Play Store)

```bash
eas build --platform android --profile production
```

> The `eas.json` file at the project root controls all build profiles.

## Project Structure

```
Lazzat/
├── App.tsx                        # Entry point — renders <RootNavigator />
├── index.ts                       # registerRootComponent
├── app.json                       # Expo config
├── eas.json                       # EAS build profiles
├── assets/                        # Images, icons, food photos
└── src/
    ├── components/
    │   ├── Input.tsx              # CustomInput with label, icon slots
    │   ├── PressableButton.tsx    # Button with loading state and icons
    │   ├── SearchInput.tsx        # Dedicated search field component
    │   └── background/
    │       └── background.tsx     # ImageBackground + SafeAreaView wrapper
    ├── constant/
    │   ├── colors.ts              # Full colour palette (primary, secondary, neutrals)
    │   └── foodData.ts            # Static food/restaurant data
    ├── context/
    │   ├── AuthContext.tsx        # Auth state (isAuthenticated, login, logout)
    │   ├── ThemeContext.tsx       # Dark/Light theme with AsyncStorage persistence
    │   ├── CartContext.tsx        # Cart items and totals
    │   ├── OrdersContext.tsx      # Order history
    │   └── AddressContext.tsx     # Saved addresses
    ├── helper.ts                  # checkPasswordStrength utility
    ├── navigation/
    │   ├── RootNavigator.tsx      # Auth gate
    │   ├── AuthNavigator.tsx      # Onboarding → Login → Signup
    │   ├── TabNavigator.tsx       # Bottom tabs
    │   ├── HomeScreenNavigator.tsx # Home → RestaurantDetails → Cart
    │   ├── ProfileStackNavigator.tsx # Profile sub-navigation
    │   └── types.ts               # Navigation type definitions
    └── screens/
        ├── SplashScreen.tsx
        ├── auth/
        │   ├── OnboardingScreen.tsx
        │   ├── LoginScreen.tsx
        │   └── SignupScreen.tsx
        ├── home/
        │   ├── HomeScreen.tsx
        │   ├── RestaurantDetailsScreen.tsx
        │   ├── DishDetailScreen.tsx
        │   └── CartScreen.tsx
        └── tabs/
            ├── SearchScreen.tsx
            ├── OrdersScreen.tsx
            ├── ProfileScreen.tsx
            ├── SettingsScreen.tsx
            └── AddressBookScreen.tsx
```

## Navigation Flow

```
RootNavigator
 ├─ (not logged in) ──→ AuthNavigator
 │     Onboarding → Signup → Login
 │
 └─ (logged in) ──→ TabNavigator (bottom tabs)
       ├── Home  →  HomeStack
       │             HomeScreen → RestaurantDetails → DishDetail → Cart
       ├── Orders
       └── Profile  →  ProfileStack
                         ProfileScreen → Settings → AddressBook
```

## Authentication

Authentication is mocked with AsyncStorage — no backend is required:

- **Sign up**: saves `{ username, email, password }` to AsyncStorage key `user`
- **Login**: reads the `user` key and sets authenticated state via `AuthContext`
- **Logout**: clears `user`, `isAuthenticated`, and `location` keys

> Passwords are stored in plaintext. This is intentional for early-stage development — replace with a real auth API before any production use.

## Theme

The app supports **Dark and Light modes**. The selected theme is persisted in AsyncStorage so it survives app restarts. Theme colours are accessed via `useTheme()` from `ThemeContext`.

## Contributing

1. Fork the repo
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).
