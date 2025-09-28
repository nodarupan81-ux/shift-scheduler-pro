import React from 'react';
import { Staff, ShiftEntry } from '../types';
import { SHIFT_TYPES, SHIFT_SLOTS_CONFIG } from '../constants';

interface ShiftCalendarProps {
  year: number;
  month: number;
  shifts: ShiftEntry;
  staffList: Staff[];
  isEditing: boolean;
  holidays: Map<number, string>;
  onShiftChange: (day: number, shiftKey: string, slotIndex: number, staffId: string | null) => void;
}

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

const ShiftCalendar: React.FC<ShiftCalendarProps> = ({
  year,
  month,
  shifts,
  staffList,
  isEditing,
  holidays,
  onShiftChange,
}) => {
  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDayOfMonth = new Date(year, month - 1, 1).getDay();
  
  const calendarDays = Array.from({ length: firstDayOfMonth }, () => null).concat(
    Array.from({ length: daysInMonth }, (_, i) => i + 1)
  );
  
  while (calendarDays.length % 7 !== 0) {
    calendarDays.push(null);
  }
  
  const weeks = [];
  for (let i = 0; i < calendarDays.length; i += 7) {
    weeks.push(calendarDays.slice(i, i + 7));
  }

  const getStaffName = (staffId: string | null) => {
    if (!staffId) return '(未選択)';
    return staffList.find((s) => s.id === staffId)?.name || '不明';
  };

  return (
    <div className="bg-white rounded-lg shadow-xl overflow-auto border border-slate-200">
      <table className="w-full border-collapse min-w-[1024px] text-sm">
        <thead className="sticky top-0 bg-slate-50/95 backdrop-blur-sm z-20">
          <tr>
            <th className="p-3 border-b border-slate-200 bg-slate-50 w-32 sticky left-0 z-30"></th>
            {WEEKDAYS.map((day, index) => (
              <th key={index} className={`p-3 border-b border-slate-200 font-semibold text-slate-600 w-1/7 ${index === 0 ? 'text-red-500' : index === 6 ? 'text-blue-500' : ''}`}>
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, weekIndex) => (
            <React.Fragment key={weekIndex}>
              {/* Date Row */}
              <tr className="bg-slate-100/70">
                <td className="p-2 border-b border-slate-200 text-center font-bold text-slate-600 sticky left-0 z-10 bg-slate-100/70">
                  第{weekIndex + 1}週
                </td>
                {week.map((day, dayIndex) => {
                  const isHoliday = day !== null && holidays.has(day);
                  const holidayName = isHoliday ? holidays.get(day) : null;
                  const isSunday = dayIndex === 0;
                  return (
                    <td key={dayIndex} className={`p-2 border-b border-slate-200 text-center font-bold ${isSunday || isHoliday ? 'text-red-500 bg-red-50' : dayIndex === 6 ? 'text-blue-500' : 'text-slate-700'}`}>
                      {day}
                      {holidayName && <div className="text-[10px] font-medium leading-tight mt-1">{holidayName}</div>}
                    </td>
                  );
                })}
              </tr>
              {/* Shift Rows */}
              {Object.entries(SHIFT_TYPES).map(([shiftKey, shiftName]) => (
                <tr key={shiftKey} className="last:border-b-0">
                  <td className="p-2 border-b border-slate-200 text-center font-semibold bg-white sticky left-0 z-10">{shiftName}</td>
                  {week.map((day, dayIndex) => {
                    const isHoliday = day !== null && holidays.has(day);
                    const isSunday = dayIndex === 0;
                    return (
                      <td key={dayIndex} className={`p-2 border-b border-slate-200 align-top ${isSunday || isHoliday ? 'bg-red-50/50' : ''}`}>
                        {day && (
                          <div className="flex flex-col gap-1.5">
                            {Array.from({ length: SHIFT_SLOTS_CONFIG[shiftKey] }).map((_, slotIndex) => {
                              const staffId = shifts[day]?.[shiftKey]?.[slotIndex] || null;
                              return isEditing ? (
                                <select
                                  key={slotIndex}
                                  value={staffId || ''}
                                  onChange={(e) => onShiftChange(day, shiftKey, slotIndex, e.target.value || null)}
                                  className="w-full p-1.5 text-xs border-slate-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
                                >
                                  <option value="">(未選択)</option>
                                  {staffList.map((staff) => (
                                    <option key={staff.id} value={staff.id}>
                                      {staff.name}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <div key={slotIndex} className={`text-center text-xs font-medium px-2 py-1.5 rounded-full ${staffId ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-500'}`}>
                                  {getStaffName(staffId)}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ShiftCalendar;