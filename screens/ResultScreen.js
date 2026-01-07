import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import { useLanguage } from '../context/LanguageContext';

const { width } = Dimensions.get('window');

export default function ResultScreen({ navigation, route }) {
    const { t } = useLanguage();
    const insets = useSafeAreaInsets();
    const { result, matchRate } = route.params || { result: 'Girl', matchRate: 98 };

    const isGirl = result === 'Girl';
    // Fallback keys in case translation fails or if logic differs
    const resultTitle = t(isGirl ? 'result_girl' : 'result_boy');
    // Dynamic image based on gender? The user provided one image in the html which looked female.
    // I will stick to the provided image for now, but in a real app I'd swap them.
    // The provided URL: https://lh3.googleusercontent.com/...
    // It seems generic baby or girl. Let's use it.

    // Generic girl image URL (provided previously)
    const girlImage = { uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6rBqfTASg_1D2jmpad3YDCqva5QCUxQnMYPxI24VQyWftHNYVrnrcHYH4Y9Je4NLvsncXjEbvDlz2hvALkw0qW41BgVOi5x-nKVtfb-bk054t-0fvxwirgsR8PA--n1EBMguPwoTJXyauHZZirXASQH6azRqtGUUrVB8x4Dyd6uxmiztDn-5Wpa8us97W8iLImOsSPD77aV8D9FnAxGUcq3D4NniewvqWkuhlPHtxdyZ7ghfzDoUTKjAgKQn6B9Nh9PkoYxyUu1I" };
    // Local generated boy image
    const boyImage = require('../assets/images/boy_result.png');

    return (
        <View style={styles.container}>
            <View style={[styles.safeArea, { paddingTop: insets.top }]}>

                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <MaterialIcons name="arrow-back-ios" size={20} color={COLORS.textDark} style={{ marginLeft: 6 }} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>{t('prediction_result')}</Text>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 150 + insets.bottom }]} showsVerticalScrollIndicator={false}>
                    {/* Headline Group */}
                    <View style={styles.headlineContainer}>
                        <Text style={styles.overline}>{t('lunar_calendar_says')}</Text>
                        <Text style={styles.resultTitle}>{resultTitle}</Text>
                    </View>

                    {/* Main Visual Card */}
                    <View style={styles.imageCard}>
                        <Image
                            source={isGirl ? girlImage : boyImage}
                            style={styles.resultImage}
                            resizeMode="cover"
                        />

                        {/* Gradient Overlay on Image */}
                        <LinearGradient
                            colors={['transparent', 'rgba(34, 31, 16, 0.8)']}
                            style={styles.imageGradient}
                            start={{ x: 0.5, y: 0.5 }}
                            end={{ x: 0.5, y: 1 }}
                        />

                        {/* Floating Match Badge */}
                        <View style={styles.badgeContainer}>
                            <View style={styles.badge}>
                                <MaterialCommunityIcons name={isGirl ? "gender-female" : "gender-male"} size={20} color={COLORS.backgroundDark} />
                                <Text style={styles.badgeText}>{matchRate}% {t('match_rate')}</Text>
                            </View>
                        </View>
                    </View>

                    {/* Disclaimer Box */}
                    <View style={styles.disclaimerCard}>
                        <View style={styles.iconBox}>
                            <MaterialIcons name="info-outline" size={20} color={COLORS.primary} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.disclaimerTitle}>{t('disclaimer_title')}</Text>
                            <Text style={styles.disclaimerText}>
                                {t('disclaimer_text')}
                            </Text>
                        </View>
                    </View>

                </ScrollView>

                {/* Footer Action */}
                <View style={[styles.footer, { paddingBottom: 24 + insets.bottom }]}>
                    <LinearGradient
                        colors={['rgba(34,31,16,0)', COLORS.backgroundDark]}
                        style={styles.footerGradient}
                        pointerEvents="none"
                    />
                    <TouchableOpacity
                        activeOpacity={0.9}
                        style={styles.button}
                        onPress={() => navigation.popToTop()}
                    >
                        <MaterialIcons name="refresh" size={24} color={COLORS.backgroundDark} />
                        <Text style={styles.buttonText}>{t('try_again')}</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.backgroundDark,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        zIndex: 10,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
        letterSpacing: 0.5,
    },
    content: {
        padding: 24,
        alignItems: 'center',
        paddingBottom: 100,
    },
    headlineContainer: {
        alignItems: 'center',
        marginBottom: 32,
        marginTop: 10,
    },
    overline: {
        color: COLORS.primary,
        fontWeight: '700',
        fontSize: 12,
        letterSpacing: 1.5,
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    resultTitle: {
        fontFamily: 'PlusJakartaSans_800ExtraBold',
        fontSize: 42,
        color: '#fff',
        textAlign: 'center',
        textShadowColor: 'rgba(244, 209, 37, 0.2)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
    imageCard: {
        width: width * 0.85,
        aspectRatio: 3 / 4,
        borderRadius: 24,
        overflow: 'hidden',
        marginBottom: 32,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        backgroundColor: '#000',
        position: 'relative',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 20,
    },
    resultImage: {
        width: '100%',
        height: '100%',
    },
    imageGradient: {
        ...StyleSheet.absoluteFillObject,
    },
    badgeContainer: {
        position: 'absolute',
        bottom: 20,
        right: 20,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 30,
        gap: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    badgeText: {
        color: COLORS.backgroundDark,
        fontWeight: 'bold',
        fontSize: 14,
    },
    disclaimerCard: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.03)',
        padding: 20,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        gap: 16,
        width: '100%',
    },
    iconBox: {
        marginTop: 2,
    },
    disclaimerTitle: {
        color: '#fff',
        fontWeight: 'bold',
        marginBottom: 6,
        fontSize: 14,
    },
    disclaimerText: {
        color: COLORS.slate400,
        fontSize: 13,
        lineHeight: 20,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        paddingBottom: 34,
    },
    footerGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 120,
    },
    button: {
        height: 60,
        backgroundColor: COLORS.primary,
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 10,
    },
    buttonText: {
        fontFamily: 'PlusJakartaSans_700Bold',
        fontSize: 18,
        color: COLORS.backgroundDark,
    },
});
