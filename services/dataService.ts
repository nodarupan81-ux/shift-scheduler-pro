
import { STORES, LOCAL_STORAGE_KEYS } from '../constants';
import { Store, Staff, ShiftData, ShiftEntry } from '../types';

// --- Store Management ---
export const getStores = (): Store[] => {
  return STORES;
};

export const getStoreById = (storeId: string): Store | undefined => {
  return STORES.find(store => store.id === storeId);
};


// --- Staff Management ---
const getStaffData = (): { [storeId: string]: Staff[] } => {
  const data = localStorage.getItem(LOCAL_STORAGE_KEYS.STAFF);
  return data ? JSON.parse(data) : {};
};

export const getStaff = (storeId: string): Staff[] => {
  const allStaff = getStaffData();
  if (!allStaff[storeId]) {
    // Seed with default data if none exists
    const defaultStaff = [
        { id: `${storeId}-1`, name: '田中' },
        { id: `${storeId}-2`, name: '佐藤' },
        { id: `${storeId}-3`, name: '鈴木' },
    ];
    saveStaff(storeId, defaultStaff);
    return defaultStaff;
  }
  return allStaff[storeId];
};

export const saveStaff = (storeId: string, staff: Staff[]): void => {
  const allStaff = getStaffData();
  allStaff[storeId] = staff;
  localStorage.setItem(LOCAL_STORAGE_KEYS.STAFF, JSON.stringify(allStaff));
};


// --- Shift Management ---
const getShiftsData = (): { [storeId: string]: ShiftData } => {
  const data = localStorage.getItem(LOCAL_STORAGE_KEYS.SHIFTS);
  return data ? JSON.parse(data) : {};
};

export const getShifts = (storeId: string, year: number, month: number): ShiftEntry => {
    const allShifts = getShiftsData();
    return allShifts[storeId]?.[year]?.[month] || {};
};

export const saveShifts = (storeId: string, year: number, month: number, shifts: ShiftEntry): void => {
    const allShifts = getShiftsData();
    if (!allShifts[storeId]) {
        allShifts[storeId] = {};
    }
    if (!allShifts[storeId][year]) {
        allShifts[storeId][year] = {};
    }
    allShifts[storeId][year][month] = shifts;
    localStorage.setItem(LOCAL_STORAGE_KEYS.SHIFTS, JSON.stringify(allShifts));
};
