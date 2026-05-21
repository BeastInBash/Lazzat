import React from 'react'

import {
    ActivityIndicator,
    Pressable,
    PressableProps,
    StyleProp,
    StyleSheet,
    Text,
    TextStyle,
    ViewStyle,
} from 'react-native'

import Colors from '../constant/colors'

type PressableButtonProps = PressableProps & {
    title: string

    loading?: boolean
    disabled?: boolean

    containerStyle?: StyleProp<ViewStyle>
    textStyle?: StyleProp<TextStyle>

    leftIcon?: React.ReactNode
    rightIcon?: React.ReactNode
}

const PressableButton = ({
    title,

    loading = false,
    disabled = false,

    containerStyle,
    textStyle,

    leftIcon,
    rightIcon,

    ...props
}: PressableButtonProps) => {
    return (
        <Pressable
            disabled={disabled || loading}
            style={({ pressed }) => [
                styles.button,

                pressed && styles.pressed,

                disabled && styles.disabled,

                containerStyle,
            ]}
            {...props}
        >
            {leftIcon}

            {
                loading ? (
                    <ActivityIndicator
                        color="#FFFFFF"
                    />
                ) : (
                    <Text
                        style={[
                            styles.text,
                            textStyle,
                        ]}
                    >
                        {title}
                    </Text>
                )
            }

            {rightIcon}
        </Pressable>
    )
}

export default PressableButton

const styles = StyleSheet.create({
    button: {
        width: '100%',

        height: 58,

        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',

        gap: 10,

        backgroundColor: Colors.primary[600],

        borderRadius: 14,

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },

        shadowOpacity: 0.1,
        shadowRadius: 8,

        elevation: 4,
    },

    text: {
        fontSize: 16,
        fontWeight: '700',

        color: '#FFFFFF',
    },

    pressed: {
        opacity: 0.8,
        transform: [{ scale: 0.98 }],
    },

    disabled: {
        opacity: 0.5,
    },
})
