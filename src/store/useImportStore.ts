import { create } from 'zustand';

export interface PendingLead {
  _importId: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  value: number;
  notes: string;
}

interface ImportState {
  pending: PendingLead[];
  addPending: (leads: PendingLead[]) => void;
  removePending: (importId: string) => void;
  clearPending: () => void;
}

export const useImportStore = create<ImportState>((set) => ({
  pending: [],

  addPending: (leads) =>
    set((state) => ({ pending: [...state.pending, ...leads] })),

  removePending: (importId) =>
    set((state) => ({ pending: state.pending.filter((l) => l._importId !== importId) })),

  clearPending: () => set({ pending: [] }),
}));
