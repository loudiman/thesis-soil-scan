import { create } from 'zustand'

interface UIState {
  activeNav: string
  selectedFieldId: number | null
  setActiveNav: (nav: string) => void
  setSelectedFieldId: (id: number | null) => void
}

export const useUIStore = create<UIState>((set) => ({
  activeNav: 'dashboard',
  selectedFieldId: null,
  setActiveNav: (nav) => set({ activeNav: nav }),
  setSelectedFieldId: (id) => set({ selectedFieldId: id }),
}))
