import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CustomDatePicker from '../components/CustomDatePicker';
import { COLORS } from '../constants/theme';
import { useLanguage } from '../context/LanguageContext';
import i18n from '../i18n';
import { predictGender } from '../utils/calculatePrediction';

const { width } = Dimensions.get('window');

export default function InputScreen({ navigation }) {
    const { t, locale } = useLanguage();
    const insets = useSafeAreaInsets();

    const [dob, setDob] = useState(null);
    const [targetDate, setTargetDate] = useState(null);
    const [targetMode, setTargetMode] = useState('conception');

    const [showDobPicker, setShowDobPicker] = useState(false);
    const [showTargetPicker, setShowTargetPicker] = useState(false);

    const formatDate = (date) => {
        if (!date) return '';
        const d = date.getDate().toString().padStart(2, '0');
        const m = (date.getMonth() + 1).toString().padStart(2, '0');
        const y = date.getFullYear();
        return `${d} / ${m} / ${y}`;
    };

    const handlePredict = () => {
        if (!dob || !targetDate) return;

        let conception = targetDate;
        if (targetMode === 'period') {
            const d = new Date(targetDate);
            d.setDate(d.getDate() + 14); // Approx conception
            conception = d;
        }

        const { result, matchRate } = predictGender(dob, conception);
        navigation.navigate('Result', { result, matchRate });
    };

    return (
        <View style={styles.container}>
            {/* Background Elements */}
            <LinearGradient
                colors={['rgba(244, 209, 37, 0.15)', 'transparent']}
                style={styles.topGradient}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
            />
            <View style={styles.bottomGlow} />

            <View style={[styles.safeArea, { paddingTop: insets.top }]}>

                <View style={styles.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <MaterialIcons name="arrow-back-ios" size={20} color={COLORS.textDark} style={{ marginLeft: 6 }} />
                    </TouchableOpacity>
                    <View style={styles.headerTitleContainer}>
                        <MaterialIcons name="nightlight-round" size={20} color={COLORS.primary} />
                        <Text style={styles.headerTitle}>{t('app_title')}</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.helpButton}
                        onPress={() => navigation.navigate('HowItWorks')}
                    >
                        <MaterialCommunityIcons name="help-circle-outline" size={24} color={COLORS.textMutedDark} />
                    </TouchableOpacity>
                </View>

                <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 150 + insets.bottom }]} showsVerticalScrollIndicator={false}>
                    <View style={styles.headlineContainer}>
                        <Text style={styles.headline}>
                            {t('input_title_1')} {"\n"}
                            <Text style={{ color: COLORS.primary }}>{t('input_title_2')}</Text>
                        </Text>
                        <Text style={styles.subHeadline}>
                            {t('input_desc')}
                        </Text>
                    </View>

                    <View style={styles.form}>
                        {/* Input 1: DOB */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>{t('mother_dob')}</Text>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => setShowDobPicker(true)}
                                style={styles.inputContainer}
                            >
                                <Text style={[styles.inputText, !dob && styles.placeholder]}>
                                    {dob ? formatDate(dob) : "DD / MM / YYYY"}
                                </Text>
                                <View style={styles.iconContainer}>
                                    <MaterialCommunityIcons name="calendar-month" size={22} color={COLORS.textMutedDark} />
                                </View>
                            </TouchableOpacity>
                        </View>

                        {/* Input 2: Target Date */}
                        <View style={styles.inputGroup}>
                            <View style={styles.segmentContainer}>
                                <TouchableOpacity
                                    style={[styles.segmentButton, targetMode === 'conception' && styles.segmentActive]}
                                    onPress={() => setTargetMode('conception')}
                                >
                                    <Text style={[styles.segmentText, targetMode === 'conception' && styles.segmentTextActive]}>{t('conception_date')}</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.segmentButton, targetMode === 'period' && styles.segmentActive]}
                                    onPress={() => setTargetMode('period')}
                                >
                                    <Text style={[styles.segmentText, targetMode === 'period' && styles.segmentTextActive]}>{t('last_period')}</Text>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => setShowTargetPicker(true)}
                                style={styles.inputContainer}
                            >
                                <Text style={[styles.inputText, !targetDate && styles.placeholder]}>
                                    {targetDate ? formatDate(targetDate) : t('select_date')}
                                </Text>
                                <View style={styles.iconContainer}>
                                    <MaterialCommunityIcons name="calendar-heart" size={22} color={COLORS.textMutedDark} />
                                </View>
                            </TouchableOpacity>

                            <View style={styles.infoRow}>
                                <MaterialIcons name="info-outline" size={16} color={COLORS.primary} />
                                <Text style={styles.infoText}>{t('input_info_lunar')}</Text>
                            </View>
                        </View>

                    </View>
                </ScrollView>

                <View style={[styles.footer, { paddingBottom: 24 + insets.bottom }]}>
                    <LinearGradient
                        colors={['rgba(34,31,16,0)', COLORS.backgroundDark]}
                        style={styles.footerGradient}
                        pointerEvents="none"
                    />
                    <TouchableOpacity
                        style={[styles.submitButton, (!dob || !targetDate) && { opacity: 0.5 }]}
                        onPress={handlePredict}
                        disabled={!dob || !targetDate}
                        activeOpacity={0.9}
                    >
                        <MaterialIcons name="auto-awesome" size={24} color={COLORS.backgroundDark} />
                        <Text style={styles.submitButtonText}>{t('reveal_prediction')}</Text>
                    </TouchableOpacity>
                </View>

                {/* Custom Date Pickers */}
                <CustomDatePicker
                    visible={showDobPicker}
                    onClose={() => setShowDobPicker(false)}
                    onSelect={(date) => setDob(date)}
                    initialDate={dob}
                    maxDate={new Date()}
                    minYear={1950}
                    titles={{
                        selectYear: i18n.translations[locale].picker_titles.select_year,
                        selectMonth: i18n.translations[locale].picker_titles.select_month,
                        selectDay: i18n.translations[locale].picker_titles.select_day
                    }}
                    monthNames={i18n.translations[locale].months}
                />
                <CustomDatePicker
                    visible={showTargetPicker}
                    onClose={() => setShowTargetPicker(false)}
                    onSelect={(date) => setTargetDate(date)}
                    initialDate={targetDate}
                    maxDate={new Date()}
                    minYear={2020}
                    titles={{
                        selectYear: i18n.translations[locale].picker_titles.select_year,
                        selectMonth: i18n.translations[locale].picker_titles.select_month,
                        selectDay: i18n.translations[locale].picker_titles.select_day
                    }}
                    monthNames={i18n.translations[locale].months}
                />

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
    topGradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 200,
    },
    bottomGlow: {
        position: 'absolute',
        bottom: 0,
        left: -50,
        width: 250,
        height: 250,
        borderRadius: 125,
        backgroundColor: 'rgba(244, 209, 37, 0.05)',
        transform: [{ scale: 1.5 }],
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
    headerTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
        letterSpacing: 0.5,
    },
    helpButton: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        padding: 24,
    },
    headlineContainer: {
        marginBottom: 32,
        marginTop: 10,
    },
    headline: {
        fontFamily: 'PlusJakartaSans_800ExtraBold',
        fontSize: 32,
        color: '#fff',
        lineHeight: 40,
        marginBottom: 12,
    },
    subHeadline: {
        fontFamily: 'PlusJakartaSans_400Regular',
        fontSize: 16,
        color: COLORS.slate400,
        lineHeight: 24,
    },
    highlightText: {
        color: COLORS.textMutedDark,
        fontWeight: 'bold',
    },
    form: {
        gap: 32,
    },
    inputGroup: {
        gap: 12,
    },
    label: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 4,
    },
    inputContainer: {
        height: 60,
        backgroundColor: COLORS.surfaceDark,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    inputText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '500',
        flex: 1,
    },
    placeholder: {
        color: COLORS.textMutedDark,
        opacity: 0.5,
    },
    iconContainer: {
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
    },
    segmentContainer: {
        flexDirection: 'row',
        backgroundColor: COLORS.surfaceDark,
        padding: 6,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
        marginBottom: 12,
    },
    segmentButton: {
        flex: 1,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
    },
    segmentActive: {
        backgroundColor: COLORS.primary,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 3,
    },
    segmentText: {
        color: COLORS.textMutedDark,
        fontSize: 14,
        fontWeight: '600',
    },
    segmentTextActive: {
        color: COLORS.backgroundDark,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingHorizontal: 4,
        marginTop: 4,
    },
    infoText: {
        color: COLORS.slate400,
        fontSize: 13,
        fontWeight: '500',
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
        height: 150,
    },
    submitButton: {
        height: 60,
        backgroundColor: COLORS.primary,
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 10,
    },
    submitButtonText: {
        fontFamily: 'PlusJakartaSans_700Bold',
        fontSize: 18,
        color: COLORS.backgroundDark,
        letterSpacing: 0.5,
    },
});
