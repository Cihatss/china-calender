import { Solar } from 'lunar-javascript';

/**
 * Converts a JS Date object to a Lunar object.
 * @param {Date} date 
 * @returns {Object} { year, month, day }
 */
export const toLunar = (date) => {
    const solar = Solar.fromDate(date);
    const lunar = solar.getLunar();
    return {
        year: lunar.getYear(),
        month: lunar.getMonth(),
        day: lunar.getDay(),
    };
};

/**
 * Calculates current Chinese Lunar Age.
 * Logic: (Conception Lunar Year - Birth Lunar Year) + 1
 * @param {Date} dob - Mother's Date of Birth
 * @param {Date} targetDate - Conception Date
 * @returns {number} age
 */
export const getChineseAge = (dob, targetDate) => {
    const solarDob = Solar.fromDate(dob);
    const lunarDob = solarDob.getLunar();

    const solarTarget = Solar.fromDate(targetDate);
    const lunarTarget = solarTarget.getLunar();

    const age = lunarTarget.getYear() - lunarDob.getYear() + 1;
    return age;
};
