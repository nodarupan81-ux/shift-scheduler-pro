
export interface Store {
  id: string;
  name: string;
}

export interface Staff {
  id: string;
  name: string;
}

export interface ShiftEntry {
  [day: number]: {
    [shiftName: string]: (string | null)[]; // Array of staff IDs for a shift
  };
}

export interface ShiftData {
  [year: number]: {
    [month: number]: ShiftEntry;
  };
}
