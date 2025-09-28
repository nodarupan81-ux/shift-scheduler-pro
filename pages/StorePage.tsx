import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getStoreById, getShifts, getStaff, saveShifts } from '../services/dataService';
import { getJapanesePublicHolidays } from '../services/holidayService';
import { Staff, ShiftEntry, Store } from '../types';
import ShiftCalendar from '../components/ShiftCalendar';
import ShiftCalendarMobile from '../components/ShiftCalendarMobile';
import PasswordModal from '../components/PasswordModal';
import { useAuth } from '../contexts/AuthContext';
import { useWindowSize } from '../hooks/useWindowSize';

const MOBILE_BREAKPOINT = 768; // Tailwind's `md` breakpoint

const getJapaneseEraDate = (date: Date): string => {
  if (!date) return '';
  try {
    const eraFormatter = new Intl.DateTimeFormat('ja-JP-u-ca-japanese', {
      era: 'long',
      year: 'numeric',
    });
    const eraString = eraFormatter.format(date);
    const westernYear = date.getFullYear();
    const month = date.getMonth() + 1;
    return `${eraString} (${westernYear}年) ${month}月`;
  } catch (e) {
    console.error('Japanese era formatting failed:', e);
    return `${date.getFullYear()}年 ${date.getMonth() + 1}月`;
  }
};

const StorePage: React.FC = () => {
  const { storeId } = useParams<{ storeId: string }>();
  const { isAuthenticated } = useAuth();
  const { width } = useWindowSize();
  const isMobile = width !== undefined && width < MOBILE_BREAKPOINT;

  const [store, setStore] = useState<Store | null>(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [shifts, setShifts] = useState<ShiftEntry>({});
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [selectedDay, setSelectedDay] = useState(1);
  const [holidays, setHolidays] = useState<Map<number, string>>(new Map());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;

  const loadData = useCallback(() => {
    if (storeId) {
        const foundStore = getStoreById(storeId);
        if (foundStore) {
            setStore(foundStore);
            setStaffList(getStaff(storeId));
            setShifts(getShifts(storeId, year, month));
            setHolidays(getJapanesePublicHolidays(year, month));
        }
    }
  }, [storeId, year, month]);

  useEffect(() => {
    loadData();
  }, [loadData]);
  
  // Set the selected day to today if viewing the current month, otherwise default to the 1st
  useEffect(() => {
      const today = new Date();
      if (today.getFullYear() === year && today.getMonth() + 1 === month) {
          setSelectedDay(today.getDate());
      } else {
          setSelectedDay(1);
      }
  }, [year, month]);

  useEffect(() => {
    if (!isAuthenticated) {
        setIsEditing(false);
    }
  }, [isAuthenticated]);

  const handleMonthChange = (offset: number) => {
    if (isEditing) return; // Prevent month change while editing
    setCurrentDate(new Date(year, month - 1 + offset, 1));
    setSelectedDay(1); // Reset day when month changes for mobile view
  };

  const handleShiftChange = (day: number, shiftKey: string, slotIndex: number, staffId: string | null) => {
    setShifts((prevShifts) => {
      const newShifts = JSON.parse(JSON.stringify(prevShifts)); // Deep copy

      const dayShifts = newShifts[day] || {};
      const shiftStaff = dayShifts[shiftKey] || [];
      
      shiftStaff[slotIndex] = staffId;

      dayShifts[shiftKey] = shiftStaff;
      newShifts[day] = dayShifts;
      
      return newShifts;
    });
  };

  const handleSaveChanges = () => {
    if (storeId) {
      saveShifts(storeId, year, month, shifts);
      setIsEditing(false);
      alert('シフトを保存しました。');
    }
  };
  
  const handleCancelEdit = () => {
    // Re-fetch original shifts for the month
    if (storeId) {
      setShifts(getShifts(storeId, year, month));
    }
    setIsEditing(false);
  }

  const handleEditClick = () => {
    if (isAuthenticated) {
        setIsEditing(true);
    } else {
        setShowPasswordModal(true);
    }
  }

  if (!store) {
    return <div className="text-center text-xl font-bold">店舗が見つかりません。</div>;
  }

  return (
    <div>
        {showPasswordModal && <PasswordModal onClose={() => setShowPasswordModal(false)} />}
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold">{store.name} シフト</h1>
                    <h2 className="text-2xl font-semibold text-blue-600">{getJapaneseEraDate(currentDate)}</h2>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => handleMonthChange(-1)}
                        disabled={isEditing}
                        className="px-4 py-2 bg-slate-200 rounded-md hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        « 前の月
                    </button>
                    <button
                        onClick={() => handleMonthChange(1)}
                        disabled={isEditing}
                        className="px-4 py-2 bg-slate-200 rounded-md hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        次の月 »
                    </button>
                </div>
                <div className="flex items-center gap-2">
                {isEditing ? (
                    <>
                        <button onClick={handleSaveChanges} className="px-4 py-2 text-white bg-green-600 rounded-md hover:bg-green-700 transition-colors">保存</button>
                        <button onClick={handleCancelEdit} className="px-4 py-2 text-white bg-gray-500 rounded-md hover:bg-gray-600 transition-colors">キャンセル</button>
                    </>
                ) : (
                    <>
                        <button onClick={handleEditClick} className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors">シフト編集</button>
                        {isAuthenticated && (
                            <Link to={`/store/${storeId}/settings`} className="px-4 py-2 text-white bg-purple-600 rounded-md hover:bg-purple-700 transition-colors">
                                スタッフ名設定
                            </Link>
                        )}
                    </>
                )}
                </div>
            </div>
        </div>

      {isMobile ? (
        <ShiftCalendarMobile
          year={year}
          month={month}
          selectedDay={selectedDay}
          shifts={shifts}
          staffList={staffList}
          isEditing={isEditing}
          holidays={holidays}
          onShiftChange={handleShiftChange}
          onDayChange={setSelectedDay}
        />
      ) : (
        <ShiftCalendar
          year={year}
          month={month}
          shifts={shifts}
          staffList={staffList}
          isEditing={isEditing}
          holidays={holidays}
          onShiftChange={handleShiftChange}
        />
      )}
    </div>
  );
};

export default StorePage;