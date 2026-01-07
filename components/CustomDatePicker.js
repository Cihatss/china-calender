import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Dimensions, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../constants/theme';

const { width } = Dimensions.get('window');

const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
};

const generateYears = (startYear, endYear) => {
    const years = [];
    for (let y = endYear; y >= startYear; y--) {
        years.push(y);
    }
    return years;
};

export default function CustomDatePicker({
    visible,
    onClose,
    onSelect,
    initialDate,
    maxDate,
    minYear = 1950,
    titles = {
        selectYear: 'Select Year',
        selectMonth: 'Select Month',
        selectDay: 'Select Day'
    },
    monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ]
}) {
    const today = maxDate || new Date();
    const [selectedYear, setSelectedYear] = useState(initialDate?.getFullYear() || today.getFullYear() - 25);
    const [selectedMonth, setSelectedMonth] = useState(initialDate?.getMonth() || 0);
    const [selectedDay, setSelectedDay] = useState(initialDate?.getDate() || 1);
    const [step, setStep] = useState('year'); // 'year', 'month', 'day'

    const years = generateYears(minYear, today.getFullYear());
    const daysInMonth = getDaysInMonth(selectedYear, selectedMonth);

    const handleYearSelect = (year) => {
        setSelectedYear(year);
        setStep('month');
    };

    const handleMonthSelect = (monthIndex) => {
        setSelectedMonth(monthIndex);
        // Adjust day if current day exceeds new month's days
        const maxDay = getDaysInMonth(selectedYear, monthIndex);
        if (selectedDay > maxDay) {
            setSelectedDay(maxDay);
        }
        setStep('day');
    };

    const handleDaySelect = (day) => {
        setSelectedDay(day);
        const date = new Date(selectedYear, selectedMonth, day);
        onSelect(date);
        onClose();
        // Reset step for next open
        setTimeout(() => setStep('year'), 300);
    };

    const handleBack = () => {
        if (step === 'month') setStep('year');
        else if (step === 'day') setStep('month');
    };

    const renderYearPicker = () => (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.gridContainer}
        >
            {years.map((year) => (
                <TouchableOpacity
                    key={year}
                    style={[
                        styles.gridItem,
                        selectedYear === year && styles.gridItemSelected
                    ]}
                    onPress={() => handleYearSelect(year)}
                >
                    <Text style={[
                        styles.gridItemText,
                        selectedYear === year && styles.gridItemTextSelected
                    ]}>{year}</Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );

    const renderMonthPicker = () => (
        <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.gridContainer}
        >
            {monthNames.map((month, index) => {
                // Disable future months if in current year
                const isDisabled = selectedYear === today.getFullYear() && index > today.getMonth();
                return (
                    <TouchableOpacity
                        key={month}
                        style={[
                            styles.gridItem,
                            styles.monthItem,
                            selectedMonth === index && styles.gridItemSelected,
                            isDisabled && styles.gridItemDisabled
                        ]}
                        onPress={() => !isDisabled && handleMonthSelect(index)}
                        disabled={isDisabled}
                    >
                        <Text style={[
                            styles.gridItemText,
                            selectedMonth === index && styles.gridItemTextSelected,
                            isDisabled && styles.gridItemTextDisabled
                        ]}>{month}</Text>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );

    const renderDayPicker = () => {
        const days = [];
        const maxDay = (selectedYear === today.getFullYear() && selectedMonth === today.getMonth())
            ? today.getDate()
            : daysInMonth;

        for (let d = 1; d <= daysInMonth; d++) {
            const isDisabled = d > maxDay;
            days.push(
                <TouchableOpacity
                    key={d}
                    style={[
                        styles.dayItem,
                        selectedDay === d && styles.gridItemSelected,
                        isDisabled && styles.gridItemDisabled
                    ]}
                    onPress={() => !isDisabled && handleDaySelect(d)}
                    disabled={isDisabled}
                >
                    <Text style={[
                        styles.dayItemText,
                        selectedDay === d && styles.gridItemTextSelected,
                        isDisabled && styles.gridItemTextDisabled
                    ]}>{d}</Text>
                </TouchableOpacity>
            );
        }

        return (
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.daysGrid}
            >
                {days}
            </ScrollView>
        );
    };

    const getStepTitle = () => {
        if (step === 'year') return titles.selectYear || 'Select Year';
        if (step === 'month') return `${selectedYear} - ${titles.selectMonth || 'Select Month'}`;
        return `${monthNames[selectedMonth]} ${selectedYear}`;
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.container}>
                    {/* Header */}
                    <View style={styles.header}>
                        {step !== 'year' ? (
                            <TouchableOpacity onPress={handleBack} style={styles.backBtn}>
                                <MaterialIcons name="arrow-back" size={24} color="#fff" />
                            </TouchableOpacity>
                        ) : (
                            <View style={styles.backBtn} />
                        )}
                        <Text style={styles.headerTitle}>{getStepTitle()}</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                            <MaterialIcons name="close" size={24} color="#fff" />
                        </TouchableOpacity>
                    </View>

                    {/* Content */}
                    <View style={styles.content}>
                        {step === 'year' && renderYearPicker()}
                        {step === 'month' && renderMonthPicker()}
                        {step === 'day' && renderDayPicker()}
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'flex-end',
    },
    container: {
        backgroundColor: COLORS.backgroundDark,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '70%',
        borderTopWidth: 1,
        borderTopColor: COLORS.primary + '30',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.1)',
    },
    backBtn: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    closeBtn: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        flex: 1,
        textAlign: 'center',
    },
    content: {
        padding: 16,
        paddingBottom: 40,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 10,
        paddingBottom: 20,
    },
    gridItem: {
        width: (width - 80) / 4,
        height: 50,
        borderRadius: 12,
        backgroundColor: COLORS.surfaceDark,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    monthItem: {
        width: (width - 64) / 3,
        height: 56,
    },
    gridItemSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    gridItemDisabled: {
        opacity: 0.3,
    },
    gridItemText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    gridItemTextSelected: {
        color: COLORS.backgroundDark,
    },
    gridItemTextDisabled: {
        color: COLORS.textMutedDark,
    },
    daysGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        gap: 8,
        paddingBottom: 20,
    },
    dayItem: {
        width: (width - 64 - 48) / 7,
        aspectRatio: 1,
        borderRadius: 12,
        backgroundColor: COLORS.surfaceDark,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    dayItemText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});
