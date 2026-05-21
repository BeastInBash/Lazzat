import Colors from "./constant/colors"
export const checkPasswordStrength = (
    password: string
): { label: string; color: string; width: `${number}%` } => {

    if (password.length < 6) {
        return {
            label: 'Weak',
            color: Colors.secondary[500],
            width: '33%',
        }
    }

    const hasUppercase =
        /[A-Z]/.test(password)

    const hasLowercase =
        /[a-z]/.test(password)

    const hasNumber =
        /[0-9]/.test(password)

    const hasSpecialChar =
        /[^A-Za-z0-9]/.test(password)

    const passedChecks = [
        hasUppercase,
        hasLowercase,
        hasNumber,
        hasSpecialChar,
    ].filter(Boolean).length

    if (
        password.length >= 8 &&
        passedChecks >= 3
    ) {
        return {
            label: 'Strong',
            color: Colors.primary[600],
            width: '100%',
        }
    }

    return {
        label: 'Medium',
        color: '#F59E0B',
        width: '66%',
    }
}


