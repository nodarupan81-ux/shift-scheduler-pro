import { Store } from './types';

export const STORES: Store[] = [
  { id: 'wakaba', name: '若葉２丁目店' },
  { id: 'akitsu', name: '秋津新町店' },
];

export const LOCAL_STORAGE_KEYS = {
  STAFF: 'shift_app_staff',
  SHIFTS: 'shift_app_shifts',
};

export const ADMIN_PASSWORD = 'admin';

export const SHIFT_TYPES: { [key: string]: string } = {
  early: '早朝',
  morning: '午前',
  afternoon: '午後',
  evening: '夕方',
  late: '深夜',
};

// Configuration for how many staff slots are available for each shift type
export const SHIFT_SLOTS_CONFIG: { [key: string]: number } = {
  early: 2,
  morning: 2,
  afternoon: 2,
  evening: 2,
  late: 1,
};