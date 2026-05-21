
import React, { useEffect, useRef } from 'react'
import {
    View,
    Text,
    StyleSheet,
    Animated,
    Dimensions,
    StatusBar,
    Image,
} from 'react-native'

import Colors from '../constant/colors'

const { width, height } = Dimensions.get('window')

const SplashScreen = () => {
    const scaleAnim = useRef(new Animated.Value(0.7)).current
    const opacityAnim = useRef(new Animated.Value(0)).current
    const textOpacity = useRef(new Animated.Value(0)).current
    const leafRotate = useRef(new Animated.Value(0)).current

    useEffect(() => {
        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: 1,
                useNativeDriver: true,
                friction: 5,
            }),

            Animated.timing(opacityAnim, {
                toValue: 1,
                duration: 1200,
                useNativeDriver: true,
            }),

            Animated.timing(textOpacity, {
                toValue: 1,
                duration: 1500,
                delay: 400,
                useNativeDriver: true,
            }),

            Animated.loop(
                Animated.timing(leafRotate, {
                    toValue: 1,
                    duration: 5000,
                    useNativeDriver: true,
                })
            ),
        ]).start()
    }, [])

    const rotateInterpolate = leafRotate.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    })

    return (
        <View style={styles.container}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor={Colors.background.primary}
            />

            {/* Decorative Circles */}
            <View style={styles.topCircle} />
            <View style={styles.bottomCircle} />

            {/* Floating Leaf */}
            <Animated.View
                style={[
                    styles.leafContainer,
                    {
                        transform: [{ rotate: rotateInterpolate }],
                    },
                ]}
            >
                <Text style={styles.leaf}>🍃</Text>
            </Animated.View>

            {/* Logo */}
            <Animated.View
                style={[
                    styles.logoWrapper,
                    {
                        opacity: opacityAnim,
                        transform: [{ scale: scaleAnim }],
                    },
                ]}
            >
                <View style={styles.logoCircle}>
                    <Image
                        source={require('../../assets/logo.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </View>
            </Animated.View>

            {/* Brand */}
            <Animated.View
                style={{
                    opacity: textOpacity,
                    alignItems: 'center',
                }}
            >
                <Text style={styles.title}>
                    Lazzat
                </Text>

                <Text style={styles.subtitle}>
                    FOOD DELIVERY
                </Text>
            </Animated.View>

            {/* Bottom Loader */}
            <View style={styles.loaderContainer}>
                <View style={styles.loaderTrack}>
                    <Animated.View
                        style={styles.loaderProgress}
                    />
                </View>

                <Text style={styles.loadingText}>
                    Delivering Happiness...
                </Text>
            </View>
        </View>
    )
}

export default SplashScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.primary,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },

    topCircle: {
        position: 'absolute',
        width: width * 0.7,
        height: width * 0.7,
        borderRadius: width,
        backgroundColor: '#E5F0DD',
        top: -120,
        right: -100,
    },

    bottomCircle: {
        position: 'absolute',
        width: width * 0.6,
        height: width * 0.6,
        borderRadius: width,
        backgroundColor: '#FFF1D6',
        bottom: -100,
        left: -80,
    },

    logoWrapper: {
        marginBottom: 24,
    },

    logoCircle: {
        width: width * 0.5,
        height: width * 0.5,
        borderRadius: 999,
        backgroundColor: '#FFFFFF',

        justifyContent: 'center',
        alignItems: 'center',

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.08,
        shadowRadius: 20,

        elevation: 8,
    },

    logo: {
        width: '78%',
        height: '78%',
    },

    title: {
        fontSize: width * 0.12,
        fontWeight: '800',
        color: Colors.secondary[500],
        letterSpacing: 1,
    },

    subtitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.primary[600],
        letterSpacing: 6,
        marginTop: 4,
    },

    loaderContainer: {
        position: 'absolute',
        bottom: 70,
        width: '80%',
        alignItems: 'center',
    },

    loaderTrack: {
        width: '100%',
        height: 8,
        backgroundColor: '#DCE7D5',
        borderRadius: 999,
        overflow: 'hidden',
    },

    loaderProgress: {
        width: '65%',
        height: '100%',
        backgroundColor: Colors.primary[500],
        borderRadius: 999,
    },

    loadingText: {
        marginTop: 14,
        color: Colors.text.secondary,
        fontSize: 14,
        fontWeight: '500',
    },

    leafContainer: {
        position: 'absolute',
        top: height * 0.18,
        left: width * 0.15,
    },

    leaf: {
        fontSize: 30,
    },
})
