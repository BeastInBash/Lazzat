@AGENTS.md

# FoodDeliveryApp — Project Context

## Overview

- **Internal name:** `lazzat` (package name)
- **Display name:** FoodDeliveryApp
- **Platform:** React Native / Expo ~54.0.33 (new architecture enabled)
- **Language:** TypeScript (strict mode)
- **Status:** Early-stage — auth flow is functional, all feature screens are stubs awaiting API integration

## Tech Stack

| Concern | Library |
|---|---|
| Framework | Expo ~54.0.33 (newArchEnabled: true) |
| React | 19.1.0 |
| React Native | 0.81.5 |
| Navigation | React Navigation 7.x (native-stack, bottom-tabs, drawer) |
| Local storage | AsyncStorage |
| Icons | Lucide React Native |
| Gestures/Animations | react-native-gesture-handler, react-native-reanimated |
| Styling | React Native `StyleSheet` (no styled-components or NativeWind) |
| State management | Local `useState` only — no Redux/Zustand/Context |
| TypeScript | ~5.9.2 |

## File Structure

```
FoodDeliveryApp/
├── App.tsx                  # Renders <RootNavigator />
├── index.ts                 # registerRootComponent(App)
├── app.json                 # Expo config (portrait, light theme, tablet iOS)
├── tsconfig.json            # extends expo/tsconfig.base, strict: true
├── assets/                  # logo.png, background.png, food images, icons
└── src/
    ├── components/
    │   ├── Input.tsx            # CustomInput — labels, left/right icons, styling props
    │   ├── PressableButton.tsx  # Loading state, icon slots, press feedback
    │   └── background/
    │       └── background.tsx   # ImageBackground + SafeAreaView wrapper
    ├── constant/
    │   └── colors.ts            # Full color palette (primary green, secondary orange, tertiary yellow, neutrals)
    ├── helper.ts                # checkPasswordStrength utility
    ├── navigation/
    │   ├── RootNavigator.tsx    # Auth gate (reads AsyncStorage 'user')
    │   ├── AuthNavigator.tsx    # Onboarding → Login → Signup
    │   ├── TabNavigator.tsx     # Bottom tabs: Home, Search, Orders, Profile
    │   └── HomeStackNavigator.tsx # Home → RestaurantDetails → Cart
    └── screens/
        ├── SplashScreen.tsx         # Animated splash (built but not in nav yet)
        ├── auth/
        │   ├── OnboardingScreen.tsx # Landing, "Get Started" / "Already have account"
        │   ├── LoginScreen.tsx      # Email + password form
        │   └── SignupScreen.tsx     # Username + email + password + strength meter
        ├── home/
        │   ├── HomeScreen.tsx             # Main feed — stub, needs restaurant API
        │   ├── RestaurantDetailsScreen.tsx # Menu view — stub
        │   └── CartScreen.tsx             # Cart — stub
        └── tabs/
            ├── SearchScreen.tsx   # stub
            ├── OrdersScreen.tsx   # stub
            └── ProfileScreen.tsx  # stub
```

## Navigation Flow

```
RootNavigator
 ├─ (no user in AsyncStorage) → AuthNavigator (native-stack)
 │     Onboarding → Signup → Login
 └─ (user exists) → TabNavigator (bottom-tabs)
       Home (HomeStack: HomeMain → RestaurantDetail → Cart)
       Search
       Orders
       Profile
```

## Authentication (Mock Only)

- Signup writes `{ username, email, password }` as JSON to AsyncStorage key `'user'`
- Login sets AsyncStorage key `'isAuthenticated'` = `'true'`  
- **No backend auth, no JWT, passwords stored in plaintext** — this is intentional mock state for early dev
- RootNavigator re-reads AsyncStorage on mount to decide which navigator to show

## Styling Conventions

- All styles via `StyleSheet.create()` — no external CSS-in-JS
- Colors imported from `src/constant/colors.ts`; use those tokens, never hard-code hex values
- Layout uses flexbox with `gap` instead of margin stacking
- Border radii: inputs 10-12 px, buttons 14-16 px, cards ~12-16 px
- Icons: Lucide React Native, 20-24 px, color-coded by state

## Running the App

```bash
npm start          # Expo dev server
npm run android    # Android
npm run ios        # iOS
npm run web        # Web
```

## What Needs to Be Built (Stubs)

| Screen | What's needed |
|---|---|
| HomeScreen | Fetch & render restaurant list from API |
| RestaurantDetailsScreen | Fetch menu items, render categories |
| CartScreen | Cart state management, item count, checkout |
| SearchScreen | Search restaurants/dishes via API |
| OrdersScreen | Fetch user order history |
| ProfileScreen | Display/edit user profile, logout |

No HTTP client, no API base URL, and no env config exist yet — add these when wiring up the backend.

## Key Constraints

- Expo 54 docs are the source of truth — always read https://docs.expo.dev/versions/v54.0.0/ before using any Expo API
- New Architecture is enabled; avoid libraries that aren't compatible with it
- TypeScript strict mode is on — no `any`, no implicit returns
- Orientation is locked to portrait
- No global state library — introduce one (Zustand recommended) before building cart/order state
