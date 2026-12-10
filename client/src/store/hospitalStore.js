import { create } from 'zustand';

export const useHospitalStore = create((set) => ({
  hospitals: [],
  selectedHospital: null,
  setHospitals: (hospitals) => set({ hospitals }),
  setSelectedHospital: (selectedHospital) => set({ selectedHospital }),
}));
