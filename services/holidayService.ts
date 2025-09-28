

/**
 * Calculates the Vernal Equinox day for a given year.
 * (Simplified formula from https://ja.wikipedia.org/wiki/春分の日)
 */
const getVernalEquinoxDay = (year: number): number => {
    if (year <= 1979) return Math.floor(20.8357 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
    if (year <= 2099) return Math.floor(20.8431 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
    if (year <= 2150) return Math.floor(21.8510 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
    return 0; // Out of range
};

/**
 * Calculates the Autumnal Equinox day for a given year.
 * (Simplified formula from https://ja.wikipedia.org/wiki/秋分の日)
 */
const getAutumnalEquinoxDay = (year: number): number => {
    if (year <= 1979) return Math.floor(23.2588 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
    if (year <= 2099) return Math.floor(23.2488 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
    if (year <= 2150) return Math.floor(24.2488 + 0.242194 * (year - 1980) - Math.floor((year - 1980) / 4));
    return 0; // Out of range
};

const getHolidayName = (date: Date): string | null => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const dayOfWeek = date.getDay(); // 0:Sun, 1:Mon

    // Fixed date holidays
    if (month === 1 && day === 1) return '元日';
    if (month === 2 && day === 11 && year >= 1967) return '建国記念の日';
    if (month === 2 && day === 23 && year >= 2020) return '天皇誕生日';
    if (month === 4 && day === 29) return '昭和の日';
    if (month === 5 && day === 3) return '憲法記念日';
    if (month === 5 && day === 4) return 'みどりの日';
    if (month === 5 && day === 5) return 'こどもの日';
    if (month === 8 && day === 11 && year >= 2016) return '山の日';
    if (month === 11 && day === 3) return '文化の日';
    if (month === 11 && day === 23) return '勤労感謝の日';
    
    // Equinox days
    if (month === 3 && day === getVernalEquinoxDay(year)) return '春分の日';
    if (month === 9 && day === getAutumnalEquinoxDay(year)) return '秋分の日';
    
    // Happy Monday holidays
    if (month === 1 && dayOfWeek === 1 && day >= 8 && day <= 14 && year >= 2000) return '成人の日';
    if (month === 7 && dayOfWeek === 1 && day >= 15 && day <= 21 && year >= 2003) return '海の日';
    if (month === 9 && dayOfWeek === 1 && day >= 15 && day <= 21 && year >= 2003) return '敬老の日';
    if (month === 10 && dayOfWeek === 1 && day >= 8 && day <= 14 && year >= 2000) return 'スポーツの日';

    // Older holidays (for historical accuracy if needed)
    if (year < 2000 && month === 1 && day === 15) return '成人の日';
    if (year < 2003 && month === 7 && day === 20) return '海の日';
    if (year < 2003 && month === 9 && day === 15) return '敬老の日';
    if (year < 2000 && month === 10 && day === 10) return '体育の日';

    return null;
}

/**
 * Returns a map of public holiday dates to their names for a given year and month.
 * This includes substitute holidays.
 * @param year The year.
 * @param month The month (1-12).
 * @returns A Map where keys are holiday dates (number) and values are holiday names (string).
 */
export const getJapanesePublicHolidays = (year: number, month: number): Map<number, string> => {
    const holidays = new Map<number, string>();
    const daysInMonth = new Date(year, month, 0).getDate();

    // First pass: add all defined holidays
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month - 1, day);
        const holidayName = getHolidayName(date);
        if (holidayName) {
            holidays.set(day, holidayName);
        }
    }

    // Second pass: handle substitute holidays (振替休日)
    const sortedHolidayDates = Array.from(holidays.keys()).sort((a, b) => a - b);
    for (const day of sortedHolidayDates) {
        const date = new Date(year, month - 1, day);

        if (date.getDay() === 0) { // If a holiday is on a Sunday
            let substituteDay = day + 1;
            
            // Find the next day that is not already a holiday
            while (holidays.has(substituteDay)) {
                substituteDay++;
            }

            // Check if the substitute day is in the same month
            const substituteDate = new Date(year, month - 1, substituteDay);
            if (substituteDate.getMonth() + 1 === month) {
                 holidays.set(substituteDay, '振替休日');
            }
        }
    }

    return holidays;
};