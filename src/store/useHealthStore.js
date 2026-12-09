// useHealthStore.js - STATE MANAGEMENT (Zustand) - this acts as the "ViewModel".
// It keeps the data the screens need (records, today's totals, search date)
// and has actions that call the repository, then refresh the data.
// When the data changes, every screen using the store updates automatically.

import { create } from 'zustand';
import {
  insertRecord,
  getAllRecords,
  getRecordsByDate,
  getTotalsForDate,
  updateRecord,
  deleteRecord,
} from '../repositories/healthRepository';
import { getTodayString } from '../utils/dateUtils';

export const useHealthStore = create((set, get) => {
  let latestLoadRequest = 0;

  return {
    // ----- state (data) -----
    records: [],
    todayTotals: { steps: 0, calories: 0, water: 0 },
    searchDate: null,
    loading: false,
    error: null,

    // ----- actions -----

    loadData: async () => {
      const requestId = ++latestLoadRequest;
      set({ loading: true, error: null });
      try {
        const { searchDate } = get();
        const records = searchDate
          ? await getRecordsByDate(searchDate)
          : await getAllRecords();
        const todayTotals = await getTotalsForDate(getTodayString());
        if (requestId !== latestLoadRequest) return false;

        set({ records, todayTotals, loading: false });
        return true;
      } catch (e) {
        console.error('loadData error:', e);
        if (requestId === latestLoadRequest) {
          set({ loading: false, error: 'Could not load records. Please try again.' });
        }
        return false;
      }
    },

    setSearchDate: async (date) => {
      set({ searchDate: date });
      return get().loadData();
    },

    addRecord: async (record) => {
      try {
        await insertRecord(record);
        await get().loadData();
        return true;
      } catch (e) {
        console.error('addRecord error:', e);
        set({ error: 'Could not save the record.' });
        return false;
      }
    },

    editRecord: async (record) => {
      try {
        await updateRecord(record);
        await get().loadData();
        return true;
      } catch (e) {
        console.error('editRecord error:', e);
        set({ error: 'Could not update the record.' });
        return false;
      }
    },

    removeRecord: async (id) => {
      try {
        await deleteRecord(id);
        await get().loadData();
        return true;
      } catch (e) {
        console.error('removeRecord error:', e);
        set({ error: 'Could not delete the record.' });
        return false;
      }
    },
  };
});
