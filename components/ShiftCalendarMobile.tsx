import React from 'react';
import { Staff, ShiftEntry } from '../types';
import { SHIFT_TYPES, SHIFT_SLOTS_CONFIG } from '../constants';

interface ShiftCalendarMobileProps {
  year: number;
  month: number;
  selectedDay: number;
  shifts: ShiftEntry;
  staffList: Staff[];
  isEditing: boolean;
  holidays: Map<number, string>;
  onShiftChange: (day: number, shiftKey: string, slotIndex: number, staffId: string | null) => void;
  onDayChange: (day: number) => void;
}

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

const ShiftCalendarMobile: React.FC<ShiftCalendarMobileProps> = ({
  year,
  month,
  selectedDay,
  shifts,
  staffList,
  isEditing,
  holidays,
  onShiftChange,
  onDayChange,
}) => {
  const daysInMonth = new Date(year, month, 0).getDate();
  const date = new Date(year, month - 1, selectedDay);
  const weekdayIndex = date.getDay();
  const weekday = WEEKDAYS[weekdayIndex];
  const isHoliday = holidays.has(selectedDay);
  const holidayName = holidays.get(selectedDay);
  const isHolidayOrSunday = weekdayIndex === 0 || isHoliday;

  const handlePrevDay = () => {
    if (selectedDay > 1) {
      onDayChange(selectedDay - 1);
    }
  };
  const handleNextDay = () => {
    if (selectedDay < daysInMonth) {
      onDayChange(selectedDay + 1);
    }
  };
  
  const getStaffName = (staffId: string | null) => {
    if (!staffId) return '(未選択)';
    return staffList.find((s) => s.id === staffId)?.name || '不明';
  };

  return (
    <div>
      {/* Day Navigation */}
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={handlePrevDay}
          disabled={selectedDay <= 1 || isEditing}
          className="px-4 py-2 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          前の日
        </button>
        <button
          onClick={handleNextDay}
          disabled={selectedDay >= daysInMonth || isEditing}
          className="px-4 py-2 bg-white border border-slate-300 rounded-md hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          次の日
        </button>
      </div>

      {/* Main Shift Card */}
      <div className={`rounded-lg shadow-xl p-4 sm:p-6 border border-slate-200/80 ${isHolidayOrSunday ? 'bg-red-50' : 'bg-white'}`}>
        <div className="text-center mb-4 pb-4 border-b border-slate-200">
            <h2 className={`text-xl font-bold ${
                isHolidayOrSunday
                ? 'text-red-500'
                : weekdayIndex === 6
                ? 'text-blue-500'
                : 'text-slate-700'
            }`}>
            {`${month}月 ${selectedDay}日 (${weekday})`}
            </h2>
            {holidayName && <p className="text-sm font-semibold text-slate-600 mt-1">{holidayName}</p>}
        </div>

        {/* Shift List for the day */}
        <div className="space-y-1">
            {Object.entries(SHIFT_TYPES).map(([shiftKey, shiftName]) => (
            <div key={shiftKey} className="py-4 border-b border-slate-200/60 last:border-b-0">
                <h3 className="text-md font-semibold text-slate-600 mb-3">{shiftName}</h3>
                <div className="flex flex-col gap-2">
                {Array.from({ length: SHIFT_SLOTS_CONFIG[shiftKey] }).map((_, slotIndex) => {
                    const staffId = shifts[selectedDay]?.[shiftKey]?.[slotIndex] || null;
                    return isEditing ? (
                    <select
                        key={slotIndex}
                        value={staffId || ''}
                        onChange={(e) => onShiftChange(selectedDay, shiftKey, slotIndex, e.target.value || null)}
                        className="w-full p-2 text-sm border-slate-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
                    >
                        <option value="">(未選択)</option>
                        {staffList.map((staff) => (
                        <option key={staff.id} value={staff.id}>
                            {staff.name}
                        </option>
                        ))}
                    </select>
                    ) : (
                    <div key={slotIndex} className={`w-full p-2 text-sm rounded-lg flex items-center ${staffId ? 'bg-slate-100' : 'bg-slate-50 text-slate-400'}`}>
                        <span className={`text-sm font-medium ${staffId ? 'text-slate-800' : 'italic'}`}>
                            {getStaffName(staffId)}
                        </span>
                    </div>
                    );
                })}
                </div>
            </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ShiftCalendarMobile;