import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import { useLanguage } from '../context/LanguageContext';

const AccordionItem = ({ title, content, icon }) => {
    const [expanded, setExpanded] = useState(false);
    const rotation = useSharedValue(0);

    const toggleExpand = () => {
        setExpanded(!expanded);
        rotation.value = withTiming(expanded ? 0 : 180);
    };

    const animatedIconStyle = useAnimatedStyle(() => {
        return {
            transform: [{ rotate: `${rotation.value}deg` }],
        };
    });

    return (
        <View style={styles.accordionContainer}>
            <TouchableOpacity
                style={styles.accordionHeader}
                onPress={toggleExpand}
                activeOpacity={0.7}
            >
                <View style={styles.accordionLeft}>
                    <View style={styles.iconCircle}>
                        <MaterialIcons name={icon} size={18} color={COLORS.primary} />
                    </View>
                    <Text style={styles.accordionTitle}>{title}</Text>
                </View>
                <Animated.View style={animatedIconStyle}>
                    <MaterialIcons name="expand-more" size={24} color={COLORS.slate400} />
                </Animated.View>
            </TouchableOpacity>
            {expanded && (
                <View style={styles.accordionContent}>
                    <View style={styles.divider} />
                    <Text style={styles.accordionText}>{content}</Text>
                </View>
            )}
        </View>
    );
};

export default function HowItWorksScreen({ navigation }) {
    const { t } = useLanguage();

    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <MaterialIcons name="arrow-back" size={24} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>{t('how_it_works') || "How it Works"}</Text>
                    <View style={{ width: 48 }} />
                </View>

                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                    {/* Hero Image */}
                    <View style={styles.heroContainer}>
                        <View style={styles.imageCard}>
                            <LinearGradient
                                colors={['rgba(244, 209, 37, 0.2)', 'transparent']}
                                style={styles.imageGradient}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                            />
                            <Image
                                source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAQ6RxvzeOHIqyO_X_T_rcn7Byxc0gyQMlJYg6oe0kAMr8wnhR22ZbXzuZvVBlcKoesIa--gLbDcC4PUygS8HZNO6HPcQDkBts9NXQl-JSIGWKYsrrFcCyjUxFQTNymzZsjl4BPmmKjEjUmhxvaK7bwDnyVPXHKtLTYqIULcojt_p1c9bEbIJThY7oEdQUUQ9llK7gVF1Hr8igoFPsdeqTQDy5h7APVgt6IRq9Lhx0TOaYNmmufgrzDksqgv-a-J_OTP-knC_fnFg" }}
                                style={styles.heroImage}
                                resizeMode="cover"
                            />
                        </View>
                    </View>

                    {/* Intro Text */}
                    <View style={styles.introContainer}>
                        <Text style={styles.introTitle}>{t('lunar_chart_title') || "The Lunar Chart"}</Text>
                        <Text style={styles.introText}>
                            {t('lunar_chart_desc') || "Based on the ancient Qing Palace gender chart buried in a tomb near Beijing over 700 years ago. It combines astronomy, geography, and time to predict outcomes."}
                        </Text>
                    </View>

                    {/* Accordions */}
                    <View style={styles.accordionGroup}>
                        <AccordionItem
                            title={t('faq_accuracy_title') || "How accurate is this?"}
                            content={t('faq_accuracy_desc') || "While strictly for entertainment, many claim it is up to 90% accurate based on correct lunar age calculation. It has been used for centuries in royal families."}
                            icon="verified"
                        />
                        <AccordionItem
                            title={t('faq_age_title') || "What is Lunar Age?"}
                            content={t('faq_age_desc') || "In traditional Chinese culture, you are considered 1 year old when born. Our app calculates this automatically based on your Gregorian birth date."}
                            icon="calendar-today"
                        />
                        <AccordionItem
                            title={t('faq_origin_title') || "Where was it found?"}
                            content={t('faq_origin_desc') || "The original chart was allegedly discovered in a royal tomb near Beijing and is currently kept at the Institute of Science in Beijing."}
                            icon="history-edu"
                        />
                    </View>

                    {/* CTA Bottom */}
                    <View style={styles.ctaContainer}>
                        <TouchableOpacity style={styles.ctaButton} activeOpacity={0.9}>
                            <View>
                                <Text style={styles.ctaTitle}>{t('learn_more_title') || "Want to learn more?"}</Text>
                                <Text style={styles.ctaSubtitle}>{t('learn_more_subtitle') || "Read the full history & method"}</Text>
                            </View>
                            <View style={styles.ctaIconCircle}>
                                <MaterialIcons name="arrow-forward" size={24} color="#000" />
                            </View>
                        </TouchableOpacity>
                    </View>

                    <View style={{ height: 40 }} />
                </ScrollView>
            </SafeAreaView>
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
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
        backgroundColor: 'rgba(34, 31, 16, 0.9)',
    },
    backButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        flex: 1,
        textAlign: 'center',
    },
    content: {

    },
    heroContainer: {
        padding: 16,
        width: '100%',
        marginBottom: 0,
    },
    imageCard: {
        width: '100%',
        aspectRatio: 16 / 9,
        borderRadius: 12,
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: COLORS.surfaceDark,
    },
    imageGradient: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 10,
    },
    heroImage: {
        width: '100%',
        height: '100%',
        opacity: 0.9,
    },
    introContainer: {
        padding: 24,
        alignItems: 'center',
    },
    introTitle: {
        color: COLORS.primary,
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 12,
        textAlign: 'center',
    },
    introText: {
        color: COLORS.slate400,
        fontSize: 16,
        lineHeight: 24,
        textAlign: 'center',
    },
    accordionGroup: {
        padding: 16,
        gap: 16,
    },
    accordionContainer: {
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
        overflow: 'hidden',
    },
    accordionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
    },
    accordionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(244, 209, 37, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    accordionTitle: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    accordionContent: {
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.1)',
        marginBottom: 12,
    },
    accordionText: {
        color: COLORS.textMutedDark,
        fontSize: 14,
        lineHeight: 22,
    },
    ctaContainer: {
        padding: 16,
        marginTop: 'auto',
    },
    ctaButton: {
        backgroundColor: '#fff', // Light theme card
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    ctaTitle: {
        color: '#000',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    ctaSubtitle: {
        color: '#666',
        fontSize: 14,
    },
    ctaIconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
