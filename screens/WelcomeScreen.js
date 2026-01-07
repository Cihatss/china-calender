import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import { useLanguage } from '../context/LanguageContext';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }) {
    const { t, locale, changeLanguage } = useLanguage();
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            {/* Abstract Background Glow (Moon Glow) */}
            <View style={styles.glowContainer}>
                <LinearGradient
                    colors={['rgba(244, 209, 37, 0.15)', 'rgba(34, 31, 16, 0)']}
                    start={{ x: 0.5, y: 0.5 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.moonGlow}
                />
            </View>

            <View style={[styles.safeArea, { paddingTop: insets.top }]}>
                {/* Header with Language Toggle */}
                <View style={styles.header}>
                    <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => changeLanguage(locale === 'en' ? 'tr' : 'en')}
                        style={styles.langButton}
                    >
                        <Text style={styles.langText}>{locale === 'en' ? 'TR' : 'EN'}</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    {/* Hero Image Container */}
                    <View style={styles.heroContainer}>
                        <View style={styles.imageWrapper}>
                            {/* Inner Glow/Border Effect */}
                            <LinearGradient
                                colors={['rgba(244,209,37,0.2)', 'rgba(244,209,37,0.05)']}
                                style={styles.imageBorderGradient}
                            />
                            <View style={styles.imageInner}>
                                <Image
                                    source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRfCAKYjAkbU3eFB6aiBsrnWXaZzxNp0FNj_EOEbLYGW8z-YUkjrpoVVIQLAhkm-UytKT-g0aKvxxSwYL7J9WxYUKFtXuONaw7Q0DQlCte741zVpbqKjBDN-O8UJ9Of85b3rsw-r9MeqI7ecoznrg8nzeMLDZrCjvuHNfrCo0sq1V-oDQW7pz6YszxqTvmAJ0hTBvL_7AHC1y5nwlGdPNH8dpzvoJXo1A1kB_ETJxFXrMCw5JXwnF4To7PUfpzuB5FFklAljPL89M" }}
                                    style={styles.heroImage}
                                    resizeMode="cover"
                                />
                            </View>
                        </View>

                        {/* Floating Icon Drop */}
                        <View style={styles.floatingIcon}>
                            <MaterialIcons name="child-care" size={32} color={COLORS.backgroundDark} />
                        </View>
                    </View>
                </View>

                {/* Bottom Content Card */}
                <View style={[styles.bottomCard, { paddingBottom: Math.max(insets.bottom, 20) }]}>
                    <View style={styles.textContent}>
                        <Text style={styles.title}>
                            Predict Your{"\n"}
                            <Text style={styles.titleHighlight}>Baby's Gender</Text>
                        </Text>

                        <Text style={styles.subtitle}>
                            Discover the ancient wisdom of the Chinese Lunar Calendar. Enter the mother's age and conception month to reveal the prediction.
                        </Text>

                        <TouchableOpacity
                            activeOpacity={0.9}
                            style={styles.buttonContainer}
                            onPress={() => navigation.navigate('Input')}
                        >
                            <View style={styles.button}>
                                <Text style={styles.buttonText}>{t('start_prediction')}</Text>
                                <MaterialIcons name="arrow-forward" size={24} color={COLORS.backgroundDark} />
                            </View>
                        </TouchableOpacity>

                        <Text style={styles.footerText}>
                            Based on traditional folklore.{"\n"}For entertainment purposes only.
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.backgroundDark,
        position: 'relative',
    },
    glowContainer: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
    },
    moonGlow: {
        width: width * 1.2,
        height: width * 1.2,
        borderRadius: (width * 1.2) / 2,
        opacity: 0.6,
    },
    safeArea: {
        flex: 1,
        justifyContent: 'space-between',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        padding: 20,
        zIndex: 10,
    },
    langButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 20,
    },
    langText: {
        color: COLORS.textMutedDark,
        fontSize: 14,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 40,
    },
    heroContainer: {
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
        width: width * 0.85,
        height: width * 0.85,
    },
    imageWrapper: {
        width: '100%',
        height: '100%',
        borderRadius: 999,
        padding: 2, // Border width
        position: 'relative',
    },
    imageBorderGradient: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 999,
    },
    imageInner: {
        flex: 1,
        backgroundColor: 'rgba(34, 31, 16, 0.5)',
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        margin: 1, // Inner gap
    },
    heroImage: {
        width: '100%',
        height: '100%',
        opacity: 0.9,
    },
    floatingIcon: {
        position: 'absolute',
        bottom: 0,
        backgroundColor: COLORS.primary,
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 4,
        borderColor: COLORS.backgroundDark,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    bottomCard: {
        width: '100%',
        backgroundColor: COLORS.backgroundDark,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        borderTopWidth: 1,
        borderTopColor: 'rgba(244, 209, 37, 0.1)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 20,
    },
    textContent: {
        paddingHorizontal: 24,
        paddingTop: 40,
        paddingBottom: 34,
        alignItems: 'center',
    },
    title: {
        fontFamily: 'PlusJakartaSans_800ExtraBold',
        fontSize: 32,
        color: '#fff',
        textAlign: 'center',
        marginBottom: 16,
        lineHeight: 40,
    },
    titleHighlight: {
        color: COLORS.primary,
    },
    subtitle: {
        fontFamily: 'PlusJakartaSans_400Regular',
        fontSize: 16,
        color: COLORS.textMutedDark,
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 24,
        paddingHorizontal: 10,
    },
    buttonContainer: {
        width: '100%',
        marginBottom: 24,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    button: {
        backgroundColor: COLORS.primary,
        width: '100%',
        height: 60,
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
    },
    buttonText: {
        fontFamily: 'PlusJakartaSans_700Bold',
        fontSize: 18,
        color: COLORS.backgroundDark,
        letterSpacing: 0.5,
    },
    footerText: {
        fontFamily: 'PlusJakartaSans_500Medium',
        fontSize: 12,
        color: COLORS.slate400,
        textAlign: 'center',
        opacity: 0.6,
        lineHeight: 18,
    },
});
